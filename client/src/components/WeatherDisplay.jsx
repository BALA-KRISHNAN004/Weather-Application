import { WiHumidity, WiStrongWind, WiThermometer } from 'react-icons/wi';

function WeatherDisplay({ weather }) {
  if (!weather) return null;

  const iconUrl = `http://openweathermap.org/img/wn/${weather.icon}@4x.png`; // High res icon

  return (
    <div className="weather-container">
      <div className="weather-main">
        <div className="weather-header">
           <h2>{weather.city}</h2>
           <p className="desc">{weather.description}</p>
        </div>
        <div className="weather-icon-wrapper">
            <img src={iconUrl} alt={weather.description} className="weather-icon" />
        </div>
        <h1 className="temp">{Math.round(weather.temperature)}°</h1>
      </div>

      <div className="weather-details-grid">
        <div className="detail-card">
          <WiHumidity className="detail-icon" />
          <div className="detail-info">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{weather.humidity ?? '-'}%</span>
          </div>
        </div>
        <div className="detail-card">
          <WiStrongWind className="detail-icon" />
          <div className="detail-info">
            <span className="detail-label">Wind</span>
            <span className="detail-value">{weather.windSpeed ?? '-'} m/s</span>
          </div>
        </div>
        <div className="detail-card">
           <WiThermometer className="detail-icon" />
           <div className="detail-info">
            <span className="detail-label">Feels Like</span>
            <span className="detail-value">
              {weather.feelsLike !== undefined ? Math.round(weather.feelsLike) : '-'}°
            </span>
           </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherDisplay;
