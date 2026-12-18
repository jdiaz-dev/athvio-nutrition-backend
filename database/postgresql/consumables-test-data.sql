-- Test data for the consumables model (20 consumables).
-- Sources: Tablas peruanas de composición de alimentos (TPCA, Pedro Sanga 2026 xlsx) and
--          TAFERA, "Tabla de valor nutricional de alimentos según unidad de consumo y porcentaje de parte comestible".
-- Values are copied from the sources. Run once, on empty tables, after the consumables migration.

BEGIN;

-- Categories ------------------------------------------------------------------------------------------
INSERT INTO "ConsumableCategory" ("name") VALUES
  ('Cereales y derivados'),
  ('Verduras, hortalizas y derivados'),
  ('Frutas y derivados'),
  ('Grasas, aceites y oleaginosas'),
  ('Pescados y mariscos'),
  ('Carnes y derivados'),
  ('Leche y derivados'),
  ('Bebidas (alcohólicas y analcohólicas)'),
  ('Huevos y derivados'),
  ('Productos azucarados'),
  ('Misceláneos'),
  ('Alimentos infantiles'),
  ('Leguminosas y derivados'),
  ('Tubérculos, raíces y derivados');
INSERT INTO "ConsumableCategory" ("name", "parent_id")
SELECT 'Hierbas aromáticas y medicinales', id FROM "ConsumableCategory" WHERE "name" = 'Verduras, hortalizas y derivados';

-- Data sources ----------------------------------------------------------------------------------------
INSERT INTO "DataSource" ("code", "name", "country", "edition", "publication_year", "publisher") VALUES
  ('PE_TPCA_2025', 'Tablas peruanas de composición de alimentos', 'PE', '2025 (Pedro Sanga)', 2025, 'CENAN / Instituto Nacional de Salud'),
  ('PE_TAFERA', 'Tablas auxiliares para la formulación y evaluación de regímenes alimentarios', 'PE', NULL, 2014, 'CENAN / Instituto Nacional de Salud');

-- Source categories (TPCA letters, TAFERA group numbers) -------------------------------------------------
INSERT INTO "SourceCategory" ("data_source_id", "code", "name", "consumable_category_id")
SELECT ds.id, v.code, v.name, cc.id
FROM (VALUES
  ('PE_TPCA_2025', 'A', 'Cereales y derivados', 'Cereales y derivados'),
  ('PE_TPCA_2025', 'B', 'Verduras, hortalizas y derivados', 'Verduras, hortalizas y derivados'),
  ('PE_TPCA_2025', 'C', 'Frutas y derivados', 'Frutas y derivados'),
  ('PE_TPCA_2025', 'D', 'Grasas, aceites y oleaginosas', 'Grasas, aceites y oleaginosas'),
  ('PE_TPCA_2025', 'E', 'Pescados y mariscos', 'Pescados y mariscos'),
  ('PE_TPCA_2025', 'F', 'Carnes y derivados', 'Carnes y derivados'),
  ('PE_TPCA_2025', 'G', 'Leche y derivados', 'Leche y derivados'),
  ('PE_TPCA_2025', 'H', 'Bebidas (alcohólicas y analcohólicas)', 'Bebidas (alcohólicas y analcohólicas)'),
  ('PE_TPCA_2025', 'J', 'Huevos y derivados', 'Huevos y derivados'),
  ('PE_TPCA_2025', 'K', 'Productos azucarados', 'Productos azucarados'),
  ('PE_TPCA_2025', 'L', 'Misceláneos', 'Misceláneos'),
  ('PE_TPCA_2025', 'Q', 'Alimentos infantiles', 'Alimentos infantiles'),
  ('PE_TPCA_2025', 'T', 'Leguminosas y derivados', 'Leguminosas y derivados'),
  ('PE_TPCA_2025', 'U', 'Tubérculos, raíces y derivados', 'Tubérculos, raíces y derivados'),
  ('PE_TAFERA', '1', 'Cereales y derivados', 'Cereales y derivados'),
  ('PE_TAFERA', '2', 'Verduras, hortalizas y derivados', 'Verduras, hortalizas y derivados'),
  ('PE_TAFERA', '3', 'Frutas y derivados', 'Frutas y derivados'),
  ('PE_TAFERA', '4', 'Grasas, aceites y oleaginosas', 'Grasas, aceites y oleaginosas'),
  ('PE_TAFERA', '5', 'Pescados y mariscos', 'Pescados y mariscos'),
  ('PE_TAFERA', '6', 'Carnes y derivados', 'Carnes y derivados'),
  ('PE_TAFERA', '7', 'Lácteos y derivados', 'Leche y derivados'),
  ('PE_TAFERA', '8', 'Huevos y derivados', 'Huevos y derivados'),
  ('PE_TAFERA', '9', 'Productos azucarados', 'Productos azucarados'),
  ('PE_TAFERA', '10', 'Misceláneas', 'Misceláneos'),
  ('PE_TAFERA', '11', 'Leguminosas y derivados', 'Leguminosas y derivados'),
  ('PE_TAFERA', '12', 'Tubérculos, raíces y derivados', 'Tubérculos, raíces y derivados')
) AS v(source_code, code, name, category)
JOIN "DataSource" ds ON ds."code" = v.source_code
JOIN "ConsumableCategory" cc ON cc."name" = v.category;

