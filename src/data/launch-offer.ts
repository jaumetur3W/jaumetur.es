/**
 * Oferta de lanzamiento: única fuente de las condiciones que muestran la portada,
 * sus preguntas frecuentes y /captacion-clientes/.
 */
import { getServicesData } from "@/data/services";
import { euro } from "@/utils/money";

/** Servicios a los que se aplica: los que crean una web. */
export const LAUNCH_OFFER_IDS = ["digitalitzacio-local", "landing-page", "angular-webapp"];

export function launchOffer(isEn: boolean) {
  const services = getServicesData(isEn ? "en" : "es").filter((s) => LAUNCH_OFFER_IDS.includes(s.id));
  const fee = euro(Math.min(...services.map((s) => s.monthlyFeeNumber)), isEn);
  return {
    services,
    title: isEn ? "Launch offer: three places this quarter" : "Oferta de lanzamiento: 3 plazas este trimestre",
    text: isEn
      ? `For three local businesses in Valencia and nearby areas, the creation fee is waived. Monthly maintenance is required at the published rate for your chosen service (from ${fee}/month), with a 12-month minimum. Domain and hosting are not included. The offer requires permission to publish the project as a case study.`
      : `La oferta es para tres negocios locales de Valencia y comarcas. No pagarás la creación; sí el mantenimiento mensual del servicio que elijas (desde ${fee}/mes), con una permanencia mínima de 12 meses. El dominio y el alojamiento no están incluidos. Para acogerte, autorizas la publicación del proyecto como caso de estudio.`,
  };
}
