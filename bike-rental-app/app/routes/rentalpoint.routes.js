// Пункты проката: /api/rentalpoints
module.exports = app => {
  require("./crud.routes.js")(app, "/api/rentalpoints", require("../controllers/rentalpoint.controller.js"));
};
