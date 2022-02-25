import React from "react";
import { useInView } from "react-intersection-observer";

const Benefits = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  const [ref2, inView2] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });
  return (
    <div id="benefits-section">
      <div id="benefits-container">
        <h1 id="benefitsHeader">Benefits</h1>
        <h2 id="benefitsSubheader">See all the SaaS product benefits</h2>
        <div
          className={"benefitRow " + (inView ? "fadeUp" : "invisible")}
          ref={ref}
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
          className={"benefitRow " + (inView2 ? "fadeUp" : "invisible")}
          ref={ref2}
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
  );
};

export default Benefits;
