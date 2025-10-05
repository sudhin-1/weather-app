import './App.css'
import { useState } from 'react';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const API_KEY = '139ab5040c555da1707efef082088869'; 

  const getWeather = async () => {
    if (city.trim() === '') {
      setError('Please enter a city name');
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error('City not found');
      }

      const data = await response.json();
      setWeather(data);
      setError('');
    } catch (err) {
      setError(err.message);
      setWeather(null);
    }
  };

  return (
    <>
      <div className="vh-100 bg-dark d-flex align-items-center justify-content-center">
        <div
          className="d-flex flex-column justify-content-center align-items-center rounded-5 text-light p-4"
          style={{ width: '350px', height: 'auto', backgroundColor: '#1e1e24' }}
        >
          <input
            className="p-2 w-75 rounded-3 mb-2"
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button className="btn btn-primary mb-3" onClick={getWeather}>
            Submit
          </button>
          {error && <p className="text-danger text-center">{error}</p>}

          {weather && (
            <div className="text-center">
              <h4>{weather.name}, {weather.sys.country}</h4>
              <p>Temp: {weather.main.temp}°C</p>
              <p>Humidity: {weather.main.humidity}%</p>
              <p>{weather.weather[0].description}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
