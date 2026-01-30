import React from 'react';
import './index.css'
import { useEffect, useState } from 'react'
import MainWeather from './components/MainWeather';
import BackgroundImage from './components/BackgroundImage'
import Header from './components/Header';

const App = () => {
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
      const { latitude, longitude } = await getCoordinates('Los Angeles')

      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max&hourly=temperature_2m,wind_speed_10m,weather_code,temperature_80m,precipitation_probability&current=temperature_2m,precipitation,is_day,wind_speed_10m,weather_code`)

      const data = await response.json();
      setWeatherData(data)
      console.log(data)
    }
    catch (error) {
      console.log('Failed to fetch data:' ,error)
    }
  }

  useEffect(() => {
    fetchWeather()
  }, [])
  
  return (
    <div className='relative min-h-screen overflow-hidden py-6 max-w-screen'>
      <BackgroundImage />
  
    {/* class="bg-[url(/img/mountains.jpg)] */}
    <div className="relative  flex flex-col justify-center items-center">
        <Header />
        {!weatherData.current ? <p className="text-4xl text-green-600">Loading...</p> : (
        <MainWeather 
          weatherData={weatherData.current}
          cityName='Los Angeles'
        />)}
    </div>
  </div>
  )
}

export default App