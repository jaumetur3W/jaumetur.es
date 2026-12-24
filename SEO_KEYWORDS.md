# Mapa de palabras clave por página

**Fuente de datos:** exportación real de Google Search Console (3 meses hasta el 4-nov-2026; carpeta `jaumetur.es-Performance-on-Search-2026-11-04/`) y análisis de intención de búsqueda.
**Límite importante:** no hay acceso a herramientas con volúmenes (Keyword Planner, DataForSEO, Semrush…), así que **no se citan volúmenes ni dificultad**. Los datos de Search Console son pocos (89 impresiones en consultas y 162 en páginas en 3 meses, 1 clic de consulta con nombre y 12 clics a páginas): sirven para orientar, no para concluir.

## Lo que muestran los datos reales
- Casi todo el tráfico es de marca: «jaume tur» (posición media 7) y la portada (28 % CTR, posición 5,2).
- Hay impresiones sin clic en consultas informativas con posiciones 50-96: «control de versiones distribuido» (38 impr. entre variantes), «tarjeta de fidelización google/apple wallet» (13), «pautas de accesibilidad web / wcag aa» (6).
- Búsqueda local real aunque minúscula: «posicionamiento seo la safor» (posición 67), «desarrollo backend a medida».
- Se indexaron URLs antiguas `/blog/es-*` y `/val/*` (ya redirigidas con canonical al destino actual).
- País: España (147 de 156 impresiones).

## Mapa (una intención principal por URL)
| URL | Palabra clave principal | Secundarias / long-tail | Intención |
|---|---|---|---|
| `/` | diseño web Xàtiva | diseño web Valencia, páginas web a medida, desarrollador web Xàtiva | Comercial / local |
| `/pricing/` | precio diseño web a medida | precios desarrollo web Valencia, cuánto cuesta una página web | Comercial (comparación) |
| `/pricing/digitalitzacio-local/` | carta digital para restaurante | carta QR sin PDF, página web para bar, Google Business Profile bar Xàtiva | Comercial local |
| `/pricing/landing-page/` | landing page a medida | página web para autónomos y pymes, web corporativa rápida | Comercial |
| `/pricing/angular-webapp/` | desarrollo de aplicación web a medida | desarrollador Angular freelance, aplicación SPA Angular | Comercial técnica |
| `/pricing/performance-audit/` | auditoría de rendimiento web | optimizar Core Web Vitals, accesibilidad web WCAG | Comercial técnica |
| `/pricing/cicd-devops/` | CI/CD con GitHub Actions | automatizar despliegues web, pipeline de despliegue continuo | Comercial técnica |
| `/projectes/` + fichas | (marca) casos de estudio web | AVISA PWA Angular, carta digital pizzería Xàtiva | Prueba social / marca |
| `/about/` | Jaume Tur desarrollador web | desarrollador web Xàtiva, CFGS DAW Xàtiva | Marca / confianza |
| `/contact/` | pedir presupuesto página web | contacto desarrollador web Valencia | Transaccional |
| `/blog/` | blog desarrollo web | guías de desarrollo web en español | Informativa (hub) |
| `/blog/tarjetas-fidelizacion-wallet-negocios-locales/` | tarjeta de fidelización Apple Wallet y Google Wallet | cómo funciona, comparativa, cuánto cuesta, fidelización comercio local | Informativa (GSC dic-2026: ~87 impr., pos. 84) |
| `/blog/git-github-control-de-versiones-flujo-colaborativo/` | control de versiones distribuido | qué es un sistema de control de versiones distribuido, distribuido vs centralizado, versión de Git | Informativa (GSC dic-2026: ~55 impr., pos. 50-96) |
| `/blog/accesibilidad-web-wcag-aa-guia-practica/` | WCAG AA: niveles A, AA y AAA | pautas de accesibilidad web, a11y, certificación | Informativa (GSC dic-2026: ~42 impr., pos. 44-75) |
| `/blog/guia-seo-local-google-maps-comunidad-valenciana/` | SEO local Comunitat Valenciana | posicionamiento SEO local La Safor/La Costera, Google Maps negocio local | Informativa local |
| `/blog/por-que-el-menu-en-pdf-mata-ventas-restaurante/` | menú en PDF restaurante | carta digital vs PDF, carta QR | Informativa → servicio |
| `/blog/por-que-elegir-astro-sobre-wordpress-negocios-locales/` | Astro vs WordPress | web rápida negocio local | Informativa comparativa |
| `/blog/linux-shell-bash-administracion-sistemas-devops/` | bash y shell en Linux | qué es bash, bash vs shell, #!/bin/bash, comandos bash básicos | Informativa (GSC dic-2026: ~70 impr., pos. 5-50) |
| `/blog/javascript-guia-completa-ecmascript-moderno/` | última versión de JavaScript (ECMAScript 2026) | ECMAScript 16 (ES2025), versiones de JavaScript, motor V8 | Informativa (GSC dic-2026: ~32 impr., pos. 35) |
| resto de artículos (Angular, TypeScript, Node, Tailwind, JS, Linux, HTML5, CI/CD, Core Web Vitals, imágenes AVIF/WebP, portfolio) | tema propio de cada artículo | — | Informativa técnica (audiencia desarrolladores) |

## Cómo se evita la canibalización
- Servicios (`/pricing/*`) capturan intención comercial; el blog captura informativa y enlaza al servicio correspondiente (y cada servicio enlaza de vuelta a 2-3 lecturas).
- Los casos de estudio no compiten por palabras de servicio: su H1 es el nombre del proyecto.
- `/en/*`: versiones en inglés de páginas comerciales con hreflang; los artículos del blog **no** tienen traducción real, así que `/en/blog/<artículo>` es noindex y no aparece en el sitemap.

## Oportunidades pendientes (requieren datos o contenido nuevo)
- Verificar volúmenes reales antes de crear contenido nuevo (Keyword Planner con cuenta de Ads o herramienta de pago).
- Posible página/artículo de «diseño web para restaurantes/bares en Xàtiva» solo si existen datos reales (casos, fotos, cliente) que lo respalden; no se ha creado para no inventar.
- Google Business Profile: mantener coherencia de nombre, categoría y teléfono con la web (WhatsApp +34 682 832 409, ya visible en pie y contacto).

## Actualización 21-dic-2026 (nueva exportación de Search Console)
- Prioridad 1 aplicada: Bash/shell, Git distribuido, última versión de JavaScript, accesibilidad A/AA/AAA y tarjeta de fidelización Wallet (títulos de menos de 60 caracteres, H2 con la pregunta literal y secciones nuevas).
- Prioridad 2 aplicada (sin commit aún): `/pricing/` con H1/descripción de precio y FAQ con JSON-LD; portada con título «Diseño web en Xàtiva y Valencia», FAQ de precio y de Xàtiva/Játiva; alta en Google Maps y SEO local para restaurantes en el artículo de SEO local; «portales web» en el servicio Angular; «pipeline generator» y «generador de HTML» en las herramientas.
- Prioridad 3 aplicada (sin commit aún): campo opcional `seoTitle` en las fichas de proyecto (TranIA y panel de telemetría, ES y EN) y «desventajas del menú en PDF» en título y H2 del artículo.
- No optimizar: consultas de pizzerías reales de Xàtiva (la demo Ristorante Borgia es ficticia) y consultas ajenas al negocio.
- Datos de ECMAScript 2025/2026 contrastados en fuentes secundarias (el uso de Temporal en ES2026 es contradictorio entre ellas, por eso no se cita); verificar con la especificación ECMA-262 antes de ampliar.
