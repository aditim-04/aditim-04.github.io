---
layout: project
order: 4
title: "CriticX"
subtitle: "A single-screen design critique tool with optional A/B comparison and a downloadable SVG redesign concept."
project_date: "2026"
domain: "AI Applications · Computer Vision · Creative Technology · Full-Stack"
categories: [Creative Technology, AI / ML]
description: "Critiques a design screenshot and turns selected suggestions into a downloadable SVG redesign concept."
tools: "OpenRouter vision model · SVG · full-stack web app"
plate: criticx
plate_caption: "From screenshot to critique to an SVG redesign concept. The exported SVG is a new design proposal, not a pixel-level edit of the uploaded image."
margin_note: "The app runs as one screen: upload, critique, apply fixes, download. A/B comparison is optional."
figure: narrow
featured: false
---
## What it is

CriticX is a small full-stack app that takes a screenshot of a graphic design, returns a structured critique, and has an **Apply Fixes** action that produces a downloadable SVG redesign concept.

The SVG is new work generated from the critique, not an edited copy of the original screenshot. It isn't meant to be pixel-faithful; it's a starting point to open in a vector editor and rework.

## How it works

The app runs on one screen. You upload a screenshot and can add a second version for an **A/B comparison**. A vision model accessed through OpenRouter reviews the image against design fundamentals and returns a structured critique. From there, **Apply Fixes** turns the selected suggestions into a downloadable SVG redesign concept.

I kept the flow to one screen: one critique, one download. The optional A/B comparison lets a designer check which version communicates better without a separate review setup.

## Design decisions

- **Every critique point is something the app can act on.** The response is structured so Apply Fixes can use selected suggestions rather than starting from a paragraph of feedback.
- **The SVG is editable.** A vector file can be opened and changed in a normal design tool, which fits when the result is a proposal rather than a final image.
- **The vision model sees the image directly.** It reviews the uploaded design rather than a text description, which keeps the critique tied to what is actually on screen.
- **The interface stays on one screen.** Upload, comparison, critique and download happen in one place; there is no dashboard to manage.

## Notes

Most of the work on CriticX was in the output format and the interface around the vision model. The model can suggest changes, but the tool has to make those suggestions concrete enough for a designer to accept, reject or rework.
