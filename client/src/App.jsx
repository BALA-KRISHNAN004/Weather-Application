import { useState, useEffect } from 'react';
import axios from 'axios';
import WeatherSearch from './components/WeatherSearch';
import WeatherDisplay from './components/WeatherDisplay';
import History from './components/History';
import './index.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');

  const fetchHistory = async () => {
    try {
      const res = await axios.get('/api/history');
      setHistory(res.data);
    } catch (err) {
      console.error("Failed to fetch history", err);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const searchWeather = async (city) => {
    setError('');
    try {
      const res = await axios.post('/api/weather', { city });
      setWeather(res.data);
      fetchHistory(); // Refresh history
    } catch (err) {
      setWeather(null);
      if (err.response && err.response.data && err.response.data.msg) {
        setError(err.response.data.msg);
      } else {
        setError('Failed to fetch weather');
      }
    }
  };

  return (
    <div className="app-container">
      <h1>Weather App</h1>
      
      <div className="glass-card">
        <WeatherSearch onSearch={searchWeather} />
        {error && <p style={{ color: '#ff6b6b' }}>{error}</p>}
      </div>

      {weather && (
        <div className="glass-card">
          <WeatherDisplay weather={weather} />
        </div>
      )}

      <div className="glass-card">
        <h2>Recent Searches</h2>
        <History history={history} onSelect={setWeather} /> 
        {/* Note: onSelect logic might need adjustment if storing full weather data in history */}
      </div>
    </div>
  );
}

export default App;
