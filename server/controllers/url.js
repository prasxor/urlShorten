const { nanoid } = require("nanoid");
const URL = require("../models/url");

async function handleGenerateNewShortUrl(req, res) {
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: "url is required" });
  const shortId = nanoid(8);
  await URL.create({
    shortId: shortId,
    redirectUrl: body.url,
    visitHistory: [],
  });
  return res.status(200).json({ id: shortId });
}

async function handleRedirect(req, res) {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitedHistory: { timestamp: Date.now() },
      },
    },
    // { new: true },
    { returnDocument: 'after' },
  );

  if (!entry) {
    return res.status(404).json({ msg: "Id not found!" });
  }

  return res.redirect(entry.redirectUrl);
}

async function getAllUrls(req,res){
  const allUrls = await URL.find({})
  if(!allUrls){
    return res.status(400).json({msg: "Shorten links are absent"})
  }
  return res.json(allUrls)
}

module.exports = {
    handleGenerateNewShortUrl,
    handleRedirect,
    getAllUrls
}