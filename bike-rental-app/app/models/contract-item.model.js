module.exports = (sequelize, Sequelize) => {
  const ContractItem = sequelize.define("contractitem", {
    contractId: {
      type: Sequelize.INTEGER,
      primaryKey: true
    },
    bikeId: {
      type: Sequelize.INTEGER,
      primaryKey: true
    },
    returnState: {
      type: Sequelize.STRING(200)
    }
  });

  return ContractItem;
};
