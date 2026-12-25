---
draft: false
order: 4
image: { src: "/img/real/firmapresu-lista.webp", alt: "Lista de presupuestos de la demo de FirmaPresu" }
title: "FirmaPresu — Presupuestos de reformas firmados desde el móvil"
subtitle: "Para autónomos de reformas e instalaciones: el presupuesto se hace en casa del cliente y este lo firma desde un enlace."
tagline: "Presupuesto, enlace por WhatsApp y firma con el dedo."
icon: "bx:buildings"
color: "amber"
role: "Diseño y desarrollo completo"
year: "2026"
client: "Proyecto propio · sin clientes todavía"
badge: "Autónomos · en desarrollo"
statLabel: "Estado"
statValue: "Demo aún sin publicar"
verificationMethod: "136 pruebas automáticas del repositorio, ejecutadas en local el 25/12/2026. Código privado."
stack: ["React", "TypeScript", "PWA", "Supabase", "PostgreSQL", "jsPDF"]
---

## Problema

Un autónomo mide en la obra, pasa el presupuesto a limpio por la noche, lo envía por WhatsApp y espera un «adelante» sin firma ni constancia de qué versión se aceptó.

## Solución

### Funciona hoy

Implementado y probado en local, sin publicar:

- Clientes y catálogo de partidas, con editor pensado para el móvil.
- IVA por partida, exento e inversión del sujeto pasivo.
- PDF generado en el propio móvil.
- Enlace privado con caducidad para compartir por WhatsApp.
- El cliente firma o rechaza sin registrarse, y queda constancia de lo aceptado.

### Demo

Hay un modo demo con datos ficticios que funciona sin servidor. Todavía no está publicado; enlazaré aquí cuando lo esté.

### Previsto

Publicar la demo y probarlo con autónomos. Quedan fuera de la primera versión la facturación, Verifactu, los cobros y la app nativa.

## Capturas

Capturas del modo demo, con datos ficticios.

<div class="shots-phone">
<figure>
  <img src="/img/real/firmapresu-lista.webp" alt="Lista de presupuestos de la demo de FirmaPresu" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Presupuestos y estados</figcaption>
</figure>
<figure>
  <img src="/img/real/firmapresu-editor.webp" alt="Editor de un presupuesto en el móvil" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Editor</figcaption>
</figure>
<figure>
  <img src="/img/real/firmapresu-firma.webp" alt="Pantalla donde el cliente firma con el dedo" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Firma del cliente</figcaption>
</figure>
<figure>
  <img src="/img/real/firmapresu-firmado.webp" alt="Presupuesto aceptado con la firma" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Aceptado</figcaption>
</figure>
</div>

## Resultado comprobable

Todavía no hay enlace público. Puedo enseñar la demo en una videollamada: [pídemela](/contact/).

<details>
<summary>Detalles técnicos</summary>

- PWA en React 19, TypeScript y Vite; Supabase (PostgreSQL, acceso por enlace al correo y tiempo real).
- Seguridad por filas para separar cada negocio; el acceso público pasa por funciones que validan un token.
- Importes en céntimos y un presupuesto aceptado no se puede modificar.
- Al firmar se guardan nombre, firma, fecha y la huella SHA-256 del PDF que vio el cliente.

</details>
