import React from "react";
import { useInView } from "react-intersection-observer";
//images
import hero from "/client/public/hero.png";
//components
import Button from "/client/src/components/Button";

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0,
  });
  const [ref2, inView2] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  return (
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
          <Button content={"Get Started"} />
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
  );
};

export default Hero;
