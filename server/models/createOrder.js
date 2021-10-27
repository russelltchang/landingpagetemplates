const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const createOrderSchema = new mongoose.Schema(
  {
    createOrderID: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

//this adds salt and hash field to schema
// createOrderSchema.plugin(passportLocalMongoose);

const createOrder = mongoose.model("createOrder", createOrderSchema);

module.exports = createOrder;
