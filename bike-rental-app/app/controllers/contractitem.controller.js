const db = require("../models");

// Состав договора (ключ contractId + bikeId): CRUD-методы, поиск GET /api/contractitems?returnState=...
module.exports = require("./crud.controller.js")(db.contractItem, "ContractItem", "returnState");
