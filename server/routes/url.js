const express = require("express");
const {
  handleGenerateNewShortUrl,
  handleRedirect,
  getAllUrls,
} = require("../controllers/url");

const router = express.Router();

router.route("/").get(getAllUrls).post(handleGenerateNewShortUrl);

router.get("/:shortId", handleRedirect);

module.exports = router;
