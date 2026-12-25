---
draft: false
title: "Worksy — Equipo, fichajes y vacaciones para pequeñas empresas"
subtitle: "Aplicación para gestionar equipo, registro de jornada y vacaciones. En desarrollo: funciona en local y todavía no está publicada."
tagline: "Equipo, fichajes y vacaciones en un mismo sitio."
icon: "bx:buildings"
color: "indigo"
role: "Diseño y desarrollo full-stack"
year: "2026"
client: "Proyecto propio · en desarrollo"
badge: "Gestión de equipo · en desarrollo"
statLabel: "Estado"
statValue: "En desarrollo · sin publicar"
verificationMethod: "Pruebas automáticas del repositorio, incluidas pruebas contra PostgreSQL, ejecutadas en local el 24/12/2026. Código privado; puedo enseñarlo."
stack: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "Docker"]
order: 3
image: {
  src: "/img/preview-worksy.webp",
  alt: "Worksy — Plataforma integral de gestión empresarial, recursos humanos y productividad"
}
---

## Problema

En una empresa pequeña, los fichajes suelen ir en papel o en una hoja de cálculo, las vacaciones por WhatsApp y los datos del equipo en otro sitio. Cuadrarlo a final de mes cuesta tiempo y deja dudas sobre quién cambió qué.

## Solución

### Funciona hoy

Implementado y probado en local, sin publicar en internet:

- Alta de empresa, inicio de sesión, verificación en dos pasos y recuperación de contraseña.
- Roles y permisos, con los datos de cada empresa separados en la base de datos.
- Directorio de equipo, invitaciones con enlace de un solo uso y bajas que cortan el acceso.
- Fichaje de entrada, pausas y salida, con exportación a CSV.
- Correcciones de fichajes con motivo y aprobación, sin borrar el dato original.
- Vacaciones y ausencias: solicitudes, aprobaciones, saldos y festivos por centro.

### Demo

El resto de pantallas (tareas, turnos, calendario, correo, documentos, nóminas, asistente e integraciones) son un prototipo con datos de ejemplo: se pueden recorrer, pero no guardan ni conectan nada. Hay además un modo demo con una empresa ficticia, todavía sin publicar.

### Previsto

- Documentos, pre-nómina y cumplimiento.
- Planes y cobro de suscripciones.
- Revisión jurídica del registro de jornada, auditoría de seguridad y publicación.
- Las integraciones externas (Google, Microsoft y similares) no están desarrolladas.

## Capturas

Las capturas son del prototipo, con datos de ejemplo.

<figure>
  <img src="/img/real/worksy-dashboard.webp" alt="Resumen del prototipo de Worksy con horas, tareas y vacaciones de ejemplo" width="1200" height="750" loading="lazy" decoding="async" />
  <figcaption>Resumen del día (prototipo)</figcaption>
</figure>

<figure>
  <img src="/img/real/worksy-time-tracking.webp" alt="Pantalla de fichaje del prototipo de Worksy con cronómetro y registros de ejemplo" width="1200" height="750" loading="lazy" decoding="async" />
  <figcaption>Control horario (prototipo)</figcaption>
</figure>

## Resultado comprobable

No hay enlace público ni clientes. Lo que sí puedo enseñar en una videollamada es la aplicación en marcha, sus pruebas y el historial del código: [pídeme la demostración](/contact/).

<details>
<summary>Detalles técnicos</summary>

- Frontend: React, TypeScript, Vite y Tailwind CSS.
- API: Node.js y Express con validación Zod; tareas en segundo plano con BullMQ y Redis.
- Datos: PostgreSQL con Prisma y seguridad por filas (RLS) para separar empresas.
- Sesiones con cookies `HttpOnly`, renovación rotativa y protección CSRF.
- Pruebas con Vitest y Playwright.

</details>
