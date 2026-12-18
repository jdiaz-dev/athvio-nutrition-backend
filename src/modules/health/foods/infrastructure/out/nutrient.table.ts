import { pgTable, serial, smallint, timestamp, unique, varchar } from 'drizzle-orm/pg-core';

/*
Nutrient: shared catalog of components, identified by their INFOODS tagname so values coming from
different countries' tables line up. The same tag can exist in several units (ENERC in kcal and kJ).
  displayOrder: order used when listing nutrients.
*/
export const nutrient = pgTable(
  'Nutrient',
  {
    id: serial('id').primaryKey(),
    infoodsTag: varchar('infoods_tag', { length: 20 }).notNull(),
    name: varchar('name', { length: 120 }).notNull(),
    unit: varchar('unit', { length: 10 }).notNull(),
    displayOrder: smallint('display_order').notNull().default(0),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [unique('nutrient_infoods_tag_unit_uq').on(table.infoodsTag, table.unit)],
);

export type NutrientRecord = typeof nutrient.$inferSelect;
