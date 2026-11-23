import React from 'react'

import { BrowserRouter,Routes,Route } from 'react-router-dom'
import {useState} from 'react'
import NavBar from "./Components/NavBar"
import Home from "./Pages/Home.jsx"
import Dashboard from "./Pages/Dashboard.jsx"
import Admin from "./Pages/Admin.jsx"

export default function App() {
  let [employeeData, setEmployeeData]=useState([])
  return (
    <div>
      <BrowserRouter>

        <NavBar/>

        <Routes>
          <Route path='/' element = {<Home/>} />
          <Route path='/dashboard' element = {<Dashboard/>} />
          <Route path='/admin' element = {<Admin employeeData={employeeData} setEmployeeData={setEmployeeData}/>} />
        </Routes>

      </BrowserRouter>
    </div>
  )
}
