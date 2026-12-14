const db = require("../models");

// Велосипеды: CRUD-методы, поиск GET /api/bikes?model=...
module.exports = require("./crud.controller.js")(db.bike, "Bike", "model");
