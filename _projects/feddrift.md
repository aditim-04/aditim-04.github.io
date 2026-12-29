---
layout: project
order: 2
title: "FedDrift"
subtitle: "Federated diffusion under non-IID data: timestep-dependent client drift and SketchedRegMean aggregation."
project_date: "2026"
domain: "Federated Learning · Generative Models · Applied Research"
categories: [Federated Learning, AI / ML]
description: "Looking at how client gradients drift across diffusion timesteps in non-IID federated learning, and at SketchedRegMean for cheaper aggregation."
tools: "PyTorch · DDPM · federated learning · random sketching · Woodbury identity"
plate: feddrift
plate_caption: "Top: how client gradients disagree across diffusion timesteps, with reported FID improving from 43.65 (FedAvg) to 41.27 (adaptive RegMean). Bottom: clients send randomized sketches of their Gram statistics; the server solves the aggregation with the Woodbury identity, and reported communication drops from 43.5 MB to 1.45 MB per client per round."
margin_note: "My main contribution on this project is SketchedRegMean."
featured: false
repo: "https://github.com/aditim-04/Federated-Diffusion_SketchedRegMean"
stats:
  - value: "43.5 → 1.45"
    label: "MB per client / round"
  - value: "43.65 → 41.27"
    label: "FID, FedAvg → adaptive RegMean"
  - value: "14"
    label: "Automated tests"
---
## Background

Federated learning usually treats client drift as a property of the whole model. Diffusion models add another axis. A DDPM is trained across timesteps, from almost pure noise to nearly clean images, and the gradient at an early denoising step behaves differently from the gradient at a late one.

In a non-IID federation, disagreement between clients may therefore vary across timesteps as well as between clients. I looked at that disagreement directly and at what it means for aggregation.

## SketchedRegMean

In federated learning, clients cannot share their data, so they share model updates instead. Standard averaging (FedAvg) is cheap but ignores the structure of each client's local objective. RegMean-style aggregation improves on that by matching the behaviour of local linear layers using per-client Gram matrices, but exchanging full Gram matrices for every layer can cost more communication than exchanging the weights themselves.

SketchedRegMean asks whether that extra information can be compressed without losing the property that makes RegMean useful.

### Method

SketchedRegMean replaces full Gram matrices with **randomized sketches** before they leave the client. Instead of sending a large matrix of local statistics, each client sends a compact sketch projected with a random matrix.

On the server, aggregation needs to solve a linear system involving sums of inner products of the sketched matrices. Rather than forming and inverting the full matrices directly, the implementation uses the **Woodbury identity** to work through smaller ones.

### Implementation choices

- Linear and Conv2d layers both use the same Woodbury path.
- The server works through smaller matrices and doesn't form the full dense aggregate system.
- I added 14 automated tests around the Woodbury aggregation, because a wrong solve can fail quietly rather than crash.

### Results

In the original federated experiments, communication fell from **43.5 MB to 1.45 MB per client per round** with SketchedRegMean. The public repository contains the standalone package and its tests; it checks the aggregation on synthetic inputs and does not include the full federated training pipeline. The implementation is on [GitHub](https://github.com/aditim-04/Federated-Diffusion_SketchedRegMean).

## Timestep analysis

The project also looks at how client gradients differ across the diffusion process, using non-IID CIFAR-10 DDPM training. I compared several aggregation methods:

- **FedAvg** — the standard parameter-averaging baseline.
- **FedProx** — a proximity-constrained local objective.
- **SCAFFOLD** — control variates for reducing client drift.
- **RegMean** — matches local linear-layer behaviour using Gram statistics.
- **Timestep-aware aggregation** — aggregates differently depending on the diffusion timestep.

In the reported experiments, warm-started adaptive RegMean improved FID from **43.65** with FedAvg to **41.27**. Both adaptive and sketched RegMean came out of the same question: how aggregation should respond to the structure of the federation without ignoring communication cost.

## Open questions

The results suggest that client drift in federated diffusion depends on the timestep, and that sketching can make RegMean-style aggregation cheaper to communicate. I haven't tested how far either holds at larger scales or under other diffusion schedules.
