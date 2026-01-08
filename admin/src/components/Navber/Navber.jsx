import React from 'react'
import './Navber.css'
import { assets } from "../../assets/assets";

const Navber = () => {
  return (
    <div className='navber'>
    <img className='logo' src={assets.logo} alt="" />
    <img src={assets.profile_image} alt="" className="profile" />
    </div>
  )
}

export default Navber