import React, { useEffect } from "react";
import Footer from "./Footer";

const Refund = () => {
  useEffect(() => {
    document.documentElement.scrollTo(0, 0);
  }, []);

  return (
    <div className="footer-item">
      <div id="refund-section">
        <div id="refund-container">
          <h1>Refund</h1>
          <hr />
          <p>
            We offer e-mail support to answer any questions you may have after
            your purchase. If you are not satisfied with your purchase, please{" "}
            <a href="mailto:sleekpages@protonmail.com">e-mail</a> us and
            describe the reason for your refund request. We will review the
            request and notify you about our decision.
          </p>
          <p>
            Due to the digital nature of our products, we offer refunds on a
            case-by-case basis. We do not offer refunds if:
          </p>
          <p>
            <ul>
              <li>
                &#8226; You choose not to use the product after the purchase
              </li>
              <li>&#8226; You change your mind after the purchase</li>
              <li>
                &#8226; You are unable to configure the template for any reason
                other than product defect
              </li>
            </ul>
          </p>
          <p>
            If you have problems downloading the product, please contact us for
            assistance.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Refund;
