# Backend

Express server that fetches weather and generates AI suggestions.

## Run it

```bash
npm install
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
npm run dev
```

Server runs on http://localhost:3000

## API

**GET /suggestions**

Returns weather data and AI suggestions for Zurich.

```json
{
  "success": true,
  "weather": {
    "temperature_2m": 9.9,
    "weather_code": 3,
    "wind_speed_10m": 2.6
  },
  "suggestions": "Activity suggestions from Claude..."
}
```

## Deploy

Works on Railway, Render, or Heroku. Don't forget to set the `ANTHROPIC_API_KEY` environment variable.
