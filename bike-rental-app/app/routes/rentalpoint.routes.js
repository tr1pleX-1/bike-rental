// Пункты проката: /api/rentalpoints
module.exports = app => {
  const rentalPoints = require("../controllers/rentalpoint.controller.js");
  var router = require("./crud.routes.js")(app, "/api/rentalpoints", rentalPoints);

  //get bikes of rental point (?status=...)
  router.get("/:id/bikes", rentalPoints.getBikes);
};
