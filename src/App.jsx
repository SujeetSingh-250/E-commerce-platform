import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from './Component/Home'
import Detail from './Component/Detail'


const App = () => {
  return (
    <div className='h-screen w-screen flex'>
       <Routes>
        <Route path='/' element = {<Home/>}/>
        <Route path='/detail/:id' element = {<Detail/>}/>
       </Routes>
    </div>
  )
}

export default App
















      {/* <Routes>
        <Route path='/' element = {<Home/>}/>
      </Routes> */}