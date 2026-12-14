// Клиенты: /api/clients
module.exports = app => {
  const clients = require("../controllers/client.controller.js");
  var router = require("./crud.routes.js")(app, "/api/clients", clients);

  //get client contracts
  router.get("/:id/contracts", clients.getContracts);

  //get bikes rented by client
  router.get("/:id/bikes", clients.getBikes);
};
