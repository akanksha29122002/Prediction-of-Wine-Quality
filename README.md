# Prediction of Wine Quality

A deployed wine quality prediction app for Task 7. The app predicts a wine quality score from 11 chemical properties and estimates the probability that the wine is good quality.

## Live App

```text
https://akanksha29122002.github.io/Prediction-of-Wine-Quality/
```

## Project Contents

- `Wine_Quality.ipynb` keeps the original notebook from the referenced source project.
- `winequality-red.csv` keeps the original red wine dataset from the source repository.
- `datasets/winequality-white.csv` matches the task brief with `4898` observations and 11 independent variables.
- `scripts/train_model.py` trains browser-friendly NumPy models and exports them to `docs/model.js`.
- `docs/` contains the static web app deployed with GitHub Pages.

## Model

The exported app includes two models:

- Ridge regression for predicting the 0-10 quality score.
- Logistic regression for predicting whether quality is `7` or higher.

Current exported model performance:

- Regression RMSE: `0.7423`
- Regression MAE: `0.5656`
- Regression R2: `0.3023`
- Classification accuracy: `0.8069`
- Classification AUC: `0.7909`

## Train The Browser Model

```bash
pip install -r requirements.txt
python scripts/train_model.py
```

## Run Locally

Open `docs/index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000 --directory docs
```

Then visit:

```text
http://localhost:8000
```

## Source

Original reference repository:

```text
https://github.com/amberkakkar01/Prediction-of-Wine-Quality
```

White wine dataset source:

```text
https://archive.ics.uci.edu/ml/machine-learning-databases/wine-quality/winequality-white.csv
```
