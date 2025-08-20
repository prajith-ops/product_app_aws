import React from 'react'
import Login from './components/Login'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Add from './components/Add'
import { Route, Routes } from 'react-router-dom'
import PrivateRouter from './components/PrivateRouter'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/login' element={<Login/>}></Route>
        <Route element={<PrivateRouter/>}>
        <Route path='/add' element={<Add/>}></Route>
        </Route>
        
        <Route path='/' element={<Home/>}></Route>
      </Routes>
      
    </div>
  )
}

export default App
