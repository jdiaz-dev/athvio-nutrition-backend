import { boolean, index, numeric, pgTable, serial, smallint, timestamp, unique, varchar } from 'drizzle-orm/pg-core';


/* 
-- bodyMassIndex: one row per classification range.
--   population_group : ADULT | OLDER_ADULT | PREGNANT | CHILD_ADOLESCENT
--   min_age/max_age  : age range (years, inclusive) the row applies to. NULL = no limit.
--   gender           : 'male' | 'female'. NULL = applies to every gender.
--   is_pregnant      : true only for pregestational IMC rows (IOM 2009).
--   indicator        : BMI            -> bounds are IMC values (kg/m²)
--                      BMI_FOR_AGE_Z  -> bounds are WHO BMI-for-age z-scores (children 5–19)
--   lower/upper bound: NULL = open range. *_inclusive tells if the bound belongs to the range.
--   range_label      : how the range is displayed (as in the source table).
--   weight_gain_*    : recommended total weight gain during pregnancy (kg).
*/
export const bodyMassIndex = pgTable(
  'BodyMassIndex',
  {
    id: serial('id').primaryKey(),
    populationGroup: varchar('population_group', { length: 30 }).notNull(),
    source: varchar('source', { length: 120 }).notNull(),
    minAge: smallint('min_age'),
    maxAge: smallint('max_age'),
    gender: varchar('gender', { length: 10 }),
    isPregnant: boolean('is_pregnant').notNull().default(false),
    indicator: varchar('indicator', { length: 20 }).notNull(),
    lowerBound: numeric('lower_bound', { precision: 5, scale: 2, mode: 'number' }),
    lowerInclusive: boolean('lower_inclusive').notNull().default(true),
    upperBound: numeric('upper_bound', { precision: 5, scale: 2, mode: 'number' }),
    upperInclusive: boolean('upper_inclusive').notNull().default(false),
    rangeLabel: varchar('range_label', { length: 40 }).notNull(),
    classification: varchar('classification', { length: 40 }).notNull(),
    weightGainMinKg: numeric('weight_gain_min_kg', { precision: 4, scale: 1, mode: 'number' }),
    weightGainMaxKg: numeric('weight_gain_max_kg', { precision: 4, scale: 1, mode: 'number' }),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('body_mass_index_lookup_idx').on(table.isPregnant, table.minAge, table.maxAge)],
);

export type BodyMassIndexRecord = typeof bodyMassIndex.$inferSelect;


/* 
bmiForAgeReference: WHO 2007 growth reference (5–19 years), BMI-for-age LMS parameters
-- by sex and age in months (61–228). Needed to compute the z-score used to classify
-- children and adolescents:  z = ((IMC / M)^L - 1) / (L * S)
-- Source: https://www.who.int/tools/growth-reference-data-for-5to19-years/indicators/bmi-for-age

*/
/**
 * WHO 2007 BMI-for-age LMS reference (5–19 years), one row per sex and age in months (61–228).
 * z = ((IMC / M)^L - 1) / (L × S); when L = 0: z = ln(IMC / M) / S
 */
export const bmiForAgeReference = pgTable(
  'BmiForAgeReference',
  {
    id: serial('id').primaryKey(),
    gender: varchar('gender', { length: 10 }).notNull(),
    ageInMonths: smallint('age_in_months').notNull(),
    /** L (lambda): Box-Cox power that removes the skewness of the IMC distribution */
    l: numeric('l', { precision: 8, scale: 5, mode: 'number' }).notNull(),
    /** M (mu): median IMC (kg/m²) for that sex and age; IMC = M gives z-score 0 */
    m: numeric('m', { precision: 8, scale: 5, mode: 'number' }).notNull(),
    /** S (sigma): coefficient of variation, spread of IMC around the median as a fraction of M */
    s: numeric('s', { precision: 8, scale: 5, mode: 'number' }).notNull(),
  },
  (table) => [unique('bmi_for_age_reference_gender_month_uq').on(table.gender, table.ageInMonths)],
);

export type BmiForAgeReferenceRecord = typeof bmiForAgeReference.$inferSelect;
