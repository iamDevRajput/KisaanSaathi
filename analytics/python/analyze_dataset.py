"""Profile and summarize the KisaanSaathi crop recommendation dataset.

This script analyses the labelled training dataset shipped with the ML service.
It does not analyse live farmer activity or production outcomes.
"""

from __future__ import annotations

import argparse
from pathlib import Path
import sys

import numpy as np
import pandas as pd


REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_INPUT = REPO_ROOT / "ml-service" / "Crop_recommendation.csv"
DEFAULT_OUTPUT = REPO_ROOT / "analytics" / "outputs"

REQUIRED_COLUMNS = [
    "N",
    "P",
    "K",
    "temperature",
    "humidity",
    "ph",
    "rainfall",
    "label",
]
NUMERIC_COLUMNS = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Run data-quality checks and exploratory summaries."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=DEFAULT_INPUT,
        help="Path to Crop_recommendation.csv (default: repository dataset).",
    )
    parser.add_argument(
        "--output-dir",
        type=Path,
        default=DEFAULT_OUTPUT,
        help="Directory for generated CSV reports.",
    )
    return parser.parse_args()


def load_dataset(path: Path) -> pd.DataFrame:
    if not path.exists():
        raise FileNotFoundError(f"Input dataset not found: {path}")

    frame = pd.read_csv(path)
    missing_columns = sorted(set(REQUIRED_COLUMNS) - set(frame.columns))
    if missing_columns:
        raise ValueError(
            "Dataset is missing required columns: " + ", ".join(missing_columns)
        )

    frame = frame[REQUIRED_COLUMNS].copy()
    for column in NUMERIC_COLUMNS:
        frame[column] = pd.to_numeric(frame[column], errors="coerce")

    frame["label"] = frame["label"].astype("string").str.strip()
    frame["label"] = frame["label"].replace("", pd.NA)
    return frame


def build_quality_report(frame: pd.DataFrame) -> pd.DataFrame:
    invalid_npk = (frame[["N", "P", "K"]] < 0).any(axis=1)
    invalid_humidity = ~frame["humidity"].between(0, 100, inclusive="both")
    invalid_ph = ~frame["ph"].between(0, 14, inclusive="both")
    invalid_rainfall = frame["rainfall"] < 0

    metrics = {
        "total_rows": len(frame),
        "total_columns": len(frame.columns),
        "missing_cells_after_type_conversion": int(frame.isna().sum().sum()),
        "duplicate_rows": int(frame.duplicated().sum()),
        "rows_with_negative_npk": int(invalid_npk.fillna(False).sum()),
        "rows_with_humidity_outside_0_to_100": int(
            invalid_humidity.fillna(True).sum()
        ),
        "rows_with_ph_outside_0_to_14": int(invalid_ph.fillna(True).sum()),
        "rows_with_negative_rainfall": int(invalid_rainfall.fillna(False).sum()),
        "rows_with_blank_crop_label": int(frame["label"].isna().sum()),
    }
    return pd.DataFrame(
        [{"metric": key, "value": value} for key, value in metrics.items()]
    )


def clean_dataset(frame: pd.DataFrame) -> pd.DataFrame:
    clean = frame.dropna(subset=REQUIRED_COLUMNS).drop_duplicates().copy()

    valid_ranges = (
        (clean[["N", "P", "K"]] >= 0).all(axis=1)
        & clean["humidity"].between(0, 100, inclusive="both")
        & clean["ph"].between(0, 14, inclusive="both")
        & (clean["rainfall"] >= 0)
    )
    clean = clean.loc[valid_ranges].copy()
    return clean


def build_crop_summary(clean: pd.DataFrame) -> pd.DataFrame:
    if clean.empty:
        return pd.DataFrame(
            columns=[
                "label",
                "sample_count",
                "sample_share_pct",
                "avg_nitrogen",
                "avg_phosphorus",
                "avg_potassium",
                "avg_temperature",
                "avg_humidity",
                "avg_soil_ph",
                "avg_rainfall",
            ]
        )

    summary = (
        clean.groupby("label", as_index=False)
        .agg(
            sample_count=("label", "size"),
            avg_nitrogen=("N", "mean"),
            avg_phosphorus=("P", "mean"),
            avg_potassium=("K", "mean"),
            avg_temperature=("temperature", "mean"),
            avg_humidity=("humidity", "mean"),
            avg_soil_ph=("ph", "mean"),
            avg_rainfall=("rainfall", "mean"),
        )
    )
    summary["sample_share_pct"] = (
        summary["sample_count"] / len(clean) * 100
    ).round(2)
    return summary.sort_values("sample_count", ascending=False)


def main() -> int:
    args = parse_args()

    try:
        source = args.input.expanduser().resolve()
        output_dir = args.output_dir.expanduser().resolve()
        output_dir.mkdir(parents=True, exist_ok=True)

        raw = load_dataset(source)
        quality = build_quality_report(raw)
        clean = clean_dataset(raw)
        crop_summary = build_crop_summary(clean)

        quality.to_csv(output_dir / "data_quality_report.csv", index=False)
        clean.to_csv(output_dir / "cleaned_crop_dataset.csv", index=False)
        crop_summary.to_csv(output_dir / "crop_summary.csv", index=False)

        if not clean.empty:
            correlation = clean[NUMERIC_COLUMNS].corr(numeric_only=True).round(4)
        else:
            correlation = pd.DataFrame(columns=NUMERIC_COLUMNS)
        correlation.to_csv(output_dir / "correlation_matrix.csv")

        print(f"Source rows: {len(raw):,}")
        print(f"Clean rows:  {len(clean):,}")
        print(f"Removed rows: {len(raw) - len(clean):,}")
        print(f"Reports saved to: {output_dir}")
        return 0

    except (FileNotFoundError, ValueError, pd.errors.ParserError) as exc:
        print(f"Analysis failed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
