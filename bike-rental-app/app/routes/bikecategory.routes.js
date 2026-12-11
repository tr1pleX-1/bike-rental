module.exports = app => {
  const bikeCategories = require("../controllers/bikecategory.controller.js");

  var router = require("express").Router();

  // Create a new BikeCategory
  router.post("/", bikeCategories.create);

  // Retrieve all BikeCategories
  router.get("/", bikeCategories.findAll);

  // Retrieve a single BikeCategory with id
  router.get("/:id", bikeCategories.findOne);

  // Update a BikeCategory with id
  router.put("/:id", bikeCategories.update);

  // Delete a BikeCategory with id
  router.delete("/:id", bikeCategories.delete);

  // Delete all BikeCategories
  router.delete("/", bikeCategories.deleteAll);

  app.use("/api/bikecategories", router);
  console.log("router for /api/bikecategories initialized");
};
