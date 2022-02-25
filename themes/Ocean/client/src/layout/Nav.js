import React, { useState } from "react";
import logo from "/client/public/logo.png";
import Toolbar from "@mui/material/Toolbar";
import AppBar from "@mui/material/AppBar";

const Nav = () => {
  let [sidenav, setSidenav] = useState(false);

  let handleNavClick = () => {
    setSidenav((sidenav) => !sidenav);
  };

  let handleLogoClick = () => {
    window.location.reload(true);
  };

  return (
    <AppBar id="nav-section" className="appBar" position="static" elevation={0}>
      <Toolbar id="nav-container" disableGutters={true}>
        <img
          className="logo"
          src={logo}
          loading="lazy"
          onClick={handleLogoClick}
        />

        <i
          className="fa fa-bars fa-lg"
          id="hamburger"
          aria-hidden="true"
          onClick={handleNavClick}
        ></i>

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

        <div id="navItems">
          <li>
            <a id="loginLink">Login</a>
          </li>
          <li>
            <a id="signUpLink">Sign up</a>
          </li>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Nav;
