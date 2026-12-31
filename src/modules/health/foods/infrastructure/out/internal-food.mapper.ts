import { InternalFood, Measure, NutrientDetails } from 'src/shared/infrastructure/database/schemas/internal-food.schema';

type NutrientKey = keyof NutrientDetails;

export type ConsumableNutrientRow = {
  infoodsTag: string;
  name: string;
  unit: string;
  valuePer100g: number;
};

export type ConsumableMeasureRow = {
  label: string;
  weight: number;
};

export type ConsumableRow = {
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

const RENAMED_NUTRIENT_KEYS: Record<string, NutrientKey> = {
  ENERC: 'ENERC_KCAL',
  VITA: 'VITA_RAE',
  CHOAVL: 'CHOCDF_NET',
};

const GRAM_MEASURE: Measure = {
  label: 'Gram',
  spanishLabel: 'Gramo',
  weight: 1,
};

const toNutrientKey = (infoodsTag: string): NutrientKey => RENAMED_NUTRIENT_KEYS[infoodsTag] ?? (infoodsTag as NutrientKey);

const toNutrientDetails = (nutrients: ConsumableNutrientRow[]): NutrientDetails =>
  Object.fromEntries(
    nutrients.map(({ infoodsTag, name, unit, valuePer100g }) => [
      toNutrientKey(infoodsTag),
      { label: name, spanishLabel: name, quantity: valuePer100g, unit },
    ]),
  );

const toMeasures = (measures: ConsumableMeasureRow[]): Measure[] => [
  GRAM_MEASURE,
  ...measures.map(({ label, weight }) => ({ label, spanishLabel: label, weight })),
];

export const toInternalFood = (row: ConsumableRow): InternalFood => {
  const nutrientDetails = toNutrientDetails(row.nutrients);
  const category = row.categoryName ?? undefined;

  return {
    _id: String(row.id),
    uuid: row.uuid,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    foodDetails: {
      foodId: row.uuid,
      label: row.name,
      knownAs: row.name,
      category,
      categoryLabel: category,
      image: undefined,
      nutrients: {
        ENERC_KCAL: nutrientDetails.ENERC_KCAL?.quantity,
        PROCNT: nutrientDetails.PROCNT?.quantity,
        FAT: nutrientDetails.FAT?.quantity,
        CHOCDF: nutrientDetails.CHOCDF?.quantity,
        FIBTG: nutrientDetails.FIBTG?.quantity,
      },
    },
    measures: toMeasures(row.measures),
    nutrientDetails,
  };
};
