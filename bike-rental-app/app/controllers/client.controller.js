const db = require("../models");

// Клиенты: CRUD-методы, поиск GET /api/clients?lastName=...
module.exports = require("./crud.controller.js")(db.client, "Client", "lastName");
