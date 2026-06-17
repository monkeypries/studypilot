# StudyPilot

StudyPilot is an AI-powered study assistant that helps users turn notes and PDFs into concise summaries and revision questions. It is built with a React frontend and a FastAPI backend to create a simple workflow for faster study and review.

## Features

- Paste notes and generate a quick summary
- Upload PDF files for analysis
- Generate revision questions automatically
- Clean and modern UI for a simple learning experience
- Copy summary output for quick reuse

## Tech Stack

### Frontend
- React
- Vite
- CSS

### Backend
- FastAPI
- Python

## Project Structure

```bash
studypilot/
├── frontend/
└── backend/
```

## How It Works

1. The user pastes notes or uploads a PDF.
2. The backend processes the content.
3. The app returns:
   - a concise summary
   - revision quiz questions

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/monkeypries/studypilot.git
cd studypilot
```

### 2. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend should run on:

```bash
http://localhost:5173
```

### 3. Run the backend

Open a new terminal:

```bash
cd backend
pip install -r requirements.txt
uvicorn app:app --reload
```

The backend should run on:

```bash
http://127.0.0.1:8000
```

## Environment Variables

For production deployment, the frontend should use an environment variable for the backend URL.

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

In production, update it to your deployed backend URL.

## Usage

- Open the frontend in the browser
- Paste notes or upload a PDF
- Click **Analyze Notes** or **Analyze PDF**
- View the summary and revision questions

## Screenshots

Add your screenshot(s) in this section after uploading them to the repo.

Example:

```md

```

## Future Improvements

- Support scanned PDFs with OCR
- Download summary as PDF or text
- Save history of previous analyses
- Add flashcards and topic-wise quiz generation
- Deploy frontend and backend publicly

## Author

Developed by **Ankur Tripathi**

## Repository Link

[GitHub Repository](https://github.com/monkeypries/studypilot)
