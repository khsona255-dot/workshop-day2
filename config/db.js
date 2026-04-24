const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false,
  }
);

// test connection
sequelize
  .authenticate()
  .then(() => {
    console.log("Sequelize Connected ✅");
  })
  .catch((err) => {
    console.log("DB Error:", err);
  });

module.exports = sequelize;