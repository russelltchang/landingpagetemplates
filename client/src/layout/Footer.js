import React from "react";
import { Link } from "react-router-dom";
//images
import logo from "/client/public/app/logo.png";

const Footer = () => {
  return (
    <div id="footer-section">
      <div id="footer-container">
        <div className="footer-column">
          <Link to="/">
            <img className="logo" src={logo} loading="lazy" />
          </Link>
          <p id="copyright">Copyright &#169; 2022</p>
        </div>
        <div className="footer-column">
          <h4>Navigation</h4>
          <div className="footerLink">
            <Link to="/privacy">Privacy Policy</Link>
          </div>
          <div className="footerLink">
            <Link to="/license">License</Link>
          </div>
          <div className="footerLink">
            <Link to="/refund">Refund</Link>
          </div>
        </div>
        <div className="footer-column">
          <h4>Support</h4>
          <div className="footerLink">
            <a href="mailto:sleekpages@protonmail.com">Contact</a>
          </div>
          <div className="footerLink">
            <Link to="/documentation">Documentation</Link>
          </div>
        </div>
        <div className="footer-column">
          <h4>Socials</h4>
          <div className="footerLink">
            <a href="https://twitter.com/Pagepick1" target="_blank">
              Twitter
            </a>
          </div>
          <div className="footerLink">
            <a
              href="https://www.indiehackers.com/product/pagepick"
              target="_blank"
            >
              Indie Hackers
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
