import { Loader2, CalendarCheck, MapPin, RefreshCcw } from "lucide-react";
import useDailyPlan from "../hooks/useDailyPlan";

const DailyPlan = () => {
  const { plan, weather, loading, error, refresh } = useDailyPlan();

  const getWeatherDescription = (code) => {
    const weatherCodes = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Foggy",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Slight rain",
      63: "Moderate rain",
      65: "Heavy rain",
      71: "Slight snow",
      73: "Moderate snow",
      75: "Heavy snow",
      95: "Thunderstorm"
    };
    return weatherCodes[code] || "Unknown";
  };

  return (
    <section className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Header Row */}
        <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-[#e2001a] flex items-center justify-center">
              <CalendarCheck className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-gray-900 leading-tight">Your Zurich Day Plan</h2>
              <div className="text-xs text-gray-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> Zurich, Switzerland
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => refresh()}
            disabled={loading}
            className={`inline-flex items-center gap-2 text-sm font-medium rounded-md px-3 py-2 border transition-colors \
              ${loading ? "bg-gray-50 text-gray-400 border-gray-200 cursor-not-allowed" : "bg-white text-gray-800 border-gray-200 hover:bg-gray-50"}`}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCcw className="w-4 h-4" />
            )}
            Generate new plan
          </button>
        </div>

        {/* Context Badges */}
        <div className="px-5 pt-4 flex flex-wrap gap-2">
          {weather && (
            <span className="inline-flex items-center gap-2 text-xs text-gray-700 bg-gray-50 border border-gray-200 rounded-md px-2.5 py-1">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#e2001a]"></span>
              Weather: {weather.temperature_2m}°C, {getWeatherDescription(weather.weather_code)} • Wind: {weather.wind_speed_10m} m/s
            </span>
          )}
        </div>

        {/* Content */}
        <div className="px-5 py-4">
          {loading && (
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Preparing your plan…</span>
            </div>
          )}

          {error && (
            <div className="mt-2 p-3 rounded-md bg-red-50 text-red-700 text-sm border border-red-200">
              {error}
            </div>
          )}

          {plan && !loading && (
            <article className="text-[15px] leading-6 text-gray-900 whitespace-pre-line">
              {plan}
            </article>
          )}
        </div>
      </div>
    </section>
  );
};

export default DailyPlan;
