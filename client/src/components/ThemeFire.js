import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { useHistory } from "react-router";
import Toolbar from "@mui/material/Toolbar";
import AppBar from "@mui/material/AppBar";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import Switch from "@mui/material/Switch";
import hero from "/client/public/fire/hero.png";
import feature from "/client/public/fire/feature.png";
import videoBg from "/client/public/fire/shape1.png";
import person1 from "/client/public/fire/person1.png";
import person2 from "/client/public/fire/person2.png";
import person3 from "/client/public/fire/person3.png";
import featuredLogo1 from "/client/public/fire/featuredLogo1.png";
import featuredLogo2 from "/client/public/fire/featuredLogo2.png";
import featuredLogo3 from "/client/public/fire/featuredLogo3.png";
import featuredLogo4 from "/client/public/fire/featuredLogo4.png";
import featuredLogo5 from "/client/public/fire/featuredLogo5.png";

const ThemeFire = (props) => {
  let history = useHistory();
  let [sidenav, setSidenav] = useState(false);
  let [overlay, setOverlay] = useState(false);
  let [monthlyPricing, setMonthlyPricing] = useState(true);

  useEffect(() => {
    document.title = props.title;
  }, []);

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
    history.go(0);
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

  return (
    <div id="themeFire">
      <AppBar className="appBar" position="static" elevation={0}>
        <Toolbar disableGutters={true}>
          <div id="navContainer">
            <a onClick={handleLogoClick}>
              <i className="fa fa-fire fa-2x logo" aria-hidden="true"></i>
              <h2>Fire</h2>
            </a>

            <i
              className="fa fa-bars fa-lg"
              id="hamburger"
              aria-hidden="true"
              onClick={handleNavClick}
            ></i>

            {sidenav ? (
              <div id="sidenav">
                <i className="fa fa-times fa-2x" onClick={handleNavClick}></i>
                <a>Login</a>
                <a>Sign Up</a>
                <a>Contact</a>
              </div>
            ) : (
              ""
            )}

            <ul id="navItems">
              <li>
                <a id="signUpLink">Sign up</a>
              </li>
              <li>
                <a id="loginLink">Login</a>
              </li>
            </ul>
          </div>
        </Toolbar>
      </AppBar>
      <div id="hero-section">
        <div className="container">
          <div id="left">
            <div id="heroText">
              <h1>Landing page templates</h1>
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
              className={inView ? "fadeLeft" : "invisible"}
              src={hero}
            ></img>
          </div>
        </div>
      </div>
      <div
        id="logos"
        ref={ref2}
        className={inView2 ? "fadeRight" : "invisible"}
      >
        <div id="logosContainer">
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

      <div
        id="benefits-section"
        ref={ref3}
        className={inView3 ? "fadeRight" : "invisible"}
      >
        <div className="benefitRow">
          <div className="benefitContainer">
            <div className="benefit">
              <i className="fa fa-adjust fa-lg" aria-hidden="true"></i>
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
              <i className="fa fa-adjust fa-lg" aria-hidden="true"></i>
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
              <i className="fa fa-adjust fa-lg" aria-hidden="true"></i>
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
              <i className="fa fa-adjust fa-lg" aria-hidden="true"></i>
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
              <i className="fa fa-adjust fa-lg" aria-hidden="true"></i>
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
              <i className="fa fa-adjust fa-lg" aria-hidden="true"></i>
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
        <img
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
        />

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
        <h1 id="featuresHeader">Something for everyone</h1>
        <h2 id="featuresSubheader">See all the different features on offer</h2>
        <div className="feature">
          <div className="left featureTextContainer">
            <div className="featureText">
              <h2>Landing page templates</h2>
              <h3>
                Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                deloremorem ipmsum delorem lorem
              </h3>
              <button className="ctaButton">Get Started</button>
            </div>
          </div>
          <div
            ref={ref4}
            className={
              "right featureImageContainer " +
              (inView4 ? "fadeLeft" : "invisible")
            }
          >
            <div id="featureBg1"></div>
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
            ref={ref5}
            className={
              "left featureImageContainer " +
              (inView5 ? "fadeRight" : "invisible")
            }
          >
            <div id="featureBg2"></div>
            <img
              className="featureImage"
              alt="Feature Image"
              src={feature}
              loading="lazy"
            ></img>
          </div>
          <div className="right featureTextContainer">
            <div className="featureText">
              <h2>Landing page templates</h2>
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
              <h2>Landing page templates</h2>
              <h3>
                Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                deloremorem ipmsum delorem lorem
              </h3>
              <button className="ctaButton">Get Started</button>
            </div>
          </div>
          <div
            ref={ref6}
            className={
              "right featureImageContainer " +
              (inView6 ? "fadeLeft" : "invisible")
            }
          >
            <div id="featureBg3"></div>
            <img
              className="featureImage"
              alt="Feature Image"
              src={feature}
              loading="lazy"
            ></img>
          </div>
        </div>
      </div>

      <div id="pricing-section">
        <div id="pricingContainer">
          <h1 id="pricingHeader">Pricing</h1>
          <div id="toggle">
            <p>Monthly</p>
            <Switch color="error" onChange={handleToggleChange} />
            <p>Annual</p>
          </div>

          <div
            id="plans"
            ref={ref7}
            className={inView7 ? "fadeUp" : "invisible"}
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

      <div id="testimonials-section">
        <div id="testimonialsContainer">
          <h1 id="testimonialsHeader">Testimonials</h1>
          <h2 id="testimonialsSubheader">See what our users have to say</h2>
          <div
            id="testimonials"
            ref={ref8}
            className={inView8 ? "fadeUp" : "invisible"}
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

      <div id="FAQ-section">
        <div id="faqContainer">
          <div id="faqTitle">
            <h1 id="faqHeader">Frequently Asked Questions</h1>
            <h2 id="faqSubheader">
              Have a question you don't see here? Contact us.
            </h2>
          </div>
          <div
            id="questions"
            ref={ref9}
            className={inView9 ? "fadeUp" : "invisible"}
          >
            <Accordion className="accordion">
              <AccordionSummary
                expandIcon={<i className="fa fa-chevron-down"></i>}
              >
                <Typography className="question">
                  What does a landing page template do?
                </Typography>
              </AccordionSummary>
              <AccordionDetails className="answer">
                <Typography>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse malesuada lacus ex, sit amet blandit leo lobortis
                  eget.
                </Typography>
              </AccordionDetails>
            </Accordion>
            <Accordion className="accordion">
              <AccordionSummary
                expandIcon={<i className="fa fa-chevron-down"></i>}
              >
                <Typography className="question">
                  What does a landing page template do?
                </Typography>
              </AccordionSummary>
              <AccordionDetails className="answer">
                <Typography>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse malesuada lacus ex, sit amet blandit leo lobortis
                </Typography>
              </AccordionDetails>
            </Accordion>
            <Accordion className="accordion">
              <AccordionSummary
                expandIcon={<i className="fa fa-chevron-down"></i>}
              >
                <Typography className="question">
                  What does a landing page template do?
                </Typography>
              </AccordionSummary>
              <AccordionDetails className="answer">
                <Typography>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse malesuada lacus ex, sit amet blandit leo lobortis
                </Typography>
              </AccordionDetails>
            </Accordion>
            <Accordion className="accordion">
              <AccordionSummary
                expandIcon={<i className="fa fa-chevron-down"></i>}
              >
                <Typography className="question">
                  What does a landing page template do?
                </Typography>
              </AccordionSummary>
              <AccordionDetails className="answer">
                <Typography>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse malesuada lacus ex, sit amet blandit leo lobortis
                </Typography>
              </AccordionDetails>
            </Accordion>
            <Accordion className="accordion">
              <AccordionSummary
                expandIcon={<i className="fa fa-chevron-down"></i>}
              >
                <Typography className="question">
                  What does a landing page template do?
                </Typography>
              </AccordionSummary>
              <AccordionDetails className="answer">
                <Typography>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse malesuada lacus ex, sit amet blandit leo lobortis
                </Typography>
              </AccordionDetails>
            </Accordion>
          </div>
        </div>
      </div>
      <div id="CTA-section">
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
              <i className="fa fa-fire fa-2x logo" aria-hidden="true"></i>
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
