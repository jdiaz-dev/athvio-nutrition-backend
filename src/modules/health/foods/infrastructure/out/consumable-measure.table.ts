import { index, integer, numeric, pgTable, serial, smallint, timestamp, unique, varchar } from 'drizzle-orm/pg-core';
import { consumableSourceEntry } from 'src/modules/health/foods/infrastructure/out/consumable.table';
import { sourceNote } from 'src/modules/health/foods/infrastructure/out/data-source.table';
import { nutrient } from 'src/modules/health/foods/infrastructure/out/nutrient.table';

/*
ConsumableMeasure: a household measure / portion of an entry (TAFERA "Taza loza al ras", USDA food portions ...).
  code         : code of the measure in its source ('1-1' in TAFERA).
  grossWeightG : weight as purchased. NULL = not applicable / not reported.
  netWeightG   : weight of the edible portion; MeasureNutrient values refer to this weight.
*/
export const consumableMeasure = pgTable(
  'ConsumableMeasure',
  {
    id: serial('id').primaryKey(),
    consumableSourceEntryId: integer('consumable_source_entry_id')
      .notNull()
      .references(() => consumableSourceEntry.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 20 }),
    name: varchar('name', { length: 150 }).notNull(),
    grossWeightG: numeric('gross_weight_g', { precision: 10, scale: 2, mode: 'number' }),
    netWeightG: numeric('net_weight_g', { precision: 10, scale: 2, mode: 'number' }),
    ediblePortionPercent: numeric('edible_portion_percent', { precision: 5, scale: 2, mode: 'number' }),
    displayOrder: smallint('display_order').notNull().default(0),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [
    unique('consumable_measure_entry_code_uq').on(table.consumableSourceEntryId, table.code),
  ],
);

/** Nutrient value for the whole measure, for sources that publish it (TAFERA). No row = not reported. */
export const measureNutrient = pgTable(
  'MeasureNutrient',
  {
    id: serial('id').primaryKey(),
    consumableMeasureId: integer('consumable_measure_id')
      .notNull()
      .references(() => consumableMeasure.id, { onDelete: 'cascade' }),
    nutrientId: integer('nutrient_id')
      .notNull()
      .references(() => nutrient.id),
    value: numeric('value', { precision: 12, scale: 4, mode: 'number' }).notNull(),
  },
  (table) => [
    unique('measure_nutrient_measure_nutrient_uq').on(table.consumableMeasureId, table.nutrientId),
    index('measure_nutrient_nutrient_id_idx').on(table.nutrientId),
  ],
);

/*
MeasureNote: a source note attached to a measure.
  appliesTo: cell the symbol is printed on: 'NAME', 'MEASURE', 'GROSS_WEIGHT', 'NET_WEIGHT', or a nutrient INFOODS tag.
             NULL = the whole row.
*/
export const measureNote = pgTable(
  'MeasureNote',
  {
    id: serial('id').primaryKey(),
    consumableMeasureId: integer('consumable_measure_id')
      .notNull()
      .references(() => consumableMeasure.id, { onDelete: 'cascade' }),
    sourceNoteId: integer('source_note_id')
      .notNull()
      .references(() => sourceNote.id, { onDelete: 'cascade' }),
    appliesTo: varchar('applies_to', { length: 30 }),
  },
  (table) => [
    unique('measure_note_measure_note_applies_uq')
      .on(table.consumableMeasureId, table.sourceNoteId, table.appliesTo)
      .nullsNotDistinct(),
    index('measure_note_source_note_id_idx').on(table.sourceNoteId),
  ],
);

export type ConsumableMeasureRecord = typeof consumableMeasure.$inferSelect;
export type MeasureNutrientRecord = typeof measureNutrient.$inferSelect;
export type MeasureNoteRecord = typeof measureNote.$inferSelect;
