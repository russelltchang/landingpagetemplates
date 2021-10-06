import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import Toolbar from "@material-ui/core/Toolbar";
import AppBar from "@material-ui/core/AppBar";
import logo from "/client/public/logo.png";
import hero from "/client/public/hero.png";
import feature from "/client/public/feature.png";
import shape1 from "/client/public/shape1.png";
import shape2 from "/client/public/shape2.png";
import person1 from "/client/public/person1.png";
import person2 from "/client/public/person2.png";
import person3 from "/client/public/person3.png";
import featuredLogo1 from "/client/public/featuredLogo1.png";
import featuredLogo2 from "/client/public/featuredLogo2.png";
import featuredLogo3 from "/client/public/featuredLogo3.png";
import featuredLogo4 from "/client/public/featuredLogo4.png";
import featuredLogo5 from "/client/public/featuredLogo5.png";

const ThemeFire = (props) => {
  let [overlay, setOverlay] = useState(false);

  let useElementOnScreen = (options) => {
    const hiddenRef = useRef(null);
    let [visible, setVisible] = useState(false);

    let onChange = (entries) => {
      const [entry] = entries;
      // console.log(entry);
      setVisible(entry.isIntersecting);
    };

    useEffect(() => {
      let observer = new IntersectionObserver(onChange, options);
      const allSections = document.querySelectorAll("section");
      allSections.forEach((section) => {
        observer.observe(section);
      });
      if (hiddenRef.current) observer.observe(hiddenRef.current);
      return () => {
        if (hiddenRef.current) observer.unobserve(hiddenRef.current);
      };
    }, [hiddenRef, options]);
    return [hiddenRef, visible];
  };

  const [hiddenRef, visible] = useElementOnScreen({
    root: null, //  element used as viewport, defaults to viewport if null
    rootMargin: "0px", // margin around root.
    threshold: 0.4, // visible amount of item shown in relation to root
  });

  let handleOverlay = () => {
    let video = document.querySelector("iframe");
    if (overlay) {
      let iframeSrc = video.src;
      video.src = iframeSrc;
    }
    setOverlay((overlay) => !overlay);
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
                <Link id="signUpLink">Sign up</Link>
              </li>
              <li>
                <Link>Login</Link>
              </li>
            </ul>
          </div>
        </Toolbar>
      </AppBar>
      <div id="hero">
        <div className="container">
          <div id="left">
            <div id="heroText">
              <h1>Landing pages templates</h1>
              <h2>
                Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
                ipmsum
              </h2>
              <button id="heroButton">Get Started</button>
            </div>
          </div>
          <div id="right">
            <img
              id="heroImage"
              ref={hiddenRef}
              className={"section " + visible ? "visible" : "invisible"}
              src={hero}
              loading="lazy"
            ></img>
          </div>
        </div>
      </div>
      <div
        id="logos"
        ref={hiddenRef}
        className={"section " + visible ? "visible" : "invisible"}
      >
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

      <div
        id="benefits-section"
        ref={hiddenRef}
        className={"section " + visible ? "visible" : "invisible"}
      >
        <div className="benefitRow">
          <div className="benefitContainer">
            <div className="benefit">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="benefitTitle">Increase conversion</h2>
              <h4 className="benefitContent">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
          <div className="benefitContainer">
            <div className="benefit">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="benefitTitle">Increase conversion</h2>
              <h4 className="benefitContent">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
          <div className="benefitContainer">
            <div className="benefit">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="benefitTitle">Increase conversion</h2>
              <h4 className="benefitContent">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
        </div>
        <div className="benefitRow">
          <div className="benefitContainer">
            <div className="benefit">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="benefitTitle">Increase conversion</h2>
              <h4 className="benefitContent">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
          <div className="benefitContainer">
            <div className="benefit">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="benefitTitle">Increase conversion</h2>
              <h4 className="benefitContent">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
          <div className="benefitContainer">
            <div className="benefit">
              <i className="fa fa-eercast fa-lg" aria-hidden="true"></i>
              <h2 className="benefitTitle">Increase conversion</h2>
              <h4 className="benefitContent">
                Save hours on designing and building a landing page. Use a
                beautiful, pre-built template to drastically speed up the time
                for your product to reach the market.
              </h4>
            </div>
          </div>
        </div>
      </div>

      <div id="video-section">
        <img id="shape1" className="shape" src={shape1} loading="lazy" />
        <img id="shape2" className="shape" src={shape2} loading="lazy" />
        <div id="videoTextContainer">
          <h1>A video is worth a thousand pictures</h1>
          <h2>
            See for yourself how a well made landing page can help increase your
            conversions
          </h2>
        </div>
        <div id="videoContainer">
          <div
            id="overlay"
            onClick={handleOverlay}
            style={{ display: overlay ? "block" : "none" }}
          >
            <iframe src="https://www.youtube.com/embed/mkggXE5e2yk?mute=1"></iframe>
          </div>
          <div id="circle" onClick={handleOverlay}>
            <i className="fa fa-play fa-lg" aria-hidden="true"></i>
          </div>
        </div>
      </div>

      <div id="features-section">
        <div className="feature">
          <div className="left featureTextContainer">
            <div className="featureText">
              <h2>Landing page templates</h2>
              <h3>
                Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
                ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                delorem
              </h3>
              <button className="ctaButton">Get Started</button>
            </div>
          </div>
          <div className="right featureImageContainer">
            <div id="featureBg1"></div>
            <img className="featureImage" src={feature} loading="lazy"></img>
          </div>
        </div>
        <div className="feature">
          <div className="left featureImageContainer">
            <div id="featureBg2"></div>
            <img className="featureImage" src={feature} loading="lazy"></img>
          </div>
          <div className="right featureTextContainer">
            <div className="featureText">
              <h2>Landing page templates</h2>
              <h3>
                Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
                ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                delorem
              </h3>
              <button className="ctaButton">Get Started</button>
            </div>
          </div>
        </div>
        <div className="feature">
          <div className="left featureTextContainer">
            <div className="featureText">
              <h2>Landing page templates</h2>
              <h3>
                Lorem ipmsum delorem orem ipmsum deloremorem ipmsum deloremorem
                ipmsum deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                delorem
              </h3>
              <button className="ctaButton">Get Started</button>
            </div>
          </div>
          <div className="right featureImageContainer">
            <div id="featureBg3"></div>
            <img className="featureImage" src={feature} loading="lazy"></img>
          </div>
        </div>
      </div>

      <div id="testimonials-section">
        <div id="testimonialsContainer">
          <h1 id="testimonialsHeader">Testimonials</h1>
          <h2 id="testimonialsSubheader">See what our users have to say</h2>
          <div id="testimonials">
            <div className="testimonial">
              <img
                className="testimonialImage"
                src={person1}
                loading="lazy"
              ></img>
              <div className="stars">
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
              </div>
              <h3 className="testimonialText">
                "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis
                ullamco cillum dolor. Voluptate exercitation incididunt aliquip
                deserunt reprehenderit elit laborum. Elit aute irure tempor
                cupidatat incididunt sint deserunt ut voluptate aute id deserunt
                ipsum lorem incidunt nisi."
              </h3>
              <div className="testimonialName">
                <p>Tarah Jordan</p>
                <p className="company">Founder @ Sparki</p>
              </div>
            </div>
            <div className="testimonial">
              <img
                className="testimonialImage"
                src={person2}
                loading="lazy"
              ></img>
              <div className="stars">
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
              </div>
              <h3 className="testimonialText">
                "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis
                ullamco cillum dolor. Voluptate exercitation incididunt aliquip
                deserunt reprehenderit elit laborum. Elit aute irure tempor
                cupidatat incididunt sint deserunt ut voluptate aute id deserunt
                ipsum lorem incidunt nisi."
              </h3>
              <div className="testimonialName">
                <p>Kenneth Gliddon</p>
                <p className="company">Designer @ Shapelee</p>
              </div>
            </div>
            <div className="testimonial">
              <img
                className="testimonialImage"
                src={person3}
                loading="lazy"
              ></img>
              <div className="stars">
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
                <i className="fa fa-star" aria-hidden="true"></i>
              </div>
              <h3 className="testimonialText">
                "Nulla Lorem mollit cupidatat irure. Laborum magna nulla duis
                ullamco cillum dolor. Voluptate exercitation incididunt aliquip
                deserunt reprehenderit elit laborum. Elit aute irure tempor
                cupidatat incididunt sint deserunt ut voluptate aute id deserunt
                ipsum lorem incidunt nisi."
              </h3>
              <div className="testimonialName">
                <p>Joseph Eaton</p>
                <p className="company">Marketing @ Tal</p>
              </div>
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
            <div>&copy; 2021 Fire, All Rights Reserved</div>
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
