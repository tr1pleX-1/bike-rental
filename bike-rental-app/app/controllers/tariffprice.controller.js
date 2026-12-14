const db = require("../models");

// Цены тарифа (ключ tariffId + categoryId): CRUD-методы без текстового поиска
module.exports = require("./crud.controller.js")(db.tariffPrice, "TariffPrice");
