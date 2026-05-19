const {
  registerUser,
  loginUser,
  userCredits,
} = require("../controllers/userController");
const express = require("express");
const router = express.Router();
const userAuth = require("../middlewares/auth");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/credits", userAuth, userCredits);

module.exports = router;

//http://localhost:5000/api/user/register
//http://localhost:5000/api/user/login
//http://localhost:5000/api/user/credits
