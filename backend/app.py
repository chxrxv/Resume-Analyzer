import os
import json
import re
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename
import PyPDF2
from openai import OpenAI
from dotenv import load_dotenv
import tempfile

load_dotenv()

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173", "http://localhost:3000"])

app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024  # 10MB max
ALLOWED_EXTENSIONS = {"pdf"}

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def extract_text_from_pdf(file_path):
    """Extract text content from a PDF file."""
    text = ""
    try:
        with open(file_path, "rb") as f:
            reader = PyPDF2.PdfReader(f)
            for page in reader.pages:
                text += page.extract_text() + "\n"
    except Exception as e:
        raise ValueError(f"Failed to extract PDF text: {str(e)}")
    return text.strip()


def analyze_resume_with_ai(resume_text, job_description=None):
    """Send resume to OpenAI for comprehensive analysis."""
    
    job_context = ""
    if job_description:
        job_context = f"""
Job Description to match against:
---
{job_description}
---
"""

    prompt = f"""You are an expert ATS (Applicant Tracking System) and career coach. Analyze the following resume and provide a comprehensive evaluation.

Resume Text:
---
{resume_text}
---
{job_context}

Respond ONLY with a valid JSON object (no markdown, no extra text) with this exact structure:
{{
  "ats_score": <integer 0-100>,
  "score_breakdown": {{
    "contact_info": <integer 0-10>,
    "work_experience": <integer 0-25>,
    "education": <integer 0-15>,
    "skills": <integer 0-20>,
    "formatting": <integer 0-15>,
    "keywords": <integer 0-15>
  }},
  "summary": "<2-3 sentence overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "missing_skills": ["<skill 1>", "<skill 2>", "<skill 3>", "<skill 4>", "<skill 5>"],
  "improvements": [
    {{"priority": "high", "area": "<area>", "suggestion": "<detailed suggestion>"}},
    {{"priority": "high", "area": "<area>", "suggestion": "<detailed suggestion>"}},
    {{"priority": "medium", "area": "<area>", "suggestion": "<detailed suggestion>"}},
    {{"priority": "medium", "area": "<area>", "suggestion": "<detailed suggestion>"}},
    {{"priority": "low", "area": "<area>", "suggestion": "<detailed suggestion>"}}
  ],
  "detected_skills": ["<skill 1>", "<skill 2>", "<skill 3>", "<skill 4>", "<skill 5>", "<skill 6>"],
  "experience_years": <integer>,
  "job_titles": ["<title 1>", "<title 2>"],
  "education_level": "<highest degree>",
  "keywords_found": ["<keyword 1>", "<keyword 2>", "<keyword 3>", "<keyword 4>", "<keyword 5>"],
  "keywords_missing": ["<keyword 1>", "<keyword 2>", "<keyword 3>"],
  "job_match_score": <integer 0-100 or null if no JD provided>,
  "job_match_details": "<explanation of match>" or null
}}"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3,
        max_tokens=2000,
    )

    raw = response.choices[0].message.content.strip()
    # Strip markdown code blocks if present
    raw = re.sub(r"^```(?:json)?\s*", "", raw)
    raw = re.sub(r"\s*```$", "", raw)
    return json.loads(raw)


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "message": "Resume Analyzer API is running"})


@app.route("/api/analyze", methods=["POST"])
def analyze_resume():
    """Main endpoint: upload PDF and optionally a job description, get analysis."""
    if "resume" not in request.files:
        return jsonify({"error": "No resume file provided"}), 400

    file = request.files["resume"]
    job_description = request.form.get("job_description", "").strip() or None

    if file.filename == "":
        return jsonify({"error": "No file selected"}), 400

    if not allowed_file(file.filename):
        return jsonify({"error": "Only PDF files are allowed"}), 400

    # Save to temp file
    with tempfile.NamedTemporaryFile(delete=False, suffix=".pdf") as tmp:
        file.save(tmp.name)
        tmp_path = tmp.name

    try:
        # Extract text
        resume_text = extract_text_from_pdf(tmp_path)
        if not resume_text or len(resume_text) < 50:
            return jsonify({"error": "Could not extract meaningful text from PDF. Please ensure the PDF is not scanned/image-based."}), 422

        # AI analysis
        analysis = analyze_resume_with_ai(resume_text, job_description)
        analysis["resume_text_preview"] = resume_text[:500] + "..." if len(resume_text) > 500 else resume_text
        analysis["filename"] = secure_filename(file.filename)

        return jsonify({"success": True, "data": analysis})

    except json.JSONDecodeError:
        return jsonify({"error": "AI returned malformed response. Please try again."}), 500
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        os.unlink(tmp_path)


@app.route("/api/improve-bullet", methods=["POST"])
def improve_bullet():
    """Improve a single bullet point from the resume."""
    body = request.get_json()
    bullet = body.get("bullet", "").strip()
    if not bullet:
        return jsonify({"error": "No bullet point provided"}), 400

    prompt = f"""Rewrite this resume bullet point to be more impactful using the STAR method (Situation, Task, Action, Result). 
Make it quantifiable where possible. Return ONLY the improved bullet point text, no explanation.

Original: {bullet}"""

    response = client.chat.completions.create(
        model="gpt-4o-mini",
        messages=[{"role": "user", "content": prompt}],
        temperature=0.5,
        max_tokens=150,
    )
    improved = response.choices[0].message.content.strip()
    return jsonify({"original": bullet, "improved": improved})


if __name__ == "__main__":
    app.run(debug=True, port=5000)
