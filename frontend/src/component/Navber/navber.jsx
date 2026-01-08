
import React, { useState } from "react";
import "./navber.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { StorContext } from "../../context/StorContext";
import { useNavigate } from "react-router-dom";

const Navber = ({ setshowLogin }) => {
  const [menu, setmenu] = useState("Home");
  const {getTotalCartAmount,token,setToken } = useContext(StorContext);
  const navigate = useNavigate();
  
   const logout = ()=>{
    setToken("");
    localStorage.removeItem("token");
    navigate("/");
   }

  return (
    <div className="navber">
      <Link to="/">
        <img src={assets.logo} alt="" className="logo" />
      </Link>
      <ul className="navber-menu">
        <Link to="/">
          <li onClick={() => setmenu("Home")} className={menu === "Home" ? "active" : ""}>
            Home
          </li>
        </Link>
        <li onClick={() => setmenu("menu")} className={menu === "menu" ? "active" : ""}>
          menu
        </li>
        <li onClick={() => setmenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>
          mobile app
        </li>
        <li onClick={() => setmenu("contect-us")} className={menu === "contect-us" ? "active" : ""}>
          contect us
        </li>
      </ul>
      <div className="navber-right">
        <img src={assets.search_icon} alt="" />
        <div className="navber-search-icon">
          <Link to="/cart" onClick={() => setmenu("")} >
            <img src={assets.basket_icon} alt="" />
          </Link>
          <div className={getTotalCartAmount() === 0?"":"dot"}></div>
        </div>
       { !token ?
        <button onClick={() => setshowLogin(true)}>sign in</button>
        :<div className="navber-profile">  
        <img src={assets.profile_icon} alt="" />
        <ul className="nav-profile-dropdowwn">
            <li>
              <img src={assets.bag_icon} alt="" /><p>Order</p>
            </li>
            <hr />
            <li onClick={logout}>
              <img src={assets.logout_icon} alt="" /><p>Logout</p>
            </li>
        </ul>
          </div>}
      </div>
    </div>
  );
};

export default Navber;