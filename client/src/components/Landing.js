import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "/client/public/app/logo.png";
import themeOcean from "/client/public/app/themeOcean.png";
import themeTundra from "/client/public/app/themeTundra.png";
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
        <div id="hero-container">
          <div id="heroText">
            <h1>React landing page templates</h1>
            <h2>
              Beautiful, customizable landing pages templates to help you
              convert more users and save hours on launching a website
            </h2>
          </div>
        </div>
      </div>
      <div id="themes-section">
        <div className="themeRow">
          <div className="themeContainer">
            <div className="themeImageContainer">
              <img className="themeImage" src={themeOcean} loading="lazy"></img>
              <div className="buttons">
                <Link className="demoButton" to="/demo/ocean" target="_blank">
                  Demo
                </Link>
                <div id="paypalButtons">
                  <PaypalButton
                    theme="Ocean"
                    handleOpen={handleOpen}
                    handlePaid={handlePaid}
                    handleError={handleError}
                    handleClose={handleClose}
                  />
                </div>
              </div>
            </div>
            <div className="themeInfo">
              <div className="themeHeader">
                <span className="themeName">Ocean</span>
                <span className="themePrice">$29</span>
              </div>
            </div>
            <div className="mobileButtons">
              <Link className="demoButton" to="/demo/ocean" target="_blank">
                View Demo
              </Link>
              <div id="paypalButtons">
                <PaypalButton
                  theme="Ocean"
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
              <img
                className="themeImage"
                src={themeTundra}
                loading="lazy"
              ></img>
              <div className="buttons">
                <Link className="demoButton" to="/demo/tundra" target="_blank">
                  Demo
                </Link>
                <div id="paypalButtons">
                  <PaypalButton
                    theme="Tundra"
                    handleOpen={handleOpen}
                    handlePaid={handlePaid}
                    handleError={handleError}
                    handleClose={handleClose}
                  />
                </div>
              </div>
            </div>
            <div className="themeInfo">
              <div className="themeHeader">
                <span className="themeName">Tundra</span>
                <span className="themePrice">$29</span>
              </div>
            </div>
            <div className="mobileButtons">
              <Link className="demoButton" to="/demo/tundra" target="_blank">
                View Demo
              </Link>
              <div id="paypalButtons">
                <PaypalButton
                  theme="Tundra"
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
      <div id="footer">
        <div className="footerRows">
          <div className="footerRow">
            <div>
              <img className="logo" src={logo} loading="lazy"></img>
            </div>
            <div>
              <a>About</a>
              <a href="mailto:pagepick@protonmail.com">Contact</a>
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