-- Nutrient catalog (INFOODS tagnames) -------------------------------------------------------------------
INSERT INTO "Nutrient" ("infoods_tag", "name", "unit", "display_order") VALUES
  ('ENERC', 'Energía', 'kcal', 1),
  ('ENERC', 'Energía', 'kJ', 2),
  ('WATER', 'Agua', 'g', 3),
  ('PROCNT', 'Proteínas', 'g', 4),
  ('FAT', 'Grasa total', 'g', 5),
  ('CHOCDF', 'Carbohidratos totales', 'g', 6),
  ('CHOAVL', 'Carbohidratos disponibles', 'g', 7),
  ('FIBTG', 'Fibra dietaria', 'g', 8),
  ('ASH', 'Cenizas', 'g', 9),
  ('CA', 'Calcio', 'mg', 10),
  ('P', 'Fósforo', 'mg', 11),
  ('ZN', 'Zinc', 'mg', 12),
  ('FE', 'Hierro', 'mg', 13),
  ('NA', 'Sodio', 'mg', 14),
  ('K', 'Potasio', 'mg', 15),
  ('CARTBQ', 'β-caroteno equivalentes totales', 'µg', 16),
  ('VITA', 'Vitamina A equivalentes totales', 'µg', 17),
  ('THIA', 'Tiamina', 'mg', 18),
  ('RIBF', 'Riboflavina', 'mg', 19),
  ('NIA', 'Niacina', 'mg', 20),
  ('VITC', 'Vitamina C', 'mg', 21),
  ('FOLAC', 'Ácido fólico', 'µg', 22);

-- Consumables + their TPCA entry ----------------------------------------------------------------------
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Kiwicha', 'Amaranthus caudatus', id FROM "ConsumableCategory" WHERE "name" = 'Cereales y derivados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'A-1', 'Kiwicha, achita o achis o amaranto'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'A';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'amaranto', 'es' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'A-1';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'amaranth', 'en' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'A-1';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Arroz blanco cocido', 'Oryza sativa', id FROM "ConsumableCategory" WHERE "name" = 'Cereales y derivados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'A-2', 'Arroz pilado o pulido cocido'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'A';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'rice, white, cooked', 'en' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'A-2';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Arroz blanco', 'Oryza sativa', id FROM "ConsumableCategory" WHERE "name" = 'Cereales y derivados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'A-3', 'Arroz blanco corriente'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'A';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'rice, white', 'en' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'A-3';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'PLANT', 'Huacatay', 'Tagetes minuta', id FROM "ConsumableCategory" WHERE "name" = 'Hierbas aromáticas y medicinales'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'B-48', 'Huacatay sin tallo'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'B';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'black mint', 'en' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'B-48';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'PLANT', 'Muña seca', 'Minthostachys mollis', id FROM "ConsumableCategory" WHERE "name" = 'Hierbas aromáticas y medicinales'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'B-59', 'Muña, seca'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'B';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'PLANT', 'Paico', 'Dysphania ambrosioides', id FROM "ConsumableCategory" WHERE "name" = 'Hierbas aromáticas y medicinales'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'B-65', 'Paico'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'B';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'epazote', 'es-MX' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'B-65';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'wormseed', 'en' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'B-65';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'PLANT', 'Ruda', 'Ruta graveolens', id FROM "ConsumableCategory" WHERE "name" = 'Hierbas aromáticas y medicinales'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'B-77', 'Ruda'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'B';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'rue', 'en' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'B-77';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Palta fuerte', 'Persea americana', id FROM "ConsumableCategory" WHERE "name" = 'Frutas y derivados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'C-131', 'Palta "fuerte"'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'C';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'aguacate', 'es-MX' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'C-131';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'avocado', 'en' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'C-131';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Plátano de isla', NULL, id FROM "ConsumableCategory" WHERE "name" = 'Frutas y derivados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'C-70', 'Plátano de isla'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'C';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Carne molida de res', NULL, id FROM "ConsumableCategory" WHERE "name" = 'Carnes y derivados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'F-89', 'Res, carne molida de, cruda'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'F';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'ground beef', 'en' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'F-89';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Infusión de hierba luisa con azúcar', NULL, id FROM "ConsumableCategory" WHERE "name" = 'Bebidas (alcohólicas y analcohólicas)'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'H-26', 'Infusión de hierba luisa, con azúcar'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'H';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Habas secas con cáscara', 'Vicia faba', id FROM "ConsumableCategory" WHERE "name" = 'Leguminosas y derivados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'T-48', 'Habas secas con cáscara cruda'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'T';
INSERT INTO "ConsumableAlias" ("consumable_id", "name", "locale")
SELECT e."consumable_id", 'fava beans, dried', 'en' FROM "ConsumableSourceEntry" e WHERE e."source_code" = 'T-48';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Papa cóctel con cáscara', 'Solanum tuberosum', id FROM "ConsumableCategory" WHERE "name" = 'Tubérculos, raíces y derivados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'U-82', 'Papa "cóctel", con cáscara, cruda'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'U';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Aceite compuesto (vegetal 70% pescado 30%)', NULL, id FROM "ConsumableCategory" WHERE "name" = 'Grasas, aceites y oleaginosas'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'D-1', 'Aceite compuesto (vegetal 70% pescado 30%)'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'D';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Almeja blanca', NULL, id FROM "ConsumableCategory" WHERE "name" = 'Pescados y mariscos'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'E-1', 'Almeja blanca'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'E';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Crema de leche, espesa', NULL, id FROM "ConsumableCategory" WHERE "name" = 'Leche y derivados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'G-1', 'Crema de leche, espesa'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'G';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Huevo de charapa', NULL, id FROM "ConsumableCategory" WHERE "name" = 'Huevos y derivados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'J-1', 'Huevo de charapa'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'J';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Azúcar granulada o refinada', NULL, id FROM "ConsumableCategory" WHERE "name" = 'Productos azucarados'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'K-1', 'Azúcar granulada o refinada'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'K';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Achiote seco', NULL, id FROM "ConsumableCategory" WHERE "name" = 'Misceláneos'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'L-1', 'Achiote seco'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'L';
WITH c AS (
  INSERT INTO "Consumable" ("kind", "name", "scientific_name", "consumable_category_id")
  SELECT 'FOOD', 'Al 110 maternizada', NULL, id FROM "ConsumableCategory" WHERE "name" = 'Alimentos infantiles'
  RETURNING id
)
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_code", "source_name")
SELECT c.id, ds.id, sc.id, 'Q-1', 'Al 110 maternizada'
FROM c
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = 'Q';

