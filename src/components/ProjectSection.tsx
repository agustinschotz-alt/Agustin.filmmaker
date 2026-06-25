"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Project } from "@/lib/projects";
import WorkModal from "@/components/WorkModal";

export default function ProjectSection({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const [open, setOpen] = useState(false);

  return (
    <section
      ref={ref}
      className="relative h-[70vh] flex items-end overflow-hidden border-t border-white/10"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            transform: `translateY(${project.imageOffsetY ?? 0}%) scale(${
              project.imageScale ?? 1.1
            })`,
          }}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
          )}
        </div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full px-6 md:px-16 pb-16 md:pb-24"
      >
        <div>
          <span className="text-xs md:text-sm uppercase tracking-[0.2em] text-white/60">
            {String(index + 1).padStart(2, "0")} — {project.category}
          </span>
          <button type="button" onClick={() => setOpen(true)} className="block text-left">
            <h2 className="font-display whitespace-nowrap text-[6vw] sm:text-3xl md:text-5xl mt-3 mb-4 leading-[0.95] transition-all duration-300 hover:text-white hover:[text-shadow:0_0_25px_rgba(255,255,255,0.85),0_0_50px_rgba(255,255,255,0.4)]">
              {project.title}
            </h2>
          </button>
          <div className="max-w-xl">
            <p className="text-white/70 text-base md:text-lg mb-2">
              {project.description}
            </p>
            <p className="text-white/40 text-sm">
              {project.client} · {project.year}
            </p>
          </div>
        </div>
      </motion.div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && (
              <WorkModal project={project} onClose={() => setOpen(false)} />
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
