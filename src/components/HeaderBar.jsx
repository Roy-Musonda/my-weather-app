import { Menu } from 'lucide-react'
import DateTime from './DateTime'
import OptionsList from './OptionsList'
import SearchBar from './SearchBar'

const HeaderBar = ({ setCities, cities, getCoordinates, setCurrentCity, offsetSeconds, currentCity }) => {
  // remember to implement a debounced search feature instead of users having to always click search
  return (
    <div className='grid grid-cols-[3fr_1fr] min-w-full'>
        <div className='grid grid-rows-2'>
          <div className='flex items-center'>
            <Menu size={20} color='white'/>
            <SearchBar getCoordinates={getCoordinates} currentCity={currentCity} />
          </div>

          {cities && cities.length > 0 && <OptionsList cities={cities} setCities={setCities} setCurrentCity={setCurrentCity}/>}
        </div>
        <DateTime offsetSeconds={offsetSeconds}/>
    </div>
  )
}

export default HeaderBar