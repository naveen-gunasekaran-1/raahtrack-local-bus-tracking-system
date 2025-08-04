import React from "react";
import "./Navbar.css";
const Navbar = () => {
  return (
    
    <nav className="navbar">
      <div className="navbar-brand">RaahTrack</div>
      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/driver">Driver</a></li>
        <li><a href="/passenger">Passenger</a></li>
        <li><a href="/complaints">Complaints</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
