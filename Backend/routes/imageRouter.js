const express = require("express");
const { imagegenerater } = require("../controllers/imageController");
const userAuth = require("../middlewares/auth");

const imageRouter = express.Router();

imageRouter.post("/generate-image", userAuth, imagegenerater);

module.exports = imageRouter;

//http://localhost:5000/api/image/generate-image
