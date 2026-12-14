module.exports = (sequelize, Sequelize) => {
  const Tariff = sequelize.define("tariff", {
    name: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    startDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    timeUnit: {
      type: Sequelize.STRING(20),
      allowNull: false,
      validate: { isIn: [["Час", "Сутки"]] }
    },
    endDate: {
      type: Sequelize.DATEONLY
    }
  }, {
    // альтернативный ключ AK1: название + дата начала
    indexes: [{ unique: true, fields: ["name", "start_date"] }]
  });

  return Tariff;
};
