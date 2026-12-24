CREATE TYPE "consumable_kind" AS ENUM('FOOD', 'PLANT');--> statement-breakpoint
CREATE TABLE "ConsumableCategory" (
	"id" serial PRIMARY KEY,
	"name" varchar(120) NOT NULL CONSTRAINT "consumable_category_name_uq" UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ConsumableMeasureUnit" (
	"id" serial PRIMARY KEY,
	"name" varchar(150) NOT NULL CONSTRAINT "consumable_measure_unit_name_uq" UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ConsumableNameWithMeasures" (
	"id" serial PRIMARY KEY,
	"name" varchar(200) NOT NULL,
	"consumable_category_id" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "consumable_name_with_measures_category_name_uq" UNIQUE("consumable_category_id","name")
);
--> statement-breakpoint
CREATE TABLE "ConsumableWithMeasures" (
	"id" serial PRIMARY KEY,
	"code" varchar(10) NOT NULL CONSTRAINT "consumable_with_measures_code_uq" UNIQUE,
	"consumable_name_with_measure_id" integer NOT NULL,
	"consumable_measure_unit_id" integer NOT NULL,
	"gross_weight_g" numeric(10,2),
	"net_weight_g" numeric(10,2),
	"energy_kcal" numeric(10,2),
	"protein_g" numeric(10,2),
	"total_fat_g" numeric(10,2),
	"available_carbohydrates_g" numeric(10,2),
	"dietary_fiber_g" numeric(10,2),
	"calcium_mg" numeric(10,2),
	"zinc_mg" numeric(10,2),
	"iron_mg" numeric(10,2),
	"vitamin_a_ug" numeric(10,2),
	"vitamin_c_mg" numeric(10,2),
	"edible_portion_percent" numeric(5,2),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Consumable" (
	"id" serial PRIMARY KEY,
	"uuid" uuid DEFAULT uuidv7() NOT NULL CONSTRAINT "consumable_uuid_uq" UNIQUE,
	"kind" "consumable_kind" DEFAULT 'FOOD'::"consumable_kind" NOT NULL,
	"name" varchar(250) NOT NULL,
	"scientific_name" varchar(200),
	"consumable_category_id" integer,
	"data_source_id" integer,
	"source_code" varchar(20),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "consumable_data_source_code_uq" UNIQUE("data_source_id","source_code")
);
--> statement-breakpoint
CREATE TABLE "ConsumableNutrient" (
	"id" serial PRIMARY KEY,
	"consumable_id" integer NOT NULL,
	"nutrient_id" integer NOT NULL,
	"value_per_100g" numeric(12,4) NOT NULL,
	CONSTRAINT "consumable_nutrient_consumable_nutrient_uq" UNIQUE("consumable_id","nutrient_id")
);
--> statement-breakpoint
CREATE TABLE "DataSource" (
	"id" serial PRIMARY KEY,
	"uuid" uuid DEFAULT uuidv7() NOT NULL CONSTRAINT "data_source_uuid_uq" UNIQUE,
	"code" varchar(40) NOT NULL CONSTRAINT "data_source_code_uq" UNIQUE,
	"name" varchar(250) NOT NULL,
	"country" char(2),
	"edition" varchar(60),
	"publication_year" smallint,
	"publisher" varchar(200),
	"url" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "Nutrient" (
	"id" serial PRIMARY KEY,
	"infoods_tag" varchar(20) NOT NULL,
	"name" varchar(120) NOT NULL,
	"unit" varchar(10) NOT NULL,
	"display_order" smallint DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "nutrient_infoods_tag_unit_uq" UNIQUE("infoods_tag","unit")
);
--> statement-breakpoint
CREATE INDEX "consumable_with_measures_name_id_idx" ON "ConsumableWithMeasures" ("consumable_name_with_measure_id");--> statement-breakpoint
CREATE INDEX "consumable_with_measures_measure_unit_id_idx" ON "ConsumableWithMeasures" ("consumable_measure_unit_id");--> statement-breakpoint
CREATE INDEX "consumable_consumable_category_id_idx" ON "Consumable" ("consumable_category_id");--> statement-breakpoint
CREATE INDEX "consumable_name_idx" ON "Consumable" ("name");--> statement-breakpoint
CREATE INDEX "consumable_nutrient_nutrient_id_idx" ON "ConsumableNutrient" ("nutrient_id");--> statement-breakpoint
ALTER TABLE "ConsumableNameWithMeasures" ADD CONSTRAINT "ConsumableNameWithMeasures_WX4e4GMnncaw_fkey" FOREIGN KEY ("consumable_category_id") REFERENCES "ConsumableCategory"("id");--> statement-breakpoint
ALTER TABLE "ConsumableWithMeasures" ADD CONSTRAINT "ConsumableWithMeasures_uNvhGXqxq9mu_fkey" FOREIGN KEY ("consumable_name_with_measure_id") REFERENCES "ConsumableNameWithMeasures"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ConsumableWithMeasures" ADD CONSTRAINT "ConsumableWithMeasures_xJ6UKDAKmd6m_fkey" FOREIGN KEY ("consumable_measure_unit_id") REFERENCES "ConsumableMeasureUnit"("id");--> statement-breakpoint
ALTER TABLE "Consumable" ADD CONSTRAINT "Consumable_consumable_category_id_ConsumableCategory_id_fkey" FOREIGN KEY ("consumable_category_id") REFERENCES "ConsumableCategory"("id");--> statement-breakpoint
ALTER TABLE "Consumable" ADD CONSTRAINT "Consumable_data_source_id_DataSource_id_fkey" FOREIGN KEY ("data_source_id") REFERENCES "DataSource"("id");--> statement-breakpoint
ALTER TABLE "ConsumableNutrient" ADD CONSTRAINT "ConsumableNutrient_consumable_id_Consumable_id_fkey" FOREIGN KEY ("consumable_id") REFERENCES "Consumable"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ConsumableNutrient" ADD CONSTRAINT "ConsumableNutrient_nutrient_id_Nutrient_id_fkey" FOREIGN KEY ("nutrient_id") REFERENCES "Nutrient"("id");