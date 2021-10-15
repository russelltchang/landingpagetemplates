import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Toolbar from "@material-ui/core/Toolbar";
import AppBar from "@material-ui/core/AppBar";
import logo from "/client/public/logo.png";

const Navbar = (props) => {
  return (
    <AppBar className="appBar" position="static" elevation={0}>
      <Toolbar disableGutters={true}>
        <div id="navContainer">
          <Link to="/">
            {/* <img className="logo" src={logo} loading="lazy"></img> */}
            <h2>Landing Templates</h2>
          </Link>
          <ul id="navItems">
            <li>
              <Link to="/" id="signUpLink">
                Sign up
              </Link>
            </li>
            <li>
              <Link to="/">Login</Link>
            </li>
          </ul>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
