import React from 'react'
import Nav from './Components/NAv'
import Mainroutes from './Routes/Mainroutes'

const App = () => {
  return (
    <div className='w-screen h-screen bg-gray-800 text-white px-10'>
      <Nav />
      <Mainroutes />
    </div>
  )
}

export default App
