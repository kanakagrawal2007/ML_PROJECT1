
# StrokeGuard AI - Backend Documentation

## 1. Overview
The backend of StrokeGuard AI is developed using Python and Flask. It handles patient data, stroke prediction, model explainability, assessment storage, and AI-generated reports.

## 2. Technologies Used
- Python
- Flask - Backend API framework
- Flask-CORS - Cross-Origin Resource Sharing
- Pandas and NumPy - Data processing
- Joblib - Loading the trained ML model
- SHAP - Model explainability
- Google Gemini API - AI-generated assessment reports
- Supabase - Assessment data storage

## 3. Backend Files

### app.py
Main Flask application responsible for handling API requests, processing patient information, generating predictions, and producing AI reports.

### training.py
Contains the machine learning model training implementation.

### stroke_prediction_model.joblib
Stores the trained stroke prediction model.

### healthcare-dataset-stroke-data.csv
Dataset used for stroke prediction and SHAP background analysis.

### requirements.txt
Contains the Python dependencies required to run the backend.

## 4. Machine Learning Integration
The backend loads the trained machine learning pipeline using Joblib. Patient information is processed before generating stroke predictions.

## 5. Model Explainability
SHAP is integrated to explain the contribution of input features to the model's prediction.

## 6. AI Report Generation
Google Gemini is integrated to generate educational assessment reports based on prediction results and patient information.

## 7. Database Integration
Supabase is used for storing and managing assessment history.

## 8. Running the Backend

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the required environment variables in the backend environment.

Run the Flask application:

```bash
python app.py
```

## 9. Important Note
The prediction is intended for educational purposes and should not be considered a medical diagnosis. Users should consult qualified healthcare professionals.
