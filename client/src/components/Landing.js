import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "/client/public/app/logo.png";
import hero from "/client/public/app/hero.png";
import themeFire from "/client/public/app/themeFire.png";
import PaypalButton from "./PaypalButton";
import ResultModal from "./Modal";

const Landing = () => {
  let [modalOpen, setModalOpen] = useState(false);
  let [paid, setPaid] = useState(false);
  let [error, setError] = useState(false);

  let handleOpen = () => {
    setModalOpen(true);
  };

  let handlePaid = () => {
    setPaid(true);
  };

  let handleError = () => {
    setError(true);
  };

  let handleClose = () => {
    setModalOpen(false);
    setPaid(false);
    setError(false);
  };

  return (
    <div id="landing">
      <div id="hero-section">
        <div id="left">
          <div id="heroText">
            <h1>Landing page templates for startups</h1>
            <h2>
              Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
              ipmsum deloremorem
            </h2>
            <button id="heroButton">Get Started</button>
          </div>
        </div>
        <div id="right">
          <img id="heroImage" src={hero} loading="lazy"></img>
        </div>
      </div>
      <div id="themes-section">
        <div className="themeRow">
          <div className="themeContainer">
            <div className="themeImageContainer">
              <img className="themeImage" src={themeFire} loading="lazy"></img>
              <div className="buttons">
                <Link id="demoButton" to="/fire" target="_blank">
                  View Demo
                </Link>
                <div id="paypalButtons">
                  <PaypalButton
                    handleOpen={handleOpen}
                    handlePaid={handlePaid}
                    handleError={handleError}
                    handleClose={handleClose}
                  />
                </div>
              </div>
            </div>
            <div className="mobileButtons">
              <Link id="demoButton" to="/fire" target="_blank">
                View Demo
              </Link>
              <div id="paypalButtons">
                <PaypalButton
                  handleOpen={handleOpen}
                  handlePaid={handlePaid}
                  handleError={handleError}
                  handleClose={handleClose}
                />
              </div>
            </div>
          </div>
          <div className="themeContainer">
            <div className="themeImageContainer">
              <img className="themeImage" src={themeFire} loading="lazy"></img>
              <div className="buttons">
                <Link id="demoButton" to="/sketch" target="_blank">
                  View Demo
                </Link>
                <div id="paypalButtons">
                  <PaypalButton
                    handleOpen={handleOpen}
                    handlePaid={handlePaid}
                    handleError={handleError}
                    handleClose={handleClose}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="footer">
        <div className="footerRows">
          <div className="footerRow" id="footerRow1">
            <div>
              <img className="logo" src={logo} loading="lazy"></img>
            </div>
            <div>
              <i
                className="fa fa-facebook-official fa-lg"
                aria-hidden="true"
              ></i>
              <i className="fa fa-twitter fa-lg" aria-hidden="true"></i>
              <i className="fa fa-instagram fa-lg" aria-hidden="true"></i>
            </div>
          </div>
          <div className="footerRow" id="footerRow2">
            <div>&copy; 2021 Fire, All Rights Reserved</div>
            <div>
              <a>About</a>
              <a>FAQ</a>
              <a>Contact</a>
            </div>
          </div>
        </div>
      </div>
      <ResultModal
        open={modalOpen}
        paid={paid}
        error={error}
        close={handleClose}
      />
    </div>
  );
};

export default Landing;
