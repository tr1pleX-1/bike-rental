module.exports = (sequelize, Sequelize) => {
  const Employee = sequelize.define("employee", {
    pointId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    lastName: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    firstName: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    middleName: {
      type: Sequelize.STRING(50)
    },
    position: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    phone: {
      type: Sequelize.STRING(20),
      allowNull: false
    },
    hireDate: {
      type: Sequelize.DATEONLY,
      allowNull: false
    }
  });

  return Employee;
};
