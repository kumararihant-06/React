import React from 'react'

const Profile = (pfp) => {
  return (
     <div className="relative px-4 pb-4 ">
        <div 
        className ="absolute -top-12 left-5 h-22 w-22 rounded-full border-4 border-white overflow-hidden">
          <img src={pfp.profile} alt="Profile" 
          className = "h-full w-full object-cover"/>
        </div>
        <div className='absolute left-30 top-2'>
          <p className="text-[#666565] text-sm">exp.</p>
        </div>
    </div>
  );
};

export default Profile;
 