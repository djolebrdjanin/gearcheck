const express = require("express");
const gear = require("../db/gear");

const app = express();

app.use(express.json());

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

app.get("/gear/:name", (request, response) => {
  const item = gear.find(request.params.name);
  if (item) {
    response.json(item);
  } else {
    response.status(404).send("Item not found");
  }
});

app.post("/gear", (request, response) => {
  const name = request.body.name;
  const damage = request.body.damage;
  if (!name || damage === undefined) {
    response.status(400).send("Bad request: name and damage required");
    return;
  }
  gear.add(name, damage);
  response.status(201).json(gear.find(name));
});

app.use((request, response) => {
  response.status(404).send("Not found");
});

app.listen(3000, () => {
  console.log("Server listening on http://localhost:3000");
});