-- Nutrients per 100 g (TPCA). Values marked "•" in the source are not inserted.
INSERT INTO "ConsumableNutrient" ("consumable_source_entry_id", "nutrient_id", "value_per_100g")
SELECT e.id, n.id, v.value
FROM (VALUES
  ('A-1', 'ENERC', 'kcal', 351),
  ('A-1', 'ENERC', 'kJ', 1469),
  ('A-1', 'WATER', 'g', 9.2),
  ('A-1', 'PROCNT', 'g', 12.8),
  ('A-1', 'FAT', 'g', 6.6),
  ('A-1', 'CHOCDF', 'g', 69.1),
  ('A-1', 'CHOAVL', 'g', 59.8),
  ('A-1', 'FIBTG', 'g', 9.3),
  ('A-1', 'ASH', 'g', 2.3),
  ('A-1', 'CA', 'mg', 236),
  ('A-1', 'P', 'mg', 453),
  ('A-1', 'ZN', 'mg', 2.68),
  ('A-1', 'FE', 'mg', 7.32),
  ('A-1', 'CARTBQ', 'µg', 57),
  ('A-1', 'VITA', 'µg', 10),
  ('A-1', 'THIA', 'mg', 0.09),
  ('A-1', 'RIBF', 'mg', 0.18),
  ('A-1', 'NIA', 'mg', 1.58),
  ('A-1', 'VITC', 'mg', 1.30),
  ('A-2', 'ENERC', 'kcal', 115),
  ('A-2', 'ENERC', 'kJ', 480),
  ('A-2', 'WATER', 'g', 72.2),
  ('A-2', 'PROCNT', 'g', 2.4),
  ('A-2', 'FAT', 'g', 0.1),
  ('A-2', 'CHOCDF', 'g', 25.2),
  ('A-2', 'ASH', 'g', 0.1),
  ('A-2', 'CA', 'mg', 11),
  ('A-2', 'P', 'mg', 30),
  ('A-2', 'ZN', 'mg', 0.42),
  ('A-2', 'FE', 'mg', 0.30),
  ('A-2', 'NA', 'mg', 18),
  ('A-2', 'K', 'mg', 98),
  ('A-2', 'VITA', 'µg', 0),
  ('A-2', 'THIA', 'mg', 0.00),
  ('A-2', 'RIBF', 'mg', 0.00),
  ('A-2', 'NIA', 'mg', 0.24),
  ('A-2', 'VITC', 'mg', 0.00),
  ('A-3', 'ENERC', 'kcal', 358),
  ('A-3', 'ENERC', 'kJ', 1500),
  ('A-3', 'WATER', 'g', 13.4),
  ('A-3', 'PROCNT', 'g', 7.8),
  ('A-3', 'FAT', 'g', 0.7),
  ('A-3', 'CHOCDF', 'g', 77.6),
  ('A-3', 'ASH', 'g', 0.5),
  ('A-3', 'CA', 'mg', 6),
  ('A-3', 'P', 'mg', 134),
  ('A-3', 'ZN', 'mg', 1.51),
  ('A-3', 'FE', 'mg', 1.04),
  ('A-3', 'NA', 'mg', 19),
  ('A-3', 'K', 'mg', 148),
  ('A-3', 'CARTBQ', 'µg', 0),
  ('A-3', 'VITA', 'µg', 0),
  ('A-3', 'THIA', 'mg', 0.11),
  ('A-3', 'RIBF', 'mg', 0.04),
  ('A-3', 'NIA', 'mg', 2.19),
  ('A-3', 'VITC', 'mg', 0.90),
  ('B-48', 'ENERC', 'kcal', 50),
  ('B-48', 'ENERC', 'kJ', 211),
  ('B-48', 'WATER', 'g', 83.4),
  ('B-48', 'PROCNT', 'g', 5.0),
  ('B-48', 'FAT', 'g', 0.8),
  ('B-48', 'CHOCDF', 'g', 8.8),
  ('B-48', 'ASH', 'g', 2.0),
  ('B-48', 'CA', 'mg', 412),
  ('B-48', 'P', 'mg', 79),
  ('B-48', 'FE', 'mg', 8.70),
  ('B-48', 'VITA', 'µg', 426),
  ('B-48', 'THIA', 'mg', 0.06),
  ('B-48', 'RIBF', 'mg', 0.27),
  ('B-48', 'NIA', 'mg', 1.47),
  ('B-48', 'VITC', 'mg', 17.10),
  ('B-59', 'ENERC', 'kcal', 268),
  ('B-59', 'ENERC', 'kJ', 1121),
  ('B-59', 'WATER', 'g', 16.0),
  ('B-59', 'PROCNT', 'g', 3.2),
  ('B-59', 'FAT', 'g', 2.8),
  ('B-59', 'CHOCDF', 'g', 66.3),
  ('B-59', 'ASH', 'g', 11.7),
  ('B-59', 'CA', 'mg', 2237),
  ('B-59', 'P', 'mg', 269),
  ('B-59', 'FE', 'mg', 22.40),
  ('B-59', 'VITA', 'µg', 306),
  ('B-59', 'THIA', 'mg', 0.35),
  ('B-59', 'RIBF', 'mg', 1.81),
  ('B-59', 'NIA', 'mg', 6.85),
  ('B-59', 'VITC', 'mg', 0.00),
  ('B-65', 'ENERC', 'kcal', 41),
  ('B-65', 'ENERC', 'kJ', 170),
  ('B-65', 'WATER', 'g', 81.7),
  ('B-65', 'PROCNT', 'g', 5.0),
  ('B-65', 'FAT', 'g', 1.1),
  ('B-65', 'CHOCDF', 'g', 9.2),
  ('B-65', 'CHOAVL', 'g', 5.4),
  ('B-65', 'FIBTG', 'g', 3.8),
  ('B-65', 'ASH', 'g', 3.0),
  ('B-65', 'CA', 'mg', 459),
  ('B-65', 'P', 'mg', 65),
  ('B-65', 'ZN', 'mg', 1.10),
  ('B-65', 'FE', 'mg', 6.30),
  ('B-65', 'VITA', 'µg', 3),
  ('B-65', 'THIA', 'mg', 0.11),
  ('B-65', 'RIBF', 'mg', 0.42),
  ('B-65', 'NIA', 'mg', 1.12),
  ('B-65', 'VITC', 'mg', 34.70),
  ('B-77', 'ENERC', 'kcal', 82),
  ('B-77', 'ENERC', 'kJ', 343),
  ('B-77', 'WATER', 'g', 75.4),
  ('B-77', 'PROCNT', 'g', 4.1),
  ('B-77', 'FAT', 'g', 1.7),
  ('B-77', 'CHOCDF', 'g', 16.1),
  ('B-77', 'ASH', 'g', 2.7),
  ('B-77', 'CA', 'mg', 552),
  ('B-77', 'P', 'mg', 72),
  ('B-77', 'FE', 'mg', 7.70),
  ('B-77', 'VITA', 'µg', 879),
  ('B-77', 'RIBF', 'mg', 0.76),
  ('B-77', 'NIA', 'mg', 1.62),
  ('B-77', 'VITC', 'mg', 112.00),
  ('C-131', 'ENERC', 'kcal', 104),
  ('C-131', 'ENERC', 'kJ', 436),
  ('C-131', 'WATER', 'g', 69.7),
  ('C-131', 'PROCNT', 'g', 1.9),
  ('C-131', 'FAT', 'g', 8.9),
  ('C-131', 'CHOCDF', 'g', 17.1),
  ('C-131', 'CHOAVL', 'g', 6.5),
  ('C-131', 'FIBTG', 'g', 10.6),
  ('C-131', 'ASH', 'g', 2.4),
  ('C-131', 'CA', 'mg', 11),
  ('C-131', 'P', 'mg', 60),
  ('C-131', 'ZN', 'mg', 0.63),
  ('C-131', 'FE', 'mg', 0.49),
  ('C-131', 'NA', 'mg', 21),
  ('C-131', 'K', 'mg', 430),
  ('C-131', 'CARTBQ', 'µg', 75),
  ('C-131', 'VITA', 'µg', 13),
  ('C-131', 'THIA', 'mg', 0.07),
  ('C-131', 'RIBF', 'mg', 0.13),
  ('C-131', 'NIA', 'mg', 1.74),
  ('C-131', 'VITC', 'mg', 3.82),
  ('C-131', 'FOLAC', 'µg', 0),
  ('C-70', 'ENERC', 'kcal', 75),
  ('C-70', 'ENERC', 'kJ', 314),
  ('C-70', 'WATER', 'g', 74.2),
  ('C-70', 'PROCNT', 'g', 1.2),
  ('C-70', 'FAT', 'g', 0.1),
  ('C-70', 'CHOCDF', 'g', 21.6),
  ('C-70', 'CHOAVL', 'g', 19.5),
  ('C-70', 'FIBTG', 'g', 2.2),
  ('C-70', 'ASH', 'g', 2.9),
  ('C-70', 'CA', 'mg', 9),
  ('C-70', 'P', 'mg', 20),
  ('C-70', 'ZN', 'mg', 0.13),
  ('C-70', 'FE', 'mg', 0.30),
  ('C-70', 'NA', 'mg', 15),
  ('C-70', 'K', 'mg', 388),
  ('C-70', 'CARTBQ', 'µg', 427),
  ('C-70', 'VITA', 'µg', 71),
  ('C-70', 'THIA', 'mg', 0.07),
  ('C-70', 'RIBF', 'mg', 0.07),
  ('C-70', 'NIA', 'mg', 0.47),
  ('C-70', 'VITC', 'mg', 0.00),
  ('F-89', 'ENERC', 'kcal', 164),
  ('F-89', 'ENERC', 'kJ', 688),
  ('F-89', 'WATER', 'g', 69.8),
  ('F-89', 'PROCNT', 'g', 21.0),
  ('F-89', 'FAT', 'g', 8.3),
  ('F-89', 'CHOCDF', 'g', 0.0),
  ('F-89', 'ASH', 'g', 0.9),
  ('F-89', 'CA', 'mg', 13),
  ('F-89', 'P', 'mg', 160),
  ('F-89', 'ZN', 'mg', 3.99),
  ('F-89', 'FE', 'mg', 1.95),
  ('F-89', 'NA', 'mg', 165),
  ('F-89', 'K', 'mg', 271),
  ('F-89', 'VITA', 'µg', 0),
  ('F-89', 'THIA', 'mg', 0.09),
  ('F-89', 'RIBF', 'mg', 0.00),
  ('F-89', 'NIA', 'mg', 3.21),
  ('F-89', 'VITC', 'mg', 0.00),
  ('H-26', 'ENERC', 'kcal', 14),
  ('H-26', 'ENERC', 'kJ', 59),
  ('H-26', 'WATER', 'g', 96.4),
  ('H-26', 'PROCNT', 'g', 0.0),
  ('H-26', 'FAT', 'g', 0.0),
  ('H-26', 'CHOCDF', 'g', 3.5),
  ('H-26', 'CHOAVL', 'g', 3.5),
  ('H-26', 'FIBTG', 'g', 0.0),
  ('H-26', 'ASH', 'g', 0.0),
  ('H-26', 'FE', 'mg', 0.04),
  ('T-48', 'ENERC', 'kcal', 340),
  ('T-48', 'ENERC', 'kJ', 1423),
  ('T-48', 'WATER', 'g', 11.5),
  ('T-48', 'PROCNT', 'g', 23.8),
  ('T-48', 'FAT', 'g', 1.5),
  ('T-48', 'CHOCDF', 'g', 60.1),
  ('T-48', 'ASH', 'g', 3.1),
  ('T-48', 'CA', 'mg', 197),
  ('T-48', 'P', 'mg', 413),
  ('T-48', 'FE', 'mg', 13.00),
  ('T-48', 'NA', 'mg', 63),
  ('T-48', 'K', 'mg', 1079),
  ('T-48', 'THIA', 'mg', 0.39),
  ('T-48', 'RIBF', 'mg', 0.30),
  ('T-48', 'NIA', 'mg', 4.00),
  ('T-48', 'VITC', 'mg', 8.60),
  ('U-82', 'ENERC', 'kcal', 49),
  ('U-82', 'ENERC', 'kJ', 204),
  ('U-82', 'WATER', 'g', 82.8),
  ('U-82', 'PROCNT', 'g', 2.2),
  ('U-82', 'FAT', 'g', 0.0),
  ('U-82', 'CHOCDF', 'g', 14.0),
  ('U-82', 'CHOAVL', 'g', 10.6),
  ('U-82', 'FIBTG', 'g', 3.5),
  ('U-82', 'ASH', 'g', 1.0),
  ('U-82', 'CA', 'mg', 8),
  ('U-82', 'P', 'mg', 50),
  ('U-82', 'ZN', 'mg', 0.37),
  ('U-82', 'FE', 'mg', 1.09),
  ('U-82', 'NA', 'mg', 1),
  ('U-82', 'K', 'mg', 457),
  ('U-82', 'CARTBQ', 'µg', 0),
  ('U-82', 'VITA', 'µg', 0),
  ('U-82', 'THIA', 'mg', 0.06),
  ('U-82', 'RIBF', 'mg', 0.06),
  ('U-82', 'NIA', 'mg', 4.60),
  ('U-82', 'VITC', 'mg', 0.00),
  ('D-1', 'ENERC', 'kcal', 884),
  ('D-1', 'ENERC', 'kJ', 3699),
  ('D-1', 'WATER', 'g', 0.0),
  ('D-1', 'PROCNT', 'g', 0.0),
  ('D-1', 'FAT', 'g', 100.0),
  ('D-1', 'CHOCDF', 'g', 0.0),
  ('D-1', 'ASH', 'g', 0.0),
  ('D-1', 'CA', 'mg', 0),
  ('D-1', 'P', 'mg', 0),
  ('D-1', 'FE', 'mg', 0.00),
  ('D-1', 'VITA', 'µg', 0),
  ('D-1', 'THIA', 'mg', 0.00),
  ('D-1', 'RIBF', 'mg', 0.00),
  ('D-1', 'NIA', 'mg', 0.00),
  ('D-1', 'VITC', 'mg', 0.00),
  ('E-1', 'ENERC', 'kcal', 71),
  ('E-1', 'ENERC', 'kJ', 299),
  ('E-1', 'WATER', 'g', 82.4),
  ('E-1', 'PROCNT', 'g', 14.4),
  ('E-1', 'FAT', 'g', 1.1),
  ('E-1', 'CHOCDF', 'g', 0.0),
  ('E-1', 'ASH', 'g', 2.2),
  ('E-1', 'CA', 'mg', 50),
  ('E-1', 'P', 'mg', 221),
  ('E-1', 'ZN', 'mg', 1.37),
  ('E-1', 'FE', 'mg', 1.80),
  ('E-1', 'CARTBQ', 'µg', 0),
  ('E-1', 'VITA', 'µg', 90),
  ('E-1', 'THIA', 'mg', 0.01),
  ('E-1', 'RIBF', 'mg', 0.14),
  ('E-1', 'NIA', 'mg', 2.25),
  ('E-1', 'VITC', 'mg', 18.30),
  ('G-1', 'ENERC', 'kcal', 345),
  ('G-1', 'ENERC', 'kJ', 1443),
  ('G-1', 'WATER', 'g', 57.7),
  ('G-1', 'PROCNT', 'g', 2.1),
  ('G-1', 'FAT', 'g', 37.0),
  ('G-1', 'CHOCDF', 'g', 2.8),
  ('G-1', 'CHOAVL', 'g', 2.8),
  ('G-1', 'FIBTG', 'g', 0.0),
  ('G-1', 'ASH', 'g', 0.5),
  ('G-1', 'CA', 'mg', 65),
  ('G-1', 'P', 'mg', 62),
  ('G-1', 'ZN', 'mg', 0.23),
  ('G-1', 'FE', 'mg', 0.10),
  ('G-1', 'VITA', 'µg', 411),
  ('G-1', 'THIA', 'mg', 0.02),
  ('G-1', 'RIBF', 'mg', 0.11),
  ('G-1', 'NIA', 'mg', 0.04),
  ('G-1', 'VITC', 'mg', 0.60),
  ('J-1', 'ENERC', 'kcal', 222),
  ('J-1', 'ENERC', 'kJ', 929),
  ('J-1', 'WATER', 'g', 61.3),
  ('J-1', 'PROCNT', 'g', 16.3),
  ('J-1', 'FAT', 'g', 16.0),
  ('J-1', 'CHOCDF', 'g', 1.8),
  ('J-1', 'ASH', 'g', 4.6),
  ('J-1', 'CA', 'mg', 388),
  ('J-1', 'P', 'mg', 440),
  ('J-1', 'FE', 'mg', 2.20),
  ('J-1', 'THIA', 'mg', 0.02),
  ('J-1', 'RIBF', 'mg', 0.55),
  ('J-1', 'NIA', 'mg', 0.06),
  ('K-1', 'ENERC', 'kcal', 384),
  ('K-1', 'ENERC', 'kJ', 1619),
  ('K-1', 'WATER', 'g', 0.6),
  ('K-1', 'PROCNT', 'g', 0.0),
  ('K-1', 'FAT', 'g', 0.0),
  ('K-1', 'CHOCDF', 'g', 99.2),
  ('K-1', 'CHOAVL', 'g', 99.2),
  ('K-1', 'FIBTG', 'g', 0.0),
  ('K-1', 'ASH', 'g', 0.2),
  ('K-1', 'CA', 'mg', 1),
  ('K-1', 'P', 'mg', 0),
  ('K-1', 'ZN', 'mg', 0.00),
  ('K-1', 'FE', 'mg', 0.10),
  ('K-1', 'VITA', 'µg', 0),
  ('K-1', 'THIA', 'mg', 0.00),
  ('K-1', 'RIBF', 'mg', 0.00),
  ('K-1', 'NIA', 'mg', 0.00),
  ('K-1', 'VITC', 'mg', 0.00),
  ('L-1', 'ENERC', 'kcal', 388),
  ('L-1', 'ENERC', 'kJ', 1623),
  ('L-1', 'WATER', 'g', 3.1),
  ('L-1', 'PROCNT', 'g', 11.3),
  ('L-1', 'FAT', 'g', 5.3),
  ('L-1', 'CHOCDF', 'g', 74.9),
  ('L-1', 'ASH', 'g', 5.4),
  ('L-1', 'CA', 'mg', 11),
  ('L-1', 'P', 'mg', 13),
  ('L-1', 'FE', 'mg', 5.60),
  ('L-1', 'VITA', 'µg', 61),
  ('L-1', 'THIA', 'mg', 0.45),
  ('L-1', 'RIBF', 'mg', 0.16),
  ('L-1', 'NIA', 'mg', 1.97),
  ('L-1', 'VITC', 'mg', 0.00),
  ('Q-1', 'ENERC', 'kcal', 502),
  ('Q-1', 'ENERC', 'kJ', 2100),
  ('Q-1', 'WATER', 'g', 3.0),
  ('Q-1', 'PROCNT', 'g', 14.0),
  ('Q-1', 'FAT', 'g', 25.0),
  ('Q-1', 'CHOCDF', 'g', 55.3),
  ('Q-1', 'ASH', 'g', 2.7),
  ('Q-1', 'CA', 'mg', 450),
  ('Q-1', 'P', 'mg', 300),
  ('Q-1', 'FE', 'mg', 6.00),
  ('Q-1', 'VITA', 'µg', 360),
  ('Q-1', 'THIA', 'mg', 0.30),
  ('Q-1', 'RIBF', 'mg', 0.70),
  ('Q-1', 'NIA', 'mg', 3.70),
  ('Q-1', 'VITC', 'mg', 40.00)
) AS v(source_code, tag, unit, value)
JOIN "DataSource" ds ON ds."code" = 'PE_TPCA_2025'
JOIN "ConsumableSourceEntry" e ON e."data_source_id" = ds.id AND e."source_code" = v.source_code
JOIN "Nutrient" n ON n."infoods_tag" = v.tag AND n."unit" = v.unit;

