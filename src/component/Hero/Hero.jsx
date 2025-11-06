import React from "react";
import "./Hero.css";
import { TfiHandOpen } from "react-icons/tfi";
import { FaArrowRightLong } from "react-icons/fa6";
import hero_image from "../Assets/hero1_image.png";
import hand_icon from "../Assets/hand_icon.png";

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEW ARRIVALS ONLY</h2>
        <div>
          <div className="hero-hand-icon">
            <p>new</p>
            <img src={hand_icon} alt="" />
          </div>
          <p> collections</p>
          <p>for everyone</p>
        </div>
        <div className="hero-latest-btn">
          <div> Latest Collection</div>
          <span>
            <FaArrowRightLong />{" "}
          </span>
        </div>
      </div>

      <div className="hero-right">
        <img src={hero_image} alt="" />
      </div>
    </div>
  );
}
