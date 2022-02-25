import React from "react";
import { useInView } from "react-intersection-observer";
//images
import feature1 from "/client/public/feature1.png";
import feature2 from "/client/public/feature2.png";
import feature3 from "/client/public/feature3.png";
//components
import Button from "/client/src/components/Button";

const Features = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref2, inView2] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref3, inView3] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  return (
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
              <Button content={"Get Started"} />
            </div>
          </div>
          <div
            ref={ref}
            className={
              "right featureImageContainer " + (inView ? "fadeUp" : "invisible")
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
            ref={ref2}
            className={
              "left featureImageContainer " + (inView2 ? "fadeUp" : "invisible")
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
              <Button content={"Get Started"} />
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
              <Button content={"Get Started"} />
            </div>
          </div>
          <div
            ref={ref3}
            className={
              "right featureImageContainer " +
              (inView3 ? "fadeUp" : "invisible")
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
  );
};

export default Features;
