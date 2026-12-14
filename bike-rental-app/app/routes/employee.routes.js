// Сотрудники: /api/employees
module.exports = app => {
  const employees = require("../controllers/employee.controller.js");
  var router = require("./crud.routes.js")(app, "/api/employees", employees);

  //get employee payments (?from=...&to=...)
  router.get("/:id/payments", employees.getPayments);
};
