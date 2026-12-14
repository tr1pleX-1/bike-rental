const db = require("../models");
const { QueryTypes } = db.Sequelize;

// Велосипеды: CRUD-методы, поиск GET /api/bikes?model=...
const bikes = require("./crud.controller.js")(db.bike, "Bike", "model");

//Get bike category name for current bike
bikes.getCategoryName = (req, res) => {
  const id = req.params.id;

  db.sequelize.query('SELECT bc.name FROM bikecategories bc LEFT JOIN bikes b ON bc.id = b.category_id WHERE b.id = :id', {
    replacements: { id: id },
    type: QueryTypes.SELECT,
  })
    .then(result => {
      if (result[0]) res.send({ name: result[0].name });
      else res.status(404).send({ message: `Cannot find Bike with id=${id}.` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting bike category name."
      });
    });
};

//Get bike category for current bike
bikes.getCategory = (req, res) => {
  const id = req.params.id;

  db.sequelize.query('SELECT bc.* FROM bikecategories bc LEFT JOIN bikes b ON bc.id = b.category_id WHERE b.id = :id', {
    model: db.bikeCategory,
    mapToModel: true,
    replacements: { id: id },
    type: QueryTypes.SELECT,
  })
    .then(result => {
      if (result[0]) res.send(result[0]);
      else res.status(404).send({ message: `Cannot find Bike with id=${id}.` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting bike category."
      });
    });
};

//Get maintenance history for current bike
bikes.getMaintenances = (req, res) => {
  db.sequelize.query('SELECT m.* FROM maintenances m WHERE m.bike_id = :id ORDER BY m.start_date DESC', {
    model: db.maintenance,
    mapToModel: true,
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT,
  })
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting bike maintenances."
      });
    });
};

module.exports = bikes;
