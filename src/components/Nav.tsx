"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { href: "#work", label: "Trabajo" },
  { href: "#about", label: "Sobre mí" },
  { href: "#contact", label: "Contacto" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : original;
    return () => {
      document.body.style.overflow = original;
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 mix-blend-difference"
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-display italic text-lg md:text-xl tracking-wide"
        >
          agustin.filmmaker
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="https://www.instagram.com/agustin.filmmaker"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline text-sm text-white/70 hover:text-white transition-colors"
        >
          Instagram
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="relative z-50 flex h-6 w-7 flex-col items-center justify-center gap-[6px] md:hidden"
        >
          <motion.span
            animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="block h-px w-7 bg-white"
          />
          <motion.span
            animate={{ opacity: open ? 0 : 1 }}
            transition={{ duration: 0.2 }}
            className="block h-px w-7 bg-white"
          />
          <motion.span
            animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="block h-px w-7 bg-white"
          />
        </button>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 bg-black/95 backdrop-blur-xl md:hidden"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                className="font-display text-4xl italic transition-all duration-300 hover:[text-shadow:0_0_25px_rgba(255,255,255,0.85),0_0_50px_rgba(255,255,255,0.4)]"
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="https://www.instagram.com/agustin.filmmaker"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.1 + links.length * 0.07 }}
              className="mt-2 text-sm uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
            >
              Instagram
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
