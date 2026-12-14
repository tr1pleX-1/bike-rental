// Состав договора (ключ contractId + bikeId): /api/contractitems
module.exports = app => {
  require("./crud.routes.js")(app, "/api/contractitems", require("../controllers/contractitem.controller.js"));
};
