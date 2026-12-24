import { sql } from 'drizzle-orm';
import { char, pgTable, serial, smallint, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';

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

export type DataSourceRecord = typeof dataSource.$inferSelect;
