require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Anthropic = require("@anthropic-ai/sdk");

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Zurich coordinates
const ZURICH_LAT = 47.37;
const ZURICH_LON = 8.52;

// Routes
app.get("/", (req, res) => {
  res.json({
    message: "Zurich Activity Suggestions API",
    endpoints: {
      "/suggestions": "GET - Get AI-powered activity suggestions based on current Zurich weather",
    },
  });
});

app.get("/suggestions", async (req, res) => {
  try {
    // Fetch Zurich weather data
    const weatherResponse = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${ZURICH_LAT}&longitude=${ZURICH_LON}&current=temperature_2m,weather_code,wind_speed_10m&hourly=temperature_2m&timezone=Europe/Zurich`
    );

    if (!weatherResponse.ok) {
      throw new Error("Failed to fetch weather data");
    }

    const weatherData = await weatherResponse.json();

    // Get AI suggestions from Claude
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `Based on the current weather in Zurich, suggest 3-5 activities for today. Weather data: ${JSON.stringify(weatherData.current)}. Be concise and engaging.`,
        },
      ],
    });

    res.json({
      success: true,
      weather: weatherData.current,
      suggestions: message.content[0].text,
    });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({
      success: false,
      error: error.message || "Failed to generate suggestions",
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
