import React from "react";
import { useInView } from "react-intersection-observer";
//images
import hero from "/client/public/hero.png";
//components
import Button from "/client/src/components/Button";

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref2, inView2] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div id="hero-section">
      <div className="container">
        <div id="left">
          <div id="heroText">
            <h1 ref={ref} className={inView ? "fadeUp" : "invisible"}>
              Landing page for your website
            </h1>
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
            ref={ref2}
            className={inView2 ? "fadeUp" : "invisible"}
            src={hero}
          ></img>
        </div>
      </div>
    </div>
  );
};

export default Hero;
