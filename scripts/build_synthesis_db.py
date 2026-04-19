#!/usr/bin/env python3
import json
import sqlite3
import sys
from pathlib import Path


def main() -> int:
    if len(sys.argv) != 4:
        print("Uso: build_synthesis_db.py <metrics.json> <analysis.json> <output.sqlite>", file=sys.stderr)
        return 1

    metrics_path = Path(sys.argv[1])
    analysis_path = Path(sys.argv[2])
    db_path = Path(sys.argv[3])

    metrics_doc = json.loads(metrics_path.read_text(encoding="utf-8"))
    analysis_doc = json.loads(analysis_path.read_text(encoding="utf-8"))

    db_path.parent.mkdir(parents=True, exist_ok=True)
    if db_path.exists():
      db_path.unlink()

    conn = sqlite3.connect(str(db_path))
    conn.execute("PRAGMA foreign_keys = ON")

    conn.executescript(
        """
        CREATE TABLE runs (
          run_id TEXT PRIMARY KEY,
          generated_at TEXT NOT NULL,
          database_path TEXT NOT NULL,
          dataset_count INTEGER NOT NULL,
          territory_count INTEGER NOT NULL,
          feature_count INTEGER NOT NULL,
          metric_count INTEGER NOT NULL
        );

        CREATE TABLE datasets (
          run_id TEXT NOT NULL,
          dataset_id TEXT NOT NULL,
          dataset_label TEXT NOT NULL,
          domain_id TEXT NOT NULL,
          domain_label TEXT NOT NULL,
          latest_period TEXT NOT NULL,
          territory_count INTEGER NOT NULL,
          feature_count INTEGER NOT NULL,
          metric_count INTEGER NOT NULL,
          PRIMARY KEY (run_id, dataset_id),
          FOREIGN KEY (run_id) REFERENCES runs(run_id)
        );

        CREATE TABLE features (
          run_id TEXT NOT NULL,
          feature_id TEXT NOT NULL,
          dataset_id TEXT NOT NULL,
          dataset_label TEXT NOT NULL,
          domain_id TEXT NOT NULL,
          domain_label TEXT NOT NULL,
          metric_key TEXT NOT NULL,
          metric_label TEXT NOT NULL,
          latest_period TEXT NOT NULL,
          digits INTEGER NOT NULL,
          signed INTEGER NOT NULL,
          coverage_count INTEGER NOT NULL,
          mean REAL NOT NULL,
          std REAL NOT NULL,
          PRIMARY KEY (run_id, feature_id),
          FOREIGN KEY (run_id, dataset_id) REFERENCES datasets(run_id, dataset_id)
        );

        CREATE TABLE metrics (
          run_id TEXT NOT NULL,
          dataset_id TEXT NOT NULL,
          dataset_label TEXT NOT NULL,
          domain_id TEXT NOT NULL,
          domain_label TEXT NOT NULL,
          metric_id TEXT NOT NULL,
          metric_key TEXT NOT NULL,
          metric_label TEXT NOT NULL,
          digits INTEGER NOT NULL,
          signed INTEGER NOT NULL,
          territory_id TEXT NOT NULL,
          territory_label TEXT NOT NULL,
          latest_period TEXT NOT NULL,
          value REAL NOT NULL,
          PRIMARY KEY (run_id, metric_id, territory_id),
          FOREIGN KEY (run_id, dataset_id) REFERENCES datasets(run_id, dataset_id)
        );

        CREATE TABLE ingestion_runs (
          run_id TEXT NOT NULL,
          dataset_id TEXT NOT NULL,
          dataset_label TEXT NOT NULL,
          domain_id TEXT NOT NULL,
          domain_label TEXT NOT NULL,
          status TEXT NOT NULL,
          latest_period TEXT NOT NULL,
          territory_count INTEGER NOT NULL,
          feature_count INTEGER NOT NULL,
          metric_count INTEGER NOT NULL,
          warning_count INTEGER NOT NULL,
          error_message TEXT,
          skip_reason TEXT,
          PRIMARY KEY (run_id, dataset_id),
          FOREIGN KEY (run_id) REFERENCES runs(run_id)
        );

        CREATE TABLE ingestion_warnings (
          run_id TEXT NOT NULL,
          dataset_id TEXT NOT NULL,
          warning_index INTEGER NOT NULL,
          warning_text TEXT NOT NULL,
          PRIMARY KEY (run_id, dataset_id, warning_index),
          FOREIGN KEY (run_id, dataset_id) REFERENCES ingestion_runs(run_id, dataset_id)
        );

        CREATE TABLE relations (
          run_id TEXT NOT NULL,
          relation_id TEXT NOT NULL,
          left_feature_id TEXT NOT NULL,
          right_feature_id TEXT NOT NULL,
          left_label TEXT NOT NULL,
          right_label TEXT NOT NULL,
          correlation REAL NOT NULL,
          direction TEXT NOT NULL,
          strength_label TEXT NOT NULL,
          sample_size INTEGER NOT NULL,
          PRIMARY KEY (run_id, relation_id),
          FOREIGN KEY (run_id) REFERENCES runs(run_id)
        );

        CREATE TABLE territory_profiles (
          run_id TEXT NOT NULL,
          territory_id TEXT NOT NULL,
          territory_label TEXT NOT NULL,
          anomaly_score REAL NOT NULL,
          axis1 REAL NOT NULL,
          axis2 REAL NOT NULL,
          quadrant TEXT NOT NULL,
          PRIMARY KEY (run_id, territory_id),
          FOREIGN KEY (run_id) REFERENCES runs(run_id)
        );

        CREATE TABLE domain_scores (
          run_id TEXT NOT NULL,
          territory_id TEXT NOT NULL,
          domain_id TEXT NOT NULL,
          domain_label TEXT NOT NULL,
          score REAL NOT NULL,
          PRIMARY KEY (run_id, territory_id, domain_id),
          FOREIGN KEY (run_id, territory_id) REFERENCES territory_profiles(run_id, territory_id)
        );

        CREATE TABLE project_warnings (
          run_id TEXT NOT NULL,
          warning_index INTEGER NOT NULL,
          warning_text TEXT NOT NULL,
          PRIMARY KEY (run_id, warning_index),
          FOREIGN KEY (run_id) REFERENCES runs(run_id)
        );

        CREATE INDEX idx_metrics_dataset ON metrics(run_id, dataset_id);
        CREATE INDEX idx_metrics_territory ON metrics(run_id, territory_id);
        CREATE INDEX idx_metrics_domain ON metrics(run_id, domain_id);
        CREATE INDEX idx_features_dataset ON features(run_id, dataset_id);
        CREATE INDEX idx_ingestion_status ON ingestion_runs(run_id, status);
        CREATE INDEX idx_relations_corr ON relations(run_id, correlation);
        CREATE INDEX idx_territory_profiles_anomaly ON territory_profiles(run_id, anomaly_score DESC);
        """
    )

    run_id = analysis_doc["runId"]
    coverage = analysis_doc["coverage"]

    conn.execute(
        """
        INSERT INTO runs (
          run_id, generated_at, database_path, dataset_count, territory_count, feature_count, metric_count
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        (
            run_id,
            analysis_doc["generatedAt"],
            analysis_doc["databasePath"],
            coverage["datasetCount"],
            coverage["territoryCount"],
            coverage["featureCount"],
            coverage["metricCount"],
        ),
    )

    conn.executemany(
        """
        INSERT INTO datasets (
          run_id, dataset_id, dataset_label, domain_id, domain_label, latest_period,
          territory_count, feature_count, metric_count
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        [
            (
                run_id,
                dataset["datasetId"],
                dataset["datasetLabel"],
                dataset["domainId"],
                dataset["domainLabel"],
                dataset["latestPeriod"],
                dataset["territoryCount"],
                dataset["featureCount"],
                dataset["metricCount"],
            )
            for dataset in metrics_doc["datasets"]
        ],
    )

    conn.executemany(
        """
        INSERT INTO features (
          run_id, feature_id, dataset_id, dataset_label, domain_id, domain_label,
          metric_key, metric_label, latest_period, digits, signed, coverage_count, mean, std
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        [
            (
                run_id,
                feature["featureId"],
                feature["datasetId"],
                feature["datasetLabel"],
                feature["domainId"],
                feature["domainLabel"],
                feature["metricKey"],
                feature["metricLabel"],
                feature["latestPeriod"],
                feature["digits"],
                1 if feature["signed"] else 0,
                feature["coverageCount"],
                feature["mean"],
                feature["std"],
            )
            for feature in analysis_doc["featureCatalog"]
        ],
    )

    conn.executemany(
        """
        INSERT INTO metrics (
          run_id, dataset_id, dataset_label, domain_id, domain_label, metric_id, metric_key,
          metric_label, digits, signed, territory_id, territory_label, latest_period, value
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        [
            (
                run_id,
                metric["datasetId"],
                metric["datasetLabel"],
                metric["domainId"],
                metric["domainLabel"],
                metric["metricId"],
                metric["metricKey"],
                metric["metricLabel"],
                metric["digits"],
                1 if metric["signed"] else 0,
                metric["territoryId"],
                metric["territoryLabel"],
                metric["latestPeriod"],
                metric["value"],
            )
            for metric in metrics_doc["metrics"]
        ],
    )

    conn.executemany(
        """
        INSERT INTO ingestion_runs (
          run_id, dataset_id, dataset_label, domain_id, domain_label, status, latest_period,
          territory_count, feature_count, metric_count, warning_count, error_message, skip_reason
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        [
            (
                run_id,
                entry["datasetId"],
                entry["datasetLabel"],
                entry["domainId"],
                entry["domainLabel"],
                entry["status"],
                entry["latestPeriod"],
                entry["territoryCount"],
                entry["featureCount"],
                entry["metricCount"],
                entry["warningCount"],
                entry["error"] or "",
                entry.get("skipReason") or "",
            )
            for entry in analysis_doc["ingestionReport"]
        ],
    )

    ingestion_warning_rows = []
    for entry in analysis_doc["ingestionReport"]:
        for warning_index, warning_text in enumerate(entry["warnings"]):
            ingestion_warning_rows.append(
                (
                    run_id,
                    entry["datasetId"],
                    warning_index,
                    warning_text,
                )
            )

    conn.executemany(
        """
        INSERT INTO ingestion_warnings (
          run_id, dataset_id, warning_index, warning_text
        ) VALUES (?, ?, ?, ?)
        """,
        ingestion_warning_rows,
    )

    conn.executemany(
        """
        INSERT INTO relations (
          run_id, relation_id, left_feature_id, right_feature_id, left_label, right_label,
          correlation, direction, strength_label, sample_size
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        [
            (
                run_id,
                relation["id"],
                relation["leftFeatureId"],
                relation["rightFeatureId"],
                relation["leftLabel"],
                relation["rightLabel"],
                relation["correlation"],
                relation["direction"],
                relation["strengthLabel"],
                relation["sampleSize"],
            )
            for relation in analysis_doc["relations"]
        ],
    )

    conn.executemany(
        """
        INSERT INTO territory_profiles (
          run_id, territory_id, territory_label, anomaly_score, axis1, axis2, quadrant
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
        """,
        [
            (
                run_id,
                territory["territoryId"],
                territory["label"],
                territory["anomalyScore"],
                territory["axis1"],
                territory["axis2"],
                territory["quadrant"],
            )
            for territory in analysis_doc["territoryProfiles"]
        ],
    )

    domain_rows = []
    for territory in analysis_doc["territoryProfiles"]:
        for domain in territory["domainScores"]:
            domain_rows.append(
                (
                    run_id,
                    territory["territoryId"],
                    domain["domainId"],
                    domain["domainLabel"],
                    domain["score"],
                )
            )

    conn.executemany(
        """
        INSERT INTO domain_scores (
          run_id, territory_id, domain_id, domain_label, score
        ) VALUES (?, ?, ?, ?, ?)
        """,
        domain_rows,
    )

    conn.executemany(
        """
        INSERT INTO project_warnings (
          run_id, warning_index, warning_text
        ) VALUES (?, ?, ?)
        """,
        [
            (
                run_id,
                warning_index,
                warning_text,
            )
            for warning_index, warning_text in enumerate(analysis_doc["warnings"])
        ],
    )

    conn.commit()
    conn.close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
