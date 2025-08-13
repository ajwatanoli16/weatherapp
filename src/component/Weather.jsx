import React, { useState } from "react";
import { useWeather } from "../hooks/useWeather";




function Weather() {
  const [city, setCity] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const { data, error, isLoading } = useWeather(searchCity);

  const handleSearch = () => {
    setSearchCity(city);
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div
      style={{
         background: "linear-gradient(to right, #fbc2eb, #a18cd1)",
         display: "flex",
         justifyContent: "center",
         alignItems: "center",
         fontFamily: "'Poppins', sans-serif",
         padding: "280px",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(12px)",
          padding: "40px",
          borderRadius: "20px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
          textAlign: "center",
          width: "750px",
          color: "white",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>🌤 Weather App</h2>

        <div style={{ marginBottom: "20px", display: "flex", justifyContent: "center" }}>
          <input
            type="text"
            placeholder="Enter city name"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={{
              padding: "10px",
              width: "70%",
              borderRadius: "10px 0 0 10px",
              border: "none",
              outline: "none",
            }}
          />
          <button
            onClick={handleSearch}
            style={{
              padding: "10px 20px",
              borderRadius: "0 10px 10px 0",
              border: "none",
              background: "#00aaff",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            🔍
          </button>
        </div>

        {isLoading && <p>Loading...</p>}
        {error && <p style={{ color: "#ff4f4f" }}>{error.message}</p>}

        {data && (
          <div>
          
            <div
              style={{
                background: "linear-gradient(135deg, #00c6ff, #0072ff)",
                borderRadius: "15px",
                padding: "20px",
                marginBottom: "20px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
            >
              <h3 style={{ fontSize: "1.8rem", marginBottom: "10px" }}>
                {data.name}
              </h3>
              <p style={{ fontSize: "1.2rem" }}>
                {data.weather[0].description.toUpperCase()}
              </p>
              <h1 style={{ fontSize: "3rem", margin: "10px 0" }}>
                {data.main.temp}°C
              </h1>
            </div>

           
            <p
              style={{
                background: "rgba(0, 162, 255, 0.3)",
                padding: "10px",
                borderRadius: "10px",
                fontStyle: "italic",
                fontSize: "0.9rem",
                marginBottom: "20px",
              }}
            >
              {data.main.temp > 30
                ? "It’s a hot day — stay hydrated! 💧"
                : data.main.temp < 10
                ? "Cold outside — dress warmly! 🧥"
                : "The weather’s nice — enjoy your day! 🌼"}
            </p>

         
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                gap: "15px",
                marginBottom: "15px",
              }}
            >
              <div style={cardStyle}>
                🌡 <strong>Feels Like:</strong>
                <p>{data.main.feels_like}°C</p>
              </div>
              <div style={cardStyle}>
                💧 <strong>Humidity:</strong>
                <p>{data.main.humidity}%</p>
              </div>
              <div style={cardStyle}>
                💨 <strong>Wind:</strong>
                <p>{data.wind.speed} m/s</p>
              </div>
              <div style={cardStyle}>
                📍 <strong>Pressure:</strong>
                <p>{data.main.pressure} hPa</p>
              </div>
            </div>

          
            <div
              style={{
                background: "rgba(0, 162, 255, 0.3)",
                padding: "15px",
                borderRadius: "12px",
              }}
            >
              🌅 <strong>Sunrise:</strong> {formatTime(data.sys.sunrise)} <br />
              🌇 <strong>Sunset:</strong> {formatTime(data.sys.sunset)} <br />
              👀 <strong>Visibility:</strong> {data.visibility / 1000} km
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const cardStyle = {
  background: "linear-gradient(135deg, #00c6ff, #0072ff)",
  padding: "15px",
  borderRadius: "12px",
  color: "white",
  boxShadow: "0 3px 10px rgba(0,0,0,0.2)",
  textAlign: "center",
};

export default Weather;
