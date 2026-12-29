---
layout: project
order: 5
title: "RF Interference Rejection"
subtitle: "An in-progress study of interference-aware QPSK reception, using classical filtering, learned signal separation and confidence-based abstention."
project_date: "2026 — present"
domain: "Signal Processing · RF Systems · Applied Research"
categories: [Software / Systems, AI / ML]
description: "Ongoing work on a QPSK receiver that can call a learned model for help or abstain when the signal is unreliable."
tools: "QPSK · matched filtering · LMMSE · neural signal separation · risk calibration"
plate: rfire
plate_caption: "The receiver path being studied: estimate first, call on learned signal separation when confidence is low, and abstain rather than force a decision."
margin_note: "In progress — no findings or publication claims yet."
featured: false
status: "In progress"
---
## Background

A radio receiver normally returns its best estimate whether or not the signal was reliable enough to decode. Under unfamiliar interference that estimate can be confidently wrong. This project is looking at a **selective receiver** that can recognise when it does not have enough confidence, either asking a learned component for help or declining to answer.

## Method

The receiver path I am developing starts with standard signal processing: a matched filter and an LMMSE estimate for the received QPSK signal. If the uncertainty is acceptable, the receiver can accept that estimate directly.

When the initial estimate is not trustworthy, the path can call on a **learned neural signal separator** and re-evaluate. If confidence is still insufficient, the receiver **abstains** instead of outputting a low-confidence symbol decision.

Alongside the decision path, I'm looking at SINR-conditioned acceptance thresholds and finite-sample risk calibration, so that abstention follows a stated confidence criterion rather than a hand-tuned heuristic.

## Evaluation in progress

I'm evaluating error rate, goodput, early-exit computation and detection of unfamiliar interference on the MIT RF Challenge dataset. The work is still in progress and I don't have final results yet.

## Open questions

Running a learned separator only when the first estimate is unreliable could keep average computation lower than running it on every frame. It also gives the receiver a third option alongside accepting or rejecting a symbol. Whether the confidence thresholds can be calibrated reliably with finite data is still open.
