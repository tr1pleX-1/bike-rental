// Договоры проката: /api/contracts
module.exports = app => {
  require("./crud.routes.js")(app, "/api/contracts", require("../controllers/contract.controller.js"));
};
