import React, { useEffect, useState } from 'react'
import "./varify.css"
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useContext } from 'react'
import { StorContext } from '../../context/StorContext'
import axios from 'axios'



const Varify = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParam, setSearchParam] = useSearchParams();
  const success = searchParam.get("success");
  const orderId = searchParam.get("orderId");
  const {url} = useContext(StorContext);
  const navigate = useNavigate();

  const varifyPayment = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await axios.post(`${url}/api/order/verify`, {
        orderId: orderId,
        success: success
      });
      
      if (response?.data?.success) {
        console.log("Payment verified successfully");
        navigate("/myorders");
      } else {
        throw new Error("Payment verification failed");
      }
    } catch (err) {
      console.error("Payment verification error:", err);
      setError(err.message || "Payment verification failed");
      setTimeout(() => navigate("/"), 2000); // Redirect after showing error
    } finally {
      setIsLoading(false);
    }
  }

 useEffect(()=>{
    if (orderId && success !== null) {
      varifyPayment();
    }
 },[orderId, success, url])

  console.log(success,orderId);

  return (
    <div className='verify'>
      {isLoading && (
        <div className="spinner"></div>
      )}
      {error && (
        <div className="error">
          {error}
        </div>
      )}
    </div>
  )
}

export default Varify