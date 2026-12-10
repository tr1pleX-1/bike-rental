module.exports = (sequelize, Sequelize) => {
  const Maintenance = sequelize.define("maintenance", {
    bikeId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    employeeId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    workType: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    description: {
      type: Sequelize.TEXT
    },
    startDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    },
    endDate: {
      type: Sequelize.DATEONLY
    },
    cost: {
      type: Sequelize.DECIMAL(10, 2),
      validate: { min: 0 }
    }
  });

  return Maintenance;
};
