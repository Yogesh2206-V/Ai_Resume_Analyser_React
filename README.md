# AI Resume Analyzer

A full-stack web application that accepts a PDF résumé, extracts its text, and returns a résumé score, detected skills, and improvement suggestions.

The app uses OpenAI when a valid API key is configured. If AI analysis is unavailable, it automatically uses a local analysis fallback so uploads remain usable. PostgreSQL support stores completed analyses when a database connection is configured.

## Features

- Upload PDF résumés up to 5 MB
- Extract text from PDFs and identify common technical skills
- Generate a score and tailored improvement suggestions
- Optional OpenAI-powered analysis
- PostgreSQL persistence for résumé analysis history
- Responsive React interface

## Tech Stack

- Frontend: React, Vite, CSS
- Backend: Node.js, Express, Multer
- PDF parsing: `pdf-parse`
- AI: OpenAI Responses API (optional)
- Database: PostgreSQL with `pg`

## Prerequisites

- Node.js 20 or later
- npm
- PostgreSQL 17 or compatible (only needed to save analysis history)

## Installation

Clone the repository and install the dependencies for both applications:

```bash
git clone https://github.com/Yogesh2206-V/Ai_Resume_Analyser_React.git
cd Ai_Resume_Analyser_React
npm install
cd backend
npm install
```

Create `backend/.env` from `backend/.env.example`:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:your_password@localhost:5432/ai_resume_analyzer
OPENAI_API_KEY=
```

`OPENAI_API_KEY` is optional. Without it, the backend uses local analysis. `DATABASE_URL` is optional, but analyses are only saved when it is configured.

## Database Setup

Create the database in PostgreSQL:

```sql
CREATE DATABASE ai_resume_analyzer;
```

Set `DATABASE_URL` in `backend/.env`, then start the backend. The `resume_analyses` table is created automatically.

To retrieve saved analyses:

```text
GET http://localhost:5000/api/resume/analyses
```

## Run Locally

Start the backend in one terminal:

```bash
cd backend
npm start
```

Start the frontend in another terminal:

```bash
npm run dev
```

Open the URL displayed by Vite, normally `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Backend health check |
| `POST` | `/api/resume/analyze` | Upload and analyze a PDF using the `resume` form field |
| `GET` | `/api/resume/analyses` | Retrieve saved analysis history |

## Validation

Run these commands from the project root:

```bash
npm run lint
npm run build
```

## Security Notes

- Never commit `backend/.env` or real API keys/passwords.
- The database stores analysis results and filenames, not the original uploaded PDF.
- For production, use a managed database and secure environment variables.

## License

This project is licensed under the ISC License.
