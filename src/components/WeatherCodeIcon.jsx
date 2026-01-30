import React from 'react'
import { weatherConfig } from '../utils/weatherCodeMap.js'

const WeatherCodeIcon = ({ weatherCode, isDay, size }) => {
    const data = weatherConfig[weatherCode]
    console.log(data)
    let icon
    if (!data) {
        icon = isDay ? 'clear-day.svg' : 'clear-night.svg'
    } else {
        icon = isDay ? data.day : data.night
    }
    

  return (
    <>
        {data && <img src={`/icons/${icon}`} style={{width: `${size}rem`, height: `${size}rem`}} />}
    </>
  )
}

export default WeatherCodeIcon