// src/components/WeatherDetails.jsx
function WeatherDetails({ humidity, windSpeed, visibility, feelsLike }) {
  const details = [
    { icon: '💧', label: 'Humidity',    value: `${humidity}%` },
    { icon: '🌬️', label: 'Wind',        value: `${Math.round(windSpeed * 3.6)} km/h` },
    { icon: '👁️', label: 'Visibility',  value: `${(visibility / 1000).toFixed(1)} km` },
    { icon: '🌡️', label: 'Feels like',  value: `${Math.round(feelsLike)}°C` },
  ];

  return (
    <div className="weather-details">
      {details.map(d => (
        <div key={d.label} className="detail-item">
          <span className="detail-icon">{d.icon}</span>
          <div>
            <p className="detail-label">{d.label}</p>
            <p className="detail-value">{d.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default WeatherDetails;