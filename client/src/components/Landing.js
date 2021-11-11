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
        <div id="container">
          <div id="left">
            <div id="heroText">
              <h1>React landing page templates</h1>
              <h2>
                Beautiful, customizable landing pages templates to help you
                convert more users and save hours on launching a website
              </h2>
            </div>
          </div>
          <div id="right">
            <img id="heroImage" src={hero} loading="lazy"></img>
          </div>
        </div>
      </div>
      <div id="themes-section">
        <div className="themeRow">
          <div className="themeContainer">
            <div className="themeImageContainer">
              <img className="themeImage" src={themeFire} loading="lazy"></img>
              <div className="buttons">
                <Link className="demoButton" to="/fire" target="_blank">
                  <i className="fa fa-external-link" aria-hidden="true"></i>
                  Demo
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
            <div className="themeInfo">
              <div className="themeHeader">
                <h2 className="themeName">Fire</h2>
                <h3 className="themePrice">$19</h3>
              </div>
              <div>
                <p className="themeDescription">
                  For SaaS startups, businesses, and apps
                </p>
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
          <div className="themeContainer" id="comingSoon">
            <h1>Coming Soon</h1>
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
