// Велосипеды: /api/bikes
module.exports = app => {
  require("./crud.routes.js")(app, "/api/bikes", require("../controllers/bike.controller.js"));
};
