import React from "react";
import Footer from "./Footer";

const Privacy = () => {
  return (
    <div className="footer-item">
      <div id="privacy-section">
        <div id="privacy-container">
          <h1>Privacy Policy</h1>
          <hr />
          <h2>Information We Collect</h2>
          <p>
            When you purchase a product on the sleekpages.com website, we save
            your PayPal e-mail address, PayPal transaction ID, and template
            choice on our server. This information helps us resolve payment
            issues, provide customer support, and improve product offerings.
          </p>
          <hr />
          <h2>Information Retention</h2>
          <p>
            The information listed above may be stored for at least 180 days.
          </p>
          <hr />

          <h2>Third Party Services Used</h2>
          <p>
            PayPal to collect billing information and process payments. We do
            not store credit card information on our server.{" "}
            <a href="https://www.paypal.com/us/webapps/mpp/ua/privacy-full">
              (Privacy Policy)
            </a>
          </p>
          <p>
            Hotjar to record screen interactions. This help us improve the
            design of the website for potential customers.{" "}
            <a href="https://www.hotjar.com/legal/policies/privacy/">
              (Privacy Policy)
            </a>
          </p>
          <p>
            Google Analytics to monitor and analyze web traffic on the website.
            You may prevent your data from being used by Google Analytics with
            the opt-out browser add-on{" "}
            <a href="https://tools.google.com/dlpage/gaoptout">here</a>.
          </p>
          <hr />
          <h2>Cookies</h2>
          <p>
            The third-party services listed above use cookies on your computer
            to provide information that helps us make this website easier to use
            for you. These cookies store information about your device type,
            browser type, website interactions, the pages on the website you
            visit, and more.
          </p>
          <hr />
          <h2>Updates</h2>
          <p>
            This Privacy Policy may be updated or changed at any time. Your
            continued use of or access to the website following any updates or
            changes constitutes acceptance of those updates or changes. We
            encourage you to review this webpage for the latest information on
            our privacy practices. This Privacy Policy was last updated on
            December 28, 2021.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Privacy;
