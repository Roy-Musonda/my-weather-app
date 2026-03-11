import React from 'react'
import SearchCity from './SearchCity'
import { PlusIcon, User } from 'lucide-react'
import OptionsList from './OptionsList'
// from previous design **

const Header = ({ setCities, cities, getCoordinates, setCurrentCity }) => {

  return (
    <div className='flex justify-between items-center min-w-[80vw] px-4 mb-12'>
        <div><PlusIcon color="white" size={34} /></div>
        <div className='flex flex-col items-center'>
          <SearchCity getCoordinates={getCoordinates}/>
          {cities && cities.length > 0 && <OptionsList cities={cities} setCities={setCities} setCurrentCity={setCurrentCity}/>}
        </div>
        <div><User color="white" size={34} /></div>
    </div>
  )
}

export default Header