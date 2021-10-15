import React from "react";
import ReactDOM from "react-dom";
import axios from "axios";
import JSZip from "jszip";
import JSZipUtils from "jszip-utils";
import { saveAs } from "file-saver";
import { useEffect, useState } from "react";
import scriptLoader from "react-async-script-loader";
import CircularProgress from "@material-ui/core/CircularProgress";

const CLIENT = {
  sandbox:
    "AcVJ3KGyQ1i4-97WzCm5hYeatQNdVU-EI5vXZknedNeng7uOZYALKp7hgQfLXdxm40-1DWHrCACvQLEE",
  production:
    "AfUSLOnx-8lzDv0tL4fDB5Z5W0-_euwEtDGHR4pUZrlYMfJ8Zxr0AzOGKt-OxqA4OGVfkpUURlncKLe_",
};

const CLIENT_ID =
  process.env.NODE_ENV === "production" ? CLIENT.production : CLIENT.sandbox;

//create button here
let PayPalButton = null;

const PaypalButton = (props) => {
  let [showButtons, setShowButtons] = useState(false);
  let [loading, setLoading] = useState(true);
  let [price, setPrice] = useState("20.00");
  let [paid, setPaid] = useState(false);
  let [error, setError] = useState(false);

  useEffect(() => {
    const { isScriptLoaded, isScriptLoadSucceed } = props;
    if (isScriptLoaded && isScriptLoadSucceed) {
      PayPalButton = window.paypal.Buttons.driver("react", { React, ReactDOM });
      setLoading(false);
      setShowButtons(true);
    }
  }, []);

  useEffect(
    () => {
      const scriptJustLoaded = !showButtons && props.isScriptLoaded;
      if (scriptJustLoaded) {
        if (props.isScriptLoadSucceed) {
          PayPalButton = window.paypal.Buttons.driver("react", {
            React,
            ReactDOM,
          });
          setLoading(false);
          setShowButtons(true);
        }
      }
    },
    [props.isScriptLoaded],
    [props.isScriptLoadSucceed]
  );

  let createOrder = (data, actions) => {
    return actions.order.create({
      purchase_units: [
        {
          amount: {
            value: "5", // Can reference variables or functions. Example: `value: document.getElementById('...').value`
          },
        },
      ],
      application_context: {
        shipping_preference: "NO_SHIPPING",
      },
    });
  };

  let onApprove = (data, actions) => {
    return actions.order.capture().then(function (orderData) {
      // Successful capture! For dev/demo purposes:
      console.log(
        "Capture result",
        orderData,
        JSON.stringify(orderData, null, 2)
      );
      var transaction = orderData.purchase_units[0].payments.captures[0];
      // alert(
      //   "Transaction " +
      //     transaction.status +
      //     ": " +
      //     transaction.id +
      //     "\n\nSee console for all available details"
      // );

      setShowButtons(false);
      setPaid(true);
    });
  };

  let onError = () => {
    setError(true);
    setShowButtons(false);
    props.handleError();
  };

  return (
    <div id="paypalButton">
      <div id="loading">{loading && <CircularProgress />}</div>

      {showButtons && (
        <div>
          <PayPalButton
            createOrder={createOrder}
            onApprove={onApprove}
            onError={onError}
          />
        </div>
      )}

      {paid && (
        <div id="paymentSuccessMsg">
          <div>
            <i className="fa fa-check-circle-o" aria-hidden="true"></i>
          </div>
          <div>
            <h2>Congrats, you are now a premium member!</h2>
          </div>
        </div>
      )}

      {error && (
        <div id="paymentErrorMsg">
          <div>
            <i className="fa fa-exclamation-circle" aria-hidden="true"></i>
          </div>
          <div>
            <h2>There was an error processing payment, please try again!</h2>
          </div>
        </div>
      )}
    </div>
  );
};

export default scriptLoader(
  `https://www.paypal.com/sdk/js?client-id=${CLIENT_ID}&disable-funding=credit&vault=true`
)(PaypalButton);
