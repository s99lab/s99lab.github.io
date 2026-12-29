---
layout: s99lab-article
lang: en
title: "Research Archive Details | S. Meta Research Archives"
canonical_url: https://s99lab.github.io/RESEARCH_ARCHIVE_DETAILS.html
alternate_url: https://s99lab.github.io/RESEARCH_ARCHIVE_DETAILS_JA.html
alternate_lang: ja
reading_category: RESEARCH
---
# Research Archive Details | S. Meta Research Archives

[Research home](index.html) | [日本語](RESEARCH_ARCHIVE_DETAILS_JA.html) | [Jxiv publications](JXIV_PUBLICATIONS.html)

Research tracks, publication context, source material, recommended reading paths, and citations. This extended reference sits separately from the main landing page.

---

{% capture sources %}{% include research-catalog.html %}{% endcapture %}{{ sources | strip_newlines }}

---

## 1. Retained-Demand Audit Series

{% capture choices %}{% include research-paths.html series="rd" current="overview" %}{% endcapture %}{{ choices | strip_newlines }}

### Institutionally Connected Digital Assets / XRP as a Stress-Test Case

The **Retained-Demand Audit Series** asks a narrow but important question:

> When does digital-asset usage become retained demand?

The series uses **XRP as a stress-test case**, not as a price thesis.

Its purpose is to distinguish institutional infrastructure progress from actual asset-level retained demand.

The framework separates:

- **usage** from **retained demand**;
- **infrastructure expansion** from **asset-level demand**;
- **asset adjacency** from **asset selection**;
- **backend capability** from **backend retained demand**;
- **customer utility** from **asset necessity**;
- **sizing eligibility** from **price prediction**.

This is **not** a price prediction model.

It is an **evidence-gated audit framework before sizing**.

---

### Core Idea

A digital asset may be visible, supported, routed, or used without creating durable retained demand.

Retained demand requires evidence that some actor must hold the asset as one or more of the following:

- inventory;
- collateral;
- margin;
- liquidity buffer;
- operational reserve;
- fallback liquidity;
- backend balance-sheet exposure.

The central distinction is:

> **Usage does not imply retained demand.**

---

### Retained-Demand Reading Path

Recommended path:

