import React, { useContext, useState } from 'react';
import './navbar.css';
import logo from '../Assets/logo.png';
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';

export default function Navbar() {
  const [menu, setMenu] = useState("shop");
  const [isOpen, setIsOpen] = useState(false);
  const {getTotalCartItems } = useContext(ShopContext)

  return (
    <div className='Navbar'>
      <div className="nav-logo">
        <img src={logo} alt="" />
        <p>CUSTOMER</p>
      </div>

      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={`nav-manu ${isOpen ? "active" : ""}`}>
        <li onClick={() => { setMenu("shop"); setIsOpen(false); }}>
          <Link style={{ textDecoration: "none", color: '#626262' }} to='/'>Shop</Link>
          {menu === "shop" ? <hr /> : <></>}
        </li>
        <li onClick={() => { setMenu("mens"); setIsOpen(false); }}>
          <Link style={{ textDecoration: "none", color: '#626262' }} to='/mens'>Men</Link>
          {menu === "mens" ? <hr /> : <></>}
        </li>
        <li onClick={() => { setMenu("womens"); setIsOpen(false); }}>
          <Link style={{ textDecoration: "none", color: '#626262' }} to='/womens'>Women</Link>
          {menu === "womens" ? <hr /> : <></>}
        </li>
        <li onClick={() => { setMenu("kids"); setIsOpen(false); }}>
          <Link style={{ textDecoration: "none", color: '#626262' }} to='/kids'>Kids</Link>
          {menu === "kids" ? <hr /> : <></>}
        </li>
      </ul>

      <div className="nav-login-cart">
        <Link to='/login'><button>Login</button></Link>
        <Link to='/cart'>
          <span style={{ color: '#626262' }} className='cart-icon'>
            <FaShoppingCart />
          </span>
        </Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  );
}
