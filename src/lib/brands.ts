import { projects } from "@/lib/projects";

const additionalBrands = ["Coca-Cola", "DirecTV", "Axe", "Topper", "Globant"];

export const brands = Array.from(
  new Set([...additionalBrands, ...projects.map((p) => p.client)])
);
