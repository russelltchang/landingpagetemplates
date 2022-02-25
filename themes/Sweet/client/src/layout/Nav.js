import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const Nav = () => {
  let [sidenav, setSidenav] = useState(false);

  let handleNavClick = () => {
    setSidenav((sidenav) => !sidenav);
  };

  return (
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
              to="/"
              className={({ isActive }) => (isActive ? "active" : "inactive")}
              end
            >
              Home
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? "active" : "inactive")}
            >
              About
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/entries"
              className={({ isActive }) => (isActive ? "active" : "inactive")}
            >
              Blog
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/books"
              className={({ isActive }) => (isActive ? "active" : "inactive")}
            >
              Books
            </NavLink>
          </div>
          <div>
            <NavLink
              to="/contact"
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
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default Nav;
