import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      title: "E-commerce Platform",
      description:
        "A full-stack e-commerce website with features like product search, cart, and user authentication.",
      link: "#",
      image: "https://via.placeholder.com/400x220.png?text=E-commerce+Preview",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management tool to help teams organize and track their work effectively.",
      link: "#",
      image: "https://via.placeholder.com/400x220.png?text=Task+App+Preview",
    },
    {
      title: "Portfolio Generator",
      description:
        "A dynamic portfolio generator that allows users to create and customize their own portfolio websites.",
      link: "#",
      image: "https://via.placeholder.com/400x220.png?text=Portfolio+Generator",
    },
    {
      title: "Weather Dashboard",
      description:
        "A real-time weather dashboard that provides current weather conditions and forecasts for any city.",
      link: "#",
      image: "https://via.placeholder.com/400x220.png?text=Weather+Dashboard",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col items-center justify-center p-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="max-w-6xl text-center w-full"
      >
        {/* Header */}
        <div className="flex flex-col justify-center items-center gap-4 mb-14">
          <h2 className="text-5xl font-extrabold text-white mb-4">
            Featured Projects
          </h2>
          <motion.a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05, y: -4 }}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold shadow-lg bg-gradient-to-r from-purple-700 to-purple-900 hover:from-purple-600 hover:to-purple-800 transition-all duration-300"
          >
            <FaGithub className="text-xl" />
            <span>Explore on GitHub</span>
          </motion.a>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-black/50 border border-white/10 rounded-2xl overflow-hidden shadow-xl backdrop-blur-xl flex flex-col"
            >
              {/* Image */}
              <div className="h-48 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm flex-grow">
                  {project.description}
                </p>

                <div className="flex gap-3 mt-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-700 to-purple-900 text-white rounded-lg text-sm font-medium hover:from-purple-800 hover:to-purple-950 transition-colors duration-300"
                  >
                    <FaExternalLinkAlt /> View Project
                  </a>
                  <a
                    href="https://github.com/yourusername"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-colors duration-300"
                  >
                    <FaGithub /> GitHub
                  </a>
                </div>
              </div>

              {/* Glow Effect on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-700/20 to-purple-900/20 opacity-0 group-hover:opacity-100 transition duration-500"></div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
