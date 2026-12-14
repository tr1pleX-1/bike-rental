const db = require("../models");

// Обслуживание велосипедов: CRUD-методы, поиск GET /api/maintenances?workType=...
module.exports = require("./crud.controller.js")(db.maintenance, "Maintenance", "workType");
