# Power BI Dashboard Specification

This guide defines a dashboard that can be built from the existing crop recommendation dataset. It is a specification, not a committed Power BI `.pbix` file.

## 1. Data source

Use one of these options:

- **CSV import:** `ml-service/Crop_recommendation.csv` (quickest).
- **PostgreSQL:** load the CSV into `crop_recommendation_samples` using the SQL scripts, then connect Power BI to that table.

The dataset columns are:

| Source column | Meaning | Suggested display name |
|---|---|---|
| `N` | Nitrogen input value | Nitrogen |
| `P` | Phosphorus input value | Phosphorus |
| `K` | Potassium input value | Potassium |
| `temperature` | Temperature input | Temperature |
| `humidity` | Humidity input | Humidity |
| `ph` | Soil pH input | Soil pH |
| `rainfall` | Rainfall input | Rainfall |
| `label` | Crop class in the training data | Crop label |

Rename the imported table to `CropData` in Power BI, or adjust the DAX table name below to match your model.

## 2. Data model

For this dataset, start with a single fact-style table (`CropData`). It is sufficient for the supplied analysis and avoids introducing unnecessary relationships. Set the seven feature columns to Decimal Number and `label` to Text.

If you load the PostgreSQL table instead, map:
- `nitrogen` → `N`
- `phosphorus` → `P`
- `potassium` → `K`
- `temperature_c` → `temperature`
- `humidity_pct` → `humidity`
- `soil_ph` → `ph`
- `rainfall_mm` → `rainfall`
- `recommended_crop` → `label`

## 3. Core DAX measures

Create these measures in Power BI:

```dax
Total Samples = COUNTROWS(CropData)

Crop Categories = DISTINCTCOUNT(CropData[label])

Average Nitrogen = AVERAGE(CropData[N])

Average Phosphorus = AVERAGE(CropData[P])

Average Potassium = AVERAGE(CropData[K])

Average Temperature = AVERAGE(CropData[temperature])

Average Humidity = AVERAGE(CropData[humidity])

Average Soil pH = AVERAGE(CropData[ph])

Average Rainfall = AVERAGE(CropData[rainfall])

Samples per Crop = COUNTROWS(CropData)

Crop Sample Share =
DIVIDE(
    [Samples per Crop],
    CALCULATE([Total Samples], REMOVEFILTERS(CropData[label]))
)
```

Format `Crop Sample Share` as Percentage. These are descriptive dataset measures; they are not live usage or yield measures.

## 4. Report pages and visuals

### Page 1 — Dataset Overview
- KPI cards: Total Samples, Crop Categories, Average Temperature, Average Humidity, Average Rainfall.
- Clustered bar chart: Crop label by Samples per Crop.
- Donut chart: Crop label by Crop Sample Share.
- Slicers: Crop label.

### Page 2 — Soil & Climate Profile
- Matrix: Crop label as rows; Average Nitrogen, Average Phosphorus, Average Potassium, Average Soil pH, Average Temperature, Average Humidity and Average Rainfall as values.
- Scatter chart: Rainfall vs Humidity, legend by Crop label.
- Scatter chart: Temperature vs Soil pH, legend by Crop label.
- Slicer: Crop label.

### Page 3 — Data Quality
Import `analytics/outputs/data_quality_report.csv` after running the Python script.
- Table: metric and value.
- Cards: total rows, missing cells, duplicate rows.
- Add a note that the Python cleaning script excludes rows with missing required fields, duplicate rows, or values outside the basic validation ranges.

## 5. Interpretation notes

- The crop label is the target class in the training dataset. A higher count for a label means more labelled examples in this file, not that the crop is more popular or more profitable.
- Average soil and climate values are descriptive summaries, not agronomic thresholds or causal explanations.
- Do not present this dashboard as a live farmer activity dashboard unless an actual application-event data source and refresh pipeline are implemented.
- Tableau users can connect to the same CSV or PostgreSQL table and recreate the listed visuals; no Tableau workbook is included yet.
