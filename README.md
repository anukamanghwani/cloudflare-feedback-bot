# Cloudflare Feedback Dashboard

A prototype feedback management system built with Cloudflare Workers and Workers AI.

## Cloudflare Products Used

- **Cloudflare Workers** - Serverless application hosting
- **Workers AI** - AI-powered feedback analysis (Llama 3)
- **D1 Database** - SQL database for feedback storage

## Setup Instructions

### 1. Create D1 Database

```bash
npx wrangler d1 create feedback-db
```

Copy the `database_id` from the output and update it in `wrangler.jsonc`:

```jsonc
"d1_databases": [
  {
    "binding": "DB",
    "database_name": "feedback-db",
    "database_id": "your-database-id-here"  // Replace this
  }
]
```

### 2. Initialize Database Schema

For local development:
```bash
npx wrangler d1 execute feedback-db --local --file=./schema.sql
```

For production:
```bash
npx wrangler d1 execute feedback-db --remote --file=./schema.sql
```

### 3. Run Locally

```bash
npm run dev
```

Visit `http://localhost:8787/`

### 4. Deploy

```bash
npm run deploy
```

## Features

### Frontend
- Clean Cloudflare-branded UI
- Real-time feedback display with dates
- AI-powered chat interface
- No frontend framework required

### Backend
- `/feedback` - Returns all feedback from D1 (falls back to mock data)
- `/chat` - AI analysis of feedback using Workers AI
- Automatic fallback to mock data if D1 is not configured

## Architecture

The app queries D1 for feedback data but gracefully falls back to in-memory mock data if:
- D1 is not configured
- Database query fails
- Running in development without D1

This makes it easy to develop locally without database setup while being production-ready when deployed.
