const { DataTypes } = require('sequelize');
const database = require('../config/database');

const User = database.define('User', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true // Não permite dois emails iguais
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false
  }
});

module.exports = User;