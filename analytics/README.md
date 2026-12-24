# KisaanSaathi Analytics Extension

This folder adds a reproducible analytics workflow around the crop recommendation training dataset already used by the ML service.

## Scope and data caveat

The source file is `../ml-service/Crop_recommendation.csv`. It contains soil and climate features (`N`, `P`, `K`, temperature, humidity, pH and rainfall) and a crop label used by the crop-classification model.

**This is a model training dataset, not live farmer telemetry, actual farm outcomes, insurance data, or production recommendation logs.** Treat every chart and SQL result as an analysis of the dataset's labelled examples. Do not describe these results as measured farmer adoption, yield improvement, or operational business impact.

## What is included

- `python/analyze_dataset.py`: data-quality checks, cleaning, exploratory summaries and CSV exports using Pandas/NumPy.
- `python/load_to_postgres.py`: repeatable ETL script that cleans the source dataset and loads a tagged snapshot into PostgreSQL.
- `sql/schema.sql`: PostgreSQL table for loading the source dataset.
- `sql/analysis_queries.sql`: reusable SQL queries for dataset profiling, crop-label distribution and feature summaries.
- `powerbi/POWER_BI_DASHBOARD.md`: Power BI data model, suggested visuals and DAX measures. The guide can also inform a Tableau workbook.

## Run the Python analysis

From the repository root:

```bash
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\\Scripts\\activate
pip install -r analytics/python/requirements.txt
python analytics/python/analyze_dataset.py
```

Optional paths:

```bash
python analytics/python/analyze_dataset.py \
  --input ml-service/Crop_recommendation.csv \
  --output-dir analytics/outputs
```

The script writes the cleaned dataset, crop-level summary, data-quality report and numeric correlation matrix into `analytics/outputs/`.


## Load the cleaned dataset into PostgreSQL

After installing the analytics requirements and running `analytics/sql/schema.sql` once, set a database connection string and execute:

```bash
export DATABASE_URL="postgresql+psycopg://USER:PASSWORD@localhost:5432/kisaansaathi_analytics"
python analytics/python/load_to_postgres.py
```

Optional source override:

```bash
export CROP_DATASET_PATH="/absolute/path/to/Crop_recommendation.csv"
python analytics/python/load_to_postgres.py
```

The ETL script extracts the CSV, applies the same required-field / duplicate / basic-range cleaning rules, maps the source columns to the PostgreSQL schema, and loads the rows in a transaction. It replaces only rows tagged with the same `dataset_source`, so rerunning the script refreshes this dataset snapshot rather than duplicating it. It does not modify MongoDB or ingest live application events.

## Run the SQL analysis (PostgreSQL)

1. Create a database, for example `kisaansaathi_analytics`.
2. Run `analytics/sql/schema.sql` with `psql`.
3. Load the CSV using the `\\copy` example at the top of `analytics/sql/analysis_queries.sql` (replace the path with your local absolute path).
4. Run the remaining queries in that file.

## Build the Power BI report

Follow `powerbi/POWER_BI_DASHBOARD.md`. You can import the original CSV directly or connect Power BI to the PostgreSQL table after loading it.

## Suggested analytical questions

- How many labelled examples exist for each crop?
- Which crops have the highest average rainfall, humidity or temperature in this dataset?
- How do average N, P and K values differ across crop labels?
- Are any records missing, duplicated or outside the documented basic value ranges?

## Limitations

- The workflow analyses the repository's existing labelled dataset; it does not read live application events from MongoDB.
- The SQL schema is an analytics layer for PostgreSQL and does not replace the application's MongoDB database.
- Power BI / Tableau dashboard construction is a separate desktop step; this repository currently contains the dashboard specification and DAX measures, not a committed `.pbix` or `.twb` file.
- Correlations and averages describe associations in this dataset; they do not establish causation or agronomic recommendations.
