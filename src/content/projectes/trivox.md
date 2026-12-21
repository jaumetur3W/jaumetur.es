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
statValue: "170 tests · 100 % en la lógica"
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

## Un juego de palabras sobre un tablero de triángulos

TRIVOX es un juego web para hasta cuatro jugadores inspirado en la mecánica de cerrar triángulos. El tablero es un hexágono lleno de letras: eliges dos letras vecinas, escribes una palabra en castellano que empiece por la primera y acabe por la segunda, y se dibuja una línea de tu color. Quien pone la tercera línea de un triángulo se lo queda, aunque las otras dos sean del rival.

No hay turnos: todos juegan a la vez. Si varios van a por la misma línea, se la queda quien envíe antes, y esa decisión la toma la base de datos.

## Qué puedes hacer

- **Partidas contra otra persona, online:** pueden jugar hasta cuatro personas, y cada partida se comparte en tiempo real entre todas.
- **Partidas contra un bot:** cuatro niveles (fácil, medio, difícil y experto) que cambian la velocidad, el vocabulario y si busca cerrar triángulos.
- **Opciones de partida:** tres tamaños de tablero (7, 19 o 37 letras), contrarreloj de 1, 3 o 5 minutos o hasta llenar el tablero, y longitud mínima de palabra de 4 a 7 letras.
- **Puntuación con matices:** cada letra suma, las palabras raras puntúan más, cerrar un triángulo da +100 y una letra dorada aparece al final de la partida con +50 para quien la use primero.
- **Speedrun semanal:** un tablero idéntico para todos que cambia cada lunes. Hay que dibujar las 12 líneas en el menor tiempo posible, y el tiempo lo mide el servidor. Al acabar se genera una imagen para compartir que no revela letras ni palabras.
- **Cuentas y ranking:** registro con nombre y contraseña, y ranking de los mejores jugadores y de los mejores tiempos de la semana.

## Arquitectura

El frontend es **JavaScript vanilla** con módulos ES, HTML, CSS y SVG, empaquetado con **Vite**. El backend es **Supabase** (Auth, Postgres y Realtime), pero **sin usar su SDK**: la comunicación se hace con `fetch` y `WebSocket` nativos.

El código se divide en tres capas con una separación clara:

- `game/`: lógica pura del juego (tablero, reglas, puntuación, bot, speedrun). No toca el DOM ni la red.
- `api/`: comunicación con Supabase (autenticación, funciones de Postgres y cliente de Realtime).
- `pages/`: la interfaz, que se limita a pintar.

Las funciones reciben desde fuera lo que no controlan (`fetch`, `WebSocket`, la hora y el azar), y por eso se pueden probar sin navegador ni servidor.

### Una decisión de diseño: se guardan las jugadas, no el tablero

Para saber cómo está una partida se parte del tablero vacío y se aplican sus jugadas en orden. Cada jugada es un `INSERT` pequeño, si alguien recarga la página recupera la partida entera y todos los jugadores llegan siempre al mismo estado. El ranking tampoco se guarda: se calcula a partir de las partidas terminadas.

### Tiempo real

El WebSocket solo avisa de que hay novedades; la fuente de la verdad es siempre la base de datos. Además, los clientes preguntan cada 3 segundos por si se ha perdido algún aviso.

### Seguridad en la base de datos

El navegador nunca escribe directamente en las tablas de partidas. Tienen RLS activado y todo pasa por funciones de Postgres, que validan cada jugada (jugador, vecindad de letras, línea libre, longitud, palabra no repetida). Si varios jugadores reclaman la misma línea a la vez, la función bloquea la fila de la partida y decide quién llegó primero.

## Calidad y despliegue

- **170 tests unitarios con Vitest.** La lógica del juego y la comunicación con el servidor tienen 100 % de cobertura, configurado como mínimo obligatorio: si baja, los tests fallan. La interfaz no se prueba.
- **Hook `pre-push`** que pasa los tests con cobertura antes de subir cambios.
- **GitHub Actions:** en cada push a `main` vuelve a pasar los tests y, solo si pasan, aplica a Supabase las migraciones nuevas.
- **Vercel:** ejecuta los tests antes de compilar. Si fallan, no se publica.

## Límites conocidos

El diccionario, la rareza de las palabras y los puntos extra los decide el cliente, tal como planteaba el enunciado del proyecto. Alguien que llamara a la API a mano podría ocupar líneas con palabras inventadas o sumarse puntos extra. Una versión más segura movería el diccionario y el cálculo de bonus a la función `play_move` de la base de datos.
