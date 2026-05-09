# TransMsg — Translation & Mass Messaging Platform

A full-stack platform for cross-border mass messaging with built-in translation, multi-account coordination, and delivery analytics.

## Stack
- **Frontend**: React + Vite + CSS Modules
- **Backend**: Python (FastAPI)
- **Database**: PostgreSQL
- **Translation**: Google Translate API + Microsoft Translator
- **Messaging**: WhatsApp Business API, Telegram Bot API, Twilio SMS

## Project Structure
```
transmsg/
├── frontend/          # React app
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── hooks/
│       ├── utils/
│       └── styles/
├── backend/           # FastAPI app
│   ├── routes/
│   ├── services/
│   ├── models/
│   ├── middleware/
│   └── config/
└── docs/
```

## Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

## Environment Variables
Copy `.env.example` to `.env` and fill in your keys.
