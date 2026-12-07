module.exports = (sequelize, Sequelize) => {
  const Bike = sequelize.define("bike", {
    invNumber: {
      type: Sequelize.STRING(20),
      allowNull: false,
      unique: true
    },
    model: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    releaseYear: {
      type: Sequelize.INTEGER
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "Доступен"
    }
  });

  return Bike;
};
