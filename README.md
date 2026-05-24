# ResumeIQ — AI-Powered Resume Analyzer

> Instantly analyze any resume against ATS systems and job descriptions using GPT-4o. Get a score out of 100, identify skill gaps, and receive personalized improvement suggestions — all in a sleek dark-mode UI.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📄 **PDF Upload** | Drag-and-drop or click to upload any PDF resume (up to 10MB) |
| 🤖 **AI Analysis** | Powered by GPT-4o mini for deep semantic understanding |
| 🎯 **ATS Score** | Get an ATS compatibility score out of 100 with animated ring |
| 📊 **Score Breakdown** | Radar chart showing 6 categories: Contact, Experience, Education, Skills, Formatting, Keywords |
| 🔍 **Skill Gap Detection** | See exactly which skills are missing vs. detected |
| 💡 **Improvement Suggestions** | Prioritized (High/Medium/Low) actionable improvements |
| 🎯 **Job Description Match** | Paste any JD to get a match % and keyword analysis |
| 📈 **Visual Charts** | Recharts-powered bar and radar visualizations |
| 🌙 **Dark Mode UI** | Beautiful dark-first design with glassmorphism cards |
| 📤 **Export Report** | Download analysis as JSON |

---

## 🏗️ Architecture

```
resume-analyzer/
├── backend/                    # Python Flask API
│   ├── app.py                  # Main Flask app + routes
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/                   # React + Vite + Tailwind
│   ├── src/
│   │   ├── App.jsx             # Root component + state
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── LoadingScreen.jsx
│   │   │   ├── ATSScoreRing.jsx      # Animated SVG ring
│   │   │   ├── ScoreBreakdown.jsx    # Radar chart
│   │   │   ├── SkillsPanel.jsx       # Bar chart + skill tags
│   │   │   ├── ImprovementsPanel.jsx # Priority cards
│   │   │   ├── JobMatchPanel.jsx     # JD match ring
│   │   │   └── ResumeSummary.jsx     # Overview stats
│   │   └── pages/
│   │       ├── UploadPage.jsx        # Dropzone + JD input
│   │       └── ResultsPage.jsx       # Full results dashboard
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js          # Proxies /api → Flask
│
├── Dockerfile                  # Backend container
├── docker-compose.yml          # Full stack
├── .env.example
└── README.md
```

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Python 3.10+
- Node.js 18+
- An [OpenAI API key](https://platform.openai.com/api-keys)

### 1. Clone & configure

```bash
git clone https://github.com/yourname/resume-analyzer.git
cd resume-analyzer

# Copy and fill in your API key
cp .env.example backend/.env
# Edit backend/.env → set OPENAI_API_KEY=sk-...
```

### 2. Start the Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
# ✅ Flask running on http://localhost:5000
```

### 3. Start the Frontend

```bash
cd frontend
npm install
npm run dev
# ✅ Vite running on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

> Vite proxies `/api/*` to `http://localhost:5000` automatically — no CORS issues.

---

## 🐳 Docker Deployment

```bash
# Copy env
cp .env.example .env
# Edit .env → set OPENAI_API_KEY

# Build & run
docker-compose up --build -d

# App available at http://localhost:80
```

---

## ☁️ Cloud Deployment

### Render (recommended — free tier)

**Backend:**
1. Create a new **Web Service** on [render.com](https://render.com)
2. Connect your repo, set root directory to `backend/`
3. Build command: `pip install -r requirements.txt`
4. Start command: `gunicorn app:app`
5. Add env var: `OPENAI_API_KEY=sk-...`

**Frontend:**
1. Create a new **Static Site** on Render
2. Root: `frontend/`
3. Build: `npm install && npm run build`
4. Publish dir: `dist`
5. Add env var: `VITE_API_URL=https://your-backend.onrender.com`

### Vercel + Railway

```bash
# Frontend → Vercel
cd frontend && vercel --prod

# Backend → Railway
railway init && railway up
```

### Fly.io (Docker)

```bash
fly launch --dockerfile Dockerfile
fly secrets set OPENAI_API_KEY=sk-...
fly deploy
```

---

## 🔌 API Reference

### `POST /api/analyze`

Upload a resume PDF for analysis.

**Request** (multipart/form-data):
| Field | Type | Required | Description |
|---|---|---|---|
| `resume` | File | ✅ | PDF resume file |
| `job_description` | string | ❌ | Job description text for matching |

**Response** (200):
```json
{
  "success": true,
  "data": {
    "ats_score": 72,
    "score_breakdown": {
      "contact_info": 8,
      "work_experience": 20,
      "education": 12,
      "skills": 15,
      "formatting": 10,
      "keywords": 7
    },
    "summary": "...",
    "strengths": ["..."],
    "missing_skills": ["Docker", "Kubernetes", "..."],
    "improvements": [
      { "priority": "high", "area": "Quantify Achievements", "suggestion": "..." }
    ],
    "detected_skills": ["Python", "React", "..."],
    "experience_years": 4,
    "job_titles": ["Software Engineer", "..."],
    "education_level": "Bachelor's in Computer Science",
    "keywords_found": ["..."],
    "keywords_missing": ["..."],
    "job_match_score": 68,
    "job_match_details": "..."
  }
}
```

### `GET /api/health`

Health check endpoint.

### `POST /api/improve-bullet`

Improve a single resume bullet point.

**Request** (JSON): `{ "bullet": "Worked on React app" }`  
**Response**: `{ "original": "...", "improved": "..." }`

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS |
| **Charts** | Recharts (Radar + Bar) |
| **Icons** | Lucide React |
| **File Upload** | react-dropzone |
| **Backend** | Python Flask, Flask-CORS |
| **AI** | OpenAI GPT-4o mini |
| **PDF Parsing** | PyPDF2 |
| **HTTP Client** | Axios |
| **Fonts** | Syne (display), DM Sans (body), JetBrains Mono |
| **Deployment** | Docker, Nginx, Gunicorn |

---

## 📸 UI Preview

```
┌────────────────────────────────────────────────────────────┐
│  🧠 ResumeIQ                        AI-Powered            │
├────────────────────────────────────────────────────────────┤
│                                                            │
│         Make Your Resume Unstoppable                       │
│                                                            │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐    │
│  │ ATS Score│ │Skill Gap │ │AI Suggest│ │Job Match │    │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘    │
│                                                            │
│  ┌────────────────────────────────────────────┐           │
│  │   📄  Drop your resume PDF here            │           │
│  │        or click to browse · Max 10MB       │           │
│  └────────────────────────────────────────────┘           │
│                                                            │
│  [ + Add Job Description ]                                 │
│  [ ✨ Analyze My Resume                    ]               │
└────────────────────────────────────────────────────────────┘

Results Dashboard:
┌──────────────┐  ┌──────────────────────────────┐
│   ATS RING   │  │   RADAR CHART (6 categories) │
│     72/100   │  │                              │
│    "Good"    │  │   ▓▓▓ Contact: 8/10         │
│              │  │   ▓▓▓ Experience: 20/25      │
└──────────────┘  └──────────────────────────────┘
┌────────────────────────────────────────────────┐
│  SKILLS PANEL  ─  Bar Chart + Tag Grid         │
│  ✅ Python  React  Node.js  PostgreSQL  Git     │
│  ❌ Docker  Kubernetes  CI/CD  GraphQL          │
└────────────────────────────────────────────────┘
┌────────────────────────────────────────────────┐
│  IMPROVEMENTS  (High → Medium → Low)           │
│  🔴 Quantify Achievements — Add numbers...     │
│  🟡 Summary Section — Add a concise...         │
│  🔵 LinkedIn URL — Include your profile...     │
└────────────────────────────────────────────────┘
```

---

## 📝 License

MIT — free to use, fork, and deploy.

---

## 🙏 Credits

Built with [OpenAI API](https://openai.com), [Flask](https://flask.palletsprojects.com), [React](https://react.dev), [Recharts](https://recharts.org), [Tailwind CSS](https://tailwindcss.com).
