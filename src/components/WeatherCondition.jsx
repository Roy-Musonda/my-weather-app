import React from 'react'
import { weatherConfig } from '../utils/weatherCodeMap.js'

const WeatherCondition = ({ weatherCode }) => {
    const { label } = weatherConfig[weatherCode]

  return (
    <>
        {label && <>{label}</>}
    </>
  )
}

export default WeatherCondition