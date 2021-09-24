import React, { useEffect, useState } from "react";
import { useHistory } from "react-router";
import { Link } from "react-router-dom";
import Toolbar from "@material-ui/core/Toolbar";
import AppBar from "@material-ui/core/AppBar";
import Menu from "@material-ui/core/Menu";
import MenuItem from "@material-ui/core/MenuItem";
import axios from "axios";

const Navbar = (props) => {
  let history = useHistory();
  const [anchorEl, setAnchorEl] = React.useState(null);

  return (
    <AppBar className="appBar" position="static" elevation={0}>
      <Toolbar disableGutters={true}>
        <div id="navContainer">
          <Link to="/">
            {/* <img className="logoImg" src={Logo} /> */}
            <h2>Landing Page Templates</h2>
          </Link>
          <ul id="navItems">
            <li>
              <Link to="/" id="buyLink">
                Buy Templates
              </Link>
            </li>
            <li>
              <Link to="/">Contact</Link>
            </li>
          </ul>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
