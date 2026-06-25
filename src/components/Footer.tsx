"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative min-h-[70vh] flex flex-col items-center justify-center bg-black border-t border-white/10 px-6 text-center"
    >
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-xs md:text-sm uppercase tracking-[0.2em] text-white/50 mb-4"
      >
        Hablemos
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-5xl md:text-7xl mb-8 leading-tight"
      >
        ¿Tenés una idea
        <br />
        para contar?
      </motion.h2>

      <motion.a
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.15 }}
        href="mailto:agustinschotz@gmail.com"
        className="group inline-flex items-center gap-2 text-xl md:text-2xl font-display italic border-b border-white/30 pb-1 transition-all duration-300 hover:border-white hover:[text-shadow:0_0_25px_rgba(255,255,255,0.85),0_0_50px_rgba(255,255,255,0.4)]"
      >
        agustinschotz@gmail.com
        <span className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </motion.a>

      <motion.a
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        href="https://www.instagram.com/agustin.filmmaker"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 text-sm text-white/40 hover:text-white/70 transition-colors"
      >
        o escribime por Instagram · @agustin.filmmaker
      </motion.a>

      <div className="mt-20 flex flex-col items-center gap-2 text-white/30 text-sm">
        <span>Buenos Aires, Argentina</span>
        <span>© {new Date().getFullYear()} Agustín Schotz. Todos los derechos reservados.</span>
      </div>
    </footer>
  );
}
