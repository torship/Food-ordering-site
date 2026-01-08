import React from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/assets";
import { useState } from "react";

const ExploreMenu = ({catagory, setCategory}) => {
   
  return (
    <div className="explore-Menu" id="explore-menu">
      <h1>Explore our Menu</h1>
      <p className="explore-menu-text">
      Choose from a diverse menu featuring a delectable array of dishes. Our mission is to satisfy your cravings and elevate your dining experience, one delicious meal at a time.
      </p>
      <div className="explore-menu-list">
        {menu_list.map((item, index)=>{
             return(
                <div onClick={()=>setCategory(prev=>prev===item.menu_name?"all":item.menu_name)} key={index}  className={`explore-menu-list-item ${catagory===item.menu_name?"active":""}`}>
                     <img  src={item.menu_image} alt={item.name} />
                     <p>{item.menu_name}</p>
                 </div> 
            )
        })}
       </div>
    </div>
  );
};

export default ExploreMenu;
