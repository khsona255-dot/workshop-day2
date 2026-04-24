const jwt = require("jsonwebtoken");

exports.verifyToken = (req, res, next) => {
  let token = req.headers.authorization;

  console.log("Raw token:", token);

  if (!token) {
    return res.status(403).json({ message: "Token not provided" });
  }

  // handle Bearer safely
  if (token && token.startsWith("Bearer ")) {
    token = token.split(" ")[1];
  }

  try {
    const decodedData = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decodedData;

    console.log("Token verified:", decodedData);

    next();
  } catch (error) {
    console.log("JWT Error:", error.message);
    return res.status(401).json({ message: "Unauthorized access" });
  }
};

// 🔥 Role-based authorization
exports.authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};