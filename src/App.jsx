import React from 'react'
import Header from './components/Header'
import Login from './components/Login'
import { createBrowserRouter } from 'react-router-dom'
import Browse from './components/Browse'

const App = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className='bg-black absolute w-full object-cover h-full z-0'>
        <img className="inset-0 opacity-50"
          src="https://assets.nflxext.com/ffe/siteui/vlv3/c95abc7a-8124-4630-bb7a-3b160bdc6de3/web/IN-en-20250915-TRIFECTA-perspective_d3d87aa7-58ed-4c6b-98dc-231ed05ba675_large.jpg"
          alt="bg-image"
          
        />
      </div>
      
      <Header />
      <Login />
    </div>
  )
}

export default App;