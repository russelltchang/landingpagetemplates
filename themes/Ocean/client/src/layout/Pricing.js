import React, { useState } from "react";
import { useInView } from "react-intersection-observer";

const Pricing = () => {
  let [monthlyPricing, setMonthlyPricing] = useState(true);

  let handleToggleChange = () => {
    setMonthlyPricing((monthlyPricing) => !monthlyPricing);
  };

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <div id="pricing-section">
      <div id="pricing-container">
        <h1 id="pricingHeader">Pricing</h1>
        <div id="switch">
          <p>Monthly</p>
          <input id="toggle" type="checkbox" onChange={handleToggleChange} />
          <p>Annual</p>
        </div>

        <div id="plans" ref={ref} className={inView ? "fadeUp" : "invisible"}>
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
  );
};

export default Pricing;
