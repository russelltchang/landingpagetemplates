import React, { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import blogimage from "/client/public/sweet/blogimage.png";

const SweetEntry = () => {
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
              <NavLink
                to="/sweet"
                className={({ isActive }) => (isActive ? "active" : "inactive")}
                end
              >
                Home
              </NavLink>
            </div>
            <div>
              <NavLink
                to="/sweet/about"
                className={({ isActive }) => (isActive ? "active" : "inactive")}
              >
                About
              </NavLink>
            </div>
            <div>
              <NavLink
                to="/sweet/entries"
                className={({ isActive }) => (isActive ? "active" : "inactive")}
              >
                Blog
              </NavLink>
            </div>
            <div>
              <NavLink
                to="/sweet/books"
                className={({ isActive }) => (isActive ? "active" : "inactive")}
              >
                Books
              </NavLink>
            </div>
            <div>
              <NavLink
                to="/sweet/contact"
                className={({ isActive }) => (isActive ? "active" : "inactive")}
              >
                Contact
              </NavLink>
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
              <div>
                <NavLink
                  to="/sweet"
                  className={({ isActive }) =>
                    isActive ? "active" : "inactive"
                  }
                  end
                >
                  Home
                </NavLink>
              </div>
              <div>
                <NavLink
                  to="/sweet/about"
                  className={({ isActive }) =>
                    isActive ? "active" : "inactive"
                  }
                >
                  About
                </NavLink>
              </div>
              <div>
                <NavLink
                  to="/sweet/entries"
                  className={({ isActive }) =>
                    isActive ? "active" : "inactive"
                  }
                >
                  Blog
                </NavLink>
              </div>
              <div>
                <NavLink
                  to="/sweet/books"
                  className={({ isActive }) =>
                    isActive ? "active" : "inactive"
                  }
                >
                  Books
                </NavLink>
              </div>
              <div>
                <NavLink
                  to="/sweet/contact"
                  className={({ isActive }) =>
                    isActive ? "active" : "inactive"
                  }
                >
                  Contact
                </NavLink>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div id="entry-section">
        <h1>A Story About Lorem Ipsum</h1>
        <img src={blogimage} loading="lazy" />
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
          purus viverra accumsan in nisl nisi. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl
          nisi.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
          purus viverra accumsan in nisl nisi. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl
          nisi.
        </p>
        <blockquote>
          <i>
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
            purus viverra accumsan in nisl nisi. Lorem ipsum dolor sit amet,
            consectetur adipiscing elit.
          </i>
        </blockquote>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
          purus viverra accumsan in nisl nisi. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl
          nisi.
        </p>
        <h2>Lorem ipsum dolor amet</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
          purus viverra accumsan in nisl nisi. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl
          nisi. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
          purus viverra accumsan in nisl nisi. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Egestas
          purus viverra accumsan in nisl nisi. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Egestas purus viverra accumsan in nisl
          nisi.
        </p>
      </div>

      <div id="footer-section">
        <div id="footer-container">
          <div>Copyright &copy; 2023, Anatomy of Art</div>
          <div>
            <i className="fa fa-instagram"></i>
            <i className="fa fa-pinterest"></i>
            <i className="fa fa-facebook"></i>
            <i className="fa fa-youtube"></i>
            <i className="fa fa-rss"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SweetEntry;
