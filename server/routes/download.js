var express = require("express");
var router = express.Router();
var path = require("path");
var generateZipFromPath = require("../helper/generateZipFromPath.js");

router.get("/download", async (req, res) => {
  console.log("download route going");
  const zip = await generateZipFromPath("./themes");
  res.send(zip);
});

module.exports = router;
