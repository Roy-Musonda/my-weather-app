import React from 'react'

const WeatherIcon = ({ name, size}) => {
  return (
    <img src={`/icons/${name}.svg`} style={{ width: `${size}rem`, height: `${size}rem`}} />
  )
}

export default WeatherIcon