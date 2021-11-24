import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import Toolbar from "@mui/material/Toolbar";
import AppBar from "@mui/material/AppBar";
import logo from "/client/public/ocean/logo.png";
import hero from "/client/public/ocean/hero.png";
import feature from "/client/public/ocean/feature.png";
import person1 from "/client/public/ocean/person1.png";
import person2 from "/client/public/ocean/person2.png";
import person3 from "/client/public/ocean/person3.png";
import featuredLogo1 from "/client/public/ocean/featuredLogo1.png";
import featuredLogo2 from "/client/public/ocean/featuredLogo2.png";
import featuredLogo3 from "/client/public/ocean/featuredLogo3.png";
import featuredLogo4 from "/client/public/ocean/featuredLogo4.png";
import featuredLogo5 from "/client/public/ocean/featuredLogo5.png";

const Ocean = (props) => {
  let [sidenav, setSidenav] = useState(false);
  let [overlay, setOverlay] = useState(false);
  let [monthlyPricing, setMonthlyPricing] = useState(true);

  // useEffect(() => {
  //   document.title = props.title;
  // }, []);

  let handleOverlay = () => {
    let video = document.querySelector("iframe");
    if (overlay) {
      let iframeSrc = video.src;
      video.src = iframeSrc;
    }
    setOverlay((overlay) => !overlay);
  };

  let handleNavClick = () => {
    setSidenav((sidenav) => !sidenav);
  };

  let handleLogoClick = () => {
    window.location.reload(true);
  };

  let handleToggleChange = () => {
    setMonthlyPricing((monthlyPricing) => !monthlyPricing);
  };

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  const [ref2, inView2] = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  const [ref3, inView3] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const [ref4, inView4] = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  const [ref5, inView5] = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  const [ref6, inView6] = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  const [ref7, inView7] = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  const [ref8, inView8] = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  const [ref9, inView9] = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  const [ref10, inView10] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <div id="ocean">
      <AppBar
        id="nav-section"
        className="appBar"
        position="static"
        elevation={0}
      >
        <Toolbar id="nav-container" disableGutters={true}>
          <img
            className="logo"
            src={logo}
            loading="lazy"
            onClick={handleLogoClick}
          />

          <i
            className="fa fa-bars fa-lg"
            id="hamburger"
            aria-hidden="true"
            onClick={handleNavClick}
          ></i>

          {sidenav ? (
            <div id="sidenav">
              <div id="closeButtonContainer">
                <i className="fa fa-times fa-2x" onClick={handleNavClick}></i>
              </div>
              <a>Login</a>
              <a>Sign Up</a>
              <a>Contact</a>
            </div>
          ) : null}

          <div id="navItems">
            <li>
              <a id="signUpLink">Sign up</a>
            </li>
            <li>
              <a id="loginLink">Login</a>
            </li>
          </div>
        </Toolbar>
      </AppBar>
      <div id="hero-section">
        <div className="container">
          <div id="left">
            <div id="heroText">
              <h1>Landing page for your website</h1>
              <h2>
                Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                deloremorem ipmsum deloremorem ipmsum lorem orem
              </h2>
              <button id="heroButton">Get Started</button>
            </div>
          </div>
          <div id="right">
            <img
              id="heroImage"
              alt="Hero Image"
              ref={ref}
              className={inView ? "fadeUp" : "invisible"}
              src={hero}
            ></img>
          </div>
        </div>
      </div>
      <div
        id="logos-section"
        ref={ref2}
        className={inView2 ? "fadeUp" : "invisible"}
      >
        <div id="logos-container">
          <div className="featuredLogoContainer">
            <img
              className="featuredLogo"
              alt="Featured Logo"
              src={featuredLogo1}
              loading="lazy"
            ></img>
          </div>
          <div className="featuredLogoContainer">
            <img
              className="featuredLogo"
              alt="Featured Logo"
              src={featuredLogo2}
              loading="lazy"
            ></img>
          </div>
          <div className="featuredLogoContainer">
            <img
              className="featuredLogo"
              alt="Featured Logo"
              src={featuredLogo3}
              loading="lazy"
            ></img>
          </div>
          <div className="featuredLogoContainer">
            <img
              className="featuredLogo"
              alt="Featured Logo"
              src={featuredLogo4}
              loading="lazy"
            ></img>
          </div>
          <div className="featuredLogoContainer">
            <img
              className="featuredLogo"
              alt="Featured Logo"
              src={featuredLogo5}
              loading="lazy"
            ></img>
          </div>
        </div>
      </div>

      <div id="benefits-section">
        <div id="benefits-container">
          <div
            className={"benefitRow " + (inView3 ? "fadeUp" : "invisible")}
            ref={ref3}
          >
            <div className="benefitContainer">
              <div className="benefit">
                <i className="fa fa-gear fa-lg" aria-hidden="true"></i>
                <h2 className="benefitTitle">Engage customers</h2>
                <h4 className="benefitContent">
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem
                </h4>
              </div>
            </div>
            <div className="benefitContainer">
              <div className="benefit">
                <i className="fa fa-adjust fa-lg" aria-hidden="true"></i>
                <h2 className="benefitTitle">Increase conversion</h2>
                <h4 className="benefitContent">
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem
                </h4>
              </div>
            </div>
            <div className="benefitContainer">
              <div className="benefit">
                <i className="fa fa-cube fa-lg" aria-hidden="true"></i>
                <h2 className="benefitTitle">Analyze numbers</h2>
                <h4 className="benefitContent">
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem
                </h4>
              </div>
            </div>
          </div>
          <div
            className={"benefitRow " + (inView4 ? "fadeUp" : "invisible")}
            ref={ref4}
          >
            <div className="benefitContainer">
              <div className="benefit">
                <i className="fa fa-code fa-lg" aria-hidden="true"></i>
                <h2 className="benefitTitle">Automate workflows</h2>
                <h4 className="benefitContent">
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem
                </h4>
              </div>
            </div>
            <div className="benefitContainer">
              <div className="benefit">
                <i className="fa fa-comment fa-lg" aria-hidden="true"></i>
                <h2 className="benefitTitle">Integrate tools</h2>
                <h4 className="benefitContent">
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem
                </h4>
              </div>
            </div>
            <div className="benefitContainer">
              <div className="benefit">
                <i className="fa fa-exchange fa-lg" aria-hidden="true"></i>
                <h2 className="benefitTitle">Reduce friction</h2>
                <h4 className="benefitContent">
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="video-section">
        {/* <img
          id="shape1"
          className="shape"
          alt="shape"
          src={videoBg}
          loading="lazy"
        />
        <img
          id="shape2"
          className="shape"
          alt="shape"
          src={videoBg}
          loading="lazy"
        /> */}

        <div id="videoTextContainer">
          <h1>A video is worth a thousand pictures</h1>
          <h2>View a demo of how our products works</h2>
        </div>
        <div id="videoContainer">
          <div
            id="overlay"
            onClick={handleOverlay}
            style={{ display: overlay ? "block" : "none" }}
          >
            <iframe
              src="https://www.youtube.com/embed/mkggXE5e2yk?mute=1"
              loading="lazy"
            ></iframe>
          </div>
          <div id="circle" onClick={handleOverlay}>
            <i className="fa fa-play fa-lg" aria-hidden="true"></i>
          </div>
        </div>
      </div>

      <div id="features-section">
        <div id="features-container">
          <h1 id="featuresHeader">Something for everyone</h1>
          <h2 id="featuresSubheader">
            See all the different features on offer
          </h2>
          <div className="feature">
            <div className="left featureTextContainer">
              <div className="featureText">
                <h2>This is an awesome feature</h2>
                <h3>
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem
                </h3>
                <button className="ctaButton">Get Started</button>
              </div>
            </div>
            <div
              ref={ref5}
              className={
                "right featureImageContainer " +
                (inView5 ? "fadeUp" : "invisible")
              }
            >
              <img
                className="featureImage"
                alt="Feature Image"
                src={feature}
                loading="lazy"
              ></img>
            </div>
          </div>
          <div className="feature">
            <div
              ref={ref6}
              className={
                "left featureImageContainer " +
                (inView6 ? "fadeUp" : "invisible")
              }
            >
              <img
                className="featureImage"
                alt="Feature Image"
                src={feature}
                loading="lazy"
              ></img>
            </div>
            <div className="right featureTextContainer">
              <div className="featureText">
                <h2>This is another awesome feature</h2>
                <h3>
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem
                </h3>
                <button className="ctaButton">Get Started</button>
              </div>
            </div>
          </div>
          <div className="feature">
            <div className="left featureTextContainer">
              <div className="featureText">
                <h2>This is yet another feature</h2>
                <h3>
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem
                </h3>
                <button className="ctaButton">Get Started</button>
              </div>
            </div>
            <div
              ref={ref7}
              className={
                "right featureImageContainer " +
                (inView7 ? "fadeUp" : "invisible")
              }
            >
              <img
                className="featureImage"
                alt="Feature Image"
                src={feature}
                loading="lazy"
              ></img>
            </div>
          </div>
        </div>
      </div>

      <div id="testimonials-section">
        <div id="testimonials-container">
          <h1 id="testimonialsHeader">Testimonials</h1>
          <h2 id="testimonialsSubheader">See what our users have to say</h2>
          <div
            id="testimonials"
            ref={ref9}
            className={inView9 ? "fadeUp" : "invisible"}
          >
            <div className="testimonial">
              <img
                className="testimonialImage"
                alt="Avatar"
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
                <p className="company">Founder @ Lorem</p>
              </div>
            </div>
            <div className="testimonial">
              <img
                className="testimonialImage"
                alt="Avatar"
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
                <p className="company">Designer @ Lorem</p>
              </div>
            </div>
            <div className="testimonial">
              <img
                className="testimonialImage"
                alt="Avatar"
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
                <p className="company">Marketing @ Lorem</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="pricing-section">
        <div id="pricing-container">
          <h1 id="pricingHeader">Pricing</h1>
          <div id="switch">
            <p>Monthly</p>
            <input id="toggle" type="checkbox" onChange={handleToggleChange} />
            <p>Annual</p>
          </div>

          <div
            id="plans"
            ref={ref8}
            className={inView8 ? "fadeUp" : "invisible"}
          >
            <div className="plan">
              <div className="planHeader">
                <h2>Basic</h2>
                <h1>
                  $<span className="price">{monthlyPricing ? 25 : 20}/mo</span>
                </h1>
                <p className="billing">
                  Billed {monthlyPricing ? "monthly" : "annually"}
                </p>
              </div>
              <div className="planFeatures">
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature unavailable">
                  <i className="fa fa-times" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature unavailable">
                  <i className="fa fa-times" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature unavailable">
                  <i className="fa fa-times" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature unavailable">
                  <i className="fa fa-times" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
              </div>
              <button className="pricing-ctaButton">
                <p>GET STARTED</p>
              </button>
            </div>
            <div className="plan">
              <div className="planHeader">
                <h2>Premium</h2>
                <h1>
                  $<span className="price">{monthlyPricing ? 35 : 30}/mo</span>
                </h1>
                <p className="billing">
                  Billed {monthlyPricing ? "monthly" : "annually"}
                </p>
              </div>
              <div className="planFeatures">
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature unavailable">
                  <i className="fa fa-times" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature unavailable">
                  <i className="fa fa-times" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature unavailable">
                  <i className="fa fa-times" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
              </div>
              <button className="pricing-ctaButton">
                <p>GET STARTED</p>
              </button>
            </div>
            <div className="plan">
              <div className="planHeader">
                <h2>Enterprise</h2>
                <h1>
                  $<span className="price">{monthlyPricing ? 55 : 50}/mo</span>
                </h1>
                <p className="billing">
                  Billed {monthlyPricing ? "monthly" : "annually"}
                </p>
              </div>
              <div className="planFeatures">
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
                <div className="planFeature">
                  <i className="fa fa-check" aria-hidden="true"></i>
                  <span>Lorem ipsum delorem lorem</span>
                </div>
              </div>
              <button className="pricing-ctaButton">
                <p>GET STARTED</p>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="CTA-section">
        <div id="CTA-container">
          <h2 id="ctaText">
            Find out what a landing page template can do for you
          </h2>
          <div>
            <button id="ctaButton">Get Started</button>
          </div>
        </div>
      </div>
      <div id="footer-section">
        <div id="footer-container">
          <div className="footerRows">
            <div className="footerRow" id="footerRow1">
              <div>
                <img
                  className="logo"
                  src={logo}
                  loading="lazy"
                  onClick={handleLogoClick}
                />
              </div>
              <div className="socials">
                <i
                  className="fa fa-facebook-official fa-lg"
                  aria-hidden="true"
                ></i>
                <i className="fa fa-twitter fa-lg" aria-hidden="true"></i>
                <i className="fa fa-instagram fa-lg" aria-hidden="true"></i>
              </div>
            </div>
            <div className="footerRow" id="footerRow2">
              <div>&copy; 2021 Ocean, All Rights Reserved</div>
              <div>
                <a>About</a>
                <a>FAQ</a>
                <a>Contact</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ocean;
