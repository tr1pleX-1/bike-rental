const db = require("../models");
const { QueryTypes } = db.Sequelize;

// Пункты проката: CRUD-методы, поиск GET /api/rentalpoints?name=...
const rentalPoints = require("./crud.controller.js")(db.rentalPoint, "RentalPoint", "name");

//Get bikes of current rental point, optionally filtered by status (?status=Доступен)
rentalPoints.getBikes = (req, res) => {
  db.sequelize.query('SELECT b.* FROM bikes b WHERE b.point_id = :id AND (:status IS NULL OR b.status = :status) ORDER BY b.inv_number', {
    model: db.bike,
    mapToModel: true,
    replacements: { id: req.params.id, status: req.query.status || null },
    type: QueryTypes.SELECT,
  })
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting bikes of rental point."
      });
    });
};

module.exports = rentalPoints;
