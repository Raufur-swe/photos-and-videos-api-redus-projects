import React from 'react'

const ResultCard = ({ e }) => {
  return (
    <div className=' w-[18vw] h-80 bg-white rounded ' >
      {e.type === "photo" ? <img className='h-full w-full object-cover object-center ' src={e.src} alt="" />:""}
      {e.type === "video" ? <video autoPlay loop muted className='h-full w-full object-cover object-center ' src={e.src} alt=""></video>:""}
      <h1 className='text-black' >{e.title}</h1>
    </div>
  )
}

export default ResultCard