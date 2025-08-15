const URL = require("../models/url.model");
const { nanoid } = require("nanoid");

//  FUNCTION NAME must be shortUrlfunc

const shortUrlfunc = async (req, res) => {
  try {
    const longUrl = req.body.longUrl;
    const shortUrl = nanoid(7);
    await URL.create({ longUrl, shortUrl });
    res.render("index", { shortUrl });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
};

const redirectFunc = async (req, res) => {
  try {
    const slug = req.params.slug;
    const found = await URL.findOne({ shortUrl: slug });
    if (found) {
      res.redirect(found.longUrl);
    } else {
      res.status(404).send("URL not found");
    }
  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
};

//  EXPORT correctly

module.exports = {
  shortUrlfunc,
  redirectFunc
};
