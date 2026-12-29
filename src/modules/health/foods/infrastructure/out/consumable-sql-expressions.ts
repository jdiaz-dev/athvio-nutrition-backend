import { AnyColumn, SQL, sql } from 'drizzle-orm';
import { consumableNutrient } from 'src/modules/health/foods/infrastructure/out/consumable.table';
import {
  consumableMeasureUnit,
  consumableNameWithMeasures,
  consumableWithMeasures,
} from 'src/modules/health/foods/infrastructure/out/consumable-with-measures.table';
import { ConsumableMeasureRow, ConsumableNutrientRow } from 'src/modules/health/foods/infrastructure/out/internal-food.mapper';
import { nutrient } from 'src/modules/health/foods/infrastructure/out/nutrient.table';

const MIN_SHARED_WORDS_WHEN_FIRST_WORD_DIFFERS = 2;

export const escapeLikeWildcards = (value: string): string => value.replace(/[\\%_]/g, (char) => `\\${char}`);

export const spanishWords = (text: AnyColumn): SQL => sql`to_tsvector('spanish', ${text})`;

const firstWord = (text: AnyColumn): SQL => sql`substring(${text} from '\\m\\w+\\M')`;

const withoutAccents = (text: SQL): SQL => sql`translate(lower(${text}), 'áéíóú', 'aeiou')`;

const withoutPluralEnding = (text: SQL): SQL => sql`regexp_replace(${text}, 's$', '')`;

const normalizedFirstWord = (text: AnyColumn): SQL => withoutPluralEnding(withoutAccents(firstWord(text)));

const countSharedWords = (text: AnyColumn, otherText: AnyColumn): SQL => sql`cardinality(ARRAY(
  SELECT unnest(tsvector_to_array(${spanishWords(text)}))
  INTERSECT
  SELECT unnest(tsvector_to_array(${spanishWords(otherText)}))
))`;

export const lowerCase = (text: AnyColumn): SQL => sql`lower(${text})`;

export const nutrientsAsJson = (): SQL<ConsumableNutrientRow[]> => sql<ConsumableNutrientRow[]>`coalesce(
  json_agg(json_build_object(
    'infoodsTag', ${nutrient.infoodsTag},
    'name', ${nutrient.name},
    'unit', ${nutrient.unit},
    'valuePer100g', ${consumableNutrient.valuePer100g}
  ) ORDER BY ${nutrient.displayOrder}, ${nutrient.id}) FILTER (WHERE ${nutrient.id} IS NOT NULL),
  '[]'::json
)`;

export const measuresOfMostSimilarName = (name: AnyColumn, categoryId: AnyColumn): SQL<ConsumableMeasureRow[]> => {
  const candidateName = consumableNameWithMeasures.name;
  const sharedWords = countSharedWords(name, candidateName);
  const startsWithSameWord = sql`${normalizedFirstWord(candidateName)} = ${normalizedFirstWord(name)}`;
  const sharesEnoughWords = sql`${sharedWords} >= ${sql.raw(String(MIN_SHARED_WORDS_WHEN_FIRST_WORD_DIFFERS))}`;

  return sql<ConsumableMeasureRow[]>`coalesce((
    SELECT json_agg(json_build_object(
      'label', ${consumableMeasureUnit.name},
      'weight', ${consumableWithMeasures.netWeightG}
    ) ORDER BY ${consumableWithMeasures.id})
    FROM ${consumableNameWithMeasures}
    INNER JOIN ${consumableWithMeasures}
      ON ${consumableWithMeasures.consumableNameWithMeasureId} = ${consumableNameWithMeasures.id}
    INNER JOIN ${consumableMeasureUnit}
      ON ${consumableMeasureUnit.id} = ${consumableWithMeasures.consumableMeasureUnitId}
    WHERE ${consumableNameWithMeasures.consumableCategoryId} = ${categoryId}
      AND ${consumableWithMeasures.netWeightG} > 0
      AND (${startsWithSameWord} OR ${sharesEnoughWords})
    GROUP BY ${consumableNameWithMeasures.id}
    ORDER BY ${sharedWords} DESC, length(${spanishWords(candidateName)}), ${consumableNameWithMeasures.id}
    LIMIT 1
  ), '[]'::json)`;
};
