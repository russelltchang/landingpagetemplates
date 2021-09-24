const mongoose = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    username: { type: String, lowercase: true, trim: true },
    password: { type: String },
    isPremium: { type: Boolean, default: false },
    premiumEnd: { type: String, default: "" },
    subscriptionID: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

//this adds salt and hash field to schema
userSchema.plugin(passportLocalMongoose);

const User = mongoose.model("User", userSchema);

module.exports = User;
