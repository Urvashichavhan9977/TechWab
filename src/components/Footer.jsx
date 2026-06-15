import "../styles/Footer.css";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left Side */}
        <div className="footer-brand">
          <h2>TechWab</h2>
<h4 className="typing-text">
  Turn WhatsApp Conversations into
  <span> Revenue</span>
</h4>

          <p>
            Engage customers instantly, automate responses,
            generate leads and drive conversions through
            AI-powered WhatsApp automation.
          </p>
        </div>

        {/* Product */}
        <div className="footer-column">
          <h3>PRODUCT</h3>

          <ul>
           
            <li>
  <a href="#features">WhatsApp Marketing</a>
</li>
            <li>WhatsApp Commerce</li>
   <li>
  <span
    onClick={() => {
      document
        .getElementById("ai-chatbots")
        ?.scrollIntoView({ behavior: "smooth" });
    }}
    style={{ cursor: "pointer" }}
  >
    AI Chatbots
  </span>
</li>
          </ul>
        </div>

        {/* Company */}
        <div className="footer-column">
          <h3>COMPANY</h3>

     <ul>
  <li>
    <Link to="/about">About Us</Link>
  </li>

  <li>
    <a href="#contact">Contact</a>
  </li>

  <li>
    <a href="#">Support</a>
  </li>
</ul>
        </div>

        {/* Legal */}
        <div className="footer-column">
          <h3>LEGAL</h3>

          <ul>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Refund Policy</li>
          </ul>
        </div>

      </div>

      <hr />

      {/* Bottom Footer */}

      <div className="footer-bottom">

        <div className="social-icons">

          <a href="#">
            <FaLinkedinIn />
          </a>

          <a href="#">
            <FaFacebookF />
          </a>

          <a href="#">
            <FaInstagram />
          </a>

          <a href="#">
            <FaTwitter />
          </a>

        </div>

        <p>
          © 2026 <strong>TechAI</strong>. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;