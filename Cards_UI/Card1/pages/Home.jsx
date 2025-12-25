import React from 'react'
import Cover from "../Components/Cover";
import Profile from '../Components/Profile'
import About from "../Components/About";
import Stats from "../Components/Stats";
import Social from "../Components/Social";
const Home = (admin) => {

  return (
    <div className='h-100 w-75 bg-[#ebeaea] shrink-0 rounded-3xl'>
       <Cover />
       <Profile profile={admin.user.profilePic}/>
       <About titleDets ={admin.user.title} aboutDets = {admin.user.about}/>
       <Stats likesC={admin.user.likesCount} postsC={admin.user.postsCount} viewsC={admin.user.viewsCount}/>
       <Social />
    </div>
  )
}

export default Home