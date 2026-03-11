import ForcastCard from './ForcastCard'

const HourlyForcastList = ({ hourly }) => {
    const { time, temperature_2m, precipitation_probability, weather_code } = hourly

    return (
        <div>
            <p>Hourly Forcast</p>
            <div className='flex flex-row justify-center items-center'>
                {time?.slice(1, 10).map((raw_time, index) => (
                    <ForcastCard 
                        key={index}
                        weatherData={{
                            raw_time,
                            temperature_2m: temperature_2m[index],
                            precipitation_probability: precipitation_probability[index],
                            weather_code: weather_code[index]
                        }}
                    />
                ))}
            </div>
        </div>
    )
}

export default HourlyForcastList