 import React, { useState } from 'react'
 import Navber from './component/Navber/navber'
 import { assets } from './assets/assets'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/cart/cart'
import PlaceOrder from './pages/placeOrder/placeOrder'  
import "./App.css"
import Footer from './component/Footer/Footer'
import LoginPopUp from './component/LoginPopUp/LoginPopUp'
import Varify from './pages/varify/Varify'
import MyOrders from './pages/MyOrders/MyOrders'


 const App = () => {
  const [showLogin, setshowLogin] = useState(false)
   return (
    <>
    {showLogin?<LoginPopUp setshowLogin={setshowLogin}/>:<></>}
     <div className='app'>
      <Navber setshowLogin={setshowLogin} />
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/order' element={<PlaceOrder/>}/>
        <Route path='/varify' element={<Varify/>}/>
        <Route path='/myorders' element={<MyOrders/>}/>
      </Routes>
     </div>
     <Footer/>
    </>
   )
 }
 
 
 export default App