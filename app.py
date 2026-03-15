import os
import json
import datetime
from flask import Flask, render_template, request, jsonify
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
os.makedirs('data', exist_ok=True)

# Securely load the key - Use the latest stable model string
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel('gemini-3-flash-preview')

DAILY_LIMIT = 20
USAGE_FILE = 'data/api_usage.json'
TASKS_FILE = 'data/tasks.json'

def check_api_limit():
    today = str(datetime.date.today())
    if not os.path.exists(USAGE_FILE):
        data = {"date": today, "requests_used": 0}
    else:
        with open(USAGE_FILE, 'r') as f:
            try: data = json.load(f)
            except: data = {"date": today, "requests_used": 0}
    
    if data.get('date') != today:
        data = {"date": today, "requests_used": 0}
    
    if data['requests_used'] >= DAILY_LIMIT:
        return False
    
    data['requests_used'] += 1
    with open(USAGE_FILE, 'w') as f:
        json.dump(data, f)
    return True

def get_demo_data(feature):
    paths = {
        "meeting": "data/demo_meeting_summary.txt",
        "resume": "data/demo_resume_analysis.json",
        "doc": "data/demo_document_summary.txt"
    }
    try:
        with open(paths[feature], 'r') as f:
            return f.read() if ".txt" in paths[feature] else json.dumps(json.load(f), indent=2)
    except: return "Demo data fallback: No sample file found."

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/tasks', methods=['GET', 'POST'])
def manage_tasks():
    if not os.path.exists(TASKS_FILE):
        with open(TASKS_FILE, 'w') as f: json.dump([], f)
    if request.method == 'POST':
        with open(TASKS_FILE, 'w') as f: json.dump(request.json, f)
        return jsonify({"status": "success"})
    with open(TASKS_FILE, 'r') as f:
        return jsonify(json.load(f))

@app.route('/api/process', methods=['POST'])
def process_ai():
    feature = request.form.get('feature')
    if not check_api_limit():
        return jsonify({"error": "Daily API limit reached.", "demo": get_demo_data(feature)})

    user_input = request.form.get('text', '')
    prompts = {
        "meeting": f"Provide a professional summary, action items, and decisions in plain text for: {user_input}",
        "doc": f"Summarize this document and list 5 key keywords: {user_input}",
        "resume": f"Analyze these resumes against this JD: {request.form.get('jd', '')}. Provide a match score for each candidate. Content: {user_input}"
    }

    try:
        response = model.generate_content(prompts[feature])
        return jsonify({"data": response.text})
    except Exception as e:
        return jsonify({"error": str(e), "demo": get_demo_data(feature)})

if __name__ == '__main__':
    app.run(debug=True)