import React from 'react';
import './index.css'
import { useEffect, useState } from 'react'

const App = () => {
  const [searchInput, setSearchInput] = useState('')
  const [weatherData, setWeatherData] = useState({})

  const handleSearchInput = (e) => {
    setSearchInput(e.target.value)
  }

  const getCoordinates = async (cityName) => {
      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=en&format=json`)

      const data = await response.json();
      
      if (!data.results || data.results.length === 0) {
        throw new Error('City not found')
      }

      return {
        latitude: data.results[0].latitude,
        longitude: data.results[0].longitude
      }
  }

  const fetchWeather = async () => {
    try {
      const { latitude, longitude } = await getCoordinates(searchInput)

      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,apparent_temperature_max,precipitation_probability_max&hourly=temperature_2m,weather_code&current=temperature_2m,apparent_temperature,is_day,wind_speed_10m,weather_code&timezone=auto&start_date=2026-01-20&end_date=2026-02-03`)

      const data = await response.json();
      setWeatherData(data)
      console.log(data)
    }
    catch (error) {
      console.log('Failed to fetch data:' ,error)
    }
  }
  
  return (
    <div>
      Weather app
    </div>
  )
}

export default App