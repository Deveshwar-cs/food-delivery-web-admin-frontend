import React from "react";
import "./Navbar.css";
import {assets} from "../../assets/assets.js";

const Navbar = () => {
  return (
    <div className="navbar">
      <img alt="logo" src={assets.logo} className="logo" />
      <img alt="profile" src={assets.profile_image} />
    </div>
  );
};

export default Navbar;
