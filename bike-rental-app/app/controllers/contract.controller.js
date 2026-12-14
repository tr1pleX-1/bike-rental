const db = require("../models");
const { QueryTypes } = db.Sequelize;

// Договоры проката: CRUD-методы, поиск GET /api/contracts?status=...
const contracts = require("./crud.controller.js")(db.contract, "Contract", "status");

//Get bikes issued under current contract
contracts.getBikes = (req, res) => {
  db.sequelize.query('SELECT b.* FROM bikes b JOIN contractitems ci ON ci.bike_id = b.id WHERE ci.contract_id = :id ORDER BY b.inv_number', {
    model: db.bike,
    mapToModel: true,
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT,
  })
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting contract bikes."
      });
    });
};

module.exports = contracts;
