// src/App.jsx
import { useState, useEffect } from 'react';
import useWeather       from './hooks/useWeather';
import SearchBar        from './components/SearchBar';
import WeatherCard      from './components/WeatherCard';
import LoadingSpinner   from './components/LoadingSpinner';
import './App.css';

function App() {
  // Load last searched city from localStorage (empty string = nothing searched yet)
  const [city,        setCity]       = useState(() =>
    localStorage.getItem('lastCity') || ''
  );
  const [searchInput, setSearchInput] = useState('');

  const { weather, loading, error } = useWeather(city);

  // Save the city to localStorage whenever it changes
  useEffect(() => {
    if (city) localStorage.setItem('lastCity', city);
  }, [city]);

  function handleSearch() {
    const trimmed = searchInput.trim();
    if (trimmed) setCity(trimmed);
  }

  return (
    <div className="app">
      <h1>🌤️ Weather App</h1>

      <SearchBar
        value={searchInput}
        onChange={setSearchInput}
        onSearch={handleSearch}
      />

      {loading && <LoadingSpinner />}

      {error && (
        <div className="error-card">
          <p>❌ {error}</p>
        </div>
      )}

      {weather && !loading && !error && (
        <WeatherCard weather={weather} />
      )}

      {!city && !loading && (
        <p className="hint">Search for a city to see the weather 🌍</p>
      )}
    </div>
  );
}

export default App;