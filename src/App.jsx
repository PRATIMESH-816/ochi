import React from 'react'
import Navbar from './Component/Navbar'
import LandingPage from './Component/LandingPage'
import Marqee from './Component/Marqee'
import About from './Component/About'
import Eye from './Component/Eye'
import Featured from './Component/Featured'
import LocomotiveScroll from 'locomotive-scroll';
import Card from './Component/Card'
import CenterEye from './Component/CenterEye'

const App = () => {

  new LocomotiveScroll();
  return (
    <div>
      <Navbar/>
      <LandingPage/>
      <Marqee/>
      <About/>
      <Eye/>
      <Featured/>
      <Card/>
      <CenterEye/>  
      
    </div>
  )
}

export default App
