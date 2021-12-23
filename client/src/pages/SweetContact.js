import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const SweetContact = () => {
  let [sidenav, setSidenav] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  let handleNavClick = () => {
    setSidenav((sidenav) => !sidenav);
  };

  return (
    <div id="sweet">
      <div id="title-section">
        <div id="title-container">
          <h1>Anatomy of Art</h1>
          <h2>Taking you on a journey to a land far away.</h2>
        </div>
      </div>

      <div id="nav-section">
        <div id="nav-container">
          <i
            className="fa fa-bars fa-lg"
            id="hamburger"
            aria-hidden="true"
            onClick={handleNavClick}
          ></i>

          <div id="nav-items">
            <div>
              <Link to="/sweet">Home</Link>
            </div>
            <div>
              <Link to="/sweet/about">About</Link>
            </div>
            <div>
              <Link to="/sweet/entries">Blog</Link>
            </div>
            <div>
              <Link to="/sweet/books">Books</Link>
            </div>
            <div>
              <Link to="/sweet/contact">Contact</Link>
            </div>
            <div>
              <i className="fa fa-instagram"></i>
              <i className="fa fa-pinterest"></i>
              <i className="fa fa-facebook"></i>
              <i className="fa fa-youtube"></i>
              <i className="fa fa-rss"></i>
            </div>
          </div>

          {sidenav ? (
            <div id="sidenav">
              <div id="closeButtonContainer">
                <i className="fa fa-times fa-2x" onClick={handleNavClick}></i>
              </div>
              <a>Login</a>
              <a>Sign Up</a>
              <a>Contact</a>
            </div>
          ) : null}
        </div>
      </div>

      <div id="contact-section">
        <form>
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="E-mail address" required />
          <textarea type="text" placeholder="Write message here" required />
          <input type="submit" value="Submit" />
        </form>
      </div>

      <div id="footer-section">
        <div id="footer-container">
          <div>Footer Stuff</div>
          <div>Footer Stuff</div>
          <div>Footer Stuff</div>
          <div>Footer Stuff</div>
          <div>Footer Stuff</div>
          <div>Footer Stuff</div>
        </div>
      </div>
    </div>
  );
};

export default SweetContact;
