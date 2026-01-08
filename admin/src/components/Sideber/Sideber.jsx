import React from 'react'
import './Sideber.css'
import { assets } from '../../assets/assets'
import { Link,NavLink } from 'react-router-dom'

const Sideber = () => {
  return (
    <div className='sideber'> 
     <div className="sideber-options">
      <NavLink to="/add" className='sideber-link'> 
      <div className="sideber-option">
        <img src={assets.add_icon} alt="" />
        <p>Add Item</p>
      </div>
      </NavLink>

      <NavLink to="/list" className='sideber-link'> 
      <div className="sideber-option">
      <img src={assets.order_icon} alt="" />
        <p>List Item</p>
      </div>
        </NavLink> 

        <NavLink to="/orders" className='sideber-link'> 
       <div className="sideber-option">
        <img src={assets.order_icon} alt="" />
        <p>order</p>
      </div>
        </NavLink>
     </div>
    </div>
  )
}

export default Sideber