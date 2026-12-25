---
draft: false
title: "AVISA — Pedir presupuesto para reparaciones y reformas"
subtitle: "Aplicación web instalable para publicar un trabajo y recibir presupuestos de profesionales. Mi proyecto final de DAW."
tagline: "Publica la avería y compara presupuestos desde el móvil."
icon: "bx:wrench"
color: "red"
role: "Desarrollo full-stack: Angular y Spring Boot"
year: "2025 – 2026"
client: "Proyecto final de DAW"
badge: "Servicios y reformas · PWA"
statLabel: "Estado"
statValue: "En línea · instalable en el móvil"
verificationMethod: "Aplicación accesible en jaumetur.es/avisa. Frontend y backend en repositorios privados; puedo enseñarlos."
liveUrl: "https://jaumetur.es/avisa/inici"
stack: ["Angular 18", "TypeScript", "Spring Boot", "PostgreSQL", "JWT", "PWA"]
order: 1
image: {
  src: "/img/avisa-logo.png",
  alt: "Plataforma AVISA de servicios profesionales, tareas y reformas del hogar"
}
---

## Problema

Para una avería o una reforma pequeña cuesta encontrar a alguien de la zona y comparar presupuestos sin una ronda de llamadas.

## Solución

### Funciona hoy

- Registro como cliente o profesional, con confirmación del correo y recuperación de contraseña.
- Publicación de trabajos y envío y aceptación de presupuestos.
- Ofertas de servicios publicadas por profesionales y seguimiento de cada tarea.
- Reseñas, avisos dentro de la aplicación y contacto por WhatsApp.
- Panel de administración, con solicitud y aprobación de la verificación de profesionales.
- Se instala en el móvil desde el navegador.

### Demo

Es un proyecto de portfolio en línea. No presento usuarios, profesionales ni trabajos reales como resultado.

### Previsto

No hay funciones anunciadas para una próxima versión.

## Capturas

<figure class="shot-single">
  <img src="/img/real/avisa-app-comunidad.webp" alt="Pantalla móvil de AVISA para clientes y comunidades" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Vista móvil</figcaption>
</figure>

<figure class="shot-single">
  <img src="/img/real/avisa-app-tareas.webp" alt="Pantalla móvil de AVISA con el listado de tareas" width="600" height="1298" loading="lazy" decoding="async" />
  <figcaption>Tareas</figcaption>
</figure>

## Resultado comprobable

La aplicación está en línea: [jaumetur.es/avisa](https://jaumetur.es/avisa/inici). Puedo enseñar el código y su historial si me lo [pides](/contact/).

<details>
<summary>Detalles técnicos</summary>

- Angular 18 con componentes standalone, carga diferida y service worker.
- API REST en Java con Spring Boot, PostgreSQL y autenticación JWT con roles.
- Interfaz en valenciano, castellano e inglés.
- Frontend, API y base de datos en una máquina virtual de Google Cloud, con nginx y HTTPS.

</details>
