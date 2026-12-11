const db = require("../models");
const BikeCategory = db.bikeCategory;
const Op = db.Sequelize.Op;

// Create and Save a new BikeCategory
exports.create = (req, res) => {
  // Validate request
  if (!req.body.name) {
    res.status(400).send({
      message: "Content can not be empty!"
    });
    return;
  }

  // Create a BikeCategory
  const bikeCategory = {
    name: req.body.name,
    description: req.body.description
  };

  // Save BikeCategory in the database
  BikeCategory.create(bikeCategory)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the BikeCategory."
      });
    });
};

// Retrieve all BikeCategories from the database.
exports.findAll = (req, res) => {

};

// Find a single BikeCategory with an id
exports.findOne = (req, res) => {

};

// Update a BikeCategory by the id in the request
exports.update = (req, res) => {

};

// Delete a BikeCategory with the specified id in the request
exports.delete = (req, res) => {

};

// Delete all BikeCategories from the database.
exports.deleteAll = (req, res) => {

};
