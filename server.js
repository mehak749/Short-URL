const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const { shortUrlfunc, redirectFunc } = require('./controllers/url.controller');

const app = express();

//  View Engine Setup

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, 'public')));

//  Middleware

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  Routes

app.get('/', (req, res) => {
  res.render("index", { shortUrl: null });
});
app.post('/submit', shortUrlfunc);  
app.get('/:slug', redirectFunc);

// Database

mongoose.connect("mongodb://localhost:27017/urlshortener")
  .then(() => console.log("Database connected"))
  .catch(err => console.log(err.message));

//  Start Server

const PORT = 8000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


