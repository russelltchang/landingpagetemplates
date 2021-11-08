import React from "react";
import { Link } from "react-router-dom";
import Toolbar from "@mui/material/Toolbar";
import AppBar from "@mui/material/AppBar";
import logo from "/client/public/app/logo.png";

const Navbar = (props) => {
  return (
    <AppBar className="appBar" position="static" elevation={0}>
      <Toolbar disableGutters={true}>
        <div id="navContainer">
          <Link to="/">
            <img className="logo" src={logo} loading="lazy"></img>
            <h2>BingoPage</h2>
          </Link>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
