module.exports = (sequelize, Sequelize) => {
  const RentalPoint = sequelize.define("rentalpoint", {
    name: {
      type: Sequelize.STRING(100),
      allowNull: false,
      unique: true
    },
    address: {
      type: Sequelize.STRING(200),
      allowNull: false,
      unique: true
    },
    phone: {
      type: Sequelize.STRING(20),
      allowNull: false
    },
    workHours: {
      type: Sequelize.STRING(50)
    }
  });

  return RentalPoint;
};
