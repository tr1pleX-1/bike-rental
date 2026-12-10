module.exports = (sequelize, Sequelize) => {
  const Client = sequelize.define("client", {
    document: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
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
    phone: {
      type: Sequelize.STRING(20),
      allowNull: false
    },
    email: {
      type: Sequelize.STRING(100)
    },
    regDate: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    }
  });

  return Client;
};
