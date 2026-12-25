/** Fichas con cabecera de escaparate: el nombre en grande y la app real en dos móviles. */
export interface Showcase {
  /** Forma de marca detrás de los móviles */
  shape: "arch" | "slant";
  facts: { es: [string, string]; en: [string, string] }[];
  /** El primero va detrás y el segundo delante */
  shots: { src: string; es: string; en: string }[];
}

export const showcases: Record<string, Showcase> = {
  avisa: {
    shape: "arch",
    facts: [
      { es: ["Instalación", "PWA en el móvil"], en: ["Install", "Mobile PWA"] },
      { es: ["Idiomas", "VA · ES · EN"], en: ["Languages", "VA · ES · EN"] },
      { es: ["Tecnología", "Angular + Spring Boot"], en: ["Stack", "Angular + Spring Boot"] },
    ],
    shots: [
      {
        src: "/img/real/avisa-app-tareas.webp",
        es: "App AVISA: tablón de tareas y ofertas con buscador y filtros",
        en: "AVISA app: tasks and offers board with search and filters",
      },
      {
        src: "/img/real/avisa-app-comunidad.webp",
        es: "App AVISA: cómo funciona la comunidad local, con el botón para unirse",
        en: "AVISA app: how the local community works, with the button to join",
      },
    ],
  },
  trania: {
    shape: "slant",
    facts: [
      { es: ["Acceso", "Web, también en móvil"], en: ["Access", "Web, mobile too"] },
      { es: ["Modelo", "SaaS multigimnasio"], en: ["Model", "Multi-gym SaaS"] },
      { es: ["Tecnología", "FastAPI + React"], en: ["Stack", "FastAPI + React"] },
    ],
    shots: [
      {
        src: "/img/real/trania-app-inicio.webp",
        es: "TranIA en el móvil: un plan de entrenamiento que explica cada decisión",
        en: "TranIA on mobile: a training plan that explains every decision",
      },
      {
        src: "/img/real/trania-app-entreno.webp",
        es: "TranIA en el móvil: registro de series, peso y repeticiones de press de banca",
        en: "TranIA on mobile: logging bench press sets, weight and reps",
      },
    ],
  },
};
