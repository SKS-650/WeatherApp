// src/hooks/useWeather.js
import { useState, useEffect } from 'react';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function useWeather(city) {
  const [weather, setWeather]   = useState(null);
  const [loading, setLoading]   = useState(false);
  const [error,   setError]     = useState(null);

  useEffect(() => {
    // Don't fetch if there's no city
    if (!city) return;

    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError(null);

      try {
        const url = `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`;
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          // 404 means city not found
          if (response.status === 404) throw new Error('City not found 🏙️');
          throw new Error('Something went wrong. Please try again.');
        }

        const data = await response.json();
        setWeather(data);
      } catch (err) {
        // AbortError means we cancelled — not a real error
        if (err.name !== 'AbortError') {
          setError(err.message);
          setWeather(null);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();

    // Cleanup: cancel the request if city changes before it finishes
    return () => controller.abort();
  }, [city]); // re-run whenever city changes

  return { weather, loading, error };
}

export default useWeather;