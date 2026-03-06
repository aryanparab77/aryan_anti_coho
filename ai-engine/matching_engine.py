from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from nlp_parser import parse_criteria

def evaluate_lab_condition(patient_val: float, condition_str: str) -> bool:
    condition_str = condition_str.strip()
    try:
        if condition_str.startswith(">="): return patient_val >= float(condition_str[2:])
        if condition_str.startswith("<="): return patient_val <= float(condition_str[2:])
        if condition_str.startswith(">"): return patient_val > float(condition_str[1:])
        if condition_str.startswith("<"): return patient_val < float(condition_str[1:])
        if condition_str.startswith("="): return patient_val == float(condition_str[1:])
        return patient_val == float(condition_str)
    except:
        return False

def calculate_match(patient: dict, trial: dict) -> dict:
    explanations = []
    score = 1.0 

    inc_rules = parse_criteria(trial.get("inclusion_criteria", ""))
    exc_rules = parse_criteria(trial.get("exclusion_criteria", ""))

    # Hard Constraints 
    patient_age = patient.get("age", 0)
    min_age = trial.get("min_age") if trial.get("min_age") is not None else inc_rules["min_age"]
    max_age = trial.get("max_age") if trial.get("max_age") is not None else inc_rules["max_age"]
    if patient_age < min_age or patient_age > max_age:
        explanations.append({"rule": "Age", "status": "Fail", "detail": f"Age {patient_age} outside eligible range ({min_age}-{max_age})"})
        score -= 0.5
    else:
        explanations.append({"rule": "Age", "status": "Pass", "detail": f"Age {patient_age} within eligible range"})

    patient_gender = patient.get("gender", "Any")
    req_gender = trial.get("gender_requirement", "Any")
    if req_gender == "Any":
        req_gender = inc_rules["gender"]
        
    if req_gender != "Any" and req_gender.lower() != patient_gender.lower():
        explanations.append({"rule": "Gender", "status": "Fail", "detail": f"Gender requirement not met. Required: {req_gender}"})
        score -= 0.4

    patient_condition = patient.get("medical_condition", "").lower()
    comorbidities = [c.lower() for c in patient.get("comorbidities", [])]
    all_conditions = [patient_condition] + comorbidities
    
    exc_found = False
    for exc_cond in exc_rules["conditions"]:
        for p_cond in all_conditions:
            if exc_cond in p_cond:
                explanations.append({"rule": "Exclusion Condition", "status": "Fail", "detail": f"Patient has excluded condition ({exc_cond})"})
                score -= 0.8
                exc_found = True
                break
        if exc_found: break

    # Lab values
    req_labs = trial.get("required_lab_values", {})
    # merge parsed labs if any
    for k, v in inc_rules.get("required_lab_values", {}).items():
        if k not in req_labs:
            req_labs[k] = v

    patient_labs = patient.get("lab_values", {})
    for lab, cond in req_labs.items():
        if lab in patient_labs:
            if evaluate_lab_condition(patient_labs[lab], cond):
                explanations.append({"rule": f"Lab: {lab}", "status": "Pass", "detail": f"Satisfies requirement {cond} (Actual: {patient_labs[lab]})"})
            else:
                explanations.append({"rule": f"Lab: {lab}", "status": "Fail", "detail": f"Fails requirement {cond} (Actual: {patient_labs[lab]})"})
                score -= 0.4
        else:
            explanations.append({"rule": f"Lab: {lab}", "status": "Warning", "detail": f"Missing required lab value: {lab}"})
            score -= 0.2

    # Location
    p_loc = patient.get("location", "")
    t_loc = trial.get("location", "")
    if p_loc and t_loc and t_loc != "National":
        if p_loc.lower() == t_loc.lower():
            explanations.append({"rule": "Location", "status": "Pass", "detail": "Patient is in the same location as trial."})
            score += 0.1 
        else:
            explanations.append({"rule": "Location", "status": "Warning", "detail": f"Trial is in {t_loc}, Patient is in {p_loc}"})
            score -= 0.1

    # Machine Learning Similarity (Condition matching)
    corpus = [patient_condition + " " + " ".join(comorbidities), trial.get("condition", "") + " " + trial.get("inclusion_criteria", "")]
    vectorizer = TfidfVectorizer().fit_transform(corpus)
    vectors = vectorizer.toarray()
    
    if len(vectors) > 1:
        sim_score = cosine_similarity([vectors[0]], [vectors[1]])[0][0]
        score = score * 0.7 + (sim_score * 0.3)
        
        if sim_score > 0.3:
            explanations.append({"rule": "Text Similarity", "status": "Pass", "detail": "High relevance between patient profile and criteria"})
        elif sim_score > 0.1:
            explanations.append({"rule": "Text Similarity", "status": "Partial", "detail": "Moderate relevance"})
        else:
            explanations.append({"rule": "Text Similarity", "status": "Warning", "detail": "Low text similarity"})

    final_score = max(0.0, min(1.0, score))

    return {
        "trial_id": trial.get("trial_id", trial.get("id", "")),
        "match_score": final_score,
        "explanations": explanations
    }
