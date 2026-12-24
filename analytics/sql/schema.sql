-- PostgreSQL analytics table for the labelled crop recommendation dataset.
-- This is a separate analytics store; the application continues to use MongoDB.

CREATE TABLE IF NOT EXISTS crop_recommendation_samples (
    sample_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nitrogen NUMERIC(12, 6) NOT NULL CHECK (nitrogen >= 0),
    phosphorus NUMERIC(12, 6) NOT NULL CHECK (phosphorus >= 0),
    potassium NUMERIC(12, 6) NOT NULL CHECK (potassium >= 0),
    temperature_c NUMERIC(12, 6) NOT NULL,
    humidity_pct NUMERIC(12, 6) NOT NULL CHECK (humidity_pct BETWEEN 0 AND 100),
    soil_ph NUMERIC(12, 6) NOT NULL CHECK (soil_ph BETWEEN 0 AND 14),
    rainfall_mm NUMERIC(12, 6) NOT NULL CHECK (rainfall_mm >= 0),
    recommended_crop VARCHAR(80) NOT NULL,
    dataset_source VARCHAR(255) NOT NULL
        DEFAULT 'ml-service/Crop_recommendation.csv',
    ingested_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_crop_samples_crop
    ON crop_recommendation_samples (recommended_crop);

CREATE INDEX IF NOT EXISTS idx_crop_samples_temperature
    ON crop_recommendation_samples (temperature_c);

CREATE INDEX IF NOT EXISTS idx_crop_samples_rainfall
    ON crop_recommendation_samples (rainfall_mm);
