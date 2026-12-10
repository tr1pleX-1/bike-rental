const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,

  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

db.rentalPoint = require("./rental-point.model.js")(sequelize, Sequelize);
db.bikeCategory = require("./bike-category.model.js")(sequelize, Sequelize);
db.bike = require("./bike.model.js")(sequelize, Sequelize);
db.client = require("./client.model.js")(sequelize, Sequelize);
db.employee = require("./employee.model.js")(sequelize, Sequelize);
db.tariff = require("./tariff.model.js")(sequelize, Sequelize);
db.tariffPrice = require("./tariff-price.model.js")(sequelize, Sequelize);
db.contract = require("./contract.model.js")(sequelize, Sequelize);
db.contractItem = require("./contract-item.model.js")(sequelize, Sequelize);
db.payment = require("./payment.model.js")(sequelize, Sequelize);
db.maintenance = require("./maintenance.model.js")(sequelize, Sequelize);

// внешние ключи (связи схемы ЛР7)
const restrict = { onDelete: "RESTRICT", onUpdate: "CASCADE" };
const cascade = { onDelete: "CASCADE", onUpdate: "CASCADE" };

db.bike.belongsTo(db.bikeCategory, { foreignKey: "categoryId", ...restrict });
db.bike.belongsTo(db.rentalPoint, { foreignKey: "pointId", ...restrict });
db.employee.belongsTo(db.rentalPoint, { foreignKey: "pointId", ...restrict });
db.tariffPrice.belongsTo(db.tariff, { foreignKey: "tariffId", ...cascade });
db.tariffPrice.belongsTo(db.bikeCategory, { foreignKey: "categoryId", ...restrict });
db.contract.belongsTo(db.client, { foreignKey: "clientId", ...restrict });
db.contract.belongsTo(db.employee, { foreignKey: "employeeId", ...restrict });
db.contract.belongsTo(db.tariff, { foreignKey: "tariffId", ...restrict });
db.contractItem.belongsTo(db.contract, { foreignKey: "contractId", ...cascade });
db.contractItem.belongsTo(db.bike, { foreignKey: "bikeId", ...restrict });
db.payment.belongsTo(db.contract, { foreignKey: "contractId", ...restrict });
db.payment.belongsTo(db.employee, { foreignKey: "employeeId", ...restrict });
db.maintenance.belongsTo(db.bike, { foreignKey: "bikeId", ...restrict });
db.maintenance.belongsTo(db.employee, { foreignKey: "employeeId", ...restrict });

module.exports = db;
