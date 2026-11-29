CREATE TABLE "BmiForAgeReference" (
	"id" serial PRIMARY KEY,
	"gender" varchar(10) NOT NULL,
	"age_in_months" smallint NOT NULL,
	"l" numeric(8,5) NOT NULL,
	"m" numeric(8,5) NOT NULL,
	"s" numeric(8,5) NOT NULL,
	CONSTRAINT "bmi_for_age_reference_gender_month_uq" UNIQUE("gender","age_in_months")
);
--> statement-breakpoint
CREATE TABLE "BodyMassIndex" (
	"id" serial PRIMARY KEY,
	"population_group" varchar(30) NOT NULL,
	"source" varchar(120) NOT NULL,
	"min_age" smallint,
	"max_age" smallint,
	"gender" varchar(10),
	"is_pregnant" boolean DEFAULT false NOT NULL,
	"indicator" varchar(20) NOT NULL,
	"lower_bound" numeric(5,2),
	"lower_inclusive" boolean DEFAULT true NOT NULL,
	"upper_bound" numeric(5,2),
	"upper_inclusive" boolean DEFAULT false NOT NULL,
	"range_label" varchar(40) NOT NULL,
	"classification" varchar(40) NOT NULL,
	"weight_gain_min_kg" numeric(4,1),
	"weight_gain_max_kg" numeric(4,1),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "body_mass_index_lookup_idx" ON "BodyMassIndex" ("is_pregnant","min_age","max_age");