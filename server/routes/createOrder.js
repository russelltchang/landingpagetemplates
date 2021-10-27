if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}
var express = require("express");
var router = express.Router();
// const createOrder = require("../models/createOrder");

//Import SDK package
var paypal = require("@paypal/checkout-server-sdk");
//Import PayPal SDK client
const payPalClient = require("../sdk.js");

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
          value: "5.00",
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
  } catch (err) {
    console.log("error server side");
    //Handle  errors from the call
    return res.send(500);
  }

  console.log(order.result.id);
  //save orderID in DB
  // let orderID = new createOrder({ createOrderID: order.result.id });
  // orderID.save((err, createOrer) => {
  //   if (err) return console.error(err);
  //   console.log("Saved");
  // });

  //Return a successful response to the client with the order ID
  res.status(200).json({
    orderID: order.result.id,
  });
});

module.exports = router;
