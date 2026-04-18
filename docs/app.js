const model = window.WINE_QUALITY_MODEL;

const labels = {
  "fixed acidity": "Fixed acidity",
  "volatile acidity": "Volatile acidity",
  "citric acid": "Citric acid",
  "residual sugar": "Residual sugar",
  chlorides: "Chlorides",
  "free sulfur dioxide": "Free sulfur dioxide",
  "total sulfur dioxide": "Total sulfur dioxide",
  density: "Density",
  pH: "pH",
  sulphates: "Sulphates",
  alcohol: "Alcohol",
};

const inputGrid = document.querySelector("#input-grid");
const form = document.querySelector("#prediction-form");
const resetButton = document.querySelector("#reset-form");
const qualityScore = document.querySelector("#quality-score");
const qualityLabel = document.querySelector("#quality-label");
const goodProbability = document.querySelector("#good-probability");
const aucScore = document.querySelector("#auc-score");
const errorText = document.querySelector("#error-text");
const datasetText = document.querySelector("#dataset-text");
const meanQuality = document.querySelector("#mean-quality");

const fields = {};

function sigmoid(value) {
  return 1 / (1 + Math.exp(-value));
}

function stepFor(feature) {
  if (feature === "density") {
    return 0.0001;
  }

  if (feature.includes("dioxide")) {
    return 1;
  }

  return 0.01;
}

function createInputs() {
  model.features.forEach((feature) => {
    const range = model.ranges[feature];
    const label = document.createElement("label");
    const input = document.createElement("input");

    input.name = feature;
    input.setAttribute("aria-label", labels[feature] || feature);
    input.type = "number";
    input.min = range.min;
    input.max = range.max;
    input.step = stepFor(feature);
    input.value = range.median;

    label.textContent = labels[feature] || feature;
    label.append(input);
    inputGrid.append(label);
    fields[feature] = input;
  });
}

function readScaledFeature(feature) {
  const value = Number(fields[feature].value || model.ranges[feature].median);
  return (value - model.means[feature]) / model.scales[feature];
}

function predictWith(modelPart) {
  let score = modelPart.intercept;
  model.features.forEach((feature) => {
    score += readScaledFeature(feature) * modelPart.coefficients[feature];
  });
  return score;
}

function labelForQuality(score) {
  if (score >= 7) {
    return "Good quality wine";
  }

  if (score >= 5.5) {
    return "Average quality wine";
  }

  return "Needs improvement";
}

function renderPrediction() {
  const rawQuality = predictWith(model.qualityModel);
  const clippedQuality = Math.max(0, Math.min(10, rawQuality));
  const probability = sigmoid(predictWith(model.goodQualityModel));

  qualityScore.textContent = clippedQuality.toFixed(1);
  qualityLabel.textContent = labelForQuality(clippedQuality);
  goodProbability.textContent = `${Math.round(probability * 100)}%`;
}

function renderStats() {
  aucScore.textContent = model.metrics.classification.auc.toFixed(3);
  errorText.textContent = `Mean absolute error: ${model.metrics.regression.mae.toFixed(2)} quality points.`;
  datasetText.textContent = `${model.summary.rows.toLocaleString()} observations, ${model.features.length} chemical inputs, quality score target.`;
  meanQuality.textContent = `Average quality: ${model.summary.meanQuality.toFixed(1)}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  renderPrediction();
});

resetButton.addEventListener("click", () => {
  model.features.forEach((feature) => {
    fields[feature].value = model.ranges[feature].median;
  });
  renderPrediction();
});

createInputs();
Object.values(fields).forEach((field) => {
  field.addEventListener("input", renderPrediction);
});
renderStats();
renderPrediction();
