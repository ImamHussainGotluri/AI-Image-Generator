const userModel = require("../models/userModel");
const FormData = require("form-data");
const axios = require("axios");

const imagegenerater = async (req, res) => {
  try {
    const { userId, prompt } = req.body;

    const user = await userModel.findById(userId);
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "User not found" });
    }

    if (user.creditBalance <= 0) {
      return res.status(400).json({
        success: false,
        message: "Not enough credits",
        creditBalance: user.creditBalance,
      });
    }

    const formData = new FormData();
    formData.append("prompt", prompt);

    const data = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API,
        },
        responseType: "arraybuffer",
      },
    );

    const base64Image = Buffer.from(data.data, "binary").toString("base64");

    const resultImage = `data:image/png;base64,${base64Image}`;

    await userModel.findByIdAndUpdate(userId, {
      creditBalance: user.creditBalance - 1,
    });

    res.json({
      success: true,
      resultImage: resultImage,
      creditBalance: user.creditBalance - 1,
      message: "Image generated successfully",
    });
  } catch (error) {
    console.log("Image generation error:", error.message);
    console.log("Full error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Error in generating image",
    });
  }
};

module.exports = { imagegenerater };
