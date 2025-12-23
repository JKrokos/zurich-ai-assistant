import { useCallback, useEffect, useRef, useState } from "react";

async function fetchDailyPlan(signal) {
  const res = await fetch("http://localhost:3000/suggestions", { signal });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Failed to fetch plan: ${res.status} ${txt}`);
  }

  const data = await res.json();
  return data;
}

export default function useDailyPlan() {
  const [plan, setPlan] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const abortRef = useRef(null);

  const fetchData = useCallback(async () => {
    if (abortRef.current) {
      abortRef.current.abort();
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    try {
      const data = await fetchDailyPlan(controller.signal);

      if (controller.signal.aborted) {
        return;
      }

      setPlan(data.suggestions || "");
      setWeather(data.weather || null);
    } catch (e) {
      if (e?.name === "AbortError") {
        return;
      }
      setError(e?.message || "Failed to fetch data from backend");
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchData();
    return () => {
      if (abortRef.current) {
        abortRef.current.abort();
      }
    };
  }, [fetchData]);

  return {
    plan,
    weather,
    loading,
    error,
    refresh: fetchData,
  };
}
