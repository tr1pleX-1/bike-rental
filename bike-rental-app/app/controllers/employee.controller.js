const db = require("../models");
const { QueryTypes } = db.Sequelize;

// Сотрудники: CRUD-методы, поиск GET /api/employees?lastName=...
const employees = require("./crud.controller.js")(db.employee, "Employee", "lastName");

//Get payments accepted by current employee for period (?from=2026-12-01&to=2026-12-31)
employees.getPayments = (req, res) => {
  const from = req.query.from || "2000-01-01";
  const to = req.query.to || "2100-01-01";

  // positional replacements: значения подставляются по порядку знаков ?
  db.sequelize.query(`SELECT p.* FROM payments p
    WHERE p.employee_id = ? AND p.pay_time >= CAST(? AS date) AND p.pay_time < CAST(? AS date) + 1
    ORDER BY p.pay_time`, {
    model: db.payment,
    mapToModel: true,
    replacements: [req.params.id, from, to],
    type: QueryTypes.SELECT,
  })
    .then(result => res.send(result))
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while getting employee payments."
      });
    });
};

module.exports = employees;
