const { DataTypes } = require('sequelize');
const database = require('../config/database');

const Project = database.define('Project', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  userId: { 
    type: DataTypes.INTEGER,
    allowNull: false
  },
  clientName: {
    type: DataTypes.STRING,
    allowNull: false
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  value: {
    type: DataTypes.DECIMAL(10, 2), 
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'Pendente'
  },
  dueDate: {
    type: DataTypes.DATEONLY, 
    allowNull: true
  }
});

module.exports = Project;