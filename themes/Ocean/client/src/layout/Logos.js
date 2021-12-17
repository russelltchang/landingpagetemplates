import React from "react";
import { useInView } from "react-intersection-observer";
import featuredLogo1 from "/client/public/featuredLogo1.png";
import featuredLogo2 from "/client/public/featuredLogo2.png";
import featuredLogo3 from "/client/public/featuredLogo3.png";
import featuredLogo4 from "/client/public/featuredLogo4.png";
import featuredLogo5 from "/client/public/featuredLogo5.png";

const Logos = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div
      id="logos-section"
      ref={ref}
      className={inView ? "fadeUp" : "invisible"}
    >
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
  );
};

export default Logos;
