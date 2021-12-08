import React, { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import Toolbar from "@mui/material/Toolbar";
import AppBar from "@mui/material/AppBar";
import logo1 from "/client/public/flux/logo1.png";
import logo2 from "/client/public/flux/logo2.png";
import hero from "/client/public/flux/hero.png";
import feature1 from "/client/public/flux/feature1.png";
import feature2 from "/client/public/flux/feature2.png";
import feature3 from "/client/public/flux/feature3.png";
import person1 from "/client/public/flux/person1.png";
import person2 from "/client/public/flux/person2.png";
import person3 from "/client/public/flux/person3.png";
import featuredLogo1 from "/client/public/flux/featuredLogo1.png";
import featuredLogo2 from "/client/public/flux/featuredLogo2.png";
import featuredLogo3 from "/client/public/flux/featuredLogo3.png";
import featuredLogo4 from "/client/public/flux/featuredLogo4.png";
import featuredLogo5 from "/client/public/flux/featuredLogo5.png";
import blog1 from "/client/public/flux/blog1.png";
import blog2 from "/client/public/flux/blog2.png";
import blog3 from "/client/public/flux/blog3.png";

const Flux = (props) => {
  let [sidenav, setSidenav] = useState(false);
  let [monthlyPricing, setMonthlyPricing] = useState(true);
  let [inputClick, setInputClick] = useState(false);

  let handleNavClick = () => {
    setSidenav((sidenav) => !sidenav);
  };

  let handleLogoClick = () => {
    window.location.reload(true);
  };

  let handleToggleChange = () => {
    setMonthlyPricing((monthlyPricing) => !monthlyPricing);
  };

  let handleInputClick = () => {
    setInputClick(true);
  };

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  const [ref2, inView2] = useInView({
    triggerOnce: true,
    threshold: 0.9,
  });
  const [ref3, inView3] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref4, inView4] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref5, inView5] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref6, inView6] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref7, inView7] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref8, inView8] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref9, inView9] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref10, inView10] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref11, inView11] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div id="flux">
      <AppBar id="nav-section" elevation={0}>
        <Toolbar id="nav-container" disableGutters={true}>
          <img
            className="logo"
            src={scroll ? logo2 : logo1}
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
              <a id="loginLink">Login</a>
            </li>
            <li>
              <a id="signUpLink">Sign up</a>
            </li>
          </div>
        </Toolbar>
      </AppBar>

      <div id="hero-section">
        <div id="hero-container">
          <div
            id="heroTextContainer"
            ref={ref}
            className={inView ? "fadeUp" : "invisible"}
          >
            <h1>Landing page for your website</h1>
            <h2>
              Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
              deloremorem ipmsum deloremorem ipmsum lorem orem
            </h2>
            <button id="heroButton">Get Started</button>
          </div>
          <div
            id="heroImageContainer"
            ref={ref2}
            className={inView2 ? "fadeUp" : "invisible"}
          >
            <img id="heroImage" alt="Hero Image" src={hero}></img>
          </div>
        </div>
      </div>

      <div id="logos-section">
        <div id="logos-container">
          <div id="logos">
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
      </div>

      <div id="benefits-section">
        <div id="benefits-container">
          <h1 id="benefitsHeader">Benefits</h1>
          <h2 id="benefitsSubheader">See all the SaaS product benefits</h2>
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
                  deloremorem ipmsum delorem lorem ipmsum delorem lorem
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
                  deloremorem ipmsum delorem lorem ipmsum delorem lorem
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
                  deloremorem ipmsum delorem lorem ipmsum delorem lorem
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
                  deloremorem ipmsum delorem lorem ipmsum delorem lorem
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
                  deloremorem ipmsum delorem lorem ipmsum delorem lorem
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
                  deloremorem ipmsum delorem lorem ipmsum delorem lorem
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="features-section">
        <div id="features-container">
          <h1 id="featuresHeader">Features</h1>
          <h2 id="featuresSubheader">See all the different features</h2>
          <div className="feature">
            <div className="left featureTextContainer">
              <div className="featureText">
                <h3>Develop Easily</h3>
                <h2>This is an awesome feature</h2>
                <h3>
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem deloremorem ipmsum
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
                src={feature1}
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
                src={feature2}
                loading="lazy"
              ></img>
            </div>
            <div className="right featureTextContainer">
              <div className="featureText">
                <h3>Collaborate Seamlessly</h3>
                <h2>This is another awesome feature</h2>
                <h3>
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem deloremorem ipmsum
                </h3>
                <button className="ctaButton">Get Started</button>
              </div>
            </div>
          </div>
          <div className="feature">
            <div className="left featureTextContainer">
              <div className="featureText">
                <h3>Design Effortlessly</h3>
                <h2>This is yet another feature</h2>
                <h3>
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum deloremorem ipmsum
                  deloremorem ipmsum delorem lorem deloremorem ipmsum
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
                src={feature3}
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
            id="carousel"
            ref={ref8}
            className={inView8 ? "fadeUp" : "invisible"}
          >
            <>
              {inputClick ? (
                <input
                  type="radio"
                  name="slider"
                  title="slide1"
                  className="slider-nav"
                  onClick={handleInputClick}
                />
              ) : (
                <input
                  type="radio"
                  name="slider"
                  title="slide1"
                  className="slider-nav"
                  onClick={handleInputClick}
                  checked
                />
              )}
            </>
            <input
              type="radio"
              name="slider"
              title="slide2"
              className="slider-nav"
              onClick={handleInputClick}
            />
            <input
              type="radio"
              name="slider"
              title="slide3"
              className="slider-nav"
              onClick={handleInputClick}
            />
            <div className="testimonials">
              <div className="testimonial">
                <img
                  className="testimonialImage"
                  alt="Avatar"
                  src={person1}
                  loading="lazy"
                ></img>
                <div className="testimonialText">
                  <p>
                    Nulla lorem mollit cupidatat irure. Laborum magna nulla duis
                    ullamco cillum dolor. Nulla lorem mollit cupidatat irure.
                    Laborum magna nulla duis ullamco cillum dolor. Nulla lorem
                    mollit cupidatat irure. Laborum magna nulla duis ullamco
                    cillum dolor.
                  </p>
                  <p className="testimonialFooter">
                    <span>Engineer @ Blue</span>
                    <span>
                      <i
                        className="fa fa-linkedin fa-lg"
                        aria-hidden="true"
                      ></i>
                      <i
                        className="fa fa-instagram fa-lg"
                        aria-hidden="true"
                      ></i>
                    </span>
                  </p>
                </div>
              </div>
              <div className="testimonial">
                <img
                  className="testimonialImage"
                  alt="Avatar"
                  src={person2}
                  loading="lazy"
                ></img>
                <div className="testimonialText">
                  <p>
                    Nulla lorem mollit cupidatat irure. Laborum magna nulla duis
                    ullamco cillum dolor. Nulla lorem mollit cupidatat irure.
                    Laborum magna nulla duis ullamco cillum dolor. Nulla lorem
                    mollit cupidatat irure. Laborum magna nulla duis ullamco
                    cillum dolor.
                  </p>
                  <p className="testimonialFooter">
                    <span>Designer @ Green</span>
                    <span>
                      <i
                        className="fa fa-linkedin fa-lg"
                        aria-hidden="true"
                      ></i>
                      <i
                        className="fa fa-instagram fa-lg"
                        aria-hidden="true"
                      ></i>
                    </span>
                  </p>
                </div>
              </div>
              <div className="testimonial">
                <img
                  className="testimonialImage"
                  alt="Avatar"
                  src={person3}
                  loading="lazy"
                ></img>
                <div className="testimonialText">
                  <p>
                    Nulla lorem mollit cupidatat irure. Laborum magna nulla duis
                    ullamco cillum dolor. Nulla lorem mollit cupidatat irure.
                    Laborum magna nulla duis ullamco cillum dolor. Nulla lorem
                    mollit cupidatat irure. Laborum magna nulla duis ullamco
                    cillum dolor.
                  </p>
                  <p className="testimonialFooter">
                    <span>Founder @ Red</span>
                    <span>
                      <i
                        className="fa fa-linkedin fa-lg"
                        aria-hidden="true"
                      ></i>
                      <i
                        className="fa fa-instagram fa-lg"
                        aria-hidden="true"
                      ></i>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="pricing-section">
        <div id="pricing-container">
          <h1 id="pricingHeader">Pricing</h1>
          <h2 id="pricingSubheader">Simple, easy to understand pricing</h2>
          <div id="switch">
            <p>Monthly</p>
            <input id="toggle" type="checkbox" onChange={handleToggleChange} />
            <p>Annual</p>
          </div>

          <div
            id="plans"
            ref={ref9}
            className={inView9 ? "fadeUp" : "invisible"}
          >
            <div className="plan">
              <div className="planHeader">
                <div>
                  <h2>Basic</h2>
                  <h1>
                    $
                    <span className="price">{monthlyPricing ? 25 : 20}/mo</span>
                  </h1>
                  <p className="billing">
                    Billed {monthlyPricing ? "monthly" : "annually"}
                  </p>
                </div>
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
              </div>
              <button className="pricing-ctaButton">
                <p>GET STARTED</p>
              </button>
            </div>
            <div className="plan">
              <div className="planHeader">
                <div>
                  <h2>Premium</h2>
                  <h1>
                    $
                    <span className="price">{monthlyPricing ? 35 : 30}/mo</span>
                  </h1>
                  <p className="billing">
                    Billed {monthlyPricing ? "monthly" : "annually"}
                  </p>
                </div>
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
              </div>
              <button className="pricing-ctaButton">
                <p>GET STARTED</p>
              </button>
            </div>
            <div className="plan">
              <div className="planHeader">
                <div>
                  <h2>Enterprise</h2>
                  <h1>
                    $
                    <span className="price">{monthlyPricing ? 55 : 50}/mo</span>
                  </h1>
                  <p className="billing">
                    Billed {monthlyPricing ? "monthly" : "annually"}
                  </p>
                </div>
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
              </div>
              <button className="pricing-ctaButton">
                <p>GET STARTED</p>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div id="blog-section">
        <div id="blog-container">
          <h1 id="blogHeader">Blog</h1>
          <h2 id="blogSubheader">Read new and previous articles</h2>
          <div
            id="blogs"
            ref={ref10}
            className={inView10 ? "fadeUp" : "invisible"}
          >
            <div className="blog">
              <img src={blog1} className="blogImage" />
              <div className="blogInfo">
                <h2 className="blogTitle">Use this to increase conversions</h2>
                <p>
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum lorem orem
                </p>
                <div className="blogFooter">
                  <div className="blogAuthorContainer">
                    <img
                      className="testimonialImage"
                      alt="Avatar"
                      src={person1}
                      loading="lazy"
                    ></img>
                    <span className="blogAuthor">Tarah Jordan</span>
                  </div>
                  <p>Mar 24, 2022</p>
                </div>
              </div>
            </div>
            <div className="blog">
              <img src={blog2} className="blogImage" />
              <div className="blogInfo">
                <h2 className="blogTitle">Boost sales with these methods</h2>
                <p>
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum lorem orem
                </p>
                <div className="blogFooter">
                  <div className="blogAuthorContainer">
                    <img
                      className="testimonialImage"
                      alt="Avatar"
                      src={person2}
                      loading="lazy"
                    ></img>
                    <span className="blogAuthor">Tarah Jordan</span>
                  </div>
                  <p>Sep 3, 2023</p>
                </div>
              </div>
            </div>
            <div className="blog">
              <img src={blog3} className="blogImage" />
              <div className="blogInfo">
                <h2 className="blogTitle">
                  Proven ways to boost monthly revenue
                </h2>
                <p>
                  Lorem ipmsum delorem lorem orem ipmsum deloremorem ipmsum
                  deloremorem ipmsum deloremorem ipmsum lorem orem
                </p>
                <div className="blogFooter">
                  <div className="blogAuthorContainer">
                    <img
                      className="testimonialImage"
                      alt="Avatar"
                      src={person3}
                      loading="lazy"
                    ></img>
                    <span className="blogAuthor">Tarah Jordan</span>
                  </div>
                  <p>Aug 5, 2022</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div id="CTA-section">
        <div
          id="CTA-container"
          ref={ref11}
          className={inView11 ? "fadeUp" : "invisible"}
        >
          <div>
            <h1>Ready to increase your conversions?</h1>
          </div>
          <div>
            <button>Get Started</button>
          </div>
        </div>
      </div>

      <div id="footer-section">
        <div id="footer-container">
          <div className="footerColumn" id="footerColumn1">
            <div>
              <a href="/flux">
                <img className="logo" src={logo1} loading="lazy" />
              </a>
            </div>
            <div className="description">
              Helping you increase conversions one upgrade at a time.
            </div>
            <div className="socials">
              <i
                className="fa fa-facebook-official fa-lg"
                aria-hidden="true"
              ></i>
              <i className="fa fa-twitter fa-lg" aria-hidden="true"></i>
              <i className="fa fa-instagram fa-lg" aria-hidden="true"></i>
              <i className="fa fa-pinterest fa-lg" aria-hidden="true"></i>
              <i className="fa fa-linkedin fa-lg" aria-hidden="true"></i>
            </div>
            <div>&copy; 2023 Flux, All Rights Reserved</div>
          </div>
          <div className="footerColumn" id="footerColumn2">
            <h3>Company</h3>
            <div className="footerLink">About</div>
            <div className="footerLink">Careers</div>
            <div className="footerLink">Blog</div>
            <div className="footerLink">Contact</div>
          </div>
          <div className="footerColumn" id="footerColumn3">
            <h3>Support</h3>
            <div className="footerLink">Guides</div>
            <div className="footerLink">Documentation</div>
            <div className="footerLink">Help Desk</div>
            <div className="footerLink">Pricing</div>
          </div>
          <div className="footerColumn" id="footerColumn4">
            <h3>Subscribe</h3>
            <div>
              A weekly newsletter of the latest updates sent to your inbox
            </div>
            <div>
              <form>
                <input required type="email" placeholder="E-mail address" />
                <button type="submit">
                  <i className="fa fa-arrow-right fa-lg" aria-hidden="true"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Flux;
