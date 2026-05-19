import React from "react";
import { assets, testimonialsData } from "../assets/assets";
import { motion } from "framer-motion";

function Testimonials() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center my-20 py-12"
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewInPort={{ once: true }}
    >
      <h1 className="text-3xl sm:text-4xl font-semibold mb-2">
        Customer Testimonials
      </h1>
      <p className=" text-gray-500 mb-12">What Our Users Are Saying</p>

      <div className="flex flex-wrap gap-6 justify-center">
        {testimonialsData.map((testimonials, index) => (
          <div
            key={index}
            className="bg-white/20 p-12 rounded-lg shadow-md w-80 m-auto cursor-pointer hover:scale-[1.02] transition-all"
          >
            <div className="flex flex-col items-center">
              <img
                src={testimonials.image}
                alt=""
                className="w-14 rounded-full"
              />
              <h1 className="text-xl font-semibold mt-3">
                {testimonials.name}
              </h1>
              <p className="text-gray-500 mb-4">{testimonials.role}</p>
              <div>
                {Array(testimonials.stars)
                  .fill("")
                  .map((item, index) => (
                    <img
                      key={index}
                      src={assets.rating_star}
                      alt=""
                      className="w-5 h-5 inline-block"
                    />
                  ))}
              </div>
              <p className="text-center text-sm text-gray-600 my-2">
                {testimonials.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default Testimonials;
