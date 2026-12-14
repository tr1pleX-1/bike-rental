// Велосипеды: /api/bikes
module.exports = app => {
  const bikes = require("../controllers/bike.controller.js");
  var router = require("./crud.routes.js")(app, "/api/bikes", bikes);

  //get bike category name
  router.get("/:id/categoryname", bikes.getCategoryName);

  //get bike category
  router.get("/:id/category", bikes.getCategory);

  //get bike maintenances
  router.get("/:id/maintenances", bikes.getMaintenances);
};
