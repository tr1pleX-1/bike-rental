// Договоры проката: /api/contracts
module.exports = app => {
  const contracts = require("../controllers/contract.controller.js");
  var router = require("./crud.routes.js")(app, "/api/contracts", contracts);

  //get bikes of contract
  router.get("/:id/bikes", contracts.getBikes);
};
