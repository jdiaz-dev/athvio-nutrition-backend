import { Inject, Injectable } from '@nestjs/common';
import { asc, desc, eq, ilike, inArray, or, SQL, sql } from 'drizzle-orm';
import { POSTGRES_DB } from 'src/shared/infrastructure/database/postgresql/postgresql.constants';
import { PostgresDb } from 'src/shared/infrastructure/postgresql.module';
import { InternalFood } from 'src/shared/infrastructure/database/schemas/internal-food.schema';
import { GetFoods, GetInternalFoodsResponse } from 'src/modules/health/foods/helpers/foods';
import { consumable, consumableNutrient } from 'src/modules/health/foods/infrastructure/out/consumable.table';
import { consumableCategory } from 'src/modules/health/foods/infrastructure/out/consumable-category.table';
import {
  escapeLikeWildcards,
  lowerCase,
  measuresOfMostSimilarName,
  nutrientsAsJson,
  spanishWords,
} from 'src/modules/health/foods/infrastructure/out/consumable-sql-expressions';
import { ConsumableRow, toInternalFood } from 'src/modules/health/foods/infrastructure/out/internal-food.mapper';
import { nutrient } from 'src/modules/health/foods/infrastructure/out/nutrient.table';

type SearchFoods = Omit<GetFoods, 'professional' | 'foodDatabase'>;

type ConsumablesFilter = {
  where?: SQL;
  orderBy: SQL[];
  offset?: number;
  limit?: number;
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

@Injectable()
export class InternalFoodsDrizzleService {
  constructor(@Inject(POSTGRES_DB) private readonly db: PostgresDb) {}

  async getFoodsByUuids(uuids: string[]): Promise<InternalFood[]> {
    const validUuids = uuids.filter((uuid) => UUID_REGEX.test(uuid));
    if (validUuids.length === 0) return [];

    const rows = await this.findConsumables({
      where: inArray(consumable.uuid, validUuids),
      orderBy: [asc(consumable.id)],
    });

    return this.sortByRequestedUuids(rows.map(toInternalFood), uuids);
  }

  async getInternalFoodsByText(dto: SearchFoods): Promise<GetInternalFoodsResponse> {
    const words = dto.search
      .join(' ')
      .split(/\s+/)
      .map((word) => word.replace(/[^\p{L}\p{N}]/gu, ''))
      .filter(Boolean);
    if (words.length === 0) return this.toResponse([], 0, dto);

    const nameWords = spanishWords(consumable.name);
    const anyWord = sql`to_tsquery('spanish', ${words.join(' | ')})`;
    const containsAnyWord = sql`${nameWords} @@ ${anyWord}`;
    const relevance = sql`ts_rank(${nameWords}, ${anyWord})`;

    return this.findFoodsPage(dto, containsAnyWord, [desc(relevance), asc(consumable.id)]);
  }

  async getInternalFoods(dto: SearchFoods): Promise<GetInternalFoodsResponse> {
    const terms = dto.search.filter((term) => term.trim().length > 0);
    if (terms.length === 0) return this.findFoodsPage(dto, undefined, [asc(consumable.id)]);

    const nameMatchesAny = (toPattern: (term: string) => string) =>
      or(...terms.map((term) => ilike(consumable.name, toPattern(escapeLikeWildcards(term)))));
    const lowerCaseTerms = terms.map((term) => term.toLowerCase());

    const isExactMatch = inArray(lowerCase(consumable.name), lowerCaseTerms);
    const startsWithTerm = nameMatchesAny((term) => `${term}%`);
    const containsTerm = nameMatchesAny((term) => `%${term}%`);
    const score = sql`(CASE WHEN ${isExactMatch} THEN 3 ELSE 0 END + CASE WHEN ${startsWithTerm} THEN 2 ELSE 0 END)`;

    return this.findFoodsPage(dto, containsTerm, [desc(score), asc(consumable.name), asc(consumable.id)]);
  }

  async getInternalFoodsByNames(foodNames: string[]): Promise<InternalFood[]> {
    if (foodNames.length === 0) return [];

    const lowerCaseNames = foodNames.map((name) => name.toLowerCase());
    const rows = await this.db
      .select({ id: consumable.id, name: consumable.name })
      .from(consumable)
      .where(inArray(lowerCase(consumable.name), lowerCaseNames));

    return rows.map(({ id, name }) => ({ _id: String(id), foodDetails: { label: name } }) as InternalFood);
  }

  private async findFoodsPage(dto: SearchFoods, where: SQL | undefined, orderBy: SQL[]): Promise<GetInternalFoodsResponse> {
    const rows = await this.findConsumables({ where, orderBy, offset: dto.offset, limit: dto.limit });
    const isPastLastPage = rows.length === 0 && dto.offset > 0;
    const total = isPastLastPage ? await this.db.$count(consumable, where) : (rows[0]?.total ?? 0);

    return this.toResponse(rows.map(toInternalFood), total, dto);
  }

  private async findConsumables(filter: ConsumablesFilter): Promise<ConsumableRow[]> {
    const page = this.consumablesPage(filter);

    return this.db
      .with(page)
      .select({
        id: page.id,
        uuid: page.uuid,
        name: page.name,
        categoryName: page.categoryName,
        createdAt: page.createdAt,
        updatedAt: page.updatedAt,
        total: page.total,
        nutrients: nutrientsAsJson(),
        measures: measuresOfMostSimilarName(page.name, page.categoryId),
      })
      .from(page)
      .leftJoin(consumableNutrient, eq(consumableNutrient.consumableId, page.id))
      .leftJoin(nutrient, eq(nutrient.id, consumableNutrient.nutrientId))
      .groupBy(
        page.id,
        page.uuid,
        page.name,
        page.categoryId,
        page.categoryName,
        page.createdAt,
        page.updatedAt,
        page.total,
        page.position,
      )
      .orderBy(page.position);
  }

  private consumablesPage({ where, orderBy, offset, limit }: ConsumablesFilter) {
    return this.db.$with('page').as(
      this.db
        .select({
          id: consumable.id,
          uuid: consumable.uuid,
          name: consumable.name,
          categoryId: consumable.consumableCategoryId,
          categoryName: sql<string | null>`${consumableCategory.name}`.as('category_name'),
          createdAt: consumable.createdAt,
          updatedAt: consumable.updatedAt,
          total: sql<number>`count(*) over()`.mapWith(Number).as('total'),
          position: sql<number>`row_number() over(ORDER BY ${sql.join(orderBy, sql`, `)})`.mapWith(Number).as('position'),
        })
        .from(consumable)
        .leftJoin(consumableCategory, eq(consumable.consumableCategoryId, consumableCategory.id))
        .where(where)
        .orderBy(...orderBy)
        .offset(offset)
        .limit(limit),
    );
  }

  private toResponse(data: InternalFood[], total: number, { limit, offset }: SearchFoods): GetInternalFoodsResponse {
    return { data, meta: { total, limit, offset } };
  }

  private sortByRequestedUuids(foods: InternalFood[], uuids: string[]): InternalFood[] {
    return [...foods].sort((a, b) => uuids.indexOf(a.uuid) - uuids.indexOf(b.uuid));
  }
}
