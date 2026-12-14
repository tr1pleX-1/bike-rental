const dbConfig = require("../config/db.config.js");

const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  define: {
    underscored: true,
  },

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

require("./references.model.js")(db);

module.exports = db;
