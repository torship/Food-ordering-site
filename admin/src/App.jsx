 import React from 'react'
 import './App.css'
import Navber from './components/Navber/Navber'
import Sideber from './components/Sideber/Sideber'
import { Routes,Route } from 'react-router-dom'
import Add from './pages/Add/Add'
import List from './pages/List/List'
import Orders from './pages/Orders/Orders'
import { ToastContainer, toast } from 'react-toastify';


const App = () => {
  const url = "http://localhost:4000"
  return (
    <div className="app-root">
      <ToastContainer />
      <Navber />
      <div className="app-content">
        <Sideber />
        <main className="main-area">
          <Routes>
            <Route path="/add" element={<Add url={url}/>} />
            <Route path="/list" element={<List url={url}/>} />
            <Route path="/orders" element={<Orders url={url}/>} />
            <Route path="/" element={<Add />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
 
 export default App