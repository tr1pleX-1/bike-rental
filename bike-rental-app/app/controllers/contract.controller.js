const db = require("../models");

// Договоры проката: CRUD-методы, поиск GET /api/contracts?status=...
module.exports = require("./crud.controller.js")(db.contract, "Contract", "status");