-- TAFERA: entries for the two rice consumables, calculated from TPCA A-3 and A-2 ------------------------
INSERT INTO "ConsumableSourceEntry" ("consumable_id", "data_source_id", "source_category_id", "source_name", "based_on_entry_id")
SELECT base."consumable_id", ds.id, sc.id, v.name, base.id
FROM (VALUES ('Arroz blanco corriente', 'A-3'), ('Arroz blanco cocido', 'A-2')) AS v(name, based_on)
JOIN "DataSource" ds ON ds."code" = 'PE_TAFERA'
JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = '1'
JOIN "DataSource" tpca ON tpca."code" = 'PE_TPCA_2025'
JOIN "ConsumableSourceEntry" base ON base."data_source_id" = tpca.id AND base."source_code" = v.based_on;

INSERT INTO "ConsumableMeasure" ("consumable_source_entry_id", "code", "name", "gross_weight_g", "net_weight_g", "edible_portion_percent", "display_order")
SELECT e.id, v.code, v.name, NULL, v.net, 100, v.ord
FROM (VALUES
  ('Arroz blanco corriente', '1-1', 'Taza de acero al ras', 203.8, 1),
  ('Arroz blanco corriente', '1-2', 'Taza de acero llena', 240.5, 2),
  ('Arroz blanco corriente', '1-17', 'Porción pequeña', 60.0, 17),
  ('Arroz blanco cocido', '1-20', 'Taza loza al ras', 193.2, 20),
  ('Arroz blanco cocido', '1-28', 'Cucharada llena', 17.8, 28)
) AS v(entry_name, code, name, net, ord)
JOIN "DataSource" ds ON ds."code" = 'PE_TAFERA'
JOIN "ConsumableSourceEntry" e ON e."data_source_id" = ds.id AND e."source_name" = v.entry_name;

