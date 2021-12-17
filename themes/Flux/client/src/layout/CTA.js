import React from "react";
import { useInView } from "react-intersection-observer";
//components
import Button from "/client/src/components/Button";

const CTA = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0,
  });

  return (
    <div id="CTA-section">
      <div
        id="CTA-container"
        ref={ref}
        className={inView ? "fadeUp" : "invisible"}
      >
        <div>
          <h1>Ready to increase your conversions?</h1>
        </div>
        <div>
          <Button content={"Get Started"} />
        </div>
      </div>
    </div>
  );
};

export default CTA;
