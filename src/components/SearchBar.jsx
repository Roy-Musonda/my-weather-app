import React from 'react'
import { Search, MapPin } from 'lucide-react'
import { useState } from 'react'

const SearchBar = ({ getCoordinates }) => {
    const [searchTerm, setSearchTerm] = useState('Kitwe, Zambia')
    const handleSearch = (e) => {
        setSearchTerm(e.target.value)
     }
  return (
    <div className='flex items-center border-b border-white max-w-[40%] ml-2'>
        <Search 
            size={14} 
            color='white' 
            className='cursor-pointer'
            onClick={() => getCoordinates(searchTerm)}
        />
        <input type="text" className='text-2 text-white ml-2 mr-1 max-w-[70%]'
        value={searchTerm} onChange={handleSearch}/>
        <MapPin size={14} color="white"/>
    </div>
  )
}

export default SearchBar