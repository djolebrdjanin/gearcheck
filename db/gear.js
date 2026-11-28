const fs = require(`fs`);
const FILE = __dirname + `/gear.json;`;

function load() {
  if (!fs.existsSync(FILE)) return [];
  return JSON.parse(fs.readFileSync(FILE, `utf8`));
}

function save(items) {
  fs.writeFileSync(FILE, JSON.stringify(items, null, 2));
}

function list() {
  return load();
}

function add(name, damage) {
  const items = load();
  items.push({ name: name, damage: damage });
  save(items);
  return items;
}

function find(name) {
  return load().find(function (item) {
    return item.name === name;
  });
}

module.exports = { list: list, add: add, find: find };
