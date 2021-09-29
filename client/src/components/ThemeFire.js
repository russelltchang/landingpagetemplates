import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import Toolbar from "@material-ui/core/Toolbar";
import AppBar from "@material-ui/core/AppBar";
import logo from "/client/public/logo.png";
import hero from "/client/public/hero.png";
import feature from "/client/public/feature.png";
import video from "/client/public/video.png";
import person1 from "/client/public/person1.png";
import person2 from "/client/public/person2.png";
import person3 from "/client/public/person3.png";
import featuredLogo1 from "/client/public/featuredLogo1.png";
import featuredLogo2 from "/client/public/featuredLogo2.png";
import featuredLogo3 from "/client/public/featuredLogo3.png";
import featuredLogo4 from "/client/public/featuredLogo4.png";
import featuredLogo5 from "/client/public/featuredLogo5.png";

const ThemeFire = (props) => {
  let [visible, setVisible] = useState(false);
  const hiddenRef = useRef();

  useEffect(() => {
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  const scrollHandler = () => {
    if (window.pageYOffset + window.innerHeight >= hiddenRef.current.offsetTop)
      setVisible(true);
  };

  return (
    <div id="themeFire">
      <AppBar className="appBar" position="static" elevation={0}>
        <Toolbar disableGutters={true}>
          <div id="navContainer">
            <Link to="/">
              <img className="logo" src={logo} loading="lazy"></img>
              <h2>Fire</h2>
            </Link>
            <ul id="navItems">
              <li>
                <Link to="/" id="signUpLink">
                  Sign up
                </Link>
              </li>
              <li>
                <Link to="/">Login</Link>
              </li>
            </ul>
          </div>
        </Toolbar>
      </AppBar>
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
          <img
            id="heroImage"
            ref={hiddenRef}
            src={hero}
            loading="lazy"
            className={visible ? "visible" : "invisible"}
          ></img>
        </div>
      </div>
      <div id="logos">
        <div id="logosContainer">
          <div className="featuredLogoContainer">
            <img
              className="featuredLogo"
              src={featuredLogo1}
              loading="lazy"
            ></img>
          </div>
          <div className="featuredLogoContainer">
            <img
              className="featuredLogo"
              src={featuredLogo2}
              loading="lazy"
            ></img>
          </div>
          <div className="featuredLogoContainer">
            <img
              className="featuredLogo"
              src={featuredLogo3}
              loading="lazy"
            ></img>
          </div>
          <div className="featuredLogoContainer">
            <img
              className="featuredLogo"
              src={featuredLogo4}
              loading="lazy"
            ></img>
          </div>
          <div className="featuredLogoContainer">
            <img
              className="featuredLogo"
              src={featuredLogo5}
              loading="lazy"
            ></img>
          </div>
        </div>
      </div>

      <div id="features">
        <div className="featureRow">
          <div className="featureContainer">
            <div className="feature">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="featureTitle">Increase conversion</h2>
              <h4 className="featureText">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
          <div className="featureContainer">
            <div className="feature">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="featureTitle">Increase conversion</h2>
              <h4 className="featureText">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
          <div className="featureContainer">
            <div className="feature">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="featureTitle">Increase conversion</h2>
              <h4 className="featureText">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
        </div>
        <div className="featureRow">
          <div className="featureContainer">
            <div className="feature">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="featureTitle">Increase conversion</h2>
              <h4 className="featureText">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
          <div className="featureContainer">
            <div className="feature">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="featureTitle">Increase conversion</h2>
              <h4 className="featureText">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
          <div className="featureContainer">
            <div className="feature">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="featureTitle">Increase conversion</h2>
              <h4 className="featureText">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
        </div>
      </div>

      <div id="video">
        <div id="videoTextContainer">
          <h1>
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit
          </h1>
        </div>
        <div id="videoImageContainer">
          <img id="videoImage" src={video} loading="lazy"></img>
        </div>
      </div>

      <div id="featureImages">
        <div className="feature">
          <div id="left" className="featureTextContainer">
            <h2>Landing page templates</h2>
            <h3>
              Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
              ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
              delorem
            </h3>
          </div>
          <div id="right" className="featureImageContainer">
            <img className="featureImage" src={feature} loading="lazy"></img>
          </div>
        </div>
        <div className="feature">
          <div id="left" className="featureImageContainer">
            <img className="featureImage" src={feature} loading="lazy"></img>
          </div>
          <div id="right" className="featureTextContainer">
            <h2>Landing page templates</h2>
            <h3>
              Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
              ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
              delorem
            </h3>
          </div>
        </div>
        <div className="feature">
          <div id="left" className="featureTextContainer">
            <h2>Landing page templates</h2>
            <h3>
              Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
              ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
              delorem
            </h3>
          </div>
          <div id="right" className="featureImageContainer">
            <img className="featureImage" src={feature} loading="lazy"></img>
          </div>
        </div>
      </div>

      <div id="testimonials">
        <h1 id="testimonialsHeader">Testimonials</h1>
        <h3 id="testimonialsSubheader">See what our users have to say</h3>
        <div id="testimonialsContainer">
          <div className="testimonial">
            <img
              className="testimonialImage"
              src={person1}
              loading="lazy"
            ></img>
            <h3 className="testimonialText">
              "Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum cillum dolore eu fugiat culpa qui officia
              deserunt mollit anim id est laborum."
            </h3>
            <div className="testimonialName">
              Tarah Jordan / <span className="company">Company</span>
            </div>
          </div>
          <div className="testimonial">
            <img
              className="testimonialImage"
              src={person2}
              loading="lazy"
            ></img>
            <h3 className="testimonialText">
              "Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum cillum dolore eu fugiat culpa qui officia
              deserunt mollit anim id est laborum."
            </h3>
            <div className="testimonialName">
              Kenneth Gliddon / <span className="company">Company</span>
            </div>
          </div>
          <div className="testimonial">
            <img
              className="testimonialImage"
              src={person3}
              loading="lazy"
            ></img>
            <h3 className="testimonialText">
              "Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
              cupidatat non proident, sunt in culpa qui officia deserunt mollit
              anim id est laborum cillum dolore eu fugiat culpa qui officia
              deserunt mollit anim id est laborum."
            </h3>
            <div className="testimonialName">
              Joseph Eaton / <span className="company">Company</span>
            </div>
          </div>
        </div>
      </div>
      <div id="CTA">
        <div id="ctaContainer">
          <h2 id="ctaText">
            Find out what a landing page template can do for you
          </h2>
          <div>
            <button id="ctaButton">Get Started</button>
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
            <div>&copy; 2021 Fire, all rights reserved</div>
            <div>
              <a>About</a>
              <a>FAQ</a>
              <a>Contact</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeFire;
