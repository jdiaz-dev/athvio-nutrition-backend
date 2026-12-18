import { type AnyPgColumn, integer, pgTable, serial, timestamp, varchar } from 'drizzle-orm/pg-core';

/** Our own category tree, independent of any source (each source's groups map here through SourceCategory). */
export const consumableCategory = pgTable('ConsumableCategory', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 120 }).notNull().unique('consumable_category_name_uq'),
  parentId: integer('parent_id').references((): AnyPgColumn => consumableCategory.id),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export type ConsumableCategoryRecord = typeof consumableCategory.$inferSelect;
