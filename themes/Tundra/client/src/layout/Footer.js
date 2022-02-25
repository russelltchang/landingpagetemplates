import React from "react";
import logo1 from "/client/public/logo1.png";

const Footer = () => {
  return (
    <div id="footer-section">
      <div id="footer-container">
        <div className="footerColumn" id="footerColumn1">
          <div>
            <a href="/">
              <img className="logo" src={logo1} loading="lazy" />
            </a>
          </div>
          <div className="description">
            Helping you increase conversions one upgrade at a time.
          </div>
          <div className="socials">
            <i className="fa fa-facebook-official fa-lg" aria-hidden="true"></i>
            <i className="fa fa-twitter fa-lg" aria-hidden="true"></i>
            <i className="fa fa-instagram fa-lg" aria-hidden="true"></i>
            <i className="fa fa-pinterest fa-lg" aria-hidden="true"></i>
            <i className="fa fa-linkedin fa-lg" aria-hidden="true"></i>
          </div>
          <div>&copy; 2021 Sketch, All Rights Reserved</div>
        </div>
        <div className="footerColumn" id="footerColumn2">
          <h3>Company</h3>
          <div>
            <span className="footerLink">About</span>
          </div>
          <div>
            <span className="footerLink">Careers</span>
          </div>
          <div>
            <span className="footerLink">Blog</span>
          </div>
          <div>
            <span className="footerLink">Contact</span>
          </div>
        </div>
        <div className="footerColumn" id="footerColumn3">
          <h3>Support</h3>
          <div>
            <span className="footerLink">Guides</span>
          </div>
          <div>
            <span className="footerLink">Documentation</span>
          </div>
          <div>
            <span className="footerLink">Help Desk</span>
          </div>
          <div>
            <span className="footerLink">Pricing</span>
          </div>
        </div>
        <div className="footerColumn" id="footerColumn4">
          <h3>Subscribe</h3>
          <div>
            A weekly newsletter of the latest updates sent to your inbox
          </div>
          <div>
            <form>
              <input required type="email" placeholder="E-mail address" />
              <button type="submit">
                <i className="fa fa-arrow-right fa-lg" aria-hidden="true"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
