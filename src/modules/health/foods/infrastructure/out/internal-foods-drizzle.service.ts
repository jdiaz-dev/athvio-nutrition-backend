import { Inject, Injectable } from '@nestjs/common';
import { asc, eq, inArray, or, SQL, sql } from 'drizzle-orm';
import { POSTGRES_DB } from 'src/shared/adapters/database/postgresql/postgresql.constants';
import { PostgresDb } from 'src/shared/adapters/postgresql.module';
import { InternalFood, Measure, NutrientDetails } from 'src/shared/adapters/database/schemas/internal-food.schema';
import { GetFoods, GetInternalFoodsResponse } from 'src/modules/health/foods/helpers/foods';
import { consumable, consumableNutrient } from 'src/modules/health/foods/infrastructure/out/consumable.table';
import { consumableCategory } from 'src/modules/health/foods/infrastructure/out/consumable-category.table';
import { nutrient } from 'src/modules/health/foods/infrastructure/out/nutrient.table';

type NutrientKey = keyof NutrientDetails;

type ConsumableRow = {
  id: number;
  uuid: string;
  name: string;
  categoryName: string | null;
  createdAt: Date;
  updatedAt: Date;
};

type ConsumableNutrientRow = {
  consumableId: number;
  infoodsTag: string;
  name: string;
  unit: string;
  valuePer100g: number;
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Postgres nutrients are identified by INFOODS tag + unit; mongo nutrient keys are mostly the bare tag
const NUTRIENT_KEY_OVERRIDES: Record<string, NutrientKey> = {
  'ENERC|kcal': 'ENERC_KCAL',
  'VITA|µg': 'VITA_RAE',
};

const NUTRIENT_DETAILS_KEYS = new Set<string>([
  'CA',
  'CHOCDF_NET',
  'CHOCDF',
  'CHOLE',
  'ENERC_KCAL',
  'FAMS',
  'FAT',
  'FAPU',
  'FASAT',
  'FATRN',
  'FIBTG',
  'FOLDFE',
  'FOLFD',
  'FOLAC',
  'FE',
  'K',
  'MG',
  'NA',
  'NIA',
  'P',
  'PROCNT',
  'RIBF',
  'SUGAR',
  'SUGAR_ADDED',
  'THIA',
  'TOCPHA',
  'VITA_RAE',
  'VITB12',
  'VITB6A',
  'VITC',
  'VITD',
  'VITK1',
  'WATER',
  'ZN',
]);

// Postgres consumables store nutrients per 100g and have no household measures, so a gram measure is exposed
const GRAM_MEASURE: Measure = {
  uri: 'http://www.edamam.com/ontologies/edamam.owl#Measure_gram',
  label: 'Gram',
  spanishLabel: 'Gramo',
  weight: 1,
};

@Injectable()
export class InternalFoodsDrizzleService {
  constructor(@Inject(POSTGRES_DB) private readonly db: PostgresDb) {}

  async getFoodsByUuids(uuids: string[]): Promise<InternalFood[]> {
    const validUuids = uuids.filter((uuid) => UUID_REGEX.test(uuid));
    if (validUuids.length === 0) return [];

    const rows = await this.selectConsumables().where(inArray(consumable.uuid, validUuids));
    const foods = await this.toInternalFoods(rows);

    // Same order as the requested uuids
    return foods.sort((a, b) => uuids.indexOf(a.uuid) - uuids.indexOf(b.uuid));
  }

  async getInternalFoodsByText(dto: Omit<GetFoods, 'professional' | 'foodDatabase'>): Promise<GetInternalFoodsResponse> {
    const words = dto.search
      .join(' ')
      .split(/\s+/)
      .map((word) => word.replace(/[^\p{L}\p{N}]/gu, ''))
      .filter(Boolean);

    if (words.length === 0) return this.emptyResponse(dto);

    // Like mongo $text: any of the words matches, ranked by relevance
    const query = sql`to_tsquery('spanish', ${words.join(' | ')})`;
    const document = sql`to_tsvector('spanish', ${consumable.name})`;
    const score = sql`ts_rank(${document}, ${query})`;

    const where = sql`${document} @@ ${query}`;

    const rows = await this.selectConsumables({ total: sql<number>`count(*) over()`.mapWith(Number) })
      .where(where)
      .orderBy(sql`${score} DESC`, asc(consumable.id))
      .offset(dto.offset)
      .limit(dto.limit);

    return this.toPaginatedResponse(rows, dto, where);
  }

  async getInternalFoods(dto: Omit<GetFoods, 'professional' | 'foodDatabase'>): Promise<GetInternalFoodsResponse> {
    const terms = dto.search.filter((term) => term.trim().length > 0);
    const hasSearch = terms.length > 0;

    const lowerTerms = terms.map((term) => term.toLowerCase());
    const containsConditions = terms.map((term) => sql`${consumable.name} ILIKE ${`%${this.escapeLike(term)}%`}`);
    const startsWithConditions = terms.map((term) => sql`${consumable.name} ILIKE ${`${this.escapeLike(term)}%`}`);

    const where = hasSearch ? or(...containsConditions) : undefined;
    const query = this.selectConsumables({ total: sql<number>`count(*) over()`.mapWith(Number) })
      .where(where)
      .$dynamic();

    if (hasSearch) {
      const exactMatchScore = sql`CASE WHEN lower(${consumable.name}) IN (${sql.join(
        lowerTerms.map((term) => sql`${term}`),
        sql`, `,
      )}) THEN 3 ELSE 0 END`;
      const startsWithScore = sql`CASE WHEN ${or(...startsWithConditions)} THEN 2 ELSE 0 END`;
      // All matches at least contain the term
      const totalScore = sql`(${exactMatchScore} + ${startsWithScore} + 1)`;
      query.orderBy(sql`${totalScore} DESC`, asc(consumable.name));
    } else {
      query.orderBy(asc(consumable.id));
    }

    const rows = await query.offset(dto.offset).limit(dto.limit);
    return this.toPaginatedResponse(rows, dto, where);
  }

  async getInternalFoodsByNames(foodNames: string[]): Promise<InternalFood[]> {
    if (foodNames.length === 0) return [];

    // Case-insensitive match, like the mongo collation with strength 2
    const rows = await this.db
      .select({ id: consumable.id, name: consumable.name })
      .from(consumable)
      .where(
        inArray(
          sql`lower(${consumable.name})`,
          foodNames.map((name) => name.toLowerCase()),
        ),
      );

    return rows.map((row) => ({ _id: String(row.id), foodDetails: { label: row.name } }) as InternalFood);
  }

  private selectConsumables<T extends Record<string, SQL.Aliased | SQL>>(extraFields?: T) {
    return this.db
      .select({
        id: consumable.id,
        uuid: consumable.uuid,
        name: consumable.name,
        categoryName: consumableCategory.name,
        createdAt: consumable.createdAt,
        updatedAt: consumable.updatedAt,
        ...((extraFields ?? {}) as T),
      })
      .from(consumable)
      .leftJoin(consumableCategory, eq(consumable.consumableCategoryId, consumableCategory.id));
  }

  private async toPaginatedResponse(
    rows: (ConsumableRow & { total: number })[],
    dto: Omit<GetFoods, 'professional' | 'foodDatabase'>,
    where: SQL | undefined,
  ): Promise<GetInternalFoodsResponse> {
    if (rows.length === 0) {
      // Past the last page the window count is not returned, so the total is counted apart
      const total = dto.offset > 0 ? await this.db.$count(consumable, where) : 0;
      return { data: [], meta: { total, limit: dto.limit, offset: dto.offset } };
    }

    return {
      data: await this.toInternalFoods(rows),
      meta: {
        total: rows[0].total,
        limit: dto.limit,
        offset: dto.offset,
      },
    };
  }

  private emptyResponse(dto: Omit<GetFoods, 'professional' | 'foodDatabase'>): GetInternalFoodsResponse {
    return { data: [], meta: { total: 0, limit: dto.limit, offset: dto.offset } };
  }

  private async toInternalFoods(rows: ConsumableRow[]): Promise<InternalFood[]> {
    if (rows.length === 0) return [];

    const nutrientRows: ConsumableNutrientRow[] = await this.db
      .select({
        consumableId: consumableNutrient.consumableId,
        infoodsTag: nutrient.infoodsTag,
        name: nutrient.name,
        unit: nutrient.unit,
        valuePer100g: consumableNutrient.valuePer100g,
      })
      .from(consumableNutrient)
      .innerJoin(nutrient, eq(consumableNutrient.nutrientId, nutrient.id))
      .where(
        inArray(
          consumableNutrient.consumableId,
          rows.map((row) => row.id),
        ),
      )
      .orderBy(asc(nutrient.displayOrder));

    const nutrientsByConsumable = new Map<number, ConsumableNutrientRow[]>();
    for (const row of nutrientRows) {
      const list = nutrientsByConsumable.get(row.consumableId) ?? [];
      list.push(row);
      nutrientsByConsumable.set(row.consumableId, list);
    }

    return rows.map((row) => this.toInternalFood(row, nutrientsByConsumable.get(row.id) ?? []));
  }

  private toInternalFood(row: ConsumableRow, nutrientRows: ConsumableNutrientRow[]): InternalFood {
    const nutrientDetails: NutrientDetails = {};
    for (const nutrientRow of nutrientRows) {
      const key = this.toNutrientKey(nutrientRow.infoodsTag, nutrientRow.unit);
      if (!key || nutrientDetails[key]) continue;
      nutrientDetails[key] = {
        label: nutrientRow.name,
        spanishLabel: nutrientRow.name,
        quantity: Number(nutrientRow.valuePer100g),
        unit: nutrientRow.unit,
      };
    }

    return {
      _id: String(row.id),
      uuid: row.uuid,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      foodDetails: {
        foodId: row.uuid,
        label: row.name,
        knownAs: row.name,
        category: row.categoryName ?? undefined,
        categoryLabel: row.categoryName ?? undefined,
        image: undefined,
        nutrients: {
          ENERC_KCAL: nutrientDetails.ENERC_KCAL?.quantity,
          PROCNT: nutrientDetails.PROCNT?.quantity,
          FAT: nutrientDetails.FAT?.quantity,
          CHOCDF: nutrientDetails.CHOCDF?.quantity,
          FIBTG: nutrientDetails.FIBTG?.quantity,
        },
      },
      measures: [GRAM_MEASURE],
      nutrientDetails,
    };
  }

  private toNutrientKey(infoodsTag: string, unit: string): NutrientKey | null {
    const override = NUTRIENT_KEY_OVERRIDES[`${infoodsTag}|${unit}`];
    if (override) return override;
    if (infoodsTag === 'ENERC') return null; // only kcal energy is exposed
    return NUTRIENT_DETAILS_KEYS.has(infoodsTag) ? (infoodsTag as NutrientKey) : null;
  }

  private escapeLike(value: string): string {
    return value.replace(/[\\%_]/g, (char) => `\\${char}`);
  }
}
