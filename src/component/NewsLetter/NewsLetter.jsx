import React from "react";
import "./NewsLetter.css";

export default function NewsLetter() {
  return (
    <div className="NewsLetter">
      <h1> GET EXLUSIVE OFFER ON YOUR EMAIL</h1>
      <p>subscribe to over newsletter and stay updates</p>
      <div> 
        <input type="email" placeholder="Enter email" />
        <button> Subscribe  </button>
      </div>
    </div>
  );
}
