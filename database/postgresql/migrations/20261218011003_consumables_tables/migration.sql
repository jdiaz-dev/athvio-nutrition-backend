CREATE TYPE "consumable_kind" AS ENUM('FOOD', 'PLANT');--> statement-breakpoint
CREATE TABLE "ConsumableCategory" (
	"id" serial PRIMARY KEY,
	"name" varchar(120) NOT NULL CONSTRAINT "consumable_category_name_uq" UNIQUE,
	"parent_id" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ConsumableMeasure" (
	"id" serial PRIMARY KEY,
	"consumable_source_entry_id" integer NOT NULL,
	"code" varchar(20),
	"name" varchar(150) NOT NULL,
	"gross_weight_g" numeric(10,2),
	"net_weight_g" numeric(10,2),
	"edible_portion_percent" numeric(5,2),
	"display_order" smallint DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "consumable_measure_entry_code_uq" UNIQUE("consumable_source_entry_id","code")
);
--> statement-breakpoint
CREATE TABLE "MeasureNote" (
	"id" serial PRIMARY KEY,
	"consumable_measure_id" integer NOT NULL,
	"source_note_id" integer NOT NULL,
	"applies_to" varchar(30),
	CONSTRAINT "measure_note_measure_note_applies_uq" UNIQUE NULLS NOT DISTINCT("consumable_measure_id","source_note_id","applies_to")
);
--> statement-breakpoint
CREATE TABLE "MeasureNutrient" (
	"id" serial PRIMARY KEY,
	"consumable_measure_id" integer NOT NULL,
	"nutrient_id" integer NOT NULL,
	"value" numeric(12,4) NOT NULL,
	CONSTRAINT "measure_nutrient_measure_nutrient_uq" UNIQUE("consumable_measure_id","nutrient_id")
);
--> statement-breakpoint
CREATE TABLE "Consumable" (
	"id" serial PRIMARY KEY,
	"uuid" uuid DEFAULT uuidv7() NOT NULL CONSTRAINT "consumable_uuid_uq" UNIQUE,
	"kind" "consumable_kind" DEFAULT 'FOOD'::"consumable_kind" NOT NULL,
	"name" varchar(200) NOT NULL,
	"scientific_name" varchar(200),
	"consumable_category_id" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "ConsumableAlias" (
	"id" serial PRIMARY KEY,
	"consumable_id" integer NOT NULL,
	"name" varchar(200) NOT NULL,
	"locale" varchar(10) NOT NULL,
	CONSTRAINT "consumable_alias_consumable_name_locale_uq" UNIQUE("consumable_id","name","locale")
);
--> statement-breakpoint
CREATE TABLE "ConsumableNutrient" (
	"id" serial PRIMARY KEY,
	"consumable_source_entry_id" integer NOT NULL,
	"nutrient_id" integer NOT NULL,
	"value_per_100g" numeric(12,4) NOT NULL,
	CONSTRAINT "consumable_nutrient_entry_nutrient_uq" UNIQUE("consumable_source_entry_id","nutrient_id")
);
--> statement-breakpoint
CREATE TABLE "ConsumableSourceEntry" (
	"id" serial PRIMARY KEY,
	"uuid" uuid DEFAULT uuidv7() NOT NULL CONSTRAINT "consumable_source_entry_uuid_uq" UNIQUE,
	"consumable_id" integer NOT NULL,
	"data_source_id" integer NOT NULL,
	"source_category_id" integer,
	"source_code" varchar(20),
	"source_name" varchar(250) NOT NULL,
	"based_on_entry_id" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "consumable_source_entry_source_code_uq" UNIQUE("data_source_id","source_code")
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
CREATE TABLE "SourceCategory" (
	"id" serial PRIMARY KEY,
	"data_source_id" integer NOT NULL,
	"code" varchar(20),
	"name" varchar(150) NOT NULL,
	"consumable_category_id" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "source_category_source_name_uq" UNIQUE("data_source_id","name")
);
--> statement-breakpoint
CREATE TABLE "SourceNote" (
	"id" serial PRIMARY KEY,
	"data_source_id" integer NOT NULL,
	"source_category_id" integer,
	"symbol" varchar(10) NOT NULL,
	"description" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "source_note_source_category_symbol_uq" UNIQUE NULLS NOT DISTINCT("data_source_id","source_category_id","symbol")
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
CREATE INDEX "measure_note_source_note_id_idx" ON "MeasureNote" ("source_note_id");--> statement-breakpoint
CREATE INDEX "measure_nutrient_nutrient_id_idx" ON "MeasureNutrient" ("nutrient_id");--> statement-breakpoint
CREATE INDEX "consumable_consumable_category_id_idx" ON "Consumable" ("consumable_category_id");--> statement-breakpoint
CREATE INDEX "consumable_name_idx" ON "Consumable" ("name");--> statement-breakpoint
CREATE INDEX "consumable_alias_name_idx" ON "ConsumableAlias" ("name");--> statement-breakpoint
CREATE INDEX "consumable_nutrient_nutrient_id_idx" ON "ConsumableNutrient" ("nutrient_id");--> statement-breakpoint
CREATE INDEX "consumable_source_entry_consumable_id_idx" ON "ConsumableSourceEntry" ("consumable_id");--> statement-breakpoint
CREATE INDEX "consumable_source_entry_source_category_id_idx" ON "ConsumableSourceEntry" ("source_category_id");--> statement-breakpoint
CREATE INDEX "source_category_consumable_category_id_idx" ON "SourceCategory" ("consumable_category_id");--> statement-breakpoint
ALTER TABLE "ConsumableCategory" ADD CONSTRAINT "ConsumableCategory_parent_id_ConsumableCategory_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "ConsumableCategory"("id");--> statement-breakpoint
ALTER TABLE "ConsumableMeasure" ADD CONSTRAINT "ConsumableMeasure_WtvK9g5bsloF_fkey" FOREIGN KEY ("consumable_source_entry_id") REFERENCES "ConsumableSourceEntry"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "MeasureNote" ADD CONSTRAINT "MeasureNote_consumable_measure_id_ConsumableMeasure_id_fkey" FOREIGN KEY ("consumable_measure_id") REFERENCES "ConsumableMeasure"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "MeasureNote" ADD CONSTRAINT "MeasureNote_source_note_id_SourceNote_id_fkey" FOREIGN KEY ("source_note_id") REFERENCES "SourceNote"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "MeasureNutrient" ADD CONSTRAINT "MeasureNutrient_consumable_measure_id_ConsumableMeasure_id_fkey" FOREIGN KEY ("consumable_measure_id") REFERENCES "ConsumableMeasure"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "MeasureNutrient" ADD CONSTRAINT "MeasureNutrient_nutrient_id_Nutrient_id_fkey" FOREIGN KEY ("nutrient_id") REFERENCES "Nutrient"("id");--> statement-breakpoint
ALTER TABLE "Consumable" ADD CONSTRAINT "Consumable_consumable_category_id_ConsumableCategory_id_fkey" FOREIGN KEY ("consumable_category_id") REFERENCES "ConsumableCategory"("id");--> statement-breakpoint
ALTER TABLE "ConsumableAlias" ADD CONSTRAINT "ConsumableAlias_consumable_id_Consumable_id_fkey" FOREIGN KEY ("consumable_id") REFERENCES "Consumable"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ConsumableNutrient" ADD CONSTRAINT "ConsumableNutrient_6A0pftDg5Q6o_fkey" FOREIGN KEY ("consumable_source_entry_id") REFERENCES "ConsumableSourceEntry"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ConsumableNutrient" ADD CONSTRAINT "ConsumableNutrient_nutrient_id_Nutrient_id_fkey" FOREIGN KEY ("nutrient_id") REFERENCES "Nutrient"("id");--> statement-breakpoint
ALTER TABLE "ConsumableSourceEntry" ADD CONSTRAINT "ConsumableSourceEntry_consumable_id_Consumable_id_fkey" FOREIGN KEY ("consumable_id") REFERENCES "Consumable"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "ConsumableSourceEntry" ADD CONSTRAINT "ConsumableSourceEntry_data_source_id_DataSource_id_fkey" FOREIGN KEY ("data_source_id") REFERENCES "DataSource"("id");--> statement-breakpoint
ALTER TABLE "ConsumableSourceEntry" ADD CONSTRAINT "ConsumableSourceEntry_source_category_id_SourceCategory_id_fkey" FOREIGN KEY ("source_category_id") REFERENCES "SourceCategory"("id");--> statement-breakpoint
ALTER TABLE "ConsumableSourceEntry" ADD CONSTRAINT "ConsumableSourceEntry_6r8kIblVXxbO_fkey" FOREIGN KEY ("based_on_entry_id") REFERENCES "ConsumableSourceEntry"("id");--> statement-breakpoint
ALTER TABLE "SourceCategory" ADD CONSTRAINT "SourceCategory_data_source_id_DataSource_id_fkey" FOREIGN KEY ("data_source_id") REFERENCES "DataSource"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "SourceCategory" ADD CONSTRAINT "SourceCategory_lTG5Yxhv4zFe_fkey" FOREIGN KEY ("consumable_category_id") REFERENCES "ConsumableCategory"("id");--> statement-breakpoint
ALTER TABLE "SourceNote" ADD CONSTRAINT "SourceNote_data_source_id_DataSource_id_fkey" FOREIGN KEY ("data_source_id") REFERENCES "DataSource"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "SourceNote" ADD CONSTRAINT "SourceNote_source_category_id_SourceCategory_id_fkey" FOREIGN KEY ("source_category_id") REFERENCES "SourceCategory"("id") ON DELETE CASCADE;