const db = require("../models");

// Пункты проката: CRUD-методы, поиск GET /api/rentalpoints?name=...
module.exports = require("./crud.controller.js")(db.rentalPoint, "RentalPoint", "name");
