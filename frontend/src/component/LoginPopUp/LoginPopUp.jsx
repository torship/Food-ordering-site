import React, { useState, useEffect, use } from "react";
import "./LoginPopUp.css";
import { assets } from "../../assets/assets";
import { useContext } from "react";
import { StorContext } from "../../context/StorContext";
import axios from "axios";
 
// ================= write by chatgpt ======================
 

  const LoginPopUp = ({ setshowLogin }) => {
  const [currState, setcurrState] = useState("login");
  const {url,token,setToken}= useContext(StorContext);
 


  const [data,setData] = useState({
    name:"",
    email:"",
    password:""
  })
   
  const onChangeHandler= (event)=>{
    const name = event.target.name;
    const value = event.target.value;
    setData(data=>({...data,[name]:value}))
  }

   const onLogin = async(event)=>{
    event.preventDefault();
    let newurl = url;
    if(currState==="login"){
      newurl += "/api/user/login"
    }else{
      newurl += "/api/user/register"
    }
    try{
      const response = await axios.post(newurl, data);
      if (response?.data?.success || response?.data?.token) {
        const token = response.data.token;
        setToken(token);
        localStorage.setItem("token", token);
        setshowLogin(false);
      } else {
        alert(response?.data?.message || "Login failed. Please try again.");
      }
    }catch(err){
      console.error(err);
      alert(err?.response?.data?.message || "An error occurred. Please try again.");
    }
   }
  // 🧠 Disable background scroll when popup is active
  useEffect(() => {
    document.body.style.overflow = "hidden"; // stop scroll
    return () => {
      document.body.style.overflow = "auto"; // restore scroll
    };
  }, []);


  return (
    <div className="login-popup" onClick={() => setshowLogin(false)}>
      <form
        onSubmit={onLogin}
        className="login-popup-container"
        onClick={(e) => e.stopPropagation()} // prevents closing when clicking inside
      >
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            onClick={() => setshowLogin(false)}
            src={assets.cross_icon}
            alt="close"
          />
        </div>

        <div className="login-popup-inputs">
          {currState === "sign up" && (
            <input onChange={onChangeHandler} value={data.name} type="text" name="name" placeholder="Enter your name" required />
          )}
          <input onChange={onChangeHandler} value={data.email} type="email" name="email" placeholder="Enter your email" required />
          <input
            onChange={onChangeHandler}
            value={data.password}
            type="password"
            name="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit">
          {currState === "sign up" ? "Create Account" : "Login"}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>
            By continuing, I agree to the <b>Terms of Use</b> & <b>Privacy Policy</b>.
          </p>
        </div>

        {currState === "login" ? (
          <p>
            Don’t have an account?{" "}
            <span onClick={() => setcurrState("sign up")}>Sign up</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setcurrState("login")}>Login</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopUp;
