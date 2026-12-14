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
  const name = req.query.name;
  var condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

  BikeCategory.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving BikeCategories."
      });
    });
};

// Find a single BikeCategory with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  BikeCategory.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find BikeCategory with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving BikeCategory with id=" + id
      });
    });
};

// Update a BikeCategory by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;

  BikeCategory.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "BikeCategory was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update BikeCategory with id=${id}. Maybe BikeCategory was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating BikeCategory with id=" + id
      });
    });
};

// Delete a BikeCategory with the specified id in the request
exports.delete = (req, res) => {
  const id = req.params.id;

  BikeCategory.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "BikeCategory was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete BikeCategory with id=${id}. Maybe BikeCategory was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete BikeCategory with id=" + id
      });
    });
};

// Delete all BikeCategories from the database.
exports.deleteAll = (req, res) => {
  BikeCategory.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} BikeCategories were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while removing all BikeCategories."
      });
    });
};
