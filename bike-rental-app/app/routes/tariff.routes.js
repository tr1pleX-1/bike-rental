// Тарифы: /api/tariffs
module.exports = app => {
  require("./crud.routes.js")(app, "/api/tariffs", require("../controllers/tariff.controller.js"));
};
