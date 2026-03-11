import { Search } from 'lucide-react'
import { useState } from 'react'
// from previous design **

const SearchCity = ({ getCoordinates }) => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearch = (e) => {
    setSearchTerm(e.target.value)
  }

  return (
        <div className="flex mx-4 border-b border-white justify-between rounded">
            <Search 
              color="white"
              size={32}
              className="cursor-pointer"
              onClick={() => {
                getCoordinates(searchTerm)
                setSearchTerm('')
              }}
            />
            <input type="text" placeholder="Enter city name" className='px-1' onChange={handleSearch} value={searchTerm} />
        </div>
  )
}

export default SearchCity