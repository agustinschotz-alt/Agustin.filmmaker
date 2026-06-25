"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-[100vh] flex items-center overflow-hidden border-t border-white/10 px-6 md:px-16 py-32"
    >
      <Image
        src="/images/about-bg.png"
        alt="Agustín Schotz filmando detrás de cámara"
        fill
        className="object-cover"
        style={{ objectPosition: "30% center" }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="relative z-10 max-w-2xl">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-xs md:text-sm uppercase tracking-[0.2em] text-white/50"
        >
          Sobre mí
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl md:text-6xl mt-4 mb-8 leading-tight"
        >
          Más de una década contando
          <br />
          historias para marcas.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-lg md:text-xl text-white/70 leading-relaxed max-w-2xl"
        >
          Soy publicista y filmmaker, con base en Buenos Aires. Desde 2014
          ayudo a marcas y organizaciones a transformar ideas en contenido
          audiovisual que genera impacto. Manejo todo el proceso creativo:
          concepto, guion, filmación, edición y motion graphics — buscando
          siempre piezas que capten la atención y conecten emocionalmente
          con la audiencia.
        </motion.p>
      </div>
    </section>
  );
}
