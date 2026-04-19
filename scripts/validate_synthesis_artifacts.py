#!/usr/bin/env python3
import json
import sqlite3
import sys
from pathlib import Path


def get_default_paths():
    root = Path(__file__).resolve().parent.parent
    return (
        root / "data" / "initial-fetch-metrics.json",
        root / "data" / "synthesis-analysis.json",
        root / "data" / "observatory.sqlite",
    )


def get_paths():
    if len(sys.argv) == 1:
        return get_default_paths()
    if len(sys.argv) == 4:
        return Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
    print(
        "Uso: validate_synthesis_artifacts.py [<metrics.json> <analysis.json> <output.sqlite>]",
        file=sys.stderr,
    )
    raise SystemExit(1)


def fetch_scalar(conn, query, params=()):
    row = conn.execute(query, params).fetchone()
    return row[0] if row else None


def assert_equal(errors, label, expected, observed):
    if expected != observed:
        errors.append(f"{label}: esperado={expected} observado={observed}")


def main() -> int:
    metrics_path, analysis_path, db_path = get_paths()

    for path in (metrics_path, analysis_path, db_path):
        if not path.exists():
            print(f"Falta artefacto requerido: {path}", file=sys.stderr)
            return 1

    metrics_doc = json.loads(metrics_path.read_text(encoding="utf-8"))
    analysis_doc = json.loads(analysis_path.read_text(encoding="utf-8"))

    conn = sqlite3.connect(str(db_path))
    errors = []

    run_id = analysis_doc["runId"]
    run_count = fetch_scalar(conn, "SELECT COUNT(*) FROM runs WHERE run_id = ?", (run_id,))
    assert_equal(errors, "runs.run_id", 1, run_count)

    runs_row = conn.execute(
        """
        SELECT dataset_count, territory_count, feature_count, metric_count
        FROM runs
        WHERE run_id = ?
        """,
        (run_id,),
    ).fetchone()

    if runs_row is None:
        errors.append(f"No existe la run {run_id} en SQLite.")
    else:
        coverage = analysis_doc["coverage"]
        assert_equal(errors, "runs.dataset_count", coverage["datasetCount"], runs_row[0])
        assert_equal(errors, "runs.territory_count", coverage["territoryCount"], runs_row[1])
        assert_equal(errors, "runs.feature_count", coverage["featureCount"], runs_row[2])
        assert_equal(errors, "runs.metric_count", coverage["metricCount"], runs_row[3])

    assert_equal(errors, "metrics.json.datasets", len(analysis_doc["datasetCatalog"]), len(metrics_doc["datasets"]))
    assert_equal(errors, "metrics.json.metrics", analysis_doc["coverage"]["metricCount"], len(metrics_doc["metrics"]))
    assert_equal(errors, "analysis.featureCatalog", analysis_doc["coverage"]["featureCount"], len(analysis_doc["featureCatalog"]))

    assert_equal(
        errors,
        "datasets table",
        len(analysis_doc["datasetCatalog"]),
        fetch_scalar(conn, "SELECT COUNT(*) FROM datasets WHERE run_id = ?", (run_id,)),
    )
    assert_equal(
        errors,
        "features table",
        len(analysis_doc["featureCatalog"]),
        fetch_scalar(conn, "SELECT COUNT(*) FROM features WHERE run_id = ?", (run_id,)),
    )
    assert_equal(
        errors,
        "metrics table",
        len(metrics_doc["metrics"]),
        fetch_scalar(conn, "SELECT COUNT(*) FROM metrics WHERE run_id = ?", (run_id,)),
    )
    assert_equal(
        errors,
        "relations table",
        len(analysis_doc["relations"]),
        fetch_scalar(conn, "SELECT COUNT(*) FROM relations WHERE run_id = ?", (run_id,)),
    )
    assert_equal(
        errors,
        "territory_profiles table",
        len(analysis_doc["territoryProfiles"]),
        fetch_scalar(conn, "SELECT COUNT(*) FROM territory_profiles WHERE run_id = ?", (run_id,)),
    )
    assert_equal(
        errors,
        "domain_scores table",
        sum(len(item["domainScores"]) for item in analysis_doc["territoryProfiles"]),
        fetch_scalar(conn, "SELECT COUNT(*) FROM domain_scores WHERE run_id = ?", (run_id,)),
    )
    assert_equal(
        errors,
        "ingestion_runs table",
        len(analysis_doc["ingestionReport"]),
        fetch_scalar(conn, "SELECT COUNT(*) FROM ingestion_runs WHERE run_id = ?", (run_id,)),
    )
    assert_equal(
        errors,
        "ingestion_warnings table",
        sum(len(item["warnings"]) for item in analysis_doc["ingestionReport"]),
        fetch_scalar(conn, "SELECT COUNT(*) FROM ingestion_warnings WHERE run_id = ?", (run_id,)),
    )
    assert_equal(
        errors,
        "project_warnings table",
        len(analysis_doc["warnings"]),
        fetch_scalar(conn, "SELECT COUNT(*) FROM project_warnings WHERE run_id = ?", (run_id,)),
    )

    distinct_territories = fetch_scalar(
        conn,
        "SELECT COUNT(*) FROM territory_profiles WHERE run_id = ?",
        (run_id,),
    )
    assert_equal(errors, "territory count real", analysis_doc["coverage"]["territoryCount"], distinct_territories)

    conn.close()

    if errors:
        print("Validación fallida:", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    print(
        "Validación correcta: "
        f"{analysis_doc['coverage']['datasetCount']} datasets, "
        f"{analysis_doc['coverage']['featureCount']} features, "
        f"{analysis_doc['coverage']['metricCount']} métricas, "
        f"{analysis_doc['coverage']['territoryCount']} territorios."
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
