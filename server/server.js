const http = require(`http`);
const gear = require(`../db/gear`);

const routes = {
  "/": "GearCheck home",
  "/about": "GearCheck, by Tonton Georges. Learning project.",
};

const server = http.createServer((request, response) => {
  console.log("Request:", request.method, request.url);

  if (request.url === "/gear") {
    response.setHeader("Content-Type", "application/json");
    response.end(JSON.stringify(gear.list(), null, 2));
    return;
  }

  if (request.url === "/sword") {
    const item = gear.find("sword");
    if (item) {
      response.setHeader("Content-Type", "application/json");
      response.end(JSON.stringify(item, null, 2));
    } else {
      response.statusCode = 404;
      response.end("Item not found");
    }
    return;
  }

  const content = routes[request.url];
  if (content) {
    response.end(content);
  } else {
    response.statusCode = 404;
    response.end("Not found");
  }
});

server.listen(3000, () => {
  console.log("Server listening on http://localhost:3000");
});
