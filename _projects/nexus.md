---
layout: project
order: 3
title: "Nexus"
subtitle: "An MCP-enabled knowledge assistant built around Notion, with provenance-aware retrieval, approval gates and audit logging."
project_date: "2026"
domain: "Agentic AI · RAG · Knowledge Systems · MCP"
categories: [Software / Systems, AI / ML]
description: "A Notion-based knowledge assistant that shows where its evidence came from and asks before changing anything."
tools: "MCP · hybrid retrieval · Notion API · local API · browser console"
plate: nexus
plate_caption: "Retrieved evidence passes through a provenance check before an answer is returned. Actions that change state wait behind an approval gate, and each step is recorded in the audit log."
margin_note: "Nexus includes an MCP integration, a local API and a browser console."
featured: false
repo: "https://github.com/aditim-04/nexus"
---
## Background

When an assistant answers questions from a personal knowledge base, the answer is only useful if you can tell where it came from. Normal retrieval pipelines often lose that information: a passage shows up in the context window, but its source, version and freshness are gone. It gets more complicated when the assistant can also change notes. Then the system has to decide whether the evidence is stale, whether it conflicts with a newer record, and whether the action should happen at all.

## How it works

Nexus is a knowledge assistant built around Notion and MCP. Its retrieval layer is provenance-aware: evidence carries where it came from through the hybrid retrieval stage, so the final response can be traced back to a record rather than treated as anonymous context.

Other parts of the system:

- **Approval gates.** MCP tool actions that change state require explicit approval.
- **Audit logging.** The system records what was retrieved, proposed and approved.
- **Stale and conflicting evidence.** If sources disagree or a record looks out of date, the system can surface the conflict or abstain instead of guessing.

## Design decisions

**Sources stay with the evidence.** I didn't want to reconstruct citations after generation, so the hybrid retrieval stage keeps the record attached to each piece of evidence.

**Answers and actions are separate.** Answering a question and changing a Notion page have different consequences, so calls through MCP that change state wait for approval.

**Conflicts are allowed to surface.** If a source is out of date or disagrees with another record, the system can report that or abstain instead of writing around it.

## Evaluation

The project was validated on 45 labelled queries, with 18 automated tests. The public repository is a stripped-down local demo with synthetic fixtures and lexical retrieval, so those numbers describe the local checks rather than real-world search performance. The source is on [GitHub](https://github.com/aditim-04/nexus).

Nexus made it clear to me that retrieval, provenance and audit logging are much easier to design in early than to bolt on after generation.
