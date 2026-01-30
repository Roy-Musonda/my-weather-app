import { Search } from 'lucide-react'

const SearchCity = () => {
  return (
        <div className="flex mx-4 border-b border-white justify-between rounded">
            <Search color="white" size={32} />
            <input type="text" placeholder="Enter city name" className='px-1' />
        </div>
  )
}

export default SearchCity