import { sql } from 'drizzle-orm';
import {
  type AnyPgColumn,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  serial,
  timestamp,
  unique,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { dataSource, sourceCategory } from 'src/modules/health/foods/infrastructure/out/data-source.table';
import { consumableCategory } from 'src/modules/health/foods/infrastructure/out/consumable-category.table';
import { nutrient } from 'src/modules/health/foods/infrastructure/out/nutrient.table';

/*
  ConsumableCategory 1 ── n Consumable 1 ── n ConsumableSourceEntry 1 ── n ConsumableNutrient n ── 1 Nutrient
                                   1 ── n ConsumableAlias            n ── 1 DataSource
*/

export const consumableKind = pgEnum('consumable_kind', ['FOOD', 'PLANT']);

/** Something that can be eaten or taken (food, medicinal plant ...), the same across every source. */
export const consumable = pgTable(
  'Consumable',
  {
    id: serial('id').primaryKey(),
    uuid: uuid('uuid')
      .notNull()
      .default(sql`uuidv7()`)
      .unique('consumable_uuid_uq'),
    kind: consumableKind('kind').notNull().default('FOOD'),
    name: varchar('name', { length: 200 }).notNull(),
    scientificName: varchar('scientific_name', { length: 200 }),
    consumableCategoryId: integer('consumable_category_id').references(() => consumableCategory.id),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    index('consumable_consumable_category_id_idx').on(table.consumableCategoryId),
    index('consumable_name_idx').on(table.name),
  ],
);

/** Other names of a consumable by locale ('es-PE' palta, 'es-MX' aguacate, 'en' avocado), used for search. */
export const consumableAlias = pgTable(
  'ConsumableAlias',
  {
    id: serial('id').primaryKey(),
    consumableId: integer('consumable_id')
      .notNull()
      .references(() => consumable.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 200 }).notNull(),
    locale: varchar('locale', { length: 10 }).notNull(),
  },
  (table) => [
    unique('consumable_alias_consumable_name_locale_uq').on(table.consumableId, table.name, table.locale),
    index('consumable_alias_name_idx').on(table.name),
  ],
);

/*
ConsumableSourceEntry: how one source lists a consumable, with its code and name as printed.
  sourceCode       : code in that source ('A-3' in TPCA). NULL when the source has no food code (TAFERA codes measures).
  basedOnEntryId   : entry whose values this one was calculated from (TAFERA "arroz blanco corriente" -> TPCA A-3).
*/
export const consumableSourceEntry = pgTable(
  'ConsumableSourceEntry',
  {
    id: serial('id').primaryKey(),
    uuid: uuid('uuid')
      .notNull()
      .default(sql`uuidv7()`)
      .unique('consumable_source_entry_uuid_uq'),
    consumableId: integer('consumable_id')
      .notNull()
      .references(() => consumable.id, { onDelete: 'cascade' }),
    dataSourceId: integer('data_source_id')
      .notNull()
      .references(() => dataSource.id),
    sourceCategoryId: integer('source_category_id').references(() => sourceCategory.id),
    sourceCode: varchar('source_code', { length: 20 }),
    sourceName: varchar('source_name', { length: 250 }).notNull(),
    basedOnEntryId: integer('based_on_entry_id').references((): AnyPgColumn => consumableSourceEntry.id),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    unique('consumable_source_entry_source_code_uq').on(table.dataSourceId, table.sourceCode),
    index('consumable_source_entry_consumable_id_idx').on(table.consumableId),
    index('consumable_source_entry_source_category_id_idx').on(table.sourceCategoryId),
  ],
);

/** Nutrient value per 100 g of edible portion, as reported by the entry's source. No row = not reported. */
export const consumableNutrient = pgTable(
  'ConsumableNutrient',
  {
    id: serial('id').primaryKey(),
    consumableSourceEntryId: integer('consumable_source_entry_id')
      .notNull()
      .references(() => consumableSourceEntry.id, { onDelete: 'cascade' }),
    nutrientId: integer('nutrient_id')
      .notNull()
      .references(() => nutrient.id),
    valuePer100g: numeric('value_per_100g', { precision: 12, scale: 4, mode: 'number' }).notNull(),
  },
  (table) => [
    unique('consumable_nutrient_entry_nutrient_uq').on(table.consumableSourceEntryId, table.nutrientId),
    index('consumable_nutrient_nutrient_id_idx').on(table.nutrientId),
  ],
);

export type ConsumableRecord = typeof consumable.$inferSelect;
export type ConsumableAliasRecord = typeof consumableAlias.$inferSelect;
export type ConsumableSourceEntryRecord = typeof consumableSourceEntry.$inferSelect;
export type ConsumableNutrientRecord = typeof consumableNutrient.$inferSelect;
