import React from "react";
import { motion } from "framer-motion";
import SmoothScrollLink from "./SmoothScrollLink";

const Hero = () => {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative">
      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-5xl md:text-7xl font-extrabold text-white drop-shadow-lg"
      >
        Hi, I'm <span className="text-white">Your Name</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
        className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl leading-relaxed"
      >
        A creative <span className="text-purple-300 font-medium">Software Developer</span> 
        crafting beautiful, fast, and interactive web applications. 
        I love turning ideas into digital reality.
      </motion.p>

      {/* Call to Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
        className="mt-10 flex gap-4"
      >
        <SmoothScrollLink
          to="projects"
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-700 to-purple-900 text-white font-semibold shadow-lg hover:scale-105 transition-transform"
        >
          View My Work
        </SmoothScrollLink>
        <SmoothScrollLink
          to="contact"
          className="px-6 py-3 rounded-2xl border border-gray-500 text-gray-300 hover:bg-white/10 font-semibold transition-colors"
        >
          Contact Me
        </SmoothScrollLink>
      </motion.div>
    </section>
  );
};

export default Hero;
