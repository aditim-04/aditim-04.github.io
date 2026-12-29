---
layout: project
order: 1
title: "NIR to RGB Colourisation"
subtitle: "Temporal near-infrared-to-RGB video colourisation, with RGB-conditioned feature injection, a causal feature memory and deployment checks."
project_date: "May — Jul 2026"
domain: "Computer Vision · Deep Learning · Video Colourisation"
categories: [Computer Vision, AI / ML]
description: "Colourising near-infrared video while keeping colour stable from frame to frame."
tools: "PyTorch · ONNX Runtime · TensorRT · Core ML"
plate: nir
plate_caption: "The colourisation path: NIR frames and RGB conditioning feed into feature injection, while a causal memory carries context from past frames into a change-aware gate. Validation: ~1.78M parameters, 21.33 PSNR and 0.822 SSIM."
margin_note: "Research internship in Computer Vision & Deep Learning at IISER Bhopal, May–July 2026."
featured: true
stats:
  - value: "~1.78M"
    label: "Model parameters"
  - value: "21.33"
    label: "Validation PSNR"
  - value: "0.822"
    label: "Validation SSIM"
---
## Overview

Near-infrared cameras can capture footage in conditions where an ordinary RGB camera struggles. Turning that footage into plausible colour is harder than it looks. If each frame is colourised on its own, edges flicker, the tone drifts, and the model forgets what the previous frame already established.

I worked on three connected pieces: getting plausible colour from NIR frames, keeping that colour stable across a sequence, and making the model practical to export and run.

## Temporal consistency

Full temporal architectures can handle flicker, but they are usually heavier than this setting needs. Instead, the model keeps a **causal feature memory**: a running representation built only from frames already seen and passed forward through the sequence. Because it only looks backwards, inference doesn't need future frames or offline re-processing.

A **change-aware gate** sits between the memory and the current frame. When consecutive frames are similar, the model can lean on remembered features; when the scene changes, the gate lets the fresh frame dominate. Temporal context is carried in features rather than through optical-flow inference, and the gate decides how much history to trust instead of using a fixed blend.

## RGB conditioning and feature injection

Instead of asking the network to invent colour from near-infrared features alone, the model uses RGB-conditioned cues injected into the feature stream. That gives the translation a stronger reference for hue and appearance while preserving the structure carried by the NIR input.

The model is small—about **1.78 million parameters**—to test how much temporal quality a compact network can keep.

## Deployment optimisation

I exported the model to **ONNX Runtime**, **TensorRT** and **Core ML** to see how it behaved outside training and where the practical constraints showed up. Testing the exports while the model was still changing meant those trade-offs between temporal quality, model size and inference cost showed up early.

## Results

In the validation setup I evaluated, the model reached **21.33 PSNR** and **0.822 SSIM**. Those are results from that setup, not a claim of state-of-the-art performance. A manuscript from this work has been submitted to Elsevier's Infrared Physics & Technology and is currently under review.
