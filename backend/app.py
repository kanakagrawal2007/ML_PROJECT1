from flask import Flask, request, jsonify
import pandas as pd
from joblib import load
from flask_cors import CORS
import shap
import numpy as np

import os
import json
from dotenv import load_dotenv
from google import genai
from supabase import create_client
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent

model=load(BASE_DIR / "stroke_prediction_model.joblib")

# SHAP explainer setup
background_data = pd.read_csv(
    BASE_DIR / "healthcare-dataset-stroke-data.csv"
)

background_data = background_data.drop(
    columns=['id', 'stroke']
)

background_data = background_data.sample(
    n=min(100, len(background_data)),
    random_state=42
)

transformed_background = model.named_steps['t'].transform(background_data)
transformed_background = model.named_steps['p'].transform(transformed_background)

explainer = shap.LinearExplainer(
    model.named_steps['m'],
    transformed_background
)

feature_names = model.named_steps['t'].get_feature_names_out()

def get_shap_explanations(input_data):
    transformed_data = model.named_steps['t'].transform(input_data)
    transformed_data = model.named_steps['p'].transform(transformed_data)

    shap_values = explainer.shap_values(transformed_data)

    if isinstance(shap_values, list):
        shap_values = shap_values[-1]

    shap_values = np.array(shap_values)

    if shap_values.ndim == 3:
        shap_values = shap_values[0, :, -1]
    else:
        shap_values = shap_values[0]

    explanations = {}

    for i, name in enumerate(feature_names):
        original_name = name.split('__')[-1]

        if original_name.startswith('gender_'):
            original_name = 'gender'
        elif original_name.startswith('ever_married_'):
            original_name = 'ever_married'
        elif original_name.startswith('work_type_'):
            original_name = 'work_type'
        elif original_name.startswith('Residence_type_'):
            original_name = 'Residence_type'
        elif original_name.startswith('smoking_status_'):
            original_name = 'smoking_status'

        explanations[original_name] = (
            explanations.get(original_name, 0) + float(shap_values[i])
        )

    result = [
        {
            "feature": key,
            "contribution": round(value, 4)
        }
        for key, value in explanations.items()
    ]

    result.sort(
        key=lambda x: abs(x["contribution"]),
        reverse=True
    )

    return result

app = Flask(__name__)

load_dotenv()

CORS(app)

# Supabase Database Connection
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SECRET_KEY = os.getenv("SUPABASE_SECRET_KEY")

supabase = create_client(
    SUPABASE_URL,
    SUPABASE_SECRET_KEY
)

@app.route('/predict',methods=['POST'])
def predict():
    try:
        data=request.json
        df=pd.DataFrame([data])
        prediction=model.predict(df)[0]
        explanations = get_shap_explanations(df)
        print(f"prediction :{prediction}")
        print(f"SHAP explanations: {explanations}")
        return jsonify({"stroke": int(prediction), "explanations": explanations}), 200
    except Exception as e:
        return jsonify({"error":str(e)}),500

@app.route('/save-assessment', methods=['POST'])
def save_assessment():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No assessment data received"}), 400

        patient_data = data.get("patient_data")
        prediction = data.get("prediction")
        explanations = data.get("explanations", [])

        if not isinstance(patient_data, dict):
            return jsonify({"error": "Invalid patient data"}), 400

        if prediction not in [0, 1]:
            return jsonify({"error": "Invalid prediction"}), 400

        record = {
            "patient_data": patient_data,
            "prediction": int(prediction),
            "explanations": explanations
        }

        response = supabase.table("assessments").insert(record).execute()

        return jsonify({
            "message": "Assessment saved successfully",
            "assessment": response.data
        }), 201

    except Exception as e:
        print("Save Assessment Error:", str(e))
        return jsonify({"error": "Unable to save assessment"}), 500

@app.route('/assessment-history', methods=['GET'])
def assessment_history():
    try:
        response = (
            supabase.table("assessments")
            .select("id,prediction,created_at")
            .order("created_at", desc=True)
            .execute()
        )

        return jsonify({
            "assessments": response.data
        }), 200

    except Exception as e:
        print("Assessment History Error:", str(e))
        return jsonify({
            "error": "Unable to fetch assessment history"
        }), 500

@app.route('/')
def home():
    return "welcome to the stroke prediction API"

@app.route('/generate-report', methods=['POST'])
def generate_report():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"error": "No assessment data received"}), 400

        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            return jsonify({"error": "Gemini API key is not configured"}), 500

        prediction = data.get("prediction")
        form_data = data.get("formData", {})

        if prediction not in [0, 1]:
            return jsonify({"error": "Invalid prediction"}), 400

        # Send only the assessment fields needed for the summary.
        allowed_fields = [
            "gender", "age", "hypertension", "heart_disease",
            "ever_married", "work_type", "Residence_type",
            "avg_glucose_level", "bmi", "smoking_status"
        ]

        patient_data = {
            key: form_data.get(key)
            for key in allowed_fields
        }

        client = genai.Client(api_key=api_key)

        prompt = f"""
        You are generating an educational summary for a
        student-built stroke prediction project.

        Machine learning model output: {prediction}
        Assessment information: {json.dumps(patient_data)}

        Write a clear, professional report with these sections:

        1. Assessment Overview
        2. Model Prediction
        3. Summary of Submitted Parameters
        4. General Health Information
        5. Recommended Next Steps

        Important rules:
        - Explain that the prediction is from a machine learning model.
        - Prediction 1 means the model returned a positive result.
        - Prediction 0 means the model returned a negative result.
        - Do not call this a confirmed diagnosis.
        - Do not invent probabilities or feature importance.
        - Do not claim that any parameter caused the prediction.
        - Do not prescribe medicines or treatment.
        - Encourage consultation with a qualified healthcare professional.
        - Use simple, professional language.
        - Do not make assumptions about missing information.
        """

        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt
        )

        if not response.text:
            return jsonify({"error": "AI did not return a report"}), 502

        return jsonify({
            "report": response.text
        }), 200

    except Exception as e:
        print("AI Report Error:", str(e))
        return jsonify({
            "error": "Unable to generate the AI report. Please try again."
        }), 500

if __name__=="__main__":
    app.run(host='0.0.0.0',port=5000,debug=True)