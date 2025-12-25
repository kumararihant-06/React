import React from 'react'

const Social = () => {
  return (
    <div className=' h-12 rounded-b-3xl grid grid-cols-3'>
            <div className='bg-[#e4e5e4] rounded-bl-3xl border border-r border-gray-200 flex items-center justify-center'><i class="ri-instagram-line"></i></div>
            <div className='bg-[#e4e5e4] border border-l border-r border-gray-200 flex items-center justify-center'><i class="ri-twitter-x-fill"></i></div>
            <div className='bg-[#e4e5e4] rounded-br-3xl border border-l border-gray-200 flex items-center justify-center'><i class="ri-threads-fill"></i></div>
    </div>
  )
}

export default Social