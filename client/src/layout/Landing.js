import React from "react";
import { Link } from "react-router-dom";
//components
import PaypalButton from "../components/PaypalButton";
//layout
import Footer from "./Footer";
//images
import themeFlux from "/client/public/app/themeFlux.png";
import themeOcean from "/client/public/app/themeOcean.png";
import themeTundra from "/client/public/app/themeTundra.png";
import themeSweet from "/client/public/app/themeSweet.png";

const Landing = (props) => {
  return (
    <div id="landing">
      <div id="hero-section">
        <div id="hero-container">
          <div id="heroText">
            <h1>React landing page templates</h1>
            <h2>Convert more users and save hours on building a website</h2>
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
                    handleOpen={props.handleOpen}
                    handlePaid={props.handlePaid}
                    handleError={props.handleError}
                    handleClose={props.handleClose}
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
                  handleOpen={props.handleOpen}
                  handlePaid={props.handlePaid}
                  handleError={props.handleError}
                  handleClose={props.handleClose}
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
                    handleOpen={props.handleOpen}
                    handlePaid={props.handlePaid}
                    handleError={props.handleError}
                    handleClose={props.handleClose}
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
                  handleOpen={props.handleOpen}
                  handlePaid={props.handlePaid}
                  handleError={props.handleError}
                  handleClose={props.handleClose}
                />
              </div>
            </div>
          </div>

          <div className="themeContainer">
            <div className="themeImageContainer">
              <img className="themeImage" src={themeFlux} loading="lazy"></img>
              <div className="buttons">
                <Link className="demoButton" to="/demo/flux" target="_blank">
                  Demo
                </Link>
                <div id="paypalButtons">
                  <PaypalButton
                    theme="Flux"
                    handleOpen={props.handleOpen}
                    handlePaid={props.handlePaid}
                    handleError={props.handleError}
                    handleClose={props.handleClose}
                  />
                </div>
              </div>
            </div>
            <div className="themeInfo">
              <div className="themeHeader">
                <span className="themeName">Flux</span>
                <span className="themePrice">$29</span>
              </div>
            </div>
            <div className="mobileButtons">
              <Link className="demoButton" to="/demo/flux" target="_blank">
                View Demo
              </Link>
              <div id="paypalButtons">
                <PaypalButton
                  theme="Flux"
                  handleOpen={props.handleOpen}
                  handlePaid={props.handlePaid}
                  handleError={props.handleError}
                  handleClose={props.handleClose}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="themeRow">
          <div className="themeContainer">
            <div className="themeImageContainer">
              <img className="themeImage" src={themeSweet} loading="lazy"></img>
              <div className="buttons">
                <Link className="demoButton" to="/demo/sweet" target="_blank">
                  Demo
                </Link>
                <div id="paypalButtons">
                  <PaypalButton
                    theme="Sweet"
                    handleOpen={props.handleOpen}
                    handlePaid={props.handlePaid}
                    handleError={props.handleError}
                    handleClose={props.handleClose}
                  />
                </div>
              </div>
            </div>
            <div className="themeInfo">
              <div className="themeHeader">
                <span className="themeName">Sweet</span>
                <span className="themePrice">$29</span>
              </div>
            </div>
            <div className="mobileButtons">
              <Link className="demoButton" to="/demo/sweet" target="_blank">
                View Demo
              </Link>
              <div id="paypalButtons">
                <PaypalButton
                  theme="Sweet"
                  handleOpen={props.handleOpen}
                  handlePaid={props.handlePaid}
                  handleError={props.handleError}
                  handleClose={props.handleClose}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="CTA-section">
        <div id="CTA-container">
          <div>
            <h1>
              Get all the templates now for <s>$116</s> $50
            </h1>
          </div>
          <div>
            <div id="paypalButtonContainer">
              <PaypalButton
                cta={true}
                theme="All"
                handleOpen={props.handleOpen}
                handlePaid={props.handlePaid}
                handleError={props.handleError}
                handleClose={props.handleClose}
              />
            </div>
            <a id="buyButton">
              <span>Buy All</span>
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Landing;
