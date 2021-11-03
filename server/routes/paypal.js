if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}
var express = require("express");
var router = express.Router();
// const createOrder = require("../models/createOrder");
var generateZipFromPath = require("../helper/generateZipFromPath.js");

//Import SDK package
var paypal = require("@paypal/checkout-server-sdk");
//Import PayPal SDK client
const payPalClient = require("../sdk.js");
//import Order model
const Order = require("../models/Order");

router.post("/createOrder", async (req, res) => {
  //Call PayPal to set up a transaction
  const request = new paypal.orders.OrdersCreateRequest();
  request.prefer("return=representation");
  request.requestBody({
    intent: "CAPTURE",
    purchase_units: [
      {
        amount: {
          currency_code: "USD",
          value: "19.00",
        },
      },
    ],
    application_context: {
      shipping_preference: "NO_SHIPPING",
    },
  });

  let order;
  try {
    order = await payPalClient.client().execute(request);
    var newOrder = new Order({
      email: "test",
      captureID: "test",
      theme: "test",
    });
    newOrder.save();
  } catch (err) {
    console.log("error server side");
    //Handle errors from the call
    return res.send(500);
  }

  //Return a successful response to the client with the order ID
  res.status(200).json({
    orderID: order.result.id,
  });
});

router.post("/onApprove", async (req, res) => {
  const orderID = req.body.orderID;
  const request = new paypal.orders.OrdersCaptureRequest(orderID);
  request.requestBody({});

  try {
    const capture = await payPalClient.client().execute(request);
    const zip = await generateZipFromPath("./themes/" + req.body.theme);
    //save order to DB
    var newOrder = new Order({
      email: capture.result.payer.email_address,
      captureID: capture.result.purchase_units[0].payments.captures[0].id,
      theme: req.body.theme,
    });
    newOrder.save();
    //send response to client
    res.send({ result: capture.result, zip: zip });
  } catch (err) {
    // Handle any errors from the call
    console.error(err);
    return res.send(500);
  }
});

module.exports = router;
