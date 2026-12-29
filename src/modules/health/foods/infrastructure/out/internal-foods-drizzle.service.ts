import { Inject, Injectable } from '@nestjs/common';
import { AnyColumn, asc, eq, inArray, or, SQL, sql } from 'drizzle-orm';
import { POSTGRES_DB } from 'src/shared/adapters/database/postgresql/postgresql.constants';
import { PostgresDb } from 'src/shared/adapters/postgresql.module';
import { InternalFood, Measure, NutrientDetails } from 'src/shared/adapters/database/schemas/internal-food.schema';
import { GetFoods, GetInternalFoodsResponse } from 'src/modules/health/foods/helpers/foods';
import { consumable, consumableNutrient } from 'src/modules/health/foods/infrastructure/out/consumable.table';
import { consumableCategory } from 'src/modules/health/foods/infrastructure/out/consumable-category.table';
import {
  consumableMeasureUnit,
  consumableNameWithMeasures,
  consumableWithMeasures,
} from 'src/modules/health/foods/infrastructure/out/consumable-with-measures.table';
import { nutrient } from 'src/modules/health/foods/infrastructure/out/nutrient.table';

type NutrientKey = keyof NutrientDetails;

type ConsumableNutrientRow = {
  infoodsTag: string;
  name: string;
  unit: string;
  valuePer100g: number;
};

type ConsumableMeasureRow = {
  label: string;
  weight: number;
};

type ConsumableRow = {
  id: number;
  uuid: string;
  name: string;
  categoryName: string | null;
  createdAt: Date;
  updatedAt: Date;
  nutrients: ConsumableNutrientRow[];
  measures: ConsumableMeasureRow[];
  total: number;
};

type ConsumablesPage = {
  where?: SQL;
  orderBy: SQL[];
  offset?: number;
  limit?: number;
};

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// INFOODS tags whose name is different in NutrientDetails, the rest of the tags are used as they are
const NUTRIENT_KEY_BY_TAG: Record<string, NutrientKey> = {
  ENERC: 'ENERC_KCAL',
  VITA: 'VITA_RAE',
  CHOAVL: 'CHOCDF_NET',
};

