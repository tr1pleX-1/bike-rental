// Цены тарифа (ключ tariffId + categoryId): /api/tariffprices
module.exports = app => {
  require("./crud.routes.js")(app, "/api/tariffprices", require("../controllers/tariffprice.controller.js"));
};
