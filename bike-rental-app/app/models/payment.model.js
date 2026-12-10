module.exports = (sequelize, Sequelize) => {
  const Payment = sequelize.define("payment", {
    contractId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    employeeId: {
      type: Sequelize.INTEGER
    },
    payType: {
      type: Sequelize.STRING(20),
      allowNull: false,
      validate: { isIn: [["Залог", "Прокат", "Доплата", "Возврат залога"]] }
    },
    payMethod: {
      type: Sequelize.STRING(20),
      allowNull: false,
      validate: { isIn: [["Наличные", "Карта", "Онлайн"]] }
    },
    amount: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0.01 }
    },
    payTime: {
      type: Sequelize.DATE,
      allowNull: false
    }
  });

  return Payment;
};
