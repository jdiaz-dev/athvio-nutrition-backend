import { sql } from 'drizzle-orm';
import { index, integer, numeric, pgEnum, pgTable, serial, timestamp, unique, uuid, varchar } from 'drizzle-orm/pg-core';
import { dataSource } from 'src/modules/health/foods/infrastructure/out/data-source.table';
import { consumableCategory } from 'src/modules/health/foods/infrastructure/out/consumable-category.table';
import { nutrient } from 'src/modules/health/foods/infrastructure/out/nutrient.table';

export const consumableKind = pgEnum('consumable_kind', ['FOOD', 'PLANT']);

export const consumable = pgTable(
  'Consumable',
  {
    id: serial('id').primaryKey(),
    uuid: uuid('uuid')
      .notNull()
      .default(sql`uuidv7()`)
      .unique('consumable_uuid_uq'),
    kind: consumableKind('kind').notNull().default('FOOD'),
    name: varchar('name', { length: 250 }).notNull(),
    scientificName: varchar('scientific_name', { length: 200 }),
    consumableCategoryId: integer('consumable_category_id').references(() => consumableCategory.id),
    dataSourceId: integer('data_source_id').references(() => dataSource.id),
    sourceCode: varchar('source_code', { length: 20 }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    unique('consumable_data_source_code_uq').on(table.dataSourceId, table.sourceCode),
    index('consumable_consumable_category_id_idx').on(table.consumableCategoryId),
    index('consumable_name_idx').on(table.name),
  ],
);

export const consumableNutrient = pgTable(
  'ConsumableNutrient',
  {
    id: serial('id').primaryKey(),
    consumableId: integer('consumable_id')
      .notNull()
      .references(() => consumable.id, { onDelete: 'cascade' }),
    nutrientId: integer('nutrient_id')
      .notNull()
      .references(() => nutrient.id),
    valuePer100g: numeric('value_per_100g', { precision: 12, scale: 4, mode: 'number' }).notNull(),
  },
  (table) => [
    unique('consumable_nutrient_consumable_nutrient_uq').on(table.consumableId, table.nutrientId),
    index('consumable_nutrient_nutrient_id_idx').on(table.nutrientId),
  ],
);

export type ConsumableRecord = typeof consumable.$inferSelect;
export type ConsumableNutrientRecord = typeof consumableNutrient.$inferSelect;
