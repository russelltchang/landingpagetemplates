import React, { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import fileSaver from "file-saver";
import b64ToBlob from "b64-to-blob";
import scriptLoader from "react-async-script-loader";
import CircularProgress from "@mui/material/CircularProgress";

const CLIENT = {
  sandbox: process.env.SANDBOX_CLIENT_ID,
  production: process.env.PROD_CLIENT_ID,
};

const CLIENT_ID =
  process.env.NODE_ENV === "production" ? CLIENT.production : CLIENT.sandbox;

//create button here
let PayPalButton = null;

const PaypalButton = (props) => {
  let [showButtons, setShowButtons] = useState(false);
  let [loading, setLoading] = useState(true);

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

  let style = {
    // layout: "horizontal",
  };

  let createOrder = () => {
    let url =
      process.env.NODE_ENV === "development"
        ? "http://localhost:3000/createOrder"
        : "/createOrder";

    return fetch(url, {
      method: "post",
      headers: {
        "content-type": "application/json",
      },
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        return data.orderID; // Use key sent by server response, ex. 'id' or 'token'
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
      // var transaction = orderData.purchase_units[0].payments.captures[0];
      // alert("Transaction " + transaction.status + ": " + transaction.id);
      props.handleOpen();
      props.handlePaid();
      //make this more secure, and add route parameter for specific theme
      fetch("http://localhost:3000/download").then((response) => {
        return response.text().then((zipAsBase64) => {
          const blob = b64ToBlob(zipAsBase64, "application/zip");
          fileSaver.saveAs(blob, `Fire.zip`);
        });
      });
    });
  };

  let onError = () => {
    props.handleOpen();
    props.handleError();
  };

  return (
    <div id="paypalButton">
      <div id="loading">{loading && <CircularProgress />}</div>

      {showButtons && (
        <div>
          <PayPalButton
            style={style}
            createOrder={createOrder}
            onApprove={onApprove}
            onError={onError}
          />
        </div>
      )}
    </div>
  );
};

export default scriptLoader(
  `https://www.paypal.com/sdk/js?client-id=${CLIENT_ID}&disable-funding=credit&vault=true`
)(PaypalButton);
