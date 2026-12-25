/** Importes con separador de millar también en cifras de cuatro dígitos (1.950 €, no 1950 €). */
export const euro = (n: number, isEn: boolean): string =>
  isEn ? `€${n.toLocaleString("en-US")}` : `${n.toLocaleString("es-ES", { useGrouping: "always" })} €`;
