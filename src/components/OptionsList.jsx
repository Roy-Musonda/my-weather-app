import { useState } from 'react'
// from previous design **

const OptionsList = ({ cities, setCurrentCity, setCities }) => {
  const [selectedValue, setSelectedValue] = useState('Select a city')

    const handleChange = (e) => {
      const selectedCity = JSON.parse(e.target.value)
      setSelectedValue(`${selectedCity.name}, ${selectedCity.country}`)
      setCurrentCity(selectedCity)
      setCities([])
    }
  return (
    <>
      <select name="results" id="results"
        className='block max-h-full w-full p-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-gray-700 bg-white z-5'
        onChange={handleChange} value={selectedValue}>
          <option value="Select a city" disabled hidden>{selectedValue}</option>
          {cities?.map((city, index) => (
              <option key={index} value={JSON.stringify(city)}>{`${city.name}, ${city.country}`}</option>
          ))}
      </select>
    </>
  )
}

export default OptionsList