const sequelize = require("../config/db");
const User = require("./user");
const Role = require("./role");

// 🔗 relation
Role.hasMany(User, { foreignKey: "role_id" });
User.belongsTo(Role, { foreignKey: "role_id" });

module.exports = {
  sequelize,
  User,
  Role,
};