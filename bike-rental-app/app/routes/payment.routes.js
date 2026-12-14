// Оплаты: /api/payments
module.exports = app => {
  require("./crud.routes.js")(app, "/api/payments", require("../controllers/payment.controller.js"));
};
