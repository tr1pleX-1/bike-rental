// Обслуживание велосипедов: /api/maintenances
module.exports = app => {
  require("./crud.routes.js")(app, "/api/maintenances", require("../controllers/maintenance.controller.js"));
};
