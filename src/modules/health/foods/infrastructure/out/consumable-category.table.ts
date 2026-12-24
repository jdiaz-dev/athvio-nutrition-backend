import { pgTable, serial, timestamp, varchar } from 'drizzle-orm/pg-core';

export const consumableCategory = pgTable('ConsumableCategory', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 120 }).notNull().unique('consumable_category_name_uq'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export type ConsumableCategoryRecord = typeof consumableCategory.$inferSelect;
