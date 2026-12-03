# StrokeGuard AI — Brain Stroke Risk Prediction System

StrokeGuard AI is a full-stack machine learning web application for preliminary brain stroke risk screening. It combines a scikit-learn / imbalanced-learn classification pipeline, **SHAP** model explainability, an interactive **React + Three.js** frontend, and **Google Gemini** AI-generated educational assessment summaries.

> **Medical Disclaimer:** This platform is designed for educational and preliminary screening purposes only. It is not a medical diagnosis and does not replace professional medical advice, diagnosis, or treatment.

---

## Project Structure

```text
ml_project_1/
├── file.ipynb                                  # EDA, model comparison, hyperparameter tuning & SHAP analysis notebook
├── venv/                                       # Python virtual environment
├── backend/
│   ├── .env                                    # Environment variables (GEMINI_API_KEY)
│   ├── app.py                                  # Flask REST API (/predict, /generate-report) + SHAP explainer
│   ├── training.py                             # Model training & evaluation script (LogisticRegression + SMOTE)
│   ├── stroke_prediction_model.joblib          # Serialized trained prediction pipeline
│   ├── healthcare-dataset-stroke-data.csv      # Stroke dataset (5,110 rows, 12 columns)
│   └── requirements.txt                        # Core Flask dependencies
└── frontend/
    ├── package.json                            # React 19 + Three.js / React Three Fiber dependencies
    ├── public/
    │   ├── brain.glb                           # 3D brain model for landing page visualization
    │   ├── brain.png                           # Brain illustration for assessment & results views
    │   └── index.html                          # CRA HTML template
    └── src/
        ├── App.js                              # Root application shell, landing page & view routing
        ├── App.css                             # Global & landing page styles
        ├── BrainModel.jsx                      # Rotating 3D brain canvas (@react-three/fiber & drei)
        └── pages/
            ├── Assessment.jsx                  # 10-feature patient risk assessment form
            ├── Assessment.css                  # Assessment workspace styles
            ├── Results.jsx                     # Prediction display, SHAP contributions & Gemini AI report
            └── Results.css                     # Results dashboard & print styles
```

---

## Key Features

- **Interactive Landing Page & 3D Brain Visualization:** Built with React, Three.js, `@react-three/fiber`, and `@react-three/drei` rendering `/brain.glb`.
- **Patient Risk Assessment Form:** Structured 4-section form capturing 10 demographic, medical, lifestyle, and clinical inputs:
  - **Personal Information:** `gender`, `age`
  - **Medical History:** `hypertension`, `heart_disease`, `ever_married`
  - **Lifestyle & Demographics:** `work_type`, `Residence_type`, `smoking_status`
  - **Clinical Measurements:** `avg_glucose_level` (mg/dL), `bmi` (kg/m²)
- **Machine Learning Prediction:** Classifies stroke risk (`0` = negative class, `1` = positive class) using an `imblearn` pipeline (`ColumnTransformer` with median imputation & one-hot encoding, `PowerTransformer(method='yeo-johnson')`, `SMOTE`, and `LogisticRegression`).
- **SHAP Feature Explainability:** Computes per-prediction feature contributions via `shap.LinearExplainer`, aggregating one-hot encoded columns back to the original 10 input features and sorting by absolute impact.
- **AI-Generated Assessment Summary:** Optional educational report generated via Google Gemini (`gemini-3.5-flash-lite` through `google-genai`) with print/PDF export support (`window.print()`).

---

## Dataset & Model Exploration

- **Dataset:** [`backend/healthcare-dataset-stroke-data.csv`](backend/healthcare-dataset-stroke-data.csv)
  - **Rows:** 5,110 | **Columns:** 12 (`id`, 10 input features, `stroke` target)
  - **Class distribution:** `0` (no stroke): 4,861 | `1` (stroke): 249
- **Notebook ([`file.ipynb`](file.ipynb)):** Contains exploratory data analysis, mutual information and correlation checks, cross-validated comparisons across **Logistic Regression**, **Random Forest**, **Decision Tree**, **SVM**, and **XGBoost**, `GridSearchCV` tuning, and SHAP visualizations.
- **Training Script ([`backend/training.py`](backend/training.py)):** Evaluates the Logistic Regression + SMOTE pipeline with `RepeatedStratifiedKFold` (10 splits, 3 repeats, `roc_auc` scoring) and saves [`backend/stroke_prediction_model.joblib`](backend/stroke_prediction_model.joblib).

---

## Backend API (`backend/app.py`)

Runs with Flask + CORS on `http://127.0.0.1:5000` (bound to `0.0.0.0:5000`).

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/` | `GET` | Health check returning `"welcome to the stroke prediction API"` |
| `/predict` | `POST` | Runs the ML pipeline and SHAP explainer on submitted patient JSON; returns `{"stroke": 0\|1, "explanations": [{"feature": str, "contribution": float}, ...]}` |
| `/generate-report` | `POST` | Accepts `{"prediction": 0\|1, "formData": {...}}` and returns a 5-section Gemini educational report (`{"report": str}`) |

---

## Getting Started

### Prerequisites

- **Python** (3.10+ recommended)
- **Node.js & npm** (for the React frontend)
- A **Google Gemini API key** (required only for `/generate-report`)

### 1. Backend Setup

1. Activate the virtual environment (or create a new one):
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```
2. Install required Python packages:
   ```powershell
   pip install -r backend/requirements.txt
   pip install numpy shap python-dotenv google-genai scikit-learn imbalanced-learn matplotlib
   ```
   > **Note:** `backend/requirements.txt` currently lists `flask`, `pandas`, `joblib`, and `flask-cors`; the additional libraries above are imported by `backend/app.py` and `backend/training.py`.
3. Configure `backend/.env` with your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
4. **Important Path Note:** `backend/app.py` and `backend/training.py` currently reference `D:\ml_project_kanak\backend\...` for loading `stroke_prediction_model.joblib` and `healthcare-dataset-stroke-data.csv`. Update those paths to relative paths or your local workspace path (`d:\ml_project_1\backend\...`) before running if that directory does not exist on your machine.
5. Start the Flask server:
   ```powershell
   python backend/app.py
   ```

### 2. Frontend Setup

1. Navigate to the frontend directory and install dependencies:
   ```powershell
   cd frontend
   npm install
   ```
2. Start the development server:
   ```powershell
   npm start
   ```
3. Open [http://localhost:3000](http://localhost:3000) in your browser. Ensure the Flask backend is running on `http://127.0.0.1:5000`.
