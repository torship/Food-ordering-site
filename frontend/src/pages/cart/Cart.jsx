
import React, { useContext } from "react";
import "./cart.css";
import { StorContext } from "../../context/StorContext";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


 

// const cart = () => {
//   const { cartItems, food_list, removeFromCart } = useContext(StorContext);

//   return (
//     <div className="cart">
//       <div className="cart-item">
//         <div className="cart-item-title">
//           <p>Item</p>
//           <p>Title</p>
//           <p>Price</p>
//           <p>Quantity</p>
//           <p>Total</p>
//           <p>Remove</p>
//         </div>
//         <br />
//         <hr />
//         {food_list.map((item, index) => {
//           if (cartItems[item._id] > 0) {
//             return (
//               <div className="cart-item-title  cart-items-item">
//                 <img src={item.image} alt="" />
//                 <p>{item.name}</p>
//                 <p>{item.price}</p>
//                 <p>{cartItems[item._id]}</p>
//                 <p>{item.price * cartItems[item._id]}</p>
//                 <p className="remove-btn" onClick={() => removeFromCart(item._id)}>🗑</p>

//               </div>
//             );
//           }
//         })}
//       </div>
//       <div className="cart-button">
//         <div className="cart-totals">
//           <h2>Cart Totals</h2>
//           <div>
//             <div className="cart-total-details">
//               <p>SubTotal</p>
//                <p>{70}</p>
//             </div>
//               <hr />
//             <div className="cart-total-details">
//               <p>Delivery Fee</p>
//               <p>{33}</p>
//             </div>
//               <hr />
//             <div className="cart-total-details">
//               <p>Total</p>
//               <b>{0}</b>
//             </div>
//           </div>
//            <button>Proceed to Checkout</button>
//         </div>
//         <div className="cart-promocode">
//           <div>
//             <p>if you have a promo code,Enter it here</p>
//             <div className="cart-promocode-inputs">
//               <input type="text" placeholder="promo code" />
//               <button>submit</button>
//             </div>
//           </div>
//         </div>
//       </div>
    
//     </div>
//   );
// };

// export default cart;




const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount,url } = useContext(StorContext);
  const navigator = useNavigate()

  // calculate totals dynamically
  const subtotal =  getTotalCartAmount()
  const deliveryFee = subtotal > 0 ? 30 : 0;
  const total = subtotal + deliveryFee

  return (
    <div className="cart">
      <div className="cart-item">
        <div className="cart-item-title">
          <p>Item</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <hr />
        {food_list.map((item) => {
          if (cartItems[item._id] > 0) {
            return (
              <div key={item._id} className="cart-items-item">
                <img src={url+"/images/"+item.image} alt={item.name} />
                <p>{item.name}</p>
                <p>${item.price}</p>
                <div className="quantity-control">
                  <button>-</button>
                  <span>{cartItems[item._id]}</span>
                  <button>+</button>
                </div>
                <p>${item.price * cartItems[item._id]}</p>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item._id)}
                >
                  🗑
                </button>
              </div>
            );
          }
          return null;
        })}
      </div>

      <div className="cart-bottom">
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
       
          {getTotalCartAmount()>0?
          <button className="checkout-btn" onClick={()=>navigator('/order')}>Proceed to Checkout</button>:
          <button className="checkout-btn" disabled>Proceed to Checkout</button>
          }
         
        </div>

        <div className="cart-promocode">
          <p>If you have a promo code, enter it below:</p>
          <div className="promo-input-group">
            <input type="text" placeholder="Promo code" />
            <button>Apply</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
