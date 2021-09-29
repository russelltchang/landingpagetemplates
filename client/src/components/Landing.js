import React from "react";
import { Link } from "react-router-dom";
import themeFire from "/client/public/themeFire.png";
import hero from "/client/public/hero.png";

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
      <Link to="/themefire" target="_blank">
        <img className="theme" src={themeFire} loading="lazy"></img>
      </Link>
    </div>
  );
};

export default Landing;
