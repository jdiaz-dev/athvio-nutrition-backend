import { sql } from 'drizzle-orm';
import { char, index, integer, pgTable, serial, smallint, text, timestamp, unique, uuid, varchar } from 'drizzle-orm/pg-core';
import { consumableCategory } from 'src/modules/health/foods/infrastructure/out/consumable-category.table';

/*
DataSource: a published composition / portion table the data comes from.
  code    : stable identifier used by import scripts (e.g. 'PE_TPCA_2025', 'PE_TAFERA').
  country : ISO 3166-1 alpha-2 (e.g. 'PE'). NULL = international source.
*/
export const dataSource = pgTable('DataSource', {
  id: serial('id').primaryKey(),
  uuid: uuid('uuid')
    .notNull()
    .default(sql`uuidv7()`)
    .unique('data_source_uuid_uq'),
  code: varchar('code', { length: 40 }).notNull().unique('data_source_code_uq'),
  name: varchar('name', { length: 250 }).notNull(),
  country: char('country', { length: 2 }),
  edition: varchar('edition', { length: 60 }),
  publicationYear: smallint('publication_year'),
  publisher: varchar('publisher', { length: 200 }),
  url: text('url'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

/*
SourceCategory: a group exactly as a source names it (TPCA 'A' Cereales y derivados, TAFERA '1' ...),
mapped to our own ConsumableCategory so every country's groups can be queried together.
*/
export const sourceCategory = pgTable(
  'SourceCategory',
  {
    id: serial('id').primaryKey(),
    dataSourceId: integer('data_source_id')
      .notNull()
      .references(() => dataSource.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 20 }),
    name: varchar('name', { length: 150 }).notNull(),
    consumableCategoryId: integer('consumable_category_id').references(() => consumableCategory.id),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    unique('source_category_source_name_uq').on(table.dataSourceId, table.name),
    index('source_category_consumable_category_id_idx').on(table.consumableCategoryId),
  ],
);

/*
SourceNote: footnotes and markers a source defines (TAFERA α, β, µ1, '*' = taken from the 1985 edition ...).
  sourceCategoryId: the group the symbol is defined for (TAFERA reuses symbols per group). NULL = whole source.
*/
export const sourceNote = pgTable(
  'SourceNote',
  {
    id: serial('id').primaryKey(),
    dataSourceId: integer('data_source_id')
      .notNull()
      .references(() => dataSource.id, { onDelete: 'cascade' }),
    sourceCategoryId: integer('source_category_id').references(() => sourceCategory.id, { onDelete: 'cascade' }),
    symbol: varchar('symbol', { length: 10 }).notNull(),
    description: text('description').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [
    unique('source_note_source_category_symbol_uq')
      .on(table.dataSourceId, table.sourceCategoryId, table.symbol)
      .nullsNotDistinct(),
  ],
);

export type DataSourceRecord = typeof dataSource.$inferSelect;
export type SourceCategoryRecord = typeof sourceCategory.$inferSelect;
export type SourceNoteRecord = typeof sourceNote.$inferSelect;
