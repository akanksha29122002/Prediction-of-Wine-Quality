window.WINE_QUALITY_MODEL = {
  "dataset": "UCI white wine quality",
  "features": [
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
    "alcohol"
  ],
  "target": "quality",
  "goodQualityThreshold": 7,
  "qualityModel": {
    "intercept": 5.86833376,
    "coefficients": {
      "fixed acidity": 0.02883543,
      "volatile acidity": -0.18781577,
      "citric acid": -0.00072058,
      "residual sugar": 0.37574289,
      "chlorides": -0.00368818,
      "free sulfur dioxide": 0.07214704,
      "total sulfur dioxide": -0.01686978,
      "density": -0.40237185,
      "pH": 0.08611507,
      "sulphates": 0.06783375,
      "alcohol": 0.25209785
    }
  },
  "goodQualityModel": {
    "intercept": -1.69304929,
    "coefficients": {
      "fixed acidity": 0.40247603,
      "volatile acidity": -0.42232235,
      "citric acid": -0.09655894,
      "residual sugar": 1.4031743,
      "chlorides": -0.1786323,
      "free sulfur dioxide": 0.18443271,
      "total sulfur dioxide": -0.05438758,
      "density": -1.85820798,
      "pH": 0.46401601,
      "sulphates": 0.24184887,
      "alcohol": 0.22511622
    }
  },
  "means": {
    "fixed acidity": 6.87051544,
    "volatile acidity": 0.27811304,
    "citric acid": 0.33539934,
    "residual sugar": 6.39649145,
    "chlorides": 0.04563435,
    "free sulfur dioxide": 35.16050013,
    "total sulfur dioxide": 138.46759377,
    "density": 0.99404468,
    "pH": 3.1883899,
    "sulphates": 0.48934677,
    "alcohol": 10.50796717
  },
  "scales": {
    "fixed acidity": 0.84213116,
    "volatile acidity": 0.10050526,
    "citric acid": 0.12243484,
    "residual sugar": 5.07020751,
    "chlorides": 0.0209596,
    "free sulfur dioxide": 16.55367791,
    "total sulfur dioxide": 42.56411007,
    "density": 0.00298586,
    "pH": 0.15190392,
    "sulphates": 0.11362806,
    "alcohol": 1.22515419
  },
  "ranges": {
    "fixed acidity": {
      "min": 3.8,
      "max": 14.2,
      "median": 6.8
    },
    "volatile acidity": {
      "min": 0.08,
      "max": 1.1,
      "median": 0.26
    },
    "citric acid": {
      "min": 0.0,
      "max": 1.66,
      "median": 0.32
    },
    "residual sugar": {
      "min": 0.6,
      "max": 65.8,
      "median": 5.2
    },
    "chlorides": {
      "min": 0.009,
      "max": 0.346,
      "median": 0.043
    },
    "free sulfur dioxide": {
      "min": 2.0,
      "max": 289.0,
      "median": 34.0
    },
    "total sulfur dioxide": {
      "min": 9.0,
      "max": 440.0,
      "median": 134.0
    },
    "density": {
      "min": 0.9871,
      "max": 1.039,
      "median": 0.9937
    },
    "pH": {
      "min": 2.72,
      "max": 3.82,
      "median": 3.18
    },
    "sulphates": {
      "min": 0.22,
      "max": 1.08,
      "median": 0.47
    },
    "alcohol": {
      "min": 8.0,
      "max": 14.2,
      "median": 10.4
    }
  },
  "metrics": {
    "regression": {
      "rmse": 0.7423,
      "mae": 0.5656,
      "r2": 0.3023
    },
    "classification": {
      "accuracy": 0.8069,
      "auc": 0.7909
    },
    "goodQualityRate": 0.2164
  },
  "summary": {
    "rows": 4898,
    "trainRows": 3919,
    "testRows": 979,
    "meanQuality": 5.8779,
    "medianQuality": 6.0,
    "minQuality": 3,
    "maxQuality": 9,
    "randomSeed": 42
  }
};
