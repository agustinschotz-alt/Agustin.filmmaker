"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { brands } from "@/lib/brands";

function AnimatedLetter({ char, index }: { char: string; index: number }) {
  return (
    <motion.span
      className="inline-block"
      style={{ whiteSpace: "pre", perspective: "600px" }}
      initial={{ opacity: 0, rotateX: -100, y: 40 }}
      animate={{ opacity: 1, rotateX: 0, y: 0 }}
      transition={{
        duration: 0.7,
        delay: 0.3 + index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <motion.span
        className="inline-block"
        animate={{ y: [0, -14, 0], rotate: [0, -1.2, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.4 + index * 0.22,
        }}
      >
        {char}
      </motion.span>
    </motion.span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const fadeOutOpacity = useTransform(scrollYProgress, [0.6, 1], [0, 1]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100vh] flex items-center justify-center overflow-hidden"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      </motion.div>
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.06),transparent_60%)]" />
      <motion.div style={{ opacity: fadeOutOpacity }} className="absolute inset-0 bg-black" />

      <motion.div
        style={{ opacity, y }}
        className="relative z-10 text-center px-6"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm md:text-base tracking-[0.2em] uppercase text-white/50 mb-6"
        >
          Publicista · Filmmaker · 13 años de experiencia
        </motion.p>
        <h1
          className="font-display text-[16vw] sm:text-[14vw] md:text-[9vw] leading-[0.95] tracking-tight pt-16 md:pt-0"
        >
          {Array.from("Ideas que").map((char, i) => (
            <AnimatedLetter key={`l1-${i}`} char={char} index={i} />
          ))}
          <br />
          <span className="italic">
            {Array.from("se mueven").map((char, i) => (
              <AnimatedLetter
                key={`l2-${i}`}
                char={char}
                index={"Ideas que".length + i}
              />
            ))}
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 text-base md:text-lg text-white/60 max-w-xl mx-auto"
        >
          No hago videos. Hago que las ideas se muevan.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-28 inset-x-0 z-10 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
      >
        <p className="text-center text-[10px] uppercase tracking-[0.2em] text-white/30 mb-4">
          Marcas con las que trabajé
        </p>
        <div className="overflow-hidden">
          <motion.div
            className="flex w-max items-center gap-12 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          >
            {[...brands, ...brands].map((brand, i) => (
              <span
                key={`${brand}-${i}`}
                className="font-display italic text-lg md:text-xl text-white/50"
              >
                {brand}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          className="w-px h-8 bg-white/30"
        />
      </motion.div>
    </section>
  );
}
