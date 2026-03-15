# Smart Office Assistant Pro 

A futuristic, full-stack AI productivity dashboard built with **Python (Flask)** and **Google Gemini AI**. This application automates common office workflows while implementing strict cost-protection logic for free-tier API usage.

![Project Status](https://img.shields.io/badge/Status-Completed-success)
![Python Version](https://img.shields.io/badge/Python-3.9+-blue)
![API](https://img.shields.io/badge/AI-Google%20Gemini-orange)

##  Key Features

### 1. Meeting Intelligence 
- Generates professional summaries from transcripts.
- Automatically identifies **Action Items** and **Key Decisions**.
- Exportable reports for team distribution.

### 2. Talent Scanner (Resume AI) 
- Analyzes candidate resumes against specific Job Descriptions.
- Calculates a **Match Score** based on detected skills and experience.
- Simplifies high-volume recruitment screening.

### 3. Document AI 
- Interactive file uploader using the **Browser FileReader API**.
- Summarizes long-form documents and extracts top keywords.
- Supports instant text injection and analysis.

### 4. Task Matrix 
- A persistence-based To-Do system.
- Interactive checkboxes to track objective completion.
- Local data storage (no API costs for management).

##  Cost Protection & Security

This project was engineered with a "Safety First" mindset for student developers:
- **API Request Limiter**: Prevents accidental charges by enforcing a **20-request daily limit** via `api_usage.json`.
- **Demo Mode Fallback**: Automatically serves local sample data if the API limit is reached or the connection fails.
- **Environment Secrets**: Uses `python-dotenv` to keep sensitive API keys out of the public source code.

##  Tech Stack

- **Frontend**: HTML5, CSS3 (Glassmorphism), Vanilla JavaScript.
- **Backend**: Python 3, Flask.
- **AI Integration**: Google Generative AI (Gemini 3 Flash).
- **Data Handling**: JSON for persistence, Blob API for file downloads.

##  Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/smart-office-assistant.git](https://github.com/your-username/smart-office-assistant.git)
   cd smart-office-assistant