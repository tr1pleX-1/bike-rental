module.exports = (sequelize, Sequelize) => {
  const BikeCategory = sequelize.define("bikecategory", {
    name: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    description: {
      type: Sequelize.TEXT
    }
  });

  return BikeCategory;
};
