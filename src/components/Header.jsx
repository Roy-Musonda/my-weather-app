import React from 'react'
import SearchCity from './SearchCity'
import { PlusIcon, User } from 'lucide-react'

const Header = () => {

  return (
    <div className='flex justify-between items-center min-w-[80vw] px-4 mb-12'>
        <div><PlusIcon color="white" size={34} /></div>
        <SearchCity />
        <div><User color="white" size={34} /></div>
    </div>
  )
}

export default Header