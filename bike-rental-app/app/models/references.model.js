module.exports = (db) => {
  // правила для внешних ключей (как в схеме ЛР7)
  const restrict = { onDelete: "RESTRICT", onUpdate: "CASCADE" };
  const cascade = { onDelete: "CASCADE", onUpdate: "CASCADE" };

  //Bike references
  db.bike.belongsTo(db.bikeCategory, { foreignKey: "categoryId", ...restrict });
  db.bike.belongsTo(db.rentalPoint, { foreignKey: "pointId", ...restrict });
  db.bikeCategory.hasMany(db.bike, { foreignKey: "categoryId", ...restrict });
  db.rentalPoint.hasMany(db.bike, { foreignKey: "pointId", ...restrict });

  //Employee references
  db.employee.belongsTo(db.rentalPoint, { foreignKey: "pointId", ...restrict });
  db.rentalPoint.hasMany(db.employee, { foreignKey: "pointId", ...restrict });

  //TariffPrice references
  db.tariffPrice.belongsTo(db.tariff, { foreignKey: "tariffId", ...cascade });
  db.tariffPrice.belongsTo(db.bikeCategory, { foreignKey: "categoryId", ...restrict });
  db.tariff.hasMany(db.tariffPrice, { foreignKey: "tariffId", ...cascade });
  db.bikeCategory.hasMany(db.tariffPrice, { foreignKey: "categoryId", ...restrict });

  //Contract references
  db.contract.belongsTo(db.client, { foreignKey: "clientId", ...restrict });
  db.contract.belongsTo(db.employee, { foreignKey: "employeeId", ...restrict });
  db.contract.belongsTo(db.tariff, { foreignKey: "tariffId", ...restrict });
  db.client.hasMany(db.contract, { foreignKey: "clientId", ...restrict });
  db.employee.hasMany(db.contract, { foreignKey: "employeeId", ...restrict });
  db.tariff.hasMany(db.contract, { foreignKey: "tariffId", ...restrict });

  //ContractItem references (договор — велосипед, «многие ко многим»)
  db.contractItem.belongsTo(db.contract, { foreignKey: "contractId", ...cascade });
  db.contractItem.belongsTo(db.bike, { foreignKey: "bikeId", ...restrict });
  db.contract.hasMany(db.contractItem, { foreignKey: "contractId", ...cascade });
  db.bike.hasMany(db.contractItem, { foreignKey: "bikeId", ...restrict });

  //Payment references
  db.payment.belongsTo(db.contract, { foreignKey: "contractId", ...restrict });
  db.payment.belongsTo(db.employee, { foreignKey: "employeeId", ...restrict });
  db.contract.hasMany(db.payment, { foreignKey: "contractId", ...restrict });
  db.employee.hasMany(db.payment, { foreignKey: "employeeId", ...restrict });

  //Maintenance references
  db.maintenance.belongsTo(db.bike, { foreignKey: "bikeId", ...restrict });
  db.maintenance.belongsTo(db.employee, { foreignKey: "employeeId", ...restrict });
  db.bike.hasMany(db.maintenance, { foreignKey: "bikeId", ...restrict });
  db.employee.hasMany(db.maintenance, { foreignKey: "employeeId", ...restrict });
};
