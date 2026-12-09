"use strict";

// PayPal Node JS SDK dependency
const checkoutNodeJssdk = require("@paypal/checkout-server-sdk");

//Returns PayPal HTTP client instance with environment that has access credentials context. Use this instance to invoke PayPal APIs, provided the credentials have access
function client() {
  return new checkoutNodeJssdk.core.PayPalHttpClient(environment());
}

//Set up and return PayPal JavaScript SDK environment with access credentials
//In production, use live credentials and LiveEnvironment
function environment() {
  let clientId = process.env.CLIENT_ID;
  let clientSecret = process.env.CLIENT_SECRET;
//   let environment =
//     process.env.NODE_ENV === "production"
//       ? new checkoutNodeJssdk.core.LiveEnvironment(clientId, clientSecret)
//       : new checkoutNodeJssdk.core.SandboxEnvironment(clientId, clientSecret);
//   return environment;
// }

let environment = new checkoutNodeJssdk.core.SandboxEnvironment(
  clientId,
  clientSecret
);

async function prettyPrint(jsonData, pre = "") {
  let pretty = "";
  function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  }
  for (let key in jsonData) {
    if (jsonData.hasOwnProperty(key)) {
      if (isNaN(key)) pretty += pre + capitalize(key) + ": ";
      else pretty += pre + (parseInt(key) + 1) + ": ";
      if (typeof jsonData[key] === "object") {
        pretty += "\n";
        pretty += await prettyPrint(jsonData[key], pre + "    ");
      } else {
        pretty += jsonData[key] + "\n";
      }
    }
  }
  return pretty;
}

module.exports = { client: client, prettyPrint: prettyPrint };
