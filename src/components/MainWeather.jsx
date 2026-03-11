import WeatherIcon from './WeatherIcon'
import WeatherCodeIcon from './WeatherCodeIcon'
import WeatherCondition from './WeatherCondition'
// from previous design **

const MainWeather = ({ weatherData, cityName }) => {

  const { temperature_2m, precipitation, is_day, wind_speed_10m, weather_code } = weatherData

  return (
    <div className="text-white flex flex-col items-center justify-center font-roboto">
        {weatherData ? (
          <>
            <h1 className="text-2xl mb-0">{cityName}</h1>

            <p>{<WeatherCondition weatherCode={weather_code} />}</p>
            <p><WeatherCodeIcon weatherCode={weather_code} isDay={is_day === 1} size={4}/></p>
            <p className='text-8xl'>{Math.round(temperature_2m)}°C</p>

            <p className='text-2xl flex'><WeatherIcon name='wind' size={2.5} />{wind_speed_10m}km/h</p>
          </>) : <h2 className="text-2xl mb-0 text-white">Search For a city!</h2>}
    </div>
  )
}

export default MainWeather