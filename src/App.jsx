import React from 'react';
import './index.css'
import { useEffect, useState } from 'react'
import Layout from './components/Layout'
import MainWeather from './components/MainWeather';
import BackgroundImage from './components/BackgroundImage'
import HeaderBar from './components/HeaderBar'

const App = () => {
  const [weatherData, setWeatherData] = useState({})
  const [cities, setCities] = useState([])
  const [currentCity, setCurrentCity] = useState({name: 'Kitwe', country: 'Zambia'})

  const getCoordinates = async (cityName) => {
      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=en&format=json`)

      const data = await response.json();
      
      if (!data.results || data.results.length === 0) {
        throw new Error('City not found')
      } 
      setCities(data.results)
  }

  const fetchWeather = async (latitude, longitude) => {
    try {
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&timezone=auto&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max&hourly=temperature_2m,wind_speed_10m,weather_code,temperature_80m,precipitation_probability&current=temperature_2m,precipitation,is_day,wind_speed_10m,weather_code`)

      const data = await response.json();
      setWeatherData(data) 
      console.log(data)
    }
    catch (error) {
      console.log('Failed to fetch data:' ,error)
    }
  }

  useEffect(() => {
    if (!currentCity) {
      return
    }
    fetchWeather(currentCity.latitude, currentCity.longitude)
  }, [currentCity])
  
  return (
    <div className='relative min-h-screen overflow-hidden py-4 max-w-screen'>
      <BackgroundImage />
  
    <Layout>
        {/*<Header setCurrentCity={setCurrentCity} cities={cities} getCoordinates={getCoordinates} setCities={setCities}/>*/}
        <HeaderBar 
          setCurrentCity={setCurrentCity} 
          cities={cities} 
          getCoordinates={getCoordinates} 
          setCities={setCities} 
          offsetSeconds={weatherData.utc_offset_seconds}
          currentCity={currentCity}
        />
        {!weatherData.current ? <h2 className="text-4xl mb-0 text-white">Search For a city!</h2> : (
        <MainWeather 
          weatherData={weatherData.current}
          cityName={currentCity.name}
        />)}
    </Layout>
  </div>
  )
}

export default App