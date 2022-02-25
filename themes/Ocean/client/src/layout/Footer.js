import React from "react";
import logo from "/client/public/logo.png";

const Footer = () => {
  let handleLogoClick = () => {
    window.location.reload(true);
  };

  return (
    <div id="footer-section">
      <div id="footer-container">
        <div className="footerRows">
          <div className="footerRow" id="footerRow1">
            <div>
              <img
                className="logo"
                src={logo}
                loading="lazy"
                onClick={handleLogoClick}
              />
            </div>
            <div className="socials">
              <i
                className="fa fa-facebook-official fa-lg"
                aria-hidden="true"
              ></i>
              <i className="fa fa-twitter fa-lg" aria-hidden="true"></i>
              <i className="fa fa-instagram fa-lg" aria-hidden="true"></i>
            </div>
          </div>
          <div className="footerRow" id="footerRow2">
            <div>&copy; 2023 Ocean, All Rights Reserved</div>
            <div>
              <a>About</a>
              <a>FAQ</a>
              <a>Contact</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
