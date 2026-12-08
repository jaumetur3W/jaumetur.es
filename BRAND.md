# Manual d'Identitat de Marca & Guia d'Estil (Brand Guidelines)
## Jaume Tur — Desenvolupador Frontend & Web Apps

Aquest document defineix de manera normativa la identitat visual, el llenguatge de disseny, els actius gràfics oficials i les regles d'ús per al projecte professional **[jaumetur.es](https://jaumetur.es)**.

---

## 1. Posicionament & Filosofia de Marca

La marca **Jaume Tur** representa enginyeria frontend d'alt rendiment:
* **Rigor Tècnic:** Verificació empírica de 60 FPS fluids, arquitectura modular i tipat estricte TypeScript.
* **Accessibilitat Universal:** Compliment estricte de la normativa europea i internacional WCAG 2.2 AA.
* **Honestedat Empírica:** Mètriques reals i auditables de manera independent, sense xifres ni testimonis inventats.
* **Identitat Pròpia:** Ús conscient de la llengua catalana com a idioma vehicular del projecte amb versions internacionals (castellà i anglès).

---

## 2. Monograma Oficial "JT" & Logotip

> **Actualització (27/11/2026):** el logotip de la web és ara el **ninot de la marca amb la J** (`/img/mascot/brand-j-transparent.webp`), al navegador, al peu, al favicon i a les icones d'app. El nom es escriu `jaumetur.es`, sense barra baixa. Els actius `jt.LOGO-*` i `jt-monogram*.svg` d'aquí sota queden com a històric i ja no s'utilitzen al web.

El símbol oficial és un monograma geomètric que fusiona les inicials **J** i **T** en una estructura contínua amb un node de connexió de dades d'accent cian:

### Actius Vectorials i d'Alta Definició a `/public/img` i `/public`:
* **`jt-monogram.svg`:** Monograma geomètric JT amb squircle fosc de protecció (format 1:1, favicons i PWA).
* **`jt-monogram-light.svg`:** Monograma en degradat cian/índigo per a superfícies fosques.
* **`jt-monogram-dark.svg`:** Monograma en índigo per a superfícies clares d'alt contrast.

### Regles d'Ús del Logotip:
* **Mida Mínima:** 24x24 px per al monograma; 120x30 px per al logotip complet.
* **Espai de Seguretat:** Una distància mínima equivalent al 25% de l'alçada del símbol al voltant del logotip.
* **Prohibicions Específiques:**
  * No deformar, inclinar o alterar les proporcions del monograma.
  * No aplicar ombres caigudes artificials dures ni filtres de distorsió.
  * No canviar els colors de degradat oficials.

---

## 3. Paleta Cromàtica Oficial (Normativa WCAG AA / AAA)

Tots els colors han estat seleccionats i validats per complir amb les exigències de contrast del W3C sobre fons clar:

| Color de Marca | Codi HEX | Valor RGB | Valor HSL | Ràtio de Contrast | Rol d'Aplicació |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Groc Corporatiu** | `#FFE600` | `255, 230, 0` | `54°, 100%, 50%` | `16.5:1 s/ fosc (AAA)` | Identitat visual `jaume.www`, isotip principal i accents d'alt impacte. |
| **Fosc Obsidiana** | `#090D16` | `9, 13, 22` | `222°, 42%, 6%` | `18.2:1 (AAA)` | Fons principal de la secció Hero (Opció B), superfícies d'aurora i dark mode. |
| **Índigo Primari** | `#4F46E5` | `79, 70, 229` | `243°, 75%, 59%` | `8.5:1 (AAA)` | Identitat de marca, botons primaris i enllaços clau. |
| **Cian Tecnològic** | `#06B6D4` | `6, 182, 212` | `189°, 94%, 43%` | `4.7:1 (AA)` | Accents d'enginyeria, nodes de dades i gradients. |
| **Pissarra Tech** | `#0F172A` | `15, 23, 42` | `222°, 47%, 11%` | `16.1:1 (AAA)` | Tipografia principal, terminals de codi i fons de contrast. |
| **Verd Maragda** | `#10B981` | `16, 185, 129` | `160°, 84%, 39%` | `4.6:1 (AA)` | Estats actius, èxit de proves, 60 FPS i validacions. |
| **Fons Pissarra-50** | `#F8FAFC` | `248, 250, 252` | `210°, 40%, 98%` | Base | Fons general del lloc web en mode clar permanent. |
| **Blanc Pur** | `#FFFFFF` | `255, 255, 255` | `0°, 0%, 100%` | Base | Superfície de targetes, panells elevats i modales. |

---

## 4. Tipografia Corporativa

* **Titulars & Display:** **Bricolage Grotesque Variable** (`font-extrabold` / `font-black`).
  * Aplicació: H1, H2, H3, grans mètriques i logotip.
* **Cossos de Text & Interfície:** **Inter Variable** (`font-normal`, `font-medium`, `font-semibold`).
  * Aplicació: Paràgrafs de lectura, botons, menús de navegació i formularis.
* **Codi, Dades & Telemetria:** **JetBrains Mono / ui-monospace** (`font-mono`).
  * Aplicació: Valors de Core Web Vitals, rutes de fitxers, terminals interactius i mètriques.

---

## 5. Regla d'Or: Iconografia Estandarditzada (Prohibició d'Emojis)

Per ordre expressa de direcció de disseny:
* **Queda terminantment prohibit l'ús d'emojis Unicode** (com ara coets, focs, carasses o símbols de text) a cap element de la interfície d'usuari, botons, llistats de serveis o documentació.
* **Estàndard Únic:** Tots els conceptes es comuniquen mitjançant icones vectorials netes proporcionades pel component `astro-icon`:
  * Icones de sistema i navegació: **Boxicons** (`bx:*`).
  * Logotips de tecnologia i plataformes: **Simple Icons** (`simple-icons:*`).

---

## 6. Ninots (mascota) de la marca

Els ninots aporten proximitat humana sense restar rigor tècnic. Viuen a `/public/img/mascot/` en tres variants: `-sm` (icones petites), `-transparent` (il·lustracions grans) i la J de la marca (`brand-j-sm` / `brand-j-transparent`).

| Fitxer | Ús |
| :--- | :--- |
| `brand-j-sm.webp` / `brand-j-transparent.webp` | Logotip de la web (navegador, peu, targeta `/card`) |
| `wave-sm.webp` | Salutació a la portada |
| `think-sm.webp` / `think-transparent.webp` | Alcance del projecte i blog |
| `point-sm.webp` / `point-transparent.webp` | Contacte i blog |
| `present-transparent.webp` | Presentació a la portada |
| `wink-transparent.webp` | Bandes de contacte i tancament |
| `celebrate-sm.webp` | Segell de col·laboració |

---

## 7. Ecosistema PWA & Recursos Digitals

* **Manifest PWA:** [`public/site.webmanifest`](public/site.webmanifest)
* **Icones d'Aplicació:** `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`
* **Compte d'Instagram Oficial:** [`@jaumetur.es`](https://www.instagram.com/jaumetur.es/)
* **Targeta Digital de Visita:** Disponible a [`/card`](https://jaumetur.es/card) amb codi QR vectorial i fitxer vCard descarregable (`jaume-tur.vcf`).
* **Kit de Marca Públic:** Consultable i descarregable directament a [`/marca`](https://jaumetur.es/marca).
* **Targeta Social OpenGraph:** [`public/og-home.svg`](public/og-home.svg) i versió rasteritzada d'alta definició a [`public/opengraph.jpg`](public/opengraph.jpg).

