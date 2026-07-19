# ml_caardio

This repository contains a React frontend and a Flask-based ML service for Cardio risk prediction.

## Quick start (macOS)

# Frontend

```bash
# from repo root
cd frontend
npm install
npm run dev
```

# Backend

```bash
cd ml-service
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
# run API (from ml-service folder)
python api/app.py
```

Notes:
- The Flask app exposes `/predict` and `/health` endpoints on port 5000.
- The frontend expects the backend at `http://localhost:5000`.
\cd /workspaces/ml_caardio
git status