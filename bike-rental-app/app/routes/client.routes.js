// Клиенты: /api/clients
module.exports = app => {
  require("./crud.routes.js")(app, "/api/clients", require("../controllers/client.controller.js"));
};
