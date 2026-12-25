---
draft: false
title: "Pipeline CI/CD — Comprobaciones y publicación automáticas"
subtitle: "Flujos de GitHub Actions que revisan una web estática y la publican en GitHub Pages."
tagline: "Cada cambio se revisa solo y se publica sin subir archivos a mano."
icon: "bx:rocket"
color: "sky"
role: "Configuración de CI/CD"
year: "2025 – 2026"
client: "Mi portfolio anterior"
badge: "Automatización"
statLabel: "Comprobaciones"
statValue: "HTML · enlaces · formato · Lighthouse"
verificationMethod: "Los flujos y su historial de ejecuciones son públicos en GitHub."
liveUrl: "https://github.com/jautur/portfolio/actions"
githubUrl: "https://github.com/jautur/portfolio"
stack: ["GitHub Actions", "GitHub Pages", "Lighthouse CI", "Prettier"]
order: 5
image: {
  src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=1200&h=630",
  alt: "Pipeline de automatización e integración continua CI/CD"
}
seoTitle: "Pipeline CI/CD con GitHub Actions"
---

## Problema

Publicar a mano por FTP o SSH permite subir archivos a medias o con errores sin darse cuenta.

## Solución

En cada cambio se valida el HTML, se comprueban los enlaces y el formato y se pasa una auditoría de Lighthouse. Al llegar a la rama principal, la web se publica en GitHub Pages.

## Resultado comprobable

El historial de [ejecuciones](https://github.com/jautur/portfolio/actions) y el [código de los flujos](https://github.com/jautur/portfolio/tree/main/.github/workflows) son públicos.

<details>
<summary>Detalles técnicos</summary>

Dos flujos independientes: uno de comprobaciones (html-validate, lychee, Prettier y Lighthouse CI) y otro de publicación.

</details>
