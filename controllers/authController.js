const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const transporter = require("../config/mailer");


exports.register = async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  const role = req.body.role;


  let table = "";

  if (role === "public") {
    table = "public_users";
  } else if (role === "subadmin") {
    table = "sub_admins";
  } else if (role === "admin") {
    table = "admins";
  } else {
    return res.status(400).json({ message: "Invalid role" });
  }

  try {

    const hashedPassword = await bcrypt.hash(password, 10);


    db.query(
      "INSERT INTO " + table + " (email, password) VALUES (?, ?)",
      [email, hashedPassword],
      async (err) => {
        if (err) {
          console.log(err);
          return res.status(500).json({ message: "Error while inserting" });
        }

        console.log("User registered:", email);


        await transporter.sendMail({
          from: process.env.EMAIL,
          to: email,
          subject: "Registration Success",
          text: "Welcome " + role + " 🎉"
        });

        res.json({ message: "Registered Successfully" });
      }
    );
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};


exports.login = (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  const role = req.body.role;

  let table = "";

  if (role === "public") {
    table = "public_users";
  } else if (role === "subadmin") {
    table = "sub_admins";
  } else if (role === "admin") {
    table = "admins";
  } else {
    return res.status(400).json({ message: "Invalid role" });
  }



  db.query(
    "SELECT * FROM " + table + " WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Database error" });
      }

      if (result.length === 0) {
        return res.status(404).json({ message: "User not found" });
      }

      const user = result[0];


      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(400).json({ message: "Wrong password" });
      }



      const token = jwt.sign(
        { id: user.id, role: role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      console.log("User logged in:", email);



      await transporter.sendMail({
        from: process.env.EMAIL,
        to: email,
        subject: "Login Success",
        text: "Login successful 🎉"
      });

      res.json({ token: token });
    }
  );
};