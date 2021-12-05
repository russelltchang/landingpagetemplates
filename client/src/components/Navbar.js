import React from "react";
import { Link } from "react-router-dom";
import logo from "/client/public/app/logo.png";
import Toolbar from "@mui/material/Toolbar";
import AppBar from "@mui/material/AppBar";
import PaypalButton from "./PaypalButton";

const Navbar = (props) => {
  return (
    <AppBar
      className={props.resizer ? "resizer" : "navbar"}
      position="static"
      elevation={0}
    >
      <Toolbar disableGutters={true}>
        <div id="navContainer">
          <>
            <Link to="/">
              <img className="logo" src={logo} loading="lazy"></img>
              <h2>Pagepick</h2>
            </Link>
            {props.resizer ? (
              <>
                <div id="resizeIcons">
                  <div
                    className="resizeIconWrapper"
                    onClick={() => props.resize("desktop")}
                  >
                    <i className="fa fa-desktop fa-lg" aria-hidden="true"></i>
                  </div>
                  <div
                    className="resizeIconWrapper"
                    onClick={() => props.resize("mobile")}
                  >
                    <i className="fa fa-mobile fa-2x" aria-hidden="true"></i>
                  </div>
                </div>
                <div id="rightIcons">
                  <div id="paypalButtonContainer">
                    <PaypalButton navbar={true} />
                  </div>
                  <a id="buyButton">
                    <span>Buy for $29</span>
                  </a>

                  <Link to={"/" + props.theme}>
                    <i id="closeButton" className="fa fa-times fa-lg"></i>
                  </Link>
                </div>
              </>
            ) : (
              <div id="rightIcons">
                <div id="paypalButtonContainer">
                  <PaypalButton
                    navbar={true}
                    theme="All"
                    handleOpen={props.handleOpen}
                    handlePaid={props.handlePaid}
                    handleError={props.handleError}
                    handleClose={props.handleClose}
                  />
                </div>
                <a id="buyButton">
                  <span>Buy All - $50</span>
                </a>
              </div>
            )}
          </>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
