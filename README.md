# StrokeGuard AI — Brain Stroke Risk Prediction System

StrokeGuard AI is a full-stack machine learning web application for preliminary brain stroke risk screening. It combines a scikit-learn / imbalanced-learn classification pipeline, **SHAP** model explainability, an interactive **React + Three.js** frontend, **Supabase** assessment history persistence, and **Google Gemini** AI-generated educational assessment summaries.

> **Medical Disclaimer:** This platform is designed for educational and preliminary screening purposes only. It is not a medical diagnosis and does not replace professional medical advice, diagnosis, or treatment. Model predictions may contain errors and should not be used for clinical decision-making. Always consult a qualified healthcare professional for proper medical evaluation and guidance.

---

## Project Structure

```text
ml_project_1/
├── .gitignore                                  # Root ignore rules (.env, venv/, node_modules/, build/, etc.)
├── README.md                                   # Project documentation
├── file.ipynb                                  # EDA, model comparison, hyperparameter tuning & SHAP analysis notebook
├── venv/                                       # Python virtual environment (ignored in Git)
├── backend/
│   ├── .env                                    # Environment variables (GEMINI_API_KEY, SUPABASE_URL, SUPABASE_SECRET_KEY)
│   ├── app.py                                  # Flask REST API (/predict, /save-assessment, /assessment-history, /generate-report)
│   ├── training.py                             # Model training & evaluation script (LogisticRegression + SMOTE)
│   ├── stroke_prediction_model.joblib          # Serialized trained prediction pipeline
│   ├── healthcare-dataset-stroke-data.csv      # Stroke dataset (5,110 rows, 12 columns)
│   └── requirements.txt                        # Python backend dependencies (including gunicorn & supabase)
└── frontend/
    ├── package.json                            # React 19 + Three.js / React Three Fiber dependencies
    ├── public/
    │   ├── brain.glb                           # 3D brain model for landing page visualization
    │   ├── brain.png                           # Brain illustration for assessment & results views
    │   └── index.html                          # CRA HTML template
    ├── build/                                  # Production build output (generated via npm run build)
    └── src/
        ├── App.js                              # Root application shell, landing page & view routing (home, assessment, history, results)
        ├── App.css                             # Global & landing page styles
        ├── BrainModel.jsx                      # Rotating 3D brain canvas (@react-three/fiber & drei)
        └── pages/
            ├── Assessment.jsx                  # 10-feature patient risk assessment form
            ├── Assessment.css                  # Assessment workspace styles
            ├── AssessmentHistory.jsx           # Saved assessment history view (/assessment-history)
            ├── AssessmentHistory.css           # Assessment history page styles
            ├── Results.jsx                     # Prediction display, SHAP contributions & Gemini AI report
            └── Results.css                     # Results dashboard & print styles
```

---

## Key Features

- **Interactive Landing Page & 3D Brain Visualization:** Built with React 19, Three.js, `@react-three/fiber`, and `@react-three/drei` rendering `/brain.glb`.
- **Patient Risk Assessment Form:** Structured 4-section form capturing 10 demographic, medical, lifestyle, and clinical inputs:
  - **Personal Information:** `gender`, `age`
  - **Medical History:** `hypertension`, `heart_disease`, `ever_married`
  - **Lifestyle & Demographics:** `work_type`, `Residence_type`, `smoking_status`
  - **Clinical Measurements:** `avg_glucose_level` (mg/dL), `bmi` (kg/m²)
- **Machine Learning Prediction:** Classifies stroke risk (`0` = negative class, `1` = positive class) using an `imblearn` pipeline (`ColumnTransformer` with median imputation & one-hot encoding, `PowerTransformer(method='yeo-johnson')`, `SMOTE`, and `LogisticRegression`).
- **SHAP Feature Explainability:** Computes per-prediction feature contributions via `shap.LinearExplainer`, aggregating one-hot encoded columns back to the original 10 input features and sorting by absolute impact.
- **Assessment History Persistence (Supabase):** Automatically saves each assessment (`patient_data`, `prediction`, `explanations`) to a Supabase `assessments` table and displays past records (`High Stroke Risk` / `Low Stroke Risk`, ID, and timestamp) on the **Assessment History** page.
- **AI-Generated Assessment Summary:** Generates an educational 5-section report via Google Gemini (`gemini-3.5-flash-lite` through `google-genai`) with browser print/PDF export (`window.print()`).
- - **Flask REST API:** for backend integration.

