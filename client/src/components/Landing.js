import React from "react";
import { Link } from "react-router-dom";
import themeFire from "/client/public/themeFire.png";
import hero from "/client/public/hero.png";
import PaypalButton from "./PaypalButton";

const Landing = () => {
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
            <div className="themeLink">
              <Link to="/themefire" target="_blank">
                <img
                  className="themeImage"
                  src={themeFire}
                  loading="lazy"
                ></img>
              </Link>
            </div>

            <div>
              <PaypalButton />
            </div>
          </div>
          <div className="themeContainer">
            <div className="themeLink">
              <Link to="/themefire" target="_blank">
                <img
                  className="themeImage"
                  src={themeFire}
                  loading="lazy"
                ></img>
              </Link>
            </div>

            <div>
              <PaypalButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
