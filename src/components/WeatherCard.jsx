import React, { useState } from "react";
import axios from "axios";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const fetchWeather = async () => {
    if (!city.trim()) return;

    setLoading(true); // start loader

    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      setWeather(response.data);
      console.log(response.data)
    } catch (error) {
      alert("City not found");
    } finally {
      setLoading(false); // stop loader
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center 
bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] p-6">

      <div className="w-full max-w-md 
  bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl 
  text-purple-200 border border-white/10">

        {/* Header */}
        <h2 className="text-3xl font-bold text-center mb-6 tracking-wide text-purple-100">
          Weather App
        </h2>

        {/* Search Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
            className="w-full px-4 py-2 rounded-xl text-white 
        bg-white/10 border border-white/20 
        focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-purple-300"
          />
          <button
            onClick={fetchWeather}
            disabled={loading}
            className={`px-5 py-2 rounded-xl shadow font-semibold text-white transition
      bg-gradient-to-r from-purple-600 to-fuchsia-600 
      hover:from-purple-700 hover:to-fuchsia-700
      disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2`}
          >
            {loading && (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            )}
            {loading ? "Loading..." : "Search"}
          </button>
        </div>

        {/* Weather Info */}
        {weather && (
          <div className="mt-6 bg-white/10 backdrop-blur-xl p-6 rounded-xl shadow-lg border border-white/10">

            <h3 className="text-xl font-semibold mb-2 text-center text-purple-100">
              {weather.name}, {weather.sys.country}
            </h3>

            <div className="text-center">
              <p className="text-6xl font-bold text-purple-200 drop-shadow-lg">
                {Math.round(weather.main.temp)}°C
              </p>

              <p className="capitalize mt-2 text-lg opacity-80 text-purple-300">
                {weather.weather[0].description}
              </p>
            </div>

            {/* Extra Details */}
            <div className="flex flex-col items-center gap-4 mt-6 text-center">

              <div className="bg-white/10 p-4 rounded-xl w-full max-w-[200px] border border-white/10">
                <p className="text-sm text-purple-300">Humidity</p>
                <p className="text-lg font-bold text-purple-100">{weather.main.humidity}%</p>
              </div>

              <div className="bg-white/10 p-4 rounded-xl w-full max-w-[200px] border border-white/10">
                <p className="text-sm text-purple-300">Wind Speed</p>
                <p className="text-lg font-bold text-purple-100">{weather.wind.speed} m/s</p>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>

  );
};

export default Weather;
