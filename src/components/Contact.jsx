import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clipboard, Github, Check } from "lucide-react";

// Helper for the confetti effect
const confettiColors = ["#16a34a", "#4ade80", "#86efac"];
const numConfetti = 20;

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-white"
      >
        Contact Me
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-4 text-gray-400 text-lg max-w-xl"
      >
        Feel free to reach out! You can quickly copy my email or check out my
        GitHub.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.8 }}
        className="mt-10 flex flex-wrap gap-4 justify-center"
      >
        {/* Email Copy Button with improved animation */}
        <motion.button
          onClick={() => copyToClipboard("youremail@example.com")}
          // Animate background color change
          animate={{ backgroundColor: copied ? "#16a34a" : "#1e40af" }}
          transition={{ duration: 0.3 }}
          className="relative flex items-center justify-center w-40 h-12 rounded-2xl font-semibold shadow-lg text-white overflow-hidden"
        >
          {/* Container for the animated text and icon */}
          <AnimatePresence mode="wait">
            <motion.div
              // Use a key to tell AnimatePresence to animate the change
              key={copied ? "copied" : "copy"}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2"
            >
              {copied ? (
                <>
                  <Check size={20} />
                  Copied!
                </>
              ) : (
                <>
                  <Clipboard size={20} />
                  Copy Email
                </>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Confetti burst effect */}
          <AnimatePresence>
            {copied &&
              Array.from({ length: numConfetti }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 1, scale: 0, y: 0, x: 0 }}
                  animate={{
                    opacity: 0,
                    scale: 1,
                    y: (Math.random() - 0.5) * 150, // Fly outwards vertically
                    x: (Math.random() - 0.5) * 150, // Fly outwards horizontally
                    rotate: Math.random() * 360,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.6 + Math.random() * 0.4, // Random duration
                    ease: "easeOut",
                  }}
                  className="absolute rounded-full"
                  style={{
                    width: Math.random() * 10 + 5,
                    height: Math.random() * 10 + 5,
                    backgroundColor:
                      confettiColors[i % confettiColors.length],
                  }}
                />
              ))}
          </AnimatePresence>
        </motion.button>

        {/* GitHub Button (Matte Black) */}
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-black text-white font-semibold hover:bg-gray-800 transition-colors"
        >
          <Github size={20} /> GitHub
        </a>
      </motion.div>
    </section>
  );
};

export default Contact;
