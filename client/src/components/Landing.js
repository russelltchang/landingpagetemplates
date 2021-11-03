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
            <h1>React landing page templates</h1>
            <h2>
              Beautiful, pre-built landing pages that help you launch a website
              in minutes instead of hours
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
                <Link className="demoButton" to="/fire" target="_blank">
                  View Demo
                </Link>
                <div id="paypalButtons">
                  <PaypalButton
                    theme="Fire"
                    handleOpen={handleOpen}
                    handlePaid={handlePaid}
                    handleError={handleError}
                    handleClose={handleClose}
                  />
                </div>
              </div>
            </div>
            <div className="mobileButtons">
              <Link className="demoButton" to="/fire" target="_blank">
                View Demo
              </Link>
              <div id="paypalButtons">
                <PaypalButton
                  theme="Sketch"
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
          </div>
          <div className="footerRow" id="footerRow2">
            <div>&copy; 2021 Landing, All Rights Reserved</div>
            <div>
              <a>About</a>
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
