import requests

BASE_URL = "http://localhost:8001"

def test():
    print("Uploading patients...")
    with open('data/patients.csv', 'rb') as f:
        r = requests.post(f"{BASE_URL}/upload-patients", files={'file': f})
        print(r.json())

    print("Uploading trials...")
    with open('data/trials.csv', 'rb') as f:
        r = requests.post(f"{BASE_URL}/upload-trials", files={'file': f})
        print(r.json())

    print("Fetching recommendations for P101...")
    r = requests.get(f"{BASE_URL}/trial-recommendations/P101")
    import json
    print(json.dumps(r.json(), indent=2))

if __name__ == "__main__":
    test()
