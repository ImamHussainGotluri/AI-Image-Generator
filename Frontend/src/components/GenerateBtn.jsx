import React from "react";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

function GenerateBtn() {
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
      className="py-16 text-center"
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewInPort={{ once: true }}
    >
      <h1 className="text-2xl md:text-3xl lg:text-4xl mt-4 font-semibold text-neutral-800 py-6 md:py-16">
        See the magic.Try it now!
      </h1>
      <button
        style={{ paddingInline: "58px" }}
        className="inline-flex items-center gap-2 px-13 py-3 rounded-full bg-black text-white m-auto hover:scale-105 transition-all duration-500"
        onClick={handleClickbtn}
      >
        Generate Images
        <img src={assets.star_group} alt="" className="h-6" />
      </button>
    </motion.div>
  );
}

export default GenerateBtn;
