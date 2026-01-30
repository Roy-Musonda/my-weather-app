import React from 'react'
import bgImage from '../assets/bg2.jpg'

const BackgroundImage = () => {
  return (
    <>
      <div className='absolute inset-0 bg-cover bg-center scale-105' style={{ backgroundImage: `url(${bgImage})` }}/>

      <div className='absolute inset-0 bg-blue-500/30'/>

      <div className='absolute inset-0 bg-linear-to-b from-black/30 via-black/10 to-black/50'/>
    </>
  )
}

export default BackgroundImage