// Always exposed: it is the only measure of foods without household measures and the default one for the clients
const GRAM_MEASURE: Measure = {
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

    const rows = await this.selectConsumables({ where: inArray(consumable.uuid, validUuids), orderBy: [asc(consumable.id)] });
    const foods = rows.map((row) => this.toInternalFood(row));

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

    const rows = await this.selectConsumables({
      where,
      orderBy: [sql`${score} DESC`, asc(consumable.id)],
      offset: dto.offset,
      limit: dto.limit,
    });

    return this.toPaginatedResponse(rows, dto, where);
  }

  async getInternalFoods(dto: Omit<GetFoods, 'professional' | 'foodDatabase'>): Promise<GetInternalFoodsResponse> {
    const terms = dto.search.filter((term) => term.trim().length > 0);
    const hasSearch = terms.length > 0;

    const lowerTerms = terms.map((term) => term.toLowerCase());
    const containsConditions = terms.map((term) => sql`${consumable.name} ILIKE ${`%${this.escapeLike(term)}%`}`);
    const startsWithConditions = terms.map((term) => sql`${consumable.name} ILIKE ${`${this.escapeLike(term)}%`}`);

    const where = hasSearch ? or(...containsConditions) : undefined;
    const orderBy: SQL[] = [];

    if (hasSearch) {
      const exactMatchScore = sql`CASE WHEN lower(${consumable.name}) IN (${sql.join(
        lowerTerms.map((term) => sql`${term}`),
        sql`, `,
      )}) THEN 3 ELSE 0 END`;
      const startsWithScore = sql`CASE WHEN ${or(...startsWithConditions)} THEN 2 ELSE 0 END`;
      // All matches at least contain the term
      const totalScore = sql`(${exactMatchScore} + ${startsWithScore} + 1)`;
      orderBy.push(sql`${totalScore} DESC`, asc(consumable.name), asc(consumable.id));
    } else {
      orderBy.push(asc(consumable.id));
    }

    const rows = await this.selectConsumables({ where, orderBy, offset: dto.offset, limit: dto.limit });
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

  /**
   * The page of consumables is resolved first, so offset and limit only count consumables. Nutrients are joined afterwards
   * and grouped back into one row per consumable.
   */
  private async selectConsumables({ where, orderBy, offset, limit }: ConsumablesPage): Promise<ConsumableRow[]> {
    const pageQuery = this.db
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
      .$dynamic();

    if (offset !== undefined) pageQuery.offset(offset);
    if (limit !== undefined) pageQuery.limit(limit);

    const page = this.db.$with('page').as(pageQuery);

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
        nutrients: sql<ConsumableNutrientRow[]>`coalesce(
          json_agg(json_build_object(
            'infoodsTag', ${nutrient.infoodsTag},
            'name', ${nutrient.name},
            'unit', ${nutrient.unit},
            'valuePer100g', ${consumableNutrient.valuePer100g}
          ) ORDER BY ${nutrient.displayOrder}, ${nutrient.id}) FILTER (WHERE ${nutrient.id} IS NOT NULL),
          '[]'::json
        )`,
        measures: this.measuresSubquery(page.name, page.categoryId),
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

  /**
   * Consumables and names with measures come from different sources and are not related by id, so they are matched by the
   * words of their names within the same category. A name is a candidate when both start with the same word
   * ("Arroz con cáscara" / "Arroz blanco corriente") or share at least two ("Huevo de gallina" / "Gallina huevo de").
   * The one sharing the most words wins, then the one with the fewest words.
   *
   * Measures are grouped by name, so limit 1 keeps all the measures of the best name.
   * Net weight is used because the nutrients are per 100g of edible portion.
   */
  private measuresSubquery(name: AnyColumn, categoryId: AnyColumn): SQL<ConsumableMeasureRow[]> {
    const measuresName = consumableNameWithMeasures.name;
    const sharedWords = sql`cardinality(ARRAY(
      SELECT unnest(tsvector_to_array(to_tsvector('spanish', ${name})))
      INTERSECT
      SELECT unnest(tsvector_to_array(to_tsvector('spanish', ${measuresName})))
    ))`;

    return sql<ConsumableMeasureRow[]>`coalesce((
      SELECT json_agg(json_build_object(
        'label', ${consumableMeasureUnit.name},
        'weight', ${consumableWithMeasures.netWeightG}
      ) ORDER BY ${consumableWithMeasures.id})
      FROM ${consumableNameWithMeasures}
      INNER JOIN ${consumableWithMeasures}
        ON ${consumableWithMeasures.consumableNameWithMeasureId} = ${consumableNameWithMeasures.id}
      INNER JOIN ${consumableMeasureUnit} ON ${consumableMeasureUnit.id} = ${consumableWithMeasures.consumableMeasureUnitId}
      WHERE ${consumableNameWithMeasures.consumableCategoryId} = ${categoryId}
        AND ${consumableWithMeasures.netWeightG} > 0
        AND (${this.firstWord(measuresName)} = ${this.firstWord(name)} OR ${sharedWords} >= 2)
      GROUP BY ${consumableNameWithMeasures.id}
      ORDER BY ${sharedWords} DESC, length(to_tsvector('spanish', ${measuresName})), ${consumableNameWithMeasures.id}
      LIMIT 1
    ), '[]'::json)`;
  }

  // First whole word, ignoring case, accents and the plural "s"
  private firstWord(column: AnyColumn): SQL {
    return sql`regexp_replace(translate(lower(substring(${column} from '\\m\\w+\\M')), 'áéíóú', 'aeiou'), 's$', '')`;
  }

  private async toPaginatedResponse(
    rows: ConsumableRow[],
    dto: Omit<GetFoods, 'professional' | 'foodDatabase'>,
    where: SQL | undefined,
  ): Promise<GetInternalFoodsResponse> {
    if (rows.length === 0) {
      // Past the last page the window count is not returned, so the total is counted apart
      const total = dto.offset > 0 ? await this.db.$count(consumable, where) : 0;
      return { data: [], meta: { total, limit: dto.limit, offset: dto.offset } };
    }

    return {
      data: rows.map((row) => this.toInternalFood(row)),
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

  private toInternalFood(row: ConsumableRow): InternalFood {
    const nutrientDetails: NutrientDetails = {};
    for (const nutrientRow of row.nutrients) {
      const key = NUTRIENT_KEY_BY_TAG[nutrientRow.infoodsTag] ?? (nutrientRow.infoodsTag as NutrientKey);
      nutrientDetails[key] = {
        label: nutrientRow.name,
        spanishLabel: nutrientRow.name,
        quantity: nutrientRow.valuePer100g,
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
      measures: [
        GRAM_MEASURE,
        ...row.measures.map(({ label, weight }) => ({
          label,
          spanishLabel: label,
          weight,
        })),
      ],
      nutrientDetails,
    };
  }

  private escapeLike(value: string): string {
    return value.replace(/[\\%_]/g, (char) => `\\${char}`);
  }
}
