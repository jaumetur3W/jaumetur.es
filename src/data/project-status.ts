/**
 * Estado real de cada proyecto, para no presentar demos como productos terminados.
 * - live: aplicación desplegada en producción
 * - advanced: aplicación en desarrollo avanzado
 * - demo: demostración / maqueta con datos de ejemplo
 * - done: proyecto terminado
 */
export type ProjectStatus = "live" | "advanced" | "demo" | "done";

const statusById: Record<string, ProjectStatus> = {
  avisa: "live",
  worksy: "advanced",
  firmapresu: "advanced",
  trania: "live",
  trivox: "live",
  "pizzeria-xativa": "done",
  "pipeline-cicd": "done",
};

export const getStatus = (id: string): ProjectStatus => statusById[id] ?? "demo";

const labels = {
  es: { live: "En línea", advanced: "En desarrollo", demo: "Demo", done: "Proyecto terminado" },
  en: { live: "Online", advanced: "In development", demo: "Demo", done: "Finished project" },
} as const;

/** Nota corta a mano para los márgenes (minúsculas, tono cercano). */
const notes = {
  es: { live: "en línea", advanced: "en desarrollo", demo: "solo una demo", done: "terminado" },
  en: { live: "online", advanced: "in development", demo: "just a demo", done: "finished" },
} as const;

export const statusLabel = (id: string, isEn: boolean): string => labels[isEn ? "en" : "es"][getStatus(id)];
export const statusNote = (id: string, isEn: boolean): string => notes[isEn ? "en" : "es"][getStatus(id)];
