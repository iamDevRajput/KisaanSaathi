-- Run schema.sql first, then load the source CSV.
-- Replace the file path below with the absolute path on your machine.
-- Execute this psql meta-command from a psql session:
--
-- \copy crop_recommendation_samples
--   (nitrogen, phosphorus, potassium, temperature_c, humidity_pct,
--    soil_ph, rainfall_mm, recommended_crop)
-- FROM '/absolute/path/to/KisaanSaathi/ml-service/Crop_recommendation.csv'
-- WITH (FORMAT csv, HEADER true);
--
-- Note: These queries describe labelled training examples, not live farm outcomes.

-- 1. Dataset-level KPI overview.
SELECT
    COUNT(*) AS total_samples,
    COUNT(DISTINCT recommended_crop) AS crop_categories,
    ROUND(AVG(temperature_c), 2) AS avg_temperature_c,
    ROUND(AVG(humidity_pct), 2) AS avg_humidity_pct,
    ROUND(AVG(soil_ph), 2) AS avg_soil_ph,
    ROUND(AVG(rainfall_mm), 2) AS avg_rainfall_mm
FROM crop_recommendation_samples;

-- 2. Distribution of labelled examples by crop.
SELECT
    recommended_crop,
    COUNT(*) AS sample_count,
    ROUND(
        100.0 * COUNT(*) / NULLIF(SUM(COUNT(*)) OVER (), 0),
        2
    ) AS sample_share_pct
FROM crop_recommendation_samples
GROUP BY recommended_crop
ORDER BY sample_count DESC, recommended_crop;

-- 3. Average soil and climate profile for each crop label.
SELECT
    recommended_crop,
    COUNT(*) AS sample_count,
    ROUND(AVG(nitrogen), 2) AS avg_nitrogen,
    ROUND(AVG(phosphorus), 2) AS avg_phosphorus,
    ROUND(AVG(potassium), 2) AS avg_potassium,
    ROUND(AVG(temperature_c), 2) AS avg_temperature_c,
    ROUND(AVG(humidity_pct), 2) AS avg_humidity_pct,
    ROUND(AVG(soil_ph), 2) AS avg_soil_ph,
    ROUND(AVG(rainfall_mm), 2) AS avg_rainfall_mm
FROM crop_recommendation_samples
GROUP BY recommended_crop
ORDER BY sample_count DESC;

-- 4. Rank crop labels by average rainfall in the dataset.
SELECT
    recommended_crop,
    ROUND(AVG(rainfall_mm), 2) AS avg_rainfall_mm,
    DENSE_RANK() OVER (ORDER BY AVG(rainfall_mm) DESC) AS rainfall_rank
FROM crop_recommendation_samples
GROUP BY recommended_crop
ORDER BY rainfall_rank, recommended_crop;

-- 5. Compare nutrient profiles across crop labels.
SELECT
    recommended_crop,
    ROUND(AVG(nitrogen), 2) AS avg_nitrogen,
    ROUND(AVG(phosphorus), 2) AS avg_phosphorus,
    ROUND(AVG(potassium), 2) AS avg_potassium,
    ROUND(MAX(nitrogen) - MIN(nitrogen), 2) AS nitrogen_range,
    ROUND(MAX(phosphorus) - MIN(phosphorus), 2) AS phosphorus_range,
    ROUND(MAX(potassium) - MIN(potassium), 2) AS potassium_range
FROM crop_recommendation_samples
GROUP BY recommended_crop
ORDER BY recommended_crop;

-- 6. Flag unusually high rainfall examples using the dataset-wide 95th percentile.
WITH rainfall_threshold AS (
    SELECT PERCENTILE_CONT(0.95)
           WITHIN GROUP (ORDER BY rainfall_mm) AS p95_rainfall
    FROM crop_recommendation_samples
)
SELECT
    s.recommended_crop,
    COUNT(*) AS high_rainfall_samples,
    ROUND(MAX(s.rainfall_mm), 2) AS max_rainfall_mm
FROM crop_recommendation_samples AS s
CROSS JOIN rainfall_threshold AS t
WHERE s.rainfall_mm >= t.p95_rainfall
GROUP BY s.recommended_crop
ORDER BY high_rainfall_samples DESC;
