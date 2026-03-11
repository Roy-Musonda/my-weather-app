import React from 'react'
// from previous design **

const GlassMorphism = (children) => {
  return (
    <div className='backdrop-blur-md bg-white/0 rounded-2xl p-6 text-white'>{children}</div>
  )
}

export default GlassMorphism