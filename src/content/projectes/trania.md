---
draft: false
title: "TranIA — Gestión de gimnasios y planes de entrenamiento"
subtitle: "Aplicación para gimnasios y entrenadores: socios, clases, facturas y rutinas calculadas con reglas que se explican al socio."
seoTitle: "TranIA: software de gestión para gimnasios (SaaS)"
tagline: "La gestión del centro y el entrenamiento del socio en la misma aplicación."
icon: "bx:dumbbell"
color: "emerald"
role: "Diseño y desarrollo full-stack"
year: "2026"
client: "Proyecto propio"
badge: "Gimnasios y entrenadores"
statLabel: "Estado"
statValue: "En línea · pagos solo de prueba"
verificationMethod: "Aplicación accesible en jaumetur.es/trania y pruebas automáticas en un repositorio privado."
liveUrl: "https://jaumetur.es/trania/"
stack: ["React", "TypeScript", "Python · FastAPI", "PostgreSQL", "Expo / React Native"]
order: 2
image: {
  src: "/img/preview-trania.webp",
  alt: "TranIA — Plataforma de gestión deportiva y rendimiento"
}
---

## Problema

Muchos gimnasios pequeños llevan socios y cuotas en un programa, las reservas en otro y las rutinas en papel o en una hoja de cálculo.

## Solución

### Funciona hoy

- Fichas de socios, membresías e importación desde CSV (Glofox, Mindbody o Excel).
- Acceso con código QR y recuento de personas dentro según las entradas y salidas registradas.
- Clases con reservas, control de aforo y lista de espera.
- Facturas numeradas y recibos en PDF.
- Personal, turnos, máquinas, averías y mantenimiento.
- Rutinas, progresión de cargas y ajuste diario calculados con reglas fijas, sin IA generativa, con el motivo de cada cambio.
- Imagen propia del gimnasio (logo y colores).

### Demo

- **Pagos online:** la versión en línea usa un simulador; no se cobra dinero real.
- **App móvil nativa:** existe en el código, pero no está publicada en las tiendas. Se usa desde el navegador.

### Previsto

Todavía no existe: plano interactivo del gimnasio, rentabilidad y previsión de caja, aforo por sala con sensores, compras e inventario, archivo de documentos y avisos automáticos a socios inactivos.

## Capturas

<figure>
  <img src="/img/real/trania-preview.webp" alt="Panel de TranIA con socios activos y clases" width="1200" height="750" loading="lazy" decoding="async" />
  <figcaption>Panel del gimnasio</figcaption>
</figure>

<figure>
  <img src="/img/real/trania-exercises.webp" alt="Catálogo de ejercicios de TranIA con grupos musculares" width="1200" height="750" loading="lazy" decoding="async" />
  <figcaption>Catálogo de ejercicios</figcaption>
</figure>

## Resultado comprobable

La aplicación está en línea y se puede abrir: [jaumetur.es/trania](https://jaumetur.es/trania/). No presento gimnasios clientes ni cifras de uso.

<details>
<summary>Detalles técnicos</summary>

- Frontend web en React y Vite; API en Python con FastAPI; PostgreSQL con migraciones Alembic.
- Varios gimnasios en la misma instalación, con datos separados y permisos por rol.
- Los motores de entrenamiento son Python puro, sin base de datos ni interfaz, y tienen sus propias pruebas. El 1RM estimado usa la fórmula de Epley.
- Exportación de datos y supresión para atender los artículos 20 y 17 del RGPD.
- Planes previstos en el código: Free, Solo (35 €/mes), Pro (49 €/mes) y Elite (99 €/mes).

</details>
