# Listed Logic

AI-powered heritage intelligence for listed building owners, architects, and planners.

## Overview

Listed Logic reduces friction between applicants and conservation officers by embedding heritage intelligence directly into the design and application workflow. The app helps generate planning-ready documentation for Listed Building Consent (LBC) applications.

## Features

- **Photo Analysis**: AI-powered identification of architectural features from photos
- **Period Classification**: Automatic era and style detection (Georgian, Victorian, etc.)
- **Material Recommendations**: Conservation-appropriate materials and methods
- **Auto-Generated Documentation**: Planning-ready Design & Access Statements
- **Heritage Impact Assessments**: Lite version with evidence citations
- **Modern UI/UX**: Sleek, intuitive interface for seamless workflow

## Project Structure

```
Listed Logic/
├── backend/           # FastAPI backend
├── frontend/          # React frontend
├── docs/              # Documentation
└── README.md          # This file
```

## Tech Stack

### Backend
- FastAPI (Python web framework)
- PostgreSQL (database)
- pgvector (vector embeddings)
- Celery + Redis (async jobs)
- S3-compatible storage
- PyTorch (vision models)

### Frontend
- React (UI framework)
- Modern CSS/styling
- Photo upload/display
- Document editor

## Getting Started

### Quick Start

1. **Backend Setup:**
   ```bash
   cd backend
   python -m venv venv
   venv\Scripts\activate  # Windows
   # source venv/bin/activate  # macOS/Linux
   pip install -r requirements.txt
   cp .env.example .env  # Edit with your settings
   alembic upgrade head  # Run migrations
   python main.py
   ```

2. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

3. **Open your browser:**
   - Frontend: http://localhost:5173
   - API Docs: http://localhost:8000/docs

See [docs/SETUP.md](docs/SETUP.md) for detailed setup instructions.

## Development Status

This application is being built step by step with verification at each stage.

### ✅ Completed
- Project structure (backend + frontend)
- Database schema and models
- API endpoints structure
- Modern, sleek UI with React
- Documentation

### 🚧 In Progress
- AI/ML integration for photo analysis
- Document generation implementation
- Validation and guardrails

### 📋 Planned
- Full testing suite
- Deployment configuration
- User authentication

See [docs/BUILD_PROCESS.md](docs/BUILD_PROCESS.md) for detailed build progress.
