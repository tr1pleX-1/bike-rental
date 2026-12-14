const db = require("../models");

// Тарифы: CRUD-методы, поиск GET /api/tariffs?name=...
module.exports = require("./crud.controller.js")(db.tariff, "Tariff", "name");
