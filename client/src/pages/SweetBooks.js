import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import book1 from "/client/public/sweet/book1.png";
import book2 from "/client/public/sweet/book2.png";

const SweetBooks = () => {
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

      <div id="books-section">
        <div className="books-row">
          <div className="book">
            <img src={book1} loading="lazy" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
          </div>
          <div className="book">
            <img src={book2} loading="lazy" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
          </div>
        </div>
        <div className="books-row">
          <div className="book">
            <img src={book1} loading="lazy" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
          </div>
          <div className="book">
            <img src={book2} loading="lazy" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
              Egestas purus viverra accumsan in nisl nisi.
            </p>
          </div>
        </div>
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

export default SweetBooks;
