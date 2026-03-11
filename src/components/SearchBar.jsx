import React from 'react'
import { Search, MapPin } from 'lucide-react'
import { useState } from 'react'

const SearchBar = ({ getCoordinates, currentCity }) => {
    const [searchTerm, setSearchTerm] = useState('')
    const handleSearchInput = (e) => {
        setSearchTerm(e.target.value)
     }

    const handleSearch = () => {
      getCoordinates(searchTerm)
      setSearchTerm('')
    }

  return (
    <div className='flex items-center border-b border-white max-w-[40%] ml-2'>
        <Search 
            size={14} 
            color='white' 
            className='cursor-pointer'
            onClick={handleSearch}
        />
        <input 
          type="text" 
          className='placeholder:text-white text-2 text-white ml-2 mr-1 max-w-[70%]'
          value={searchTerm} 
          onChange={handleSearchInput}
          placeholder={`${currentCity.name}, ${currentCity.country}`}
        />
        <MapPin size={14} color="white"/>
    </div>
  )
}

export default SearchBar