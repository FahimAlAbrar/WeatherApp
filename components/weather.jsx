import React, { useState, useEffect } from 'react'

const api_url = "/api/glax_weather.json?location=&lon=46.9481&lat=7.4474&units=metric"

const Weather = () => {
  const [data, setData] = useState(null)
  const [error, setError] = useState(null)

  async function fetchWeather() {
    try {
      const response = await fetch(api_url)
      const json = await response.json()   // ← await added
      setData(json)
    } catch (err) {
      setError(err.message)
    }
  }

  useEffect(() => {
    fetchWeather() 
  }, [])

  if (error) return <p>Error: {error}</p>
  if (!data) return <p>Loading...</p>      // ← guard for null data

  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px", maxWidth: "360px" }}>
      <h2>{data.city}</h2>
      <img src={data.icon} alt={data.weather} width={80} />
      <p><strong>Weather:</strong> {data.weather}</p>
      <p><strong>Temperature:</strong> {data.temperature} °{data.temperature_unit}</p>
      <p><strong>Humidity:</strong> {data.humidity}%</p>
      <p><strong>Wind Speed:</strong> {data.wind_speed} {data.speed_unit}</p>
      <p><strong>Time:</strong> {data.time}</p>
      <p style={{ fontSize: "12px", color: "gray" }}>{data.credits}</p>
    </div>
  )
}

export default Weather