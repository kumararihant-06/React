import React from 'react'

const Cover = () => {
  return (
    <div className = 'h-[38%] rounded-3xl overflow-hidden relative px-2 py-2'>
        <img src="https://images.unsplash.com/photo-1597275913902-60b0c4ccfde9?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" 
        className='h-full w-full object-cover rounded-3xl'/>
        
        <div 
        className='absolute bg-[#dedfdf] rounded-3xl  h-11.5 w-28.75 flex items-center justify-center top-0 right-0 mx-3.5 my-3.5 border-2 border-solid border-white shadow-2xl'>
            <button 
            className='text-black px-1 py-[12px]text-md font-bold '
            >Follow <i class="ri-add-fill"></i></button>
        </div>
    </div>
  )
}

export default Cover