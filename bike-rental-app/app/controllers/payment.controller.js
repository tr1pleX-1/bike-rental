const db = require("../models");

// Оплаты: CRUD-методы, поиск GET /api/payments?payType=...
module.exports = require("./crud.controller.js")(db.payment, "Payment", "payType");
