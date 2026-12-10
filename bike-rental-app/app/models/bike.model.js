module.exports = (sequelize, Sequelize) => {
  const Bike = sequelize.define("bike", {
    invNumber: {
      type: Sequelize.STRING(20),
      allowNull: false,
      unique: true
    },
    categoryId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    pointId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    model: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    releaseYear: {
      type: Sequelize.INTEGER,
      validate: { min: 1990 }
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "Доступен",
      validate: { isIn: [["Доступен", "Выдан", "На обслуживании", "Списан"]] }
    }
  });

  return Bike;
};
