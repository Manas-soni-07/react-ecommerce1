import React, { createContext, useState } from "react";
import all_product from "../component/Assets/all_product";

export const ShopContext = createContext(null);
const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index < all_product.length; index++) {
    cart[index] = 0;
  }
  return cart;
};
const ShopContextProvider = (props) => {
  const [cartItems, setCartItem] = useState(getDefaultCart());

  console.log(cartItems);

  const addToCart = (itemId) => {
    setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    console.log(cartItems);
  };

  const removefromCart = (itemId) => {
    setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const getTotalCartAmount = () => {
  let totalAmount = 0;

  for (const item in cartItems) {
    if (cartItems[item] > 0) {
      const itemInfo = all_product.find(
        (product) => product.id === Number(item));
      if (itemInfo) {
        totalAmount += itemInfo.new_price * cartItems[item];
      }
    }
  }

  return totalAmount;
};

const getTotalCartItems = ()=>{
    let totalItem = 0 
    for(const item in cartItems){
      if( cartItems[item]>0){
       totalItem += cartItems[item]
      }
    }
    return totalItem
}
  
  const contextValue = {
    all_product,
    cartItems,
    getTotalCartItems,
    getTotalCartAmount,
    addToCart,
    removefromCart,
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
