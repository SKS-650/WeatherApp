// src/components/WeatherCard.jsx
import WeatherDetails from './WeatherDetails';

function WeatherCard({ weather }) {
  // Extract the data we need from the API response
  const {
    name,
    sys: { country },
    main: { temp, feels_like, humidity },
    weather: [{ description, icon }],
    wind: { speed },
    visibility,
  } = weather;

  const iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="weather-location">
        <h2>📍 {name}, {country}</h2>
      </div>

      <div className="weather-main">
        <img src={iconUrl} alt={description} className="weather-icon" />
        <div>
          <p className="temperature">{Math.round(temp)}°C</p>
          <p className="description">{description}</p>
        </div>
      </div>

      <WeatherDetails
        humidity={humidity}
        windSpeed={speed}
        visibility={visibility}
        feelsLike={feels_like}
      />
    </div>
  );
}

export default WeatherCard;