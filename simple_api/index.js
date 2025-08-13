import express from "express";

const app = express();

const apiKey = "1234567890";

const middleware = (req, res, next) => {
  console.log("Middleware");
  if (req.query.apiKey !== apiKey) {
    return res.status(401).send("Unauthorized");
  }
  next();
};

app.get("/", (req, res) => {
  res.send("Hello you idiot");
});

app.get("/name/:firstName", (req, res) => {
  const name = req.params.firstName;
  if (name === "John") {
    return res.status(500).send("John is not allowed");
  }
  res.status(200).send(`Hello ${name}`);
});

app.get("/protected", middleware, (req, res) => {
  res.status(200).send("Protected route");
});

app.get("/weather/:city", (req, res) => {
  const city = req.params.city;
  res.status(200).send(`Weather in ${city}`);
});

app.listen(3000);
