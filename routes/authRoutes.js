const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { verifyToken, authorize } = require("../middleware/authMiddleware");

router.post("/register", authController.register);
router.post("/login", authController.login);

router.get(
  "/admin",
  verifyToken,
  authorize(["admin"]),
  (req, res) => {
    res.json({ message: "Admin only 🔥" });
  }
);

router.get(
  "/dashboard",
  verifyToken,
  authorize(["admin", "subadmin"]),
  (req, res) => {
    res.json({ message: "Admin & Subadmin access" });
  }
);
router.get(
  "/profile",
  verifyToken,
  (req, res) => {
    res.json({
      message: "User profile data",
      user: req.user,
    });
  }
);

router.get(
  "/public",
  verifyToken,
  authorize(["public", "subadmin", "admin"]),
  (req, res) => {
    res.json({ message: "All users access" });
  }
);

module.exports = router;