from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
import json
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

API_KEY = os.environ.get("AICC_API_KEY")
API_URL = "https://api.ai.cc/v1/chat/completions"
# Using a fast, supported model from the endpoint
MODEL_NAME = "gpt-4o-mini"

def generate_content(prompt):
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }
    payload = {
        "model": MODEL_NAME,
        "messages": [{"role": "user", "content": prompt}],
        "temperature": 0.7
    }
    response = requests.post(API_URL, headers=headers, json=payload)
    response.raise_for_status()
    data = response.json()
    return data['choices'][0]['message']['content']

@app.route('/api/generate-summary', methods=['POST'])
def generate_summary():
    try:
        data = request.get_json()
        role = data.get('role', '')
        experience_level = data.get('experienceLevel', '')
        skills = data.get('skills', '')

        prompt = f"""Write a professional resume summary for a {role} with {experience_level} of experience. 
        Include these key skills: {skills}. 
        Provide exactly 3 distinct options (1. 2. 3.). Keep them concise and ATS-friendly."""
        
        response_text = generate_content(prompt)
        return jsonify({"summaries": response_text})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/ats-match', methods=['POST'])
def ats_match():
    try:
        data = request.get_json()
        resume_data = data.get('resumeData', {})
        job_description = data.get('jobDescription', '')

        prompt = f"""Act as an expert ATS (Applicant Tracking System). 
        Analyze the following resume against the provided job description.
        Return ONLY a JSON object with this exact structure (no markdown tags, no backticks, just valid raw JSON):
        {{
          "matchPercentage": 85,
          "missingKeywords": ["keyword1", "keyword2"],
          "suggestions": ["improvement1", "improvement2"]
        }}
        
        Resume: {json.dumps(resume_data)}
        Job Description: {job_description}"""
        
        response_text = generate_content(prompt)
        clean_json = response_text.replace('```json\n', '').replace('```', '').strip()
        parsed_data = json.loads(clean_json)
        return jsonify(parsed_data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/grammar-check', methods=['POST'])
def grammar_check():
    try:
        data = request.get_json()
        text = data.get('text', '')

        prompt = f"""Review the following resume bullet point. Fix any grammar mistakes, 
        improve the tone to be highly professional and action-oriented, and ensure it highlights impact. 
        Return ONLY the revised text. Do not include quotes around the output.
        
        Original Text: "{text}" """
        
        response_text = generate_content(prompt)
        return jsonify({"revisedText": response_text.strip()})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=3000)
