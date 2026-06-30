# TalentSense AI

![TalentSense AI Banner](docs/banner.png)

TalentSense AI is a next-generation recruitment platform that leverages **Google Gemini AI** and **FAISS (Facebook AI Similarity Search)** to automate the candidate screening process. It accurately parses raw resumes, understands deep semantic job requirements, and generates a Hybrid AI Ranking of the top 100 candidates with an explainable AI pipeline.

This project was built end-to-end to streamline recruitment pipelines and provide recruiters with highly actionable, explainable insights on candidate fits, missing skills, and overall capabilities.

---

## 🚀 Features

- **Gemini Job Analysis**: Automatically extracts structured metadata, required skills, and core experience criteria from raw job descriptions.
- **Candidate Intelligence Engine**: Normalizes un-structured candidate data (resumes, projects, experience) into standardized embeddings.
- **Semantic Embeddings & FAISS Search**: Converts textual data into highly-dimensional vectors using `all-MiniLM-L6-v2`. Uses FAISS to perform ultra-fast semantic searches to find the top matching candidates out of massive datasets.
- **Hybrid AI Ranking**: Re-ranks the top FAISS candidates using a multi-dimensional scoring algorithm weighting semantic fit, missing skills, experience progression, education, and candidate quality signals.
- **Explainable AI (XAI)**: Generates clear, human-readable insights for *why* a candidate was ranked, listing their exact strengths and missing skills.
- **Automated Submission Engine**: Generates a strictly-formatted CSV output for challenge/competition requirements and runs an automated internal validation script.
- **Recruiter Insights Dashboard**: A detailed XAI dashboard displaying skills gap analysis, confidence distribution, and side-by-side Candidate Comparison matrices.
- **Demo Mode**: Run the entire pipeline (from parsing the JD to validating the CSV) with a single click in the UI.

---

## 🏗️ Architecture

```mermaid
graph TD
    A[Recruiter Uploads JD] -->|FastAPI| B(Gemini Job Analyzer)
    B --> C{Structured Requirements}
    
    D[(Candidate Dataset)] -->|Batch Processing| E(Candidate Intelligence Engine)
    E -->|Text formatting| F[SentenceTransformers]
    F -->|Dense Vectors| G[(FAISS Index)]
    
    C -->|Search Query| F
    F -->|Vector Query| G
    G -->|Top 100 Matches| H(Hybrid AI Ranking Engine)
    
    H -->|Scores & Explainability| I[Recruiter Insights & Compare]
    H -->|Formatting| J[Final CSV Submission]
    J --> K{Validation Script}
    K -->|Pass/Fail| L[Export Ready]
```

---

## 🛠️ Tech Stack

### Frontend
- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS 4** (with custom glassmorphism `@theme` tokens)
- **React Router 7**
- **Recharts** (Analytics & Dashboards)
- **Lucide React** (Icons)

### Backend
- **FastAPI** (Python 3.11+)
- **Google Generative AI (Gemini 1.5 Pro/Flash)**
- **FAISS** (CPU-based Vector Search)
- **Sentence-Transformers** (`all-MiniLM-L6-v2`)
- **Pandas / NumPy**
- **PostgreSQL / SQLAlchemy** (Async configuration available)

---

## 📂 Folder Structure

```
TalentSense-AI/
├── backend/
│   ├── api/endpoints/    # FastAPI route handlers (demo, insights, jobs, etc.)
│   ├── services/         # Business logic (ranking, semantic, ai, submission)
│   ├── embeddings/       # Saved FAISS index and corpus arrays
│   ├── main.py           # FastAPI entrypoint
│   └── requirements.txt  # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable UI (DemoMode, ErrorBoundary, NotificationToast)
│   │   ├── context/      # AppContext (Notifications) & ThemeContext
│   │   ├── pages/        # Route views (Dashboard, Compare, Submission, etc.)
│   │   ├── services/     # Axios API wrappers
│   │   └── index.css     # Tailwind v4 configuration and global styles
│   ├── vercel.json       # Deployment config
│   └── package.json
├── data/                 # Raw datasets and validation scripts
├── output/               # Generated submission CSVs
├── render.yaml           # Backend deployment config
└── .env.example          # Environment variables template
```

---

## 💻 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/your-username/TalentSense-AI.git
cd TalentSense-AI
```

### 2. Environment Variables
Copy the example file and add your Google Gemini API Key.
```bash
cp .env.example .env
```
Edit `.env`:
```ini
GEMINI_API_KEY=your_actual_api_key
```

### 3. Backend Setup (Python)
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
```

### 4. Frontend Setup (Node.js)
```bash
cd frontend
npm install
```

---

## 🚀 Running the Application

**Start the Backend (Port 8000)**
```bash
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
API Documentation available at: `http://localhost:8000/docs`

**Start the Frontend (Port 5173)**
```bash
cd frontend
npm run dev
```
Access the application at: `http://localhost:5173`

---

## ⚡ Demo Mode

We have implemented a **One-Click Demo Mode** to showcase the full capabilities of TalentSense AI without requiring manual data entry.

1. Navigate to the **Dashboard**.
2. Click the floating **"Run Demo Pipeline"** button in the bottom right corner.
3. Watch the live execution of the pipeline:
   - *Load JD → Gemini Analysis → FAISS Indexing → Hybrid Ranking → CSV Generation → Validation.*
4. Upon completion, navigate to the **Submission** or **Insights** tabs to view the generated data.

---

## 📝 License

This project is licensed under the MIT License. See the LICENSE file for details.
