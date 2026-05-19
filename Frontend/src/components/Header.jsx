import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

function Header() {
  const { user, setshowLogin } = useContext(AppContext);
  const navigate = useNavigate();

  const handleClickbtn = () => {
    if (user) {
      navigate("/Result");
    } else {
      setshowLogin(true);
    }
  };
  return (
    <motion.div
      className="flex flex-col justify-center items-center text-center my-20"
      initial={{ opacity: 0.2, y: 20 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewInPort={{ once: true }}
    >
      <motion.div
        className="text-stone-400 inline-flex text-center items-center  gap-2 b-white px-6 py-1 rounded-full border border-netural-500"
        initial={{ opacity: 0.2, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <p>Best text to image generator</p>
        <img src={assets.star_icon} alt="" />
      </motion.div>

      <motion.p
        className="text-2xl  max-w-[300px] sm:text-5xl sm:max-w-[450px] mx-auto mt-5 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 2 }}
      >
        Turn text to <span className="text-blue-600">images</span>, in seconds.
      </motion.p>

      <motion.p
        className="text-sm sm:text-lg text-gray-500 mt-5 max-w-[400px] sm:max-w-[600px] text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        Unleash your creativity with AI. Turn your imagination into visual art
        in seconds - just type , and wathc the magic happen.
      </motion.p>

      <motion.button
        onClick={handleClickbtn}
        className="sm:text-lg text-white bg-black w-auto mt-8 px-12 py-2.5 flex items-center gap-2 rounded-full"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          default: { duration: 0.5 },
          opacity: { delay: 0.8, duration: 1 },
        }}
      >
        Generate Images
        <img className="h-6" src={assets.star_group} alt="" />
      </motion.button>

      <motion.div
        className="flex flex-wrap justify-center mt-16 gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        {Array(6)
          .fill("")
          .map((item, index) => (
            <motion.img
              key={index}
              src={index % 2 === 0 ? assets.sample_img_2 : assets.sample_img_1}
              alt=""
              width={70}
              className="rounded hover:scale-105 transition-all duration-300 cursor pointer max-sm:w-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.2, duration: 0.5 }}
            />
          ))}
      </motion.div>

      <motion.p
        className="text-sm text-neutral-600 mt-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        Join thousands of satisfied users creating amazing visuals with AI.
      </motion.p>
    </motion.div>
  );
}

export default Header;
