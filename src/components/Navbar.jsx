import React from 'react';
import { motion } from 'framer-motion';
import SmoothScrollLink from './SmoothScrollLink';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-4 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-md rounded-full shadow-lg border border-white/20 z-50"
    >
      <ul className="flex items-center gap-1 px-3 py-2">
        {[
          { name: "About", to: "about" },
          { name: "Skills", to: "skills" },
          { name: "Projects", to: "projects" },
          { name: "Contact", to: "contact" },
        ].map((link) => (
          <li key={link.to}>
            <SmoothScrollLink
              to={link.to}
              className="cursor-pointer px-3 py-1.5 text-sm text-gray-300 hover:text-white rounded-full transition-colors duration-300 relative"
            >
              {link.name}
            </SmoothScrollLink>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default Navbar;
