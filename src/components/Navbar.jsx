import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* Logo */}
      <h2 className="logo">
        Tech<span>Wab</span>
      </h2>

      {/* Desktop Navbar Links */}
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#features">Features</a>
         <Link to="/about">About Us</Link>
        <a href="#reviews">Reviews</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact</a>
         
        
      </div>

      {/* Hamburger Icon */}
    <div
  className="menu-icon"
  onClick={() => setMenuOpen(!menuOpen)}
>
  {menuOpen ? "✖" : "☰"}
</div>

      {/* Desktop Login Button */}
      <div className="nav-actions">
        <Link to="/login">
          <button className="login-btn">
            Login
          </button>
        </Link>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "active" : ""}`}>

        <a href="#home">Home</a>
        <a href="#features">Features</a>
          <Link to="/about">About Us</Link>
        <a href="#reviews">Reviews</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact</a>
       

        <Link to="/login">
          <button className="login-btn">
            Login
          </button>
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;