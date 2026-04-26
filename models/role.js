const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");


// role based access control
const Role = sequelize.define("Role", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  }
}, {
  timestamps: false
});

module.exports = Role;