-- Values for the whole measure (net weight). Cells printed blank or "." are not inserted.
INSERT INTO "MeasureNutrient" ("consumable_measure_id", "nutrient_id", "value")
SELECT m.id, n.id, v.value
FROM (VALUES
  ('1-1', 'ENERC', 'kcal', 731),
  ('1-1', 'PROCNT', 'g', 15.9),
  ('1-1', 'FAT', 'g', 1.4),
  ('1-1', 'CHOAVL', 'g', 158.2),
  ('1-1', 'CA', 'mg', 12.2),
  ('1-1', 'ZN', 'mg', 3.1),
  ('1-1', 'FE', 'mg', 2.1),
  ('1-1', 'VITC', 'mg', 1.8),
  ('1-2', 'ENERC', 'kcal', 862),
  ('1-2', 'PROCNT', 'g', 18.8),
  ('1-2', 'FAT', 'g', 1.7),
  ('1-2', 'CHOAVL', 'g', 186.6),
  ('1-2', 'CA', 'mg', 14.4),
  ('1-2', 'ZN', 'mg', 3.6),
  ('1-2', 'FE', 'mg', 2.5),
  ('1-2', 'VITC', 'mg', 2.2),
  ('1-17', 'ENERC', 'kcal', 215),
  ('1-17', 'PROCNT', 'g', 4.7),
  ('1-17', 'FAT', 'g', 0.4),
  ('1-17', 'CHOAVL', 'g', 46.6),
  ('1-17', 'CA', 'mg', 3.6),
  ('1-17', 'ZN', 'mg', 0.9),
  ('1-17', 'FE', 'mg', 0.6),
  ('1-17', 'VITC', 'mg', 0.5),
  ('1-20', 'ENERC', 'kcal', 222),
  ('1-20', 'PROCNT', 'g', 4.6),
  ('1-20', 'FAT', 'g', 0.2),
  ('1-20', 'CHOAVL', 'g', 48.7),
  ('1-20', 'CA', 'mg', 21.3),
  ('1-20', 'ZN', 'mg', 0.8),
  ('1-20', 'FE', 'mg', 0.6),
  ('1-20', 'VITC', 'mg', 0.0),
  ('1-28', 'ENERC', 'kcal', 20),
  ('1-28', 'PROCNT', 'g', 0.4),
  ('1-28', 'FAT', 'g', 0.0),
  ('1-28', 'CHOAVL', 'g', 4.5),
  ('1-28', 'CA', 'mg', 2.0),
  ('1-28', 'ZN', 'mg', 0.1),
  ('1-28', 'FE', 'mg', 0.1),
  ('1-28', 'VITC', 'mg', 0.0)
) AS v(code, tag, unit, value)
JOIN "DataSource" ds ON ds."code" = 'PE_TAFERA'
JOIN "ConsumableSourceEntry" e ON e."data_source_id" = ds.id
JOIN "ConsumableMeasure" m ON m."consumable_source_entry_id" = e.id AND m."code" = v.code
JOIN "Nutrient" n ON n."infoods_tag" = v.tag AND n."unit" = v.unit;

