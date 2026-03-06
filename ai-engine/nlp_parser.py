import re
from typing import Dict, Any

def parse_criteria(text: str) -> Dict[str, Any]:
    """
    Parses unstructured clinical trial eligibility text into structured rules.
    """
    rules: Dict[str, Any] = {
        "min_age": 0,
        "max_age": 120,
        "conditions": [],
        "gender": "Any",
        "required_lab_values": {}
    }
    
    if not text:
        return rules

    text_lower = text.lower()

    # Parse Age Context
    age_match = re.search(r'(?:between|from)?\s*(\d{1,3})\s*(?:and|to|-)\s*(\d{1,3})\s*(?:years?)?', text_lower)
    if age_match:
        rules["min_age"] = int(age_match.group(1))
        rules["max_age"] = int(age_match.group(2))
    else:
        min_match = re.search(r'(?:>|greater than|at least)\s*(\d{1,3})', text_lower)
        if min_match:
            rules["min_age"] = int(min_match.group(1))

    # Parse Gender Context
    if "female" in text_lower or "women" in text_lower:
        if "male" not in text_lower.replace("female", ""):
            rules["gender"] = "Female"
    elif "male" in text_lower or "men" in text_lower:
        rules["gender"] = "Male"

    # Parse Condition Context
    common_conditions = ["diabetes", "hypertension", "cancer", "asthma", "heart disease", "covid", "alzheimer"]
    for condition in common_conditions:
        if condition in text_lower:
            rules["conditions"].append(condition)

    # Parse Lab Context
    hba1c_match = re.search(r'hba1c\s*(?:greater than|>|>=)\s*(\d+(?:\.\d+)?)', text_lower)
    if hba1c_match:
        rules["required_lab_values"]["HbA1c"] = f">{hba1c_match.group(1)}"
        
    hba1c_less_match = re.search(r'hba1c\s*(?:less than|<|<=)\s*(\d+(?:\.\d+)?)', text_lower)
    if hba1c_less_match:
        rules["required_lab_values"]["HbA1c"] = f"<{hba1c_less_match.group(1)}"

    fev1_match = re.search(r'fev1\s*(?:less than|<|<=)\s*(\d+(?:\.\d+)?)', text_lower)
    if fev1_match:
        rules["required_lab_values"]["FEV1"] = f"<{fev1_match.group(1)}"

    return rules
