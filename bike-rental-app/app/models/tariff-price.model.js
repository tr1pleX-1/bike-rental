module.exports = (sequelize, Sequelize) => {
  const TariffPrice = sequelize.define("tariffprice", {
    tariffId: {
      type: Sequelize.INTEGER,
      primaryKey: true
    },
    categoryId: {
      type: Sequelize.INTEGER,
      primaryKey: true
    },
    price: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0.01 }
    }
  });

  return TariffPrice;
};