-- TAFERA notes: '*' applies to the whole source, 'α' only to group 1 ------------------------------------
INSERT INTO "SourceNote" ("data_source_id", "source_category_id", "symbol", "description")
SELECT ds.id, NULL, '*', 'Medida casera y pesos extraídos de las "Tablas auxiliares para la formulación y evaluación de regímenes alimenticios", 1985.'
FROM "DataSource" ds WHERE ds."code" = 'PE_TAFERA'
UNION ALL
SELECT ds.id, sc.id, 'α', 'Calculado en base a los valores nutricionales del alimento "pan francés" (A-48) de las "Tablas peruanas de composición de alimentos", 2013 (CENAN/INS).'
FROM "DataSource" ds JOIN "SourceCategory" sc ON sc."data_source_id" = ds.id AND sc."code" = '1'
WHERE ds."code" = 'PE_TAFERA';

INSERT INTO "MeasureNote" ("consumable_measure_id", "source_note_id", "applies_to")
SELECT m.id, sn.id, 'MEASURE'
FROM "DataSource" ds
JOIN "ConsumableSourceEntry" e ON e."data_source_id" = ds.id
JOIN "ConsumableMeasure" m ON m."consumable_source_entry_id" = e.id AND m."code" = '1-17'
JOIN "SourceNote" sn ON sn."data_source_id" = ds.id AND sn."symbol" = '*'
WHERE ds."code" = 'PE_TAFERA';

COMMIT;