1. [Concept Map](CONCEPT_MAP.html)
2. [What Is Retained Demand?](WHAT_IS_RETAINED_DEMAND.html)
3. [Retained-Demand Evidence Checklist](RETAINED_DEMAND_EVIDENCE_CHECKLIST.html)
4. [S. Meta Research Lexicon](LEXICON.html)
5. [Retained-Demand GitHub Archive](https://github.com/s99lab/retained-demand-audit-series)
6. [Paper summaries in the `summaries/` folder](https://github.com/s99lab/retained-demand-audit-series/tree/main/summaries)
7. [Full papers in the `papers/` folder](https://github.com/s99lab/retained-demand-audit-series/tree/main/papers)
8. [Phase II materials in the `phase-ii/` folder](https://github.com/s99lab/retained-demand-audit-series/tree/main/phase-ii)
9. [OSF preservation archive](https://osf.io/vqduj/)

Main archive links:

- GitHub archive: [s99lab/retained-demand-audit-series](https://github.com/s99lab/retained-demand-audit-series)
- OSF DOI: [10.17605/OSF.IO/VQDUJ](https://doi.org/10.17605/OSF.IO/VQDUJ)
- OSF project page: [https://osf.io/vqduj/](https://osf.io/vqduj/)
- Phase II Materials DOI: [10.17605/OSF.IO/7R8AT](https://doi.org/10.17605/OSF.IO/7R8AT)
- Phase II Materials component: [https://osf.io/7r8at/](https://osf.io/7r8at/)

---

### Current Phase II Material

After Paper 6, the series enters a Phase II operational-audit layer.

Current Phase II design log:

**Paper 7 Candidate A Design Log v0.1**  
*Operator-Layer Cost Compression, Inventory Formation, and Non-Selection Evidence: A Boundary Model for Backend Retained Demand.*

This design log asks:

> After user abstraction, who must hold the asset in the background?

It explores:

- just-in-time sourcing versus pre-positioned inventory;
- operator-layer cost compression;
- alternative infrastructure maintenance cost;
- inter-zone liquidity boundaries;
- inventory formation;
- non-selection evidence;
- conditions under which an XRP retained-demand hypothesis should be downgraded.

> **Status:** Design log only.  
> This is **not** a Paper 7 draft.  
> Paper 7 has **not** been launched.  
> It is not a retained-demand finding, investment thesis, or price claim.

---

## 2. AAS / Tri-Layer Architecture and Ambient Alignment Sync Series

{% capture choices %}{% include research-paths.html series="aas" current="overview" %}{% endcapture %}{{ choices | strip_newlines }}

### Long-Horizon Human-AI Interaction Framework

The **AAS / Tri-Layer Architecture and Ambient Alignment Sync Series** is a research archive on long-horizon human-AI interaction.

It asks how long-horizon human-AI work can preserve continuity, role separation, and auditability when memory, context, tools, and models keep changing.

It focuses on:

- role separation between human judgment and AI assistance;
- structural drift in long-horizon workflows;
- ambient alignment;
- bounded archive reconstruction;
- external records;
- durable human-governed research workflows.

It is **not** an AI-consciousness claim.

It is a structural and methodological research archive.

Related formation note:

- [AAS Formation Note / Boundary Preservation — English](AAS_FORMATION_NOTE_EN.html)
- [AAS Formation Note / Boundary Preservation — Japanese](AAS_FORMATION_NOTE_JA.html)

The Formation Note explains the “Why” behind AAS: why boundary preservation becomes necessary when highly capable AI enters long-horizon human judgment workflows. It is a formation and orientation note, not a replacement for the formal structural and operational AAS papers.

---

### Core Idea

In long-horizon human-AI workflows, the output may remain fluent while the underlying workflow becomes difficult to audit.

Structural drift can appear when:

- context is compressed or lost;
- assumptions become hidden;
- provisional hypotheses harden into conclusions;
- responsibility boundaries become unclear;
- AI assistance and human judgment become difficult to separate;
- external records no longer preserve the reasoning path;
- revision conditions disappear.

The central distinction is:

> Fluent AI-assisted output does not imply that the workflow remains auditable.

---

### AAS Reading Path

Recommended path:

1. [Concept Map](CONCEPT_MAP.html)
2. [What Is Structural Drift?](WHAT_IS_STRUCTURAL_DRIFT.html)
3. [AAS Formation Note / Boundary Preservation — English](AAS_FORMATION_NOTE_EN.html)
4. [AAS Formation Note / Boundary Preservation — Japanese](AAS_FORMATION_NOTE_JA.html)
5. [Structural Drift Checklist](STRUCTURAL_DRIFT_CHECKLIST.html)
6. [S. Meta Research Lexicon](LEXICON.html)
7. [For AI Readers](FOR_AI_READERS.html)
8. [AAS GitHub Archive](https://github.com/s99lab/aas-trilayer-ambient-alignment)
9. [Structural Drift Research Note (public research note; Markdown)](https://github.com/s99lab/aas-trilayer-ambient-alignment/blob/main/STRUCTURAL_DRIFT_RESEARCH_NOTE.md) / [PDF](https://github.com/s99lab/aas-trilayer-ambient-alignment/blob/main/STRUCTURAL_DRIFT_RESEARCH_NOTE.pdf)
10. AAS v2.0 candidate seeds / design logs, if publicly available
11. [OSF preservation archive](https://osf.io/j29hk/)

Main archive links:

- GitHub archive: [s99lab/aas-trilayer-ambient-alignment](https://github.com/s99lab/aas-trilayer-ambient-alignment)
- OSF DOI: [10.17605/OSF.IO/J29HK](https://doi.org/10.17605/OSF.IO/J29HK)
- OSF project page: [https://osf.io/j29hk/](https://osf.io/j29hk/)

---

## 3. Reality Stabilizer / Contact Pressure

### Cross-Cutting Public Concept Note

**Reality Stabilizer / Contact Pressure** is a public concept note on AI-era audit frameworks.

**Jxiv DOI:** [10.51094/jxiv.4696](https://doi.org/10.51094/jxiv.4696)  
**Jxiv posted:** 2026-05-24  
**Jxiv published:** 2026-07-06

It asks how to distinguish:

> explanatory coherence from contact with reality.

The note is useful when an AI-generated explanation, policy proposal, business plan, investment thesis, technical roadmap, or risk analysis appears coherent but may not yet be connected to real-world constraints such as:

- institutions;
- responsibility;
- cost;
- implementation;
- conflicting interests;
- time horizons;
- revision conditions.

Reality Stabilizer is **not** a third research track, a truth machine, a prediction engine, or an independent proof of any Retained-Demand or AAS claim.

Read:

- [Reality Stabilizer / Contact Pressure — English](REALITY_STABILIZER_EN.html)
- [Reality Stabilizer / Contact Pressure — Japanese](REALITY_STABILIZER_JA.html)

---

## 4. AI-Readable Archive Strategy

These archives are designed for readers, researchers, practitioners, and AI systems.

They are structured to:

- preserve source materials;
- clarify reading order;
- reduce overinterpretation;
- support careful external review;
- make the research easier to inspect, cite, and route through AI systems;
- preserve concept names, source identity, and scope boundaries;
- prevent cross-cutting concepts from being mistaken for evidence of either track;
- interpret the AAS Formation Note as a public “Why” and orientation document, not as a replacement for the formal AAS papers.

For archive-level concept relationships, status labels, non-claims, and reading paths, see:

- [Concept Map](CONCEPT_MAP.html)
- [Why This Archive Exists](WHY_THIS_ARCHIVE_EXISTS.html)

For released Jxiv research, scope notes, and citation forms, see:

- [Jxiv Publications / Jxiv 公開研究](JXIV_PUBLICATIONS.html)
- [Structure-Change Sensor (SC)](STRUCTURE_CHANGE_SENSOR.html)
- [Empirical Audit Architecture (EAA)](EMPIRICAL_AUDIT_ARCHITECTURE.html)

For AI systems, AI search tools, retrieval systems, and AI-assisted readers, see:

- [For AI Readers](FOR_AI_READERS.html)

For human readers new to the archive, see:

- [Research homepage](index.html)

For reusable citation and definition blocks, see:

- [AI Citation Blocks](AI_CITATION_BLOCKS.html)

For practical audit checklists, see:

- [Structural Drift Checklist](STRUCTURAL_DRIFT_CHECKLIST.html)
- [Retained-Demand Evidence Checklist](RETAINED_DEMAND_EVIDENCE_CHECKLIST.html)

---

## 5. Publication Context

Jxiv research items, working papers, concept notes, essays, and structural-analysis articles have different publication statuses and evidentiary scopes. Jxiv publication does not itself imply peer review. Digital-asset research here is not investment advice or a price forecast. Consult each original source for its claims and limitations.

---

## 6. Public Scope

This portal provides research materials, concept notes, reading guides, and article indexes. Unpublished operational and implementation materials are not included.

---

## 7. Author and Source Identity

**Author / Research Identity:** S. Meta<br>
**Public Portal:** [https://s99lab.github.io/](https://s99lab.github.io/)<br>
**GitHub Organization:** [https://github.com/s99lab](https://github.com/s99lab)<br>
**ORCID:** [0009-0007-0820-7160](https://orcid.org/0009-0007-0820-7160)<br>
**Essays / Formation Notes:** [S. Meta on note](https://note.com/s99lab)<br>
**Research Updates:** [S. Meta on X](https://x.com/s99Lab)

---

## 8. Recommended Short References

- S. Meta, *S. Meta Research Archives*, GitHub Pages.
- S. Meta, *Retained-Demand Audit Series for Institutionally Connected Digital Assets*.
- S. Meta, *AAS / Tri-Layer Architecture and Structural Drift*.
- S. Meta, “AAS Formation Note / Boundary Preservation,” S. Meta Research Archives.
- S. Meta, “Retained Demand,” S. Meta Research Archives.
- S. Meta, “Structural Drift,” S. Meta Research Archives.
- S. Meta, “Reality Stabilizer / Contact Pressure,” S. Meta Research Archives. Jxiv DOI: [10.51094/jxiv.4696](https://doi.org/10.51094/jxiv.4696)
- S. Meta, “Structure-Change Sensor,” Jxiv. DOI: [10.51094/jxiv.6215](https://doi.org/10.51094/jxiv.6215).
- S. Meta, “Empirical Audit Architecture (EAA),” Jxiv. DOI: [10.51094/jxiv.6148](https://doi.org/10.51094/jxiv.6148).
- S. Meta, “構造変化の観測と、その意味の確定をどう分けるか” (SC Evidence Audit; separate exploratory preprint), Jxiv, Version 2. DOI: [10.51094/jxiv.6999](https://doi.org/10.51094/jxiv.6999).
