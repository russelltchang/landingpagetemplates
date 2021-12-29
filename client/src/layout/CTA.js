import React from "react";
import PaypalButton from "../components/PaypalButton";

const CTA = () => {
  return (
    <div id="CTA-section">
      <div id="CTA-container">
        <div>
          <h1>Are you ready to launch a website today?</h1>
        </div>
        <div>
          <PaypalButton />
        </div>
      </div>
    </div>
  );
};

export default CTA;