---

## Dataset & Model Exploration

- **Dataset:** [`backend/healthcare-dataset-stroke-data.csv`](backend/healthcare-dataset-stroke-data.csv)
  - **Rows:** 5,110 | **Columns:** 12 (`id`, 10 input features, `stroke` target)
  - **Class distribution:** `0` (no stroke): 4,861 | `1` (stroke): 249
- **Notebook ([`file.ipynb`](file.ipynb)):** Contains exploratory data analysis, mutual information and correlation checks, cross-validated comparisons across **Logistic Regression**, **Random Forest**, **Decision Tree**, **SVM**, and **XGBoost**, `GridSearchCV` tuning, and SHAP visualizations.
- **Training Script ([`backend/training.py`](backend/training.py)):** Evaluates the Logistic Regression + SMOTE pipeline with `RepeatedStratifiedKFold` (10 splits, 3 repeats, `roc_auc` scoring) and exports [`backend/stroke_prediction_model.joblib`](backend/stroke_prediction_model.joblib). *(Note: `training.py` still references `D:\ml_project_kanak\backend\healthcare-dataset-stroke-data.csv`; update that path if re-running training locally, and note that `matplotlib` is used for plotting.)*

---

## Backend API (`backend/app.py`)

Flask + CORS API using `Path(__file__).resolve().parent` to load the model and background dataset, deployed with `gunicorn` (e.g., `https://strokeguard-c44b.onrender.com`) and runnable locally on `http://127.0.0.1:5000` (`0.0.0.0:5000`).

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/` | `GET` | Health check returning `"welcome to the stroke prediction API"` |
| `/predict` | `POST` | Runs the ML pipeline and SHAP explainer on submitted patient JSON; returns `{"stroke": 0\|1, "explanations": [{"feature": str, "contribution": float}, ...]}` |
| `/save-assessment` | `POST` | Saves `{"patient_data": dict, "prediction": 0\|1, "explanations": list}` into the Supabase `assessments` table (`201`) |
| `/assessment-history` | `GET` | Fetches saved records (`id`, `prediction`, `created_at`) ordered newest-first from Supabase |
| `/generate-report` | `POST` | Accepts `{"prediction": 0\|1, "formData": {...}}` and returns a 5-section Gemini educational report (`{"report": str}`) |

---

## Getting Started

### Prerequisites

- **Python** (3.10+ recommended)
- **Node.js & npm** (for the React frontend)
- A **Google Gemini API key** (for `/generate-report`)
- A **Supabase** project with an `assessments` table (`id`, `patient_data`, `prediction`, `explanations`, `created_at`)

### 1. Backend Setup

1. Activate the virtual environment (or create a new one):
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```
2. Install required Python packages:
   ```powershell
   pip install -r backend/requirements.txt
   ```
3. Configure `backend/.env` with your credentials:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_SECRET_KEY=your_supabase_secret_key
   ```
4. Start the Flask server:
   ```powershell
   python backend/app.py
   ```
   *(For production deployment, `gunicorn` is included in `backend/requirements.txt`.)*

### 2. Frontend Setup

1. Navigate to the frontend directory and install dependencies:
   ```powershell
   cd frontend
   npm install
   ```
2. **API URL Configuration:** `src/App.js`, `src/pages/Results.jsx`, and `src/pages/AssessmentHistory.jsx` currently target the deployed Render backend (`https://strokeguard-c44b.onrender.com`). To test against your local Flask server instead, replace those base URLs with `http://127.0.0.1:5000`.
3. Start the development server (or build for production with `npm run build`):
   ```powershell
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.
