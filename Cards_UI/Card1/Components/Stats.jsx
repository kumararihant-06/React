import React from 'react'

const Stats = (statDets) => {
    console.log(statDets)
  return (
    <div className='bg-[#ebeaea] grid grid-cols-3 gap-[0.5] h-20 mt-3 '>
        <div className='border border-r border-gray-200 flex items-center justify-center'>
            <div className='text-center'>
                <h3 className="text-lg text-center">{statDets.likesC}k</h3>
                <p className='text-sm text-[#666565] text-center'>Likes.</p>
            </div>
        </div>
        <div className='border border-l border-r- border-gray-200 flex  items-center justify-center'>
            <div className='text-center'>
                <h1 className="text-lg text-center">{statDets.postsC}</h1>
                <p className='text-sm text-[#666565] text-center'>Posts.</p>
            </div>
        </div>
        <div className=' border border-l border-gray-200 flex items-center justify-center'>
            <div className='text-center'>
                <h3 className="text-lg text-center">{statDets.viewsC}k</h3>
                <p className='text-sm text-[#666565] text-center'>Views.</p>
            </div>
        </div>
    </div>
  )
}

export default Stats