import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Register from './react/Register'
import Login from './react/Login'
import Dashboard from './react/Dashboard'

const App = () => {
  return (
    <div>
      
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/dashboard' element={<Dashboard/>}/>
               
      
      </Routes>
      
      
    </div>
  )
}

export default App
