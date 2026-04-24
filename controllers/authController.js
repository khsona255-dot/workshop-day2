const { User, Role } = require("../models");
const jwt = require("jsonwebtoken");
const transporter = require("../config/mailer");

// generate token
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      role: user.Role.name,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );
};

// REGISTER
exports.register = async (req, res) => {
  const { email, password, role } = req.body;

  try {
    const roleData = await Role.findOne({
      where: { name: role || "public" },
    });

    if (!roleData) {
      return res.status(400).json({ message: "Role not found" });
    }

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return res.status(400).json({ message: "User exists" });
    }

    const user = await User.create({
      email,
      password,
      role_id: roleData.id,
    });

    user.Role = roleData;

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Registration Success",
      text: "Welcome 🎉",
    });

    res.json({
      message: "Registered",
      token: generateToken(user),
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error" });
  }
};

// LOGIN
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({
      where: { email },
      include: Role,
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: email,
      subject: "Login Success",
      text: "Login success 🎉",
    });

    res.json({
      token: generateToken(user),
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error" });
  }
};