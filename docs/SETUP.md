# Listed Logic - Setup Guide

This guide will walk you through setting up and running the Listed Logic application.

## Prerequisites

- Python 3.9+ installed
- Node.js 18+ and npm installed
- PostgreSQL 14+ installed and running
- Redis installed and running (for async jobs)

## Backend Setup

### 1. Navigate to backend directory

```bash
cd backend
```

### 2. Create a virtual environment

```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Set up environment variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Edit `.env` with your settings:
- `DATABASE_URL`: PostgreSQL connection string
- `REDIS_URL`: Redis connection string
- `OPENAI_API_KEY`: Your OpenAI API key (optional for MVP)
- `SECRET_KEY`: A secure secret key for JWT tokens

### 5. Set up the database

```bash
# Run database migrations
alembic upgrade head
```

### 6. Run the backend server

```bash
python main.py
```

Or using uvicorn directly:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`

API documentation (Swagger UI) will be available at `http://localhost:8000/docs`

## Frontend Setup

### 1. Navigate to frontend directory

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Development Workflow

1. Start PostgreSQL and Redis services
2. Start the backend server (from `backend/` directory)
3. Start the frontend development server (from `frontend/` directory)
4. Open `http://localhost:5173` in your browser

## Project Structure

```
Listed Logic/
├── backend/
│   ├── app/
│   │   ├── api/          # API routes
│   │   ├── core/         # Core configuration
│   │   ├── models/       # Database models
│   │   ├── schemas/      # Pydantic schemas
│   │   └── services/     # Business logic
│   ├── alembic/          # Database migrations
│   └── main.py           # Application entry point
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   └── App.jsx       # Main app component
│   └── package.json
└── docs/                 # Documentation
```

## API Endpoints

- `GET /` - Root endpoint
- `GET /health` - Health check
- `GET /docs` - API documentation (Swagger UI)

### Projects
- `POST /api/v1/projects/` - Create a new project
- `GET /api/v1/projects/` - List all projects
- `GET /api/v1/projects/{id}` - Get a specific project
- `PATCH /api/v1/projects/{id}` - Update a project
- `DELETE /api/v1/projects/{id}` - Delete a project

### Photos
- `POST /api/v1/photos/upload` - Upload a photo
- `GET /api/v1/photos/{id}` - Get photo details
- `GET /api/v1/photos/project/{project_id}` - List project photos

### Analysis
- `POST /api/v1/analysis/feature/{photo_id}` - Analyze a photo
- `GET /api/v1/analysis/feature/{assessment_id}` - Get analysis results
- `POST /api/v1/analysis/recommendations` - Get material recommendations

### Documents
- `POST /api/v1/documents/das/generate/{project_id}` - Generate DAS
- `GET /api/v1/documents/das/{project_id}` - Get generated DAS
- `POST /api/v1/documents/das/{project_id}/export/docx` - Export as DOCX
- `POST /api/v1/documents/das/{project_id}/export/pdf` - Export as PDF

## Troubleshooting

### Database connection errors
- Ensure PostgreSQL is running
- Check your `DATABASE_URL` in `.env`
- Verify database credentials

### Redis connection errors
- Ensure Redis is running
- Check your `REDIS_URL` in `.env`

### Frontend build errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be 18+)

## Next Steps

- Complete AI/ML integration for photo analysis
- Implement document generation templates
- Add authentication and user management
- Set up file storage (S3 or local)
- Add validation and guardrails
- Implement confidence scoring
