import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart,  } from "react-icons/fa";
import './userDetail.css';
import { Context } from "../context/Context";

export const UserDetails = () => {
  const { itemOrdered}=useContext(Context)
  console.log( itemOrdered)
  return (
    <div className="order-container">
      
      <h2 className="order-title"><FaShoppingCart /> Complete Your Order</h2>

      
      <div className="user-detail">
        <h3>User Information</h3>
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" placeholder="Enter your name" required />

        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" placeholder="Enter your email" required />

        <label htmlFor="number">Number</label>
        <input type="tel" id="number" name="number" placeholder="Enter your number" required />

        <label htmlFor="payment">Payment Method</label>
        <select id="payment" name="payment" required>
          <option value="">-- Select Payment --</option>
          <option value="DebitCard">Debit Card</option>
          <option value="CreditCard"> Credit Card</option>
          <option value="CashOnDelivery"> Cash on Delivery</option>
        </select>
      </div>

     
      <div className="order-summary">
        <h3>Order Summary</h3>
        <ul>
          <li>{itemOrdered.name}</li>
          <li>{itemOrdered.price}</li>
          
        </ul>
        <div>
          <img src={itemOrdered.image} alt={itemOrdered.name} style={{width:'50%'}}/>
        </div>
      
      </div>

     
      <div className="order-action">
        <Link to="/orders">
          <button className="place-order-btn">Place the Order</button>
        </Link>
      </div>
    </div>
  );
};
