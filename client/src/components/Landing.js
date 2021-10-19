import React, { useState } from "react";
import { Link } from "react-router-dom";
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
      <div id="hero">
        <div id="left">
          <div id="heroText">
            <h1>Landing page templates for startups</h1>
            <h2>
              Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
              ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
              delorem
            </h2>
            <button id="heroButton">Get Started</button>
          </div>
        </div>
        <div id="right">
          <img id="heroImage" src={hero} loading="lazy"></img>
        </div>
      </div>
      <div id="themes">
        <div className="themeRow">
          <div className="themeContainer">
            <div className="themeImageContainer">
              <img className="themeImage" src={themeFire} loading="lazy"></img>
              <div className="buttons">
                <Link id="demoButton" to="/themefire" target="_blank">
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
          <div className="themeContainer">
            <div className="themeImageContainer">
              <img className="themeImage" src={themeFire} loading="lazy"></img>
              <div className="buttons">
                <Link id="demoButton" to="/themesketch" target="_blank">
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
