import React, { useContext } from "react";
import "./CartItem.css";
import { ShopContext } from "../../context/ShopContext";
import { IoMdAddCircleOutline, IoMdRemoveCircleOutline } from "react-icons/io"; // add icon

export default function CartItem() {
  const {  getTotalCartAmount,all_product, cartItems, removefromCart, addToCart } =useContext(ShopContext);

  return (
    <div className="cartitem">
      <div className="cartitem-format-main">
        <p>Products</p>
        <p>Titles</p>
        <p>Prices</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Actions</p>
      </div>
      <hr />
      {all_product.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id}>
              <div className="cartitem-format">
                <img src={e.image} alt="" className="cart-icon-product-icon" />
                <p>{e.name}</p>
                <p>₹{e.new_price}</p>
                <button className="cartitem-quantity">{cartItems[e.id]}</button>
                <p>₹{e.new_price * cartItems[e.id]}</p>
                <div className="cartitem-actions">
                  <span
                    onClick={() => {
                      removefromCart(e.id);
                    }}
                    className="remove-btn"
                  >
                   <IoMdRemoveCircleOutline />
                  </span>
                  <span
                    onClick={() => {
                      addToCart(e.id);
                    }}
                    className="add-btn"
                  >
                    <IoMdAddCircleOutline />
                  </span>
                </div>
              </div>
              <hr />
            </div>
          );
        }
      })}
      <div className="cartitem-down">
        <div className="cartitem-total">
            <h1>Cart Total</h1>
            <div>
                <div className="cartitem-totalitem">
                    <p>SubTotal</p>
                    <p>₹{ getTotalCartAmount()}</p>
                </div>
                <hr />
                <div className="cartitem-totalitem">
                    <p>Shipping Fee</p>
                    <p>Free</p>
                </div>
                <hr />
                <div className="cartitem-totalitem">
                    <h3>Total</h3>
                    <p>₹{ getTotalCartAmount()}</p>
                </div>
            </div>
            <button> PROCED TO CHECKOUT</button>
        </div>

        <div className="cartitem-promocode">
            <p>It You Have a Promocode, Enter Here</p>
            <div className="cartitem-promobox">
                <input type="text" placeholder="promo code" />
                <button>Submit</button>
            </div>
        </div>
      </div>
    </div>
  );
}
