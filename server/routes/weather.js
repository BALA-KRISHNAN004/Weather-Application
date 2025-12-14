const express = require('express');
const router = express.Router();
const axios = require('axios');
const SearchHistory = require('../models/SearchHistory');

// POST /api/weather - Get weather and save to history
router.post('/weather', async (req, res) => {
  const { city } = req.body;
  if (!city) return res.status(400).json({ msg: 'City is required' });

  try {
    const apiKey = process.env.OPENWEATHER_API_KEY;
    // Using units=metric for Celsius
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    
    const response = await axios.get(url);
    const data = response.data;

    const weatherData = {
      city: data.name,
      temperature: data.main.temp,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      feelsLike: data.main.feels_like,
    };

    // Save to DB
    const newSearch = new SearchHistory(weatherData);
    await newSearch.save();

    res.json(weatherData);
  } catch (err) {
    if (err.response && err.response.status === 404) {
      return res.status(404).json({ msg: 'City not found' });
    }
    console.error('Weather API Error:', err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

// GET /api/history - Get last 5 searches
router.get('/history', async (req, res) => {
  try {
    const history = await SearchHistory.find().sort({ searchedAt: -1 }).limit(5);
    res.json(history);
  } catch (err) {
    console.error('History Error:', err.message);
    res.status(500).json({ msg: 'Server Error' });
  }
});

module.exports = router;
