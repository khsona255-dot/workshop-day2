require("dotenv").config();
const express = require("express");
const app = express();

const { sequelize } = require("./models");
const authRoutes = require("./routes/authRoutes");

app.use(express.json());

// ✅ Proper route mounting
app.use("/", authRoutes);

// DB sync
sequelize.sync().then(() => {
  console.log("DB Synced ✅");
});

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});