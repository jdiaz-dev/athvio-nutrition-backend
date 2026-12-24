import { index, integer, numeric, pgTable, serial, timestamp, unique, varchar } from 'drizzle-orm/pg-core';
import { consumableCategory } from 'src/modules/health/foods/infrastructure/out/consumable-category.table';

export const consumableNameWithMeasures = pgTable(
  'ConsumableNameWithMeasures',
  {
    id: serial('id').primaryKey(),
    name: varchar('name', { length: 200 }).notNull(),
    consumableCategoryId: integer('consumable_category_id')
      .notNull()
      .references(() => consumableCategory.id),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [unique('consumable_name_with_measures_category_name_uq').on(table.consumableCategoryId, table.name)],
);

export const consumableMeasureUnit = pgTable('ConsumableMeasureUnit', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 150 }).notNull().unique('consumable_measure_unit_name_uq'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

const amount = (column: string) => numeric(column, { precision: 10, scale: 2, mode: 'number' });

export const consumableWithMeasures = pgTable(
  'ConsumableWithMeasures',
  {
    id: serial('id').primaryKey(),
    code: varchar('code', { length: 10 }).notNull().unique('consumable_with_measures_code_uq'),
    consumableNameWithMeasureId: integer('consumable_name_with_measure_id')
      .notNull()
      .references(() => consumableNameWithMeasures.id, { onDelete: 'cascade' }),
    consumableMeasureUnitId: integer('consumable_measure_unit_id')
      .notNull()
      .references(() => consumableMeasureUnit.id),
    grossWeightG: amount('gross_weight_g'),
    netWeightG: amount('net_weight_g'),
    energyKcal: amount('energy_kcal'),
    proteinG: amount('protein_g'),
    totalFatG: amount('total_fat_g'),
    availableCarbohydratesG: amount('available_carbohydrates_g'),
    dietaryFiberG: amount('dietary_fiber_g'),
    calciumMg: amount('calcium_mg'),
    zincMg: amount('zinc_mg'),
    ironMg: amount('iron_mg'),
    vitaminAUg: amount('vitamin_a_ug'),
    vitaminCMg: amount('vitamin_c_mg'),
    ediblePortionPercent: numeric('edible_portion_percent', { precision: 5, scale: 2, mode: 'number' }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index('consumable_with_measures_name_id_idx').on(table.consumableNameWithMeasureId),
    index('consumable_with_measures_measure_unit_id_idx').on(table.consumableMeasureUnitId),
  ],
);

export type ConsumableNameWithMeasuresRecord = typeof consumableNameWithMeasures.$inferSelect;
export type ConsumableMeasureUnitRecord = typeof consumableMeasureUnit.$inferSelect;
export type ConsumableWithMeasuresRecord = typeof consumableWithMeasures.$inferSelect;
