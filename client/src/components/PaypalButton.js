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
    layout: "horizontal",
    height: props.navbar || props.cta ? 50 : 40,
    tagline: "false",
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
      body: JSON.stringify({
        theme: props.theme,
      }),
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        return data.orderID; // Use key sent by server response, ex. 'id' or 'token'
      });
  };

  let onApprove = (data, actions) => {
    let url =
      process.env.NODE_ENV === "development"
        ? "http://localhost:3000/onApprove"
        : "/onApprove";

    return fetch(url, {
      method: "post",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        orderID: data.orderID,
        theme: props.theme,
      }),
    })
      .then(function (res) {
        return res.json();
      })
      .then(function (orderData) {
        // Three cases to handle:
        //   (1) Recoverable INSTRUMENT_DECLINED -> call actions.restart()
        //   (2) Other non-recoverable errors -> Show a failure message
        //   (3) Successful transaction -> Show confirmation or thank you
        var errorDetail =
          Array.isArray(orderData.result.details) &&
          orderData.result.details[0];

        if (errorDetail && errorDetail.issue === "INSTRUMENT_DECLINED") {
          return actions.restart();
        }

        if (errorDetail) {
          var msg = "Sorry, your transaction could not be processed.";
          if (errorDetail.description) msg += "\n\n" + errorDetail.description;
          if (orderData.result.debug_id)
            msg += " (" + orderData.result.debug_id + ")";
          return alert(msg);
        }

        // Successful capture
        props.handleOpen();
        props.handlePaid();
        const blob = b64ToBlob(orderData.zip, "application/zip");
        fileSaver.saveAs(blob, `${props.theme}.zip`);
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
  `https://www.paypal.com/sdk/js?client-id=${CLIENT_ID}&disable-funding=credit&vault=false`
)(PaypalButton);
