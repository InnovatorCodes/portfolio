import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaJs, SiTailwindcss, FaNodeJs, FaPython, FaJava, SiCplusplus, SiFirebase } from './icons';

const Skills = () => {
  const skills = [
    { name: "React", icon: <FaReact className="text-cyan-400 text-3xl" /> },
    { name: "JavaScript", icon: <FaJs className="text-yellow-400 text-3xl" /> },
    { name: "TailwindCSS", icon: <SiTailwindcss className="text-sky-400 text-3xl" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-500 text-3xl" /> },
    { name: "Python", icon: <FaPython className="text-blue-400 text-3xl" /> },
    { name: "Java", icon: <FaJava className="text-red-500 text-3xl" /> },
    { name: "C++", icon: <SiCplusplus className="text-indigo-500 text-3xl" /> },
    { name: "Firebase", icon: <SiFirebase className="text-yellow-500 text-3xl" /> },
  ];

  return (
    <section id="skills" className="min-h-screen flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-3xl text-center w-full"
      >
        <h2 className="text-4xl font-bold mb-12 text-white">My Tech Stack</h2>
        <div className="grid grid-cols-4 md:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, rotate: 2 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex flex-col items-center justify-center gap-1.5 p-3 bg-black/50 border border-white/10 rounded-xl shadow-lg hover:shadow-purple-700/30 aspect-square"
            >
              {skill.icon}
              <p className="text-sm font-medium text-gray-300 text-center">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
