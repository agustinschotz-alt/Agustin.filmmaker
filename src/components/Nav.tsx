"use client";

import { motion } from "framer-motion";

export default function Nav() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 mix-blend-difference"
    >
      <a href="#top" className="font-display italic text-lg md:text-xl tracking-wide">
        agustin.filmmaker
      </a>
      <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
        <a href="#work" className="hover:text-white transition-colors">
          Trabajo
        </a>
        <a href="#about" className="hover:text-white transition-colors">
          Sobre mí
        </a>
        <a href="#contact" className="hover:text-white transition-colors">
          Contacto
        </a>
      </nav>
      <a
        href="https://www.instagram.com/agustin.filmmaker"
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-white/70 hover:text-white transition-colors"
      >
        Instagram
      </a>
    </motion.header>
  );
}
