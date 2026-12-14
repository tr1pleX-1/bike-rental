const db = require("../models");
const { QueryTypes } = db.Sequelize;

// Клиенты: CRUD-методы, поиск GET /api/clients?lastName=...
const clients = require("./crud.controller.js")(db.client, "Client", "lastName");

//Get contracts of current client
clients.getContracts = (req, res) => {
  db.sequelize.query('SELECT c.* FROM contracts c WHERE c.client_id = :id ORDER BY c.issue_time DESC', {
    model: db.contract,
    mapToModel: true,
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT,
  })
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting client contracts."
      });
    });
};

//Get all bikes ever rented by current client
clients.getBikes = (req, res) => {
  db.sequelize.query(`SELECT DISTINCT b.* FROM bikes b
    JOIN contractitems ci ON ci.bike_id = b.id
    JOIN contracts c ON c.id = ci.contract_id
    WHERE c.client_id = :id`, {
    model: db.bike,
    mapToModel: true,
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT,
  })
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting client bikes."
      });
    });
};

module.exports = clients;
