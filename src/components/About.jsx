import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-5xl w-full grid md:grid-cols-2 gap-12 items-center bg-black/50 backdrop-blur-xl p-10 rounded-2xl shadow-lg border border-white/10"
      >
        {/* Left Side - Text */}
        <div className="text-center md:text-left">
          {/* This `font-poppins` class will now work because of the CSS you added */}
          <h2 className="text-5xl font-extrabold mb-6 font-poppins text-white">
            About Me
          </h2>

          {/* This text will correctly use the 'Inter' font set on the body */}
          <p className="text-gray-200 text-lg leading-relaxed mb-6">
            I’m a <span className="text-cyan-400 font-semibold">software developer</span> with a passion for building
            modern, interactive, and user-friendly applications. I love crafting
            clean and efficient code to create solutions that are both{" "}
            <span className="text-cyan-400 font-semibold">visually appealing</span> and{" "}
            <span className="text-cyan-400 font-semibold">highly functional</span>.
          </p>
          <p className="text-gray-400 text-md">
            Beyond coding, I’m always exploring new tools, frameworks, and
            technologies to sharpen my skills and bring fresh ideas to life.
          </p>
        </div>

        {/* Right Side - Image / Avatar */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex justify-center"
        >
          <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-xl shadow-purple-500/30">
            <img
              src="https://avatars.githubusercontent.com/u/000000?v=4" // Replace with your avatar/photo
              alt="About me"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
