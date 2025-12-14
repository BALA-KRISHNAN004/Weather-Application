import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

function WeatherSearch({ onSearch }) {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city);
      setCity('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="search-container">
      <div className="input-wrapper">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>
      <button type="submit">Search</button>
    </form>
  );
}

export default WeatherSearch;
