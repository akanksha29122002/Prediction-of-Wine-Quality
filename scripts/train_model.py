from __future__ import annotations

import json
from pathlib import Path

import numpy as np
import pandas as pd


ROOT = Path(__file__).resolve().parents[1]
DATA_PATH = ROOT / "datasets" / "winequality-white.csv"
OUTPUT_PATH = ROOT / "docs" / "model.js"
RANDOM_SEED = 42
RIDGE_ALPHA = 2.5
LOGISTIC_LR = 0.08
LOGISTIC_ITERATIONS = 20000
LOGISTIC_L2 = 0.04

FEATURES = [
    "fixed acidity",
    "volatile acidity",
    "citric acid",
    "residual sugar",
    "chlorides",
    "free sulfur dioxide",
    "total sulfur dioxide",
    "density",
    "pH",
    "sulphates",
    "alcohol",
]
TARGET = "quality"


def train_test_split(row_count: int) -> tuple[np.ndarray, np.ndarray]:
    rng = np.random.default_rng(RANDOM_SEED)
    indices = rng.permutation(row_count)
    test_size = int(row_count * 0.2)
    return indices[test_size:], indices[:test_size]


def standardize(values: np.ndarray, means: np.ndarray, scales: np.ndarray) -> np.ndarray:
    return (values - means) / scales


def add_intercept(values: np.ndarray) -> np.ndarray:
    return np.column_stack([np.ones(len(values)), values])


def sigmoid(values: np.ndarray) -> np.ndarray:
    return 1 / (1 + np.exp(-np.clip(values, -35, 35)))


def train_ridge(x_train: np.ndarray, y_train: np.ndarray) -> np.ndarray:
    penalty = np.eye(x_train.shape[1]) * RIDGE_ALPHA
    penalty[0, 0] = 0
    return np.linalg.solve(x_train.T @ x_train + penalty, x_train.T @ y_train)


def train_logistic(x_train: np.ndarray, y_train: np.ndarray) -> np.ndarray:
    weights = np.zeros(x_train.shape[1])
    for _ in range(LOGISTIC_ITERATIONS):
        probabilities = sigmoid(x_train @ weights)
        gradient = (x_train.T @ (probabilities - y_train)) / len(y_train)
        gradient[1:] += LOGISTIC_L2 * weights[1:] / len(y_train)
        weights -= LOGISTIC_LR * gradient
    return weights


def regression_metrics(y_true: np.ndarray, y_pred: np.ndarray) -> dict[str, float]:
    residuals = y_true - y_pred
    rmse = float(np.sqrt(np.mean(residuals**2)))
    mae = float(np.mean(np.abs(residuals)))
    r2 = float(1 - np.sum(residuals**2) / np.sum((y_true - np.mean(y_true)) ** 2))
    return {"rmse": round(rmse, 4), "mae": round(mae, 4), "r2": round(r2, 4)}


def roc_auc_score(y_true: np.ndarray, scores: np.ndarray) -> float:
    order = np.argsort(scores)
    ranks = np.empty_like(order, dtype=float)
    ranks[order] = np.arange(1, len(scores) + 1)
    positives = int((y_true == 1).sum())
    negatives = int((y_true == 0).sum())
    positive_ranks = ranks[y_true == 1].sum()
    return float((positive_ranks - positives * (positives + 1) / 2) / (positives * negatives))


def classification_metrics(y_true: np.ndarray, probabilities: np.ndarray) -> dict[str, float]:
    labels = (probabilities >= 0.5).astype(float)
    return {
        "accuracy": round(float(np.mean(labels == y_true)), 4),
        "auc": round(roc_auc_score(y_true, probabilities), 4),
    }


def main() -> None:
    data = pd.read_csv(DATA_PATH, sep=";")
    train_indices, test_indices = train_test_split(len(data))
    train = data.iloc[train_indices]
    test = data.iloc[test_indices]

    x_train_raw = train[FEATURES].to_numpy(dtype=float)
    x_test_raw = test[FEATURES].to_numpy(dtype=float)
    means = x_train_raw.mean(axis=0)
    scales = x_train_raw.std(axis=0)
    scales[scales == 0] = 1

    x_train = add_intercept(standardize(x_train_raw, means, scales))
    x_test = add_intercept(standardize(x_test_raw, means, scales))

    y_regression = train[TARGET].to_numpy(dtype=float)
    ridge_weights = train_ridge(x_train, y_regression)
    quality_predictions = np.clip(x_test @ ridge_weights, 0, 10)

    y_classification = (train[TARGET].to_numpy(dtype=float) >= 7).astype(float)
    logistic_weights = train_logistic(x_train, y_classification)
    test_good_quality = (test[TARGET].to_numpy(dtype=float) >= 7).astype(float)
    good_probabilities = sigmoid(x_test @ logistic_weights)

    regression = regression_metrics(test[TARGET].to_numpy(dtype=float), quality_predictions)
    classification = classification_metrics(test_good_quality, good_probabilities)

    ranges = {
        feature: {
            "min": round(float(data[feature].min()), 4),
            "max": round(float(data[feature].max()), 4),
            "median": round(float(data[feature].median()), 4),
        }
        for feature in FEATURES
    }

    payload = {
        "dataset": "UCI white wine quality",
        "features": FEATURES,
        "target": TARGET,
        "goodQualityThreshold": 7,
        "qualityModel": {
            "intercept": round(float(ridge_weights[0]), 8),
            "coefficients": {
                feature: round(float(value), 8)
                for feature, value in zip(FEATURES, ridge_weights[1:])
            },
        },
        "goodQualityModel": {
            "intercept": round(float(logistic_weights[0]), 8),
            "coefficients": {
                feature: round(float(value), 8)
                for feature, value in zip(FEATURES, logistic_weights[1:])
            },
        },
        "means": {
            feature: round(float(value), 8)
            for feature, value in zip(FEATURES, means)
        },
        "scales": {
            feature: round(float(value), 8)
            for feature, value in zip(FEATURES, scales)
        },
        "ranges": ranges,
        "metrics": {
            "regression": regression,
            "classification": classification,
            "goodQualityRate": round(float((data[TARGET] >= 7).mean()), 4),
        },
        "summary": {
            "rows": int(len(data)),
            "trainRows": int(len(train)),
            "testRows": int(len(test)),
            "meanQuality": round(float(data[TARGET].mean()), 4),
            "medianQuality": round(float(data[TARGET].median()), 4),
            "minQuality": int(data[TARGET].min()),
            "maxQuality": int(data[TARGET].max()),
            "randomSeed": RANDOM_SEED,
        },
    }

    OUTPUT_PATH.parent.mkdir(exist_ok=True)
    OUTPUT_PATH.write_text(
        "window.WINE_QUALITY_MODEL = "
        + json.dumps(payload, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(json.dumps({"output": str(OUTPUT_PATH), "metrics": payload["metrics"]}, indent=2))


if __name__ == "__main__":
    main()
