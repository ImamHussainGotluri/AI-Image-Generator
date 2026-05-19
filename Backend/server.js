const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectToMongo = require("./config/mongoose");
const userRouter = require("./routes/userRouter");
const imageRouter = require("./routes/imageRouter");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectToMongo();

app.use(cors());
app.use(express.json());

app.use("/api/user", userRouter);
app.use("/api/image", imageRouter);
app.get("/", (req, res) => {
  res.send("API is running");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
