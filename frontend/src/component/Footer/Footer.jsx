import React from "react";
import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Left Section */}
        <div className="footer-section footer-left">
          <img src={assets.logo} alt="Tomato Logo" className="footer-logo" />
          <p className="footer-description">
            Tomato delivers delicious food from your favorite restaurants right
            to your doorstep. Fast, fresh, and full of flavor.
          </p>
          <div className="footer-socials">
            <a href="#"><img src={assets.facebook_icon} alt="Facebook" /></a>
            <a href="#"><img src={assets.twitter_icon} alt="Twitter" /></a>
            <a href="#"><img src={assets.linkedin_icon} alt="LinkedIn" /></a>
          </div>
        </div>

        {/* Middle Section */}
        <div className="footer-section footer-center">
          <h3>Company</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Delivery</a></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="footer-section footer-right">
          <h3>Get In Touch</h3>
          <ul>
            <li><a href="mailto:lalala@email.com">lalala@email.com</a></li>
            <li><a href="tel:+910258631466">+91 0258631466</a></li>
          </ul>
        </div>
      </div>

      <hr className="footer-divider" />
      <p className="footer-copy">
        © {year} Tomato.com — All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
