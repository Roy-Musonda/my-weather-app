import React from 'react'
import WeatherCodeIcon from './WeatherCodeIcon'
import GlassMorphism from './GlassMorphism'

const ForcastCard = ({ weatherData }) => {
    const hourFormatter = new Intl.DateTimeFormat('en-US', {
        hour: 'numeric',
        hour12: true
    })

  return (
    <div>
        <p>{hourFormatter.format(new Date(weatherData.raw_time))}</p>
        <GlassMorphism>
            <WeatherCodeIcon weatherCode={weatherData.weather_code} size={3.8} isDay={1}/>
        </GlassMorphism>
        <p>{Math.round(weatherData.temperature_2m)}°C</p>
    </div>
  )
}

export default ForcastCard