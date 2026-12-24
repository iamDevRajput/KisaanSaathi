"""Load the cleaned crop dataset into the PostgreSQL analytics table.

Set DATABASE_URL, run schema.sql once, then execute this file.
Rows loaded by this script are tagged with a stable dataset_source so reruns
replace this dataset's previous snapshot instead of duplicating it.
"""

from __future__ import annotations

import os
from pathlib import Path
import sys

import pandas as pd
from sqlalchemy import create_engine, text
from sqlalchemy.exc import SQLAlchemyError

from analyze_dataset import DEFAULT_INPUT, clean_dataset, load_dataset


DATASET_SOURCE = "ml-service/Crop_recommendation.csv"


def main() -> int:
    database_url = os.getenv("DATABASE_URL")
    if not database_url:
        print(
            "DATABASE_URL is required. Example: "
            "postgresql+psycopg://user:password@localhost:5432/kisaansaathi_analytics",
            file=sys.stderr,
        )
        return 2

    input_path = Path(os.getenv("CROP_DATASET_PATH", str(DEFAULT_INPUT))).expanduser()
    try:
        raw = load_dataset(input_path)
        clean = clean_dataset(raw)

        if clean.empty:
            raise ValueError("No valid rows remain after data-quality filtering.")

        rows = clean.rename(
            columns={
                "N": "nitrogen",
                "P": "phosphorus",
                "K": "potassium",
                "temperature": "temperature_c",
                "humidity": "humidity_pct",
                "ph": "soil_ph",
                "rainfall": "rainfall_mm",
                "label": "recommended_crop",
            }
        )
        rows["dataset_source"] = DATASET_SOURCE
        rows = rows[
            [
                "nitrogen",
                "phosphorus",
                "potassium",
                "temperature_c",
                "humidity_pct",
                "soil_ph",
                "rainfall_mm",
                "recommended_crop",
                "dataset_source",
            ]
        ]

        engine = create_engine(database_url, pool_pre_ping=True)
        try:
            with engine.begin() as connection:
                # Replace only this source's previous snapshot, not other data.
                connection.execute(
                    text(
                        "DELETE FROM crop_recommendation_samples "
                        "WHERE dataset_source = :dataset_source"
                    ),
                    {"dataset_source": DATASET_SOURCE},
                )
                rows.to_sql(
                    "crop_recommendation_samples",
                    con=connection,
                    if_exists="append",
                    index=False,
                    chunksize=1000,
                    method="multi",
                )
        finally:
            engine.dispose()

        print(f"Extracted rows: {len(raw):,}")
        print(f"Loaded cleaned rows: {len(rows):,}")
        print(f"Skipped rows: {len(raw) - len(rows):,}")
        print("PostgreSQL table: crop_recommendation_samples")
        return 0

    except (FileNotFoundError, ValueError, pd.errors.ParserError, SQLAlchemyError) as exc:
        print(f"ETL load failed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
