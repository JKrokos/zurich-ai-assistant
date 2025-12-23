# Zurich AI Assistant

Get personalized activity suggestions for Zurich based on current weather conditions. Uses real-time weather data and Claude AI to recommend what to do today.

![Zurich AI Assistant](zurich-ai-assistant.png)

## What it does

The app fetches Zurich's current weather and asks Claude AI to suggest activities that make sense for the conditions. Simple as that.

## Setup

You'll need Node.js 18+ and an Anthropic API key.

**Backend:**
```bash
cd backend
npm install
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## How it works

- Backend (Express) fetches weather from Open-Meteo API
- Sends weather data to Claude AI for activity suggestions
- Frontend (React) displays the results
- Click refresh to get new suggestions

## Tech

- Backend: Express + Anthropic SDK
- Frontend: React + Vite + Tailwind
- Weather: Open-Meteo API (free, no key needed)
- AI: Claude Sonnet 4

## Deployment

Backend works on Railway, Render, or Heroku. Frontend works on Vercel or Netlify.

Remember to update the API URL in `frontend/src/hooks/useDailyPlan.js` after deploying the backend.
