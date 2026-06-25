"use client";

import { motion } from "framer-motion";
import { useEffect } from "react";
import type { Project } from "@/lib/projects";

export default function WorkModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex max-h-[90vh] max-w-[92vw] flex-col items-start"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute -top-9 right-0 text-2xl leading-none text-white/70 transition-colors hover:text-white"
        >
          ✕
        </button>

        {project.video ? (
          <video
            autoPlay
            controls
            playsInline
            className="max-h-[70vh] max-w-[92vw] w-auto h-auto"
          >
            <source src={project.video} type="video/mp4" />
          </video>
        ) : project.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.image}
            alt={project.title}
            className="max-h-[70vh] max-w-[92vw] w-auto h-auto object-contain"
          />
        ) : null}

        <div className="mt-4 w-full text-left">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">
            {project.category}
          </span>
          <h3 className="font-display text-xl md:text-2xl mt-1 mb-2 leading-tight">
            {project.title}
          </h3>
          <p className="text-white/70 text-sm">{project.description}</p>
          <p className="text-white/40 text-xs mt-1">
            {project.client} · {project.year}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
