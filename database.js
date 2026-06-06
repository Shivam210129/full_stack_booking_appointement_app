const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  'appointmentdb',
  'root',
  'Root@123',
  {
    host: 'localhost',
    dialect: 'mysql'
  }
);

module.exports = sequelize;