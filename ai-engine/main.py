from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
import pandas as pd
import io
import json

from schemas import PatientData, TrialData, MatchRequest, TrialRecommendationsResponse
from matching_engine import calculate_match

app = FastAPI(title="TrialMatch AI Engine")

# Allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for prototype
db = {
    "patients": {},
    "trials": {}
}

@app.get("/")
def read_root():
    return {"message": "AI Engine is running"}

@app.post("/match-patient", response_model=TrialRecommendationsResponse)
def match_patient_to_trials(request: MatchRequest):
    results = []
    patient_dict = request.patient.model_dump()
    for trial in request.trials:
        trial_dict = trial.model_dump()
        match_result = calculate_match(patient_dict, trial_dict)
        results.append(match_result)
        
    # Sort results by match score descending
    results.sort(key=lambda x: x["match_score"], reverse=True)
    
    return {"patient_id": request.patient.patient_id, "matches": results}

@app.post("/upload-patients")
async def upload_patients(file: UploadFile = File(...)):
    contents = await file.read()
    df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
    
    patients_loaded: int = 0
    for _, row in df.iterrows():
        try:
            # Handle JSON strings in CSV for list/dict
            comorbidities = json.loads(row.get('comorbidities', '[]')) if isinstance(row.get('comorbidities'), str) else []
            lab_values = json.loads(row.get('lab_values', '{}')) if isinstance(row.get('lab_values'), str) else {}
            medications = json.loads(row.get('medications', '[]')) if isinstance(row.get('medications'), str) else []
            
            patient = PatientData(
                patient_id=str(row['patient_id']),
                age=int(row['age']),
                gender=str(row['gender']),
                medical_condition=str(row['medical_condition']),
                comorbidities=comorbidities,
                lab_values=lab_values,
                medications=medications,
                location=str(row['location'])
            )
            db["patients"][patient.patient_id] = patient
            patients_loaded += 1
        except Exception as e:
            print(f"Error loading patient {row.get('patient_id')}: {e}")
            
    return {"message": f"Successfully loaded {patients_loaded} patients"}

@app.post("/upload-trials")
async def upload_trials(file: UploadFile = File(...)):
    contents = await file.read()
    df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
    
    trials_loaded: int = 0
    for _, row in df.iterrows():
        try:
            req_labs = json.loads(row.get('required_lab_values', '{}')) if isinstance(row.get('required_lab_values'), str) else {}
            
            trial = TrialData(
                trial_id=str(row['trial_id']),
                condition=str(row['condition']),
                inclusion_criteria=str(row['inclusion_criteria']),
                exclusion_criteria=str(row.get('exclusion_criteria', '')),
                min_age=int(row['min_age']) if pd.notna(row.get('min_age')) else None,
                max_age=int(row['max_age']) if pd.notna(row.get('max_age')) else None,
                required_lab_values=req_labs,
                gender_requirement=str(row.get('gender_requirement', 'Any')),
                location=str(row['location']),
                trial_phase=str(row.get('trial_phase', 'Not Specified'))
            )
            db["trials"][trial.trial_id] = trial
            trials_loaded += 1
        except Exception as e:
            print(f"Error loading trial {row.get('trial_id')}: {e}")
            
    return {"message": f"Successfully loaded {trials_loaded} trials"}

@app.get("/patients")
def get_patients():
    return {"patients": list(db["patients"].values())}

@app.get("/trials")
def get_trials():
    return {"trials": list(db["trials"].values())}

@app.get("/trial-recommendations/{patient_id}")
def get_trial_recommendations(patient_id: str):
    if patient_id not in db["patients"]:
        raise HTTPException(status_code=404, detail="Patient not found")
        
    patient = db["patients"][patient_id]
    trials = list(db["trials"].values())
    
    results = []
    patient_dict = patient.model_dump()
    for trial in trials:
        trial_dict = trial.model_dump()
        match_result = calculate_match(patient_dict, trial_dict)
        match_result["trial_details"] = trial_dict # Add details for frontend display
        results.append(match_result)
        
    results.sort(key=lambda x: x["match_score"], reverse=True)
    
    return {"patient_id": patient_id, "matches": results}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
