const express = require("express");
const gear = require("../db/gear");

const app = express();

app.use((request, response, next) => {
  console.log("Request:", request.method, request.url);
  next();
});

app.get("/", (request, response) => {
  response.send("GearCheck home");
});

app.get("/about", (request, response) => {
  response.send("GearCheck, by Tonton Georges. Learning project.");
});

app.get("/gear", (request, response) => {
  response.json(gear.list());
});

app.get("/sword", (request, response) => {
  const item = gear.find("sword");
  if (item) {
    response.json(item);
  } else {
    response.status(404).send("Item not found");
  }
});

app.use((request, response) => {
  response.status(404).send("Not found");
});

app.listen(3000, () => {
  console.log("Server listening on http://localhost:3000");
});
