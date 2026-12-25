---
draft: false
title: "CI/CD pipeline — Automatic checks and publishing"
subtitle: "GitHub Actions workflows that check a static site and publish it to GitHub Pages."
tagline: "Every change is checked and published without uploading files by hand."
icon: "bx:rocket"
color: "sky"
role: "CI/CD setup"
year: "2025 – 2026"
client: "My previous portfolio"
badge: "Automation"
statLabel: "Checks"
statValue: "HTML · links · format · Lighthouse"
verificationMethod: "The workflows and their run history are public on GitHub."
liveUrl: "https://github.com/jautur/portfolio/actions"
githubUrl: "https://github.com/jautur/portfolio"
stack: ["GitHub Actions", "GitHub Pages", "Lighthouse CI", "Prettier"]
order: 5
image: {
  src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?fit=crop&w=1200&h=630",
  alt: "Continuous integration and automation CI/CD pipeline"
}
seoTitle: "CI/CD pipeline with GitHub Actions"
---

## Problem

Publishing by hand over FTP or SSH makes it easy to upload half-finished or broken files without noticing.

## Solution

On each change the HTML is validated, links and formatting are checked and a Lighthouse audit runs. Once it reaches the main branch, the site is published to GitHub Pages.

## What you can check

The [run history](https://github.com/jautur/portfolio/actions) and the [workflow code](https://github.com/jautur/portfolio/tree/main/.github/workflows) are public.

<details>
<summary>Technical details</summary>

Two independent workflows: one for checks (html-validate, lychee, Prettier and Lighthouse CI) and one for publishing.

</details>
