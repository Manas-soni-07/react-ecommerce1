import React from "react";
import "./Footer.css";
import footer_logo from "../Assets/logo_big.png";
import { BsInstagram, BsTwitterX } from "react-icons/bs";
import { RiWhatsappLine } from "react-icons/ri";
import { SlSocialGoogle } from "react-icons/sl";
export default function Footer() {
  return (
    <div className="footer">       
      <div className="footer-logo">
        <img src={footer_logo} alt="" />
        <p>CUSTOMER</p>
      </div>
      <ul className="footer-links">
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contacts</li>
      </ul>
      <div className="footer-social-icon">
        <div className="footer-icon-container">
          <BsInstagram />
        </div>
        <div className="footer-icon-container">
          <RiWhatsappLine />
        </div>
        <div className="footer-icon-container">
          <BsTwitterX />
        </div>
        <div className="footer-icon-container">
        <SlSocialGoogle />
        </div>
      </div>
      <div className="footer-copy-right">
        <hr />
        <p>CopyRight @ 2025 - All Right Reserved.</p>
      </div>
    </div>
  );
}
