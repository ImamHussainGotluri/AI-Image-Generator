const jwt = require("jsonwebtoken");
require("dotenv").config();

const userAuth = (req, res, next) => {
  const token = req.headers.token;

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: "No token, authorization denied" });
  }

  try {
    const decodedtoken = jwt.verify(token, process.env.JWT_SECRET);

    if (!decodedtoken) {
      return res.status(401).json({ success: false, message: "Invalid token" });
    }

    req.body.userId = decodedtoken.userId;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid token" });
  }
};

module.exports = userAuth;
