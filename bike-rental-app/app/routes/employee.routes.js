// Сотрудники: /api/employees
module.exports = app => {
  require("./crud.routes.js")(app, "/api/employees", require("../controllers/employee.controller.js"));
};
