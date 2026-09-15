# ML_PROJECT1
Edge AI Multi-Channel Respiratory Sound Forensics & Automated Clinical 
Triage Engine 
● Problem Statement: 
In intensive care units (ICUs) and emergency wards, respiratory complications (such as 
asthma exacerbation, COPD flare-ups, and fluid accumulation in lungs) require 
continuous acoustic monitoring. Traditional manual stethoscope checks only provide 
snapshot evaluations, while automated hospital alarm systems frequently trigger false 
positives, leading to critical "alarm fatigue" among nursing staff. Moreover, streaming 
continuous raw patient chest audio to third-party cloud servers violates strict health 
privacy regulations (HIPAA/GDPR). Hospitals require an on-device bio-acoustic 
detection engine that classifies lung sound anomalies in real time without cloud 
dependencies and generates automated clinical triage summaries. 
● Objective: 
Develop an edge-deployable application that processes live multi-channel stethoscope 
audio, utilizes a quantized 2D-CNN/Audio Transformer to detect and segment lung 
anomalies (crackles, wheezes, and airway obstructions) in sub-50 ms real time, and 
routes detected acoustic events to a local Small Language Model (SLM) to generate 
structured clinical SOAP (Subjective, Objective, Assessment, Plan) triage notes. 
● Methodology: 
1. Dataset: Use the publicly available ICBHI Respiratory Sound Database 
(containing 920 annotated audio recordings with precise cycle-level crackle and 
wheeze timestamps) merged with the Kaggle Lung Sound Dataset. 
2. Neural Network (Acoustic Anomaly Segmentation): Preprocess 5-second audio 
sliding windows into Mel-Spectrogram tensors using torchaudio. Train a 
lightweight 
Audio 
Spectrogram 
Transformer 
(AST-Mini) 
or 
MobileNetV3-Audio 2D-CNN in PyTorch on a free Google Colab T4 GPU to 
classify lung sounds into normal, crackle, wheeze, or dual-anomaly states. 
Convert the model to ONNX Runtime (INT8 quantization) for fast CPU 
execution on standard laptop hardware. 
3. Generative AI (SOAP Note & Clinical Triage SLM): Extract acoustic event 
metrics (e.g., Wheeze Density: 68%, Crackle Count: 14/min, Chest Location: 
Posterior Right Lower). Feed these metrics alongside patient demographic context 
into a local, quantized Qwen-2.5-3B-Instruct or Phi-3-Mini (3B) running via 
Ollama. Prompt the SLM to compute a Clinical Triage Severity Score (1–5 scale) 
and draft an initial SOAP assessment note. 
4. Product Architecture: Build a FastAPI backend paired with a Streamlit 
clinical dashboard. Medical personnel can monitor live audio waveforms, view 
interactive spectrogram heatmaps highlighting crackle/wheeze locations, and 
export structured PDF triage summaries. 
