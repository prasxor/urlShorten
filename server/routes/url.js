const express = require("express");
const {
  handleGenerateNewShortUrl,
  handleRedirect,
} = require("../controllers/url");

const router = express.Router();

router.route("/").get(handleRedirect).post(handleGenerateNewShortUrl);

module.exports = router;