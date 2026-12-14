const db = require("../models");

// Сотрудники: CRUD-методы, поиск GET /api/employees?lastName=...
module.exports = require("./crud.controller.js")(db.employee, "Employee", "lastName");
