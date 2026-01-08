import React from 'react'
import "./placeOrder.css"
import { useContext } from 'react'
import { StorContext } from '../../context/StorContext'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'



const placeOrder = () => {
  
  const {getTotalCartAmount,token,food_list,cartItems,url} = useContext(StorContext)

  const [data,setData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"",
    city:"",  
    state:"",
    zipCode:"",
    country:"",
    phone:""
  })

  const onChangeHandler= (event)=>{
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({...data,[name]:value}))
  }
   

  useEffect(()=>{
    console.log(data);
  },[data])


  const subtotal = getTotalCartAmount();
  const deliveryFee = subtotal > 0 ? 30 : 0;
  const total = subtotal + deliveryFee;




  const placeOrder = async(event)=>{
    event.preventDefault();
    let orderItems = [];
    food_list.map((item)=>{
      if(cartItems[item._id]>0){
        let itemInfo = item;
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    })
     let orderData = {
      address: data,
      items: orderItems,
      amount: total,

     }

     let response = await axios.post(`${url}/api/order/place`, orderData, {
      headers: { Authorization: `Bearer ${token}` }
     });

      if(response?.data?.success){
        const { session_url } = response.data;
        // fallback to session_url or url
        const redirectUrl = session_url || response.data?.url;
        if (redirectUrl) window.location.replace(redirectUrl);
      }else{
        alert(response?.data?.message || "Order placement failed. Please try again.");
      }
  }
  return (
    <form onSubmit={placeOrder}  className="place-order">
      <div className="place-order-left">
       <p className="tital"> Delivery Information </p>
       <div className="multi-fields">
        <input required name="firstName" onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First Name' />
        <input required name="lastName" onChange={onChangeHandler} value={data.lastName}  type="text" placeholder='Last Name'/>
       </div>
       <input required name="email" onChange={onChangeHandler} value={data.email}  type="email" placeholder='Email Address'/>
       <input required name="street" onChange={onChangeHandler} value={data.street}  type="text" placeholder='Street' />
       <div className="multi-fields">
        <input name="city" onChange={onChangeHandler} value={data.city}  type="text" placeholder='City' />
        <input required name="state" onChange={onChangeHandler} value={data.state}  type="text" placeholder='State'/>
       </div>
       <div className="multi-fields">
        <input required name="zipCode" onChange={onChangeHandler} value={data.zipCode}  type="text" placeholder='Pin Code' />
        <input required name="country" onChange={onChangeHandler} value={data.country}  type="text" placeholder='Country'/>
       </div>
        <input required name="phone" onChange={onChangeHandler} value={data.phone}  type="text" placeholder='Phone Number' />
      </div>

      <div className="place-order-right">
       <div className="cart-totals">
          <h2>Cart Totals</h2>
          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>${subtotal}</p>
          </div>
          <div className="cart-total-details">
            <p>Delivery Fee</p>
            <p>${deliveryFee}</p>
          </div>
          <hr />
          <div className="cart-total-details total-row">
            <p>Total</p>
            <b>${total}</b>
          </div>
          <button type='submit' className="checkout-btn">Proceed to Pay</button>
        </div>

      </div>
    </form>
   )
}

export default placeOrder