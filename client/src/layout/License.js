import React, { useEffect } from "react";
import Footer from "./Footer";

const License = () => {
  return (
    <div className="footer-item">
      <div id="license-section">
        <div id="license-container">
          <h1>License</h1>
          <hr />
          <h2>Licensing Agreement</h2>
          <p>
            When you purchase a product, you are granted an ongoing,
            non-exclusive license to use the purchased files ("Template") to
            create unlimited End Products for yourself or your clients. An End
            Product is a derivative or customization of the Template.
          </p>
          <p>Examples of correct use</p>
          <p>
            <ul>
              <li>&#8226; Create unlimited End Products for clients.</li>
              <li>
                &#8226; Create unlimited End Products for personal or commercial
                projects.
              </li>
              <li>
                &#8226; Combine the Template with other works and make a
                derivative work from it. The resulting works are subject to the
                terms of this license.
              </li>
            </ul>
          </p>
          <p>Examples of incorrect use</p>
          <p>
            <ul>
              <li>
                &#8226; Share your access to the Template with other individuals
              </li>
              <li>
                &#8226; Sell, re-distribute, or make the Template available to
                download to a third party either as-is or with superficial
                modifications
              </li>
              <li>
                &#8226; Create a separate theme or template using the Template
                or a derivative of the Template to sell or make available for
                free
              </li>
            </ul>
          </p>
          <hr />
          <h2>Other Terms</h2>
          <p>
            All the rights for photographs and illustrations used in the
            Template are reserved by their legal owners and are presented in the
            Template for demonstration purposes only.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default License;
