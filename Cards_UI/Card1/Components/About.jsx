import React from 'react'

const About = (dets) => {
  return (
    <div className="mt-8 ">
        <h1 className='text-black px-5 decoration-[<200>] text-xl'>{dets.titleDets}</h1>
        <h3 className = "text-[#666565] px-5 py-1 ">{dets.aboutDets}</h3>
        </div>
  )
}

export default About