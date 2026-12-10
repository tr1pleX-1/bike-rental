module.exports = (sequelize, Sequelize) => {
  const Contract = sequelize.define("contract", {
    clientId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    employeeId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    tariffId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    issueTime: {
      type: Sequelize.DATE,
      allowNull: false
    },
    plannedReturn: {
      type: Sequelize.DATE,
      allowNull: false
    },
    actualReturn: {
      type: Sequelize.DATE
    },
    deposit: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 }
    },
    totalCost: {
      type: Sequelize.DECIMAL(10, 2),
      validate: { min: 0 }
    },
    status: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: "Открыт",
      validate: { isIn: [["Открыт", "Закрыт", "Аннулирован"]] }
    }
  });

  return Contract;
};
