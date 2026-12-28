---
draft: false
title: "TRIVOX — Juego de palabras en tiempo real para hasta cuatro jugadores"
subtitle: "Juego web multijugador: de dos a cuatro personas compiten a la vez uniendo letras vecinas con palabras en castellano para cerrar triángulos, con rival online, bot y speedrun semanal."
tagline: "Une letras con palabras, cierra triángulos y gana. Sin turnos, en tiempo real y con ranking."
icon: "bx:joystick"
color: "violet"
role: "Diseño y desarrollo completo: interfaz, lógica del juego, base de datos y despliegue"
year: "2026"
client: "Proyecto propio · juego web"
badge: "Juego web · Multijugador en tiempo real"
statLabel: "Cobertura de tests"
statValue: "Juega en el navegador, sin instalar nada"
verificationMethod: "Partida jugable en la web publicada y suite de tests con Vitest, con umbral de cobertura obligatorio en la configuración del proyecto"
liveUrl: "https://projecte-joc-vanilla.vercel.app"
githubUrl: "https://github.com/jaumetur3W/trivox"
stack: ["JavaScript vanilla", "Vite", "Supabase", "PostgreSQL", "Realtime (WebSocket)", "Vitest", "Vercel", "GitHub Actions"]
order: 8
image: {
  src: "/img/preview-trivox.webp",
  alt: "Tablero hexagonal de TRIVOX con letras de colores durante una partida contra el bot"
}
---

## Problema

Un juego de palabras por turnos deja a quien espera sin nada que hacer. El reto era que varias personas jugaran a la vez sin pisarse.

## Solución

Juego web para dos a cuatro jugadores: se unen letras vecinas con palabras en castellano para cerrar triángulos. Tiene partidas online, bot con cuatro niveles, speedrun semanal, cuentas y ranking. Si dos personas quieren la misma línea, decide la base de datos.

## Capturas

<figure>
  <img src="/img/preview-trivox.webp" alt="Tablero de TRIVOX durante una partida contra el bot" width="1200" height="750" loading="lazy" decoding="async" />
  <figcaption>Partida contra el bot</figcaption>
</figure>

## Resultado comprobable

Se puede [jugar en la web publicada](https://projecte-joc-vanilla.vercel.app) y [leer el código](https://github.com/jaumetur3W/trivox). El 25/12/2026 pasaban las 190 pruebas, con el 100 % de cobertura de la lógica del juego y la comunicación; la interfaz no se prueba.

<details>
<summary>Detalles técnicos</summary>

- JavaScript sin frameworks, Vite y SVG. Supabase (Auth, PostgreSQL y Realtime) usado con `fetch` y `WebSocket`, sin su SDK.
- Se guardan las jugadas y el tablero se reconstruye a partir de ellas.
- Las tablas tienen seguridad por filas y cada jugada la valida una función de PostgreSQL.
- Límite conocido: el diccionario y los puntos extra los decide el navegador, así que alguien podría hacer trampas llamando a la API a mano.

</details>
