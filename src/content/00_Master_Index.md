# TOGAF 10 — Complete Study Guide (Consolidated)

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Official TOGAF Standard:** https://www.opengroup.org/togaf
> **TOGAF Publications:** https://pubs.opengroup.org/togaf-standard/
> **Certification:** https://www.opengroup.org/certifications/togaf-certification-for-people
> *TOGAF® is a registered trademark of The Open Group.*

---

## About This Guide

This consolidated study guide covers TOGAF 10 (10th Edition, published April 2022) for both the **Foundation (Level 1)** and **Practitioner (Level 2)** certifications. All 27 topic files have been systematically enhanced with:

- Full descriptive content for every topic (15+ sections per file)
- ASCII diagrams for all key TOGAF models and frameworks
- Real-world examples across four industries (Financial Services, Healthcare, Government, Retail)
- Common Mistakes tables (10 per file) — exam-critical traps
- Frequently Confused Concepts tables (6 per file)
- Foundation Exam Q&A (10 questions per file with model answers)
- Practitioner Scenarios (2 per file with detailed worked answers)
- Rapid Revision Sheets in ASCII box format
- Official Open Group references for each topic

---

## How to Use This Guide

**Exam Formats:**

| Exam | Questions | Time | Pass Mark | Format |
|------|-----------|------|-----------|--------|
| Foundation — Part 1 (OGEA-101) | 40 multiple-choice | 60 min | **60% (24/40)** | Closed book |
| Practitioner — Part 2 (OGEA-102) | 8 scenario questions (gradient scoring 5/3/1/0) | 90 min | 60% (24/40 pts) | Open book |
| Combined (OGEA-103) | 48 questions (both parts) | 150 min | Both parts must pass | Part 2 section open book |

> **Pass mark note:** Part 1 is **60%, not 55%**. The 55% (22/40) figure is the legacy TOGAF 9 Foundation pass mark and is still widely repeated in third-party material. Both TOGAF 10 papers require 60%.

**Official Part 1 syllabus weighting (40 questions):**

| Syllabus area | Questions |
|---------------|-----------|
| Concepts | 8 |
| Introduction to the ADM | 14 |
| Introduction to ADM Techniques | 6 |
| Introduction to Applying the ADM | 4 |
| Introduction to Architecture Governance | 3 |
| Architecture Content | 5 |

> Over half the Foundation paper (22 of 40) comes from **Concepts + the ADM**. Weight your revision accordingly.

**Study Sequence:**

1. **First pass (understanding):** Read topics 1–16 in order — core framework through all ADM phases
2. **Cross-cutting depth (mastery):** Topics 17–26 — concepts spanning the whole ADM cycle
3. **Self-test (exam readiness):** Mock exam (topic 26) with both Foundation (60 questions) and Practitioner (8 scenarios)
4. **Revision:** Use the Rapid Revision Sheets in each file for last-day review

**Consistent Structure in Every File:**
- Definition → Core Concepts → Diagrams → ADM Context → Real-World Examples → Common Mistakes → Frequently Confused Concepts → Foundation Q&A → Practitioner Scenarios → Rapid Revision Sheet

**Plus the five "Exam Lens" sections that close every topic file:**

| Section | What it gives you |
|---------|-------------------|
| **Key Terms — Definition vs What It Is NOT** | Every term paired with the thing people wrongly equate it with |
| **How It Connects — TOGAF Pillar Map** | One row per pillar: ADM, Content Framework, Content Metamodel, Enterprise Continuum, Repository, Governance, Capability-Based Planning |
| **Foundation vs Practitioner — How This Topic Is Tested** | Stem style, correct-answer signal, and distractor style for each paper |
| **Exam Traps — One-Line Discriminators** | The single sentence that separates each commonly confused pair |
| **30-Second Memory Aid** | Mnemonic plus a compressed ASCII box for last-day revision |

> **Reusable prompts** for building more guides, quizzing yourself, and generating full mock papers are in **[28_Study_Prompt_System.md](28_Study_Prompt_System.md)**.

---

## Part 1 — Core Framework and ADM Phases

| # | Topic | File | Key Concepts |
|---|-------|------|-------------|
| 01 | TOGAF Overview | [01_TOGAF_Overview.md](01_TOGAF_Overview.md) | TOGAF definition; The Open Group; TOGAF 10 structure; four architectural domains; ADM overview |
| 02 | ADM Cycle Overview | [02_ADM_Cycle_Overview.md](02_ADM_Cycle_Overview.md) | Full ADM cycle; Preliminary → A → B → C → D → E → F → G → H; Requirements Management at centre |
| 03 | Architecture Content Framework | [03_Architecture_Content_Framework.md](03_Architecture_Content_Framework.md) | Deliverables vs Artefacts vs Building Blocks; Architecture Content Metamodel; Content categories |
| 04 | Enterprise Continuum | [04_Enterprise_Continuum.md](04_Enterprise_Continuum.md) | Foundation → Common Systems → Industry → Organisation-Specific; Architecture Repository relationship |
| 05 | Architecture Repository | [05_Architecture_Repository.md](05_Architecture_Repository.md) | Six components; Architecture Metamodel; Architecture Landscape; Reference Library; Standards Information Base (SIB); Governance Log; Architecture Capability |
| 06 | Preliminary Phase | [06_Preliminary_Phase.md](06_Preliminary_Phase.md) | Establishing Architecture Capability; Architecture Principles; Architecture Board; PPTCG framework; ADM tailoring |
| 07 | Phase A — Architecture Vision | [07_Phase_A_Architecture_Vision.md](07_Phase_A_Architecture_Vision.md) | Architecture Vision deliverable; Statement of Architecture Work; Business Scenarios; Stakeholder map; scope definition |
| 08 | Phase B — Business Architecture | [08_Phase_B_Business_Architecture.md](08_Phase_B_Business_Architecture.md) | Business Capability Map; Value Streams; Business processes; Organisational structures; Business Gap Analysis |
| 09 | Phase C — Data Architecture | [09_Phase_C_Data_Architecture.md](09_Phase_C_Data_Architecture.md) | Conceptual Data Model; Data entities; Data flows; Data governance; Data Gap Analysis |
| 10 | Phase C — Application Architecture | [10_Phase_C_Application_Architecture.md](10_Phase_C_Application_Architecture.md) | Application Portfolio; Application interactions; Integration patterns; Application Gap Analysis |
| 11 | Phase D — Technology Architecture | [11_Phase_D_Technology_Architecture.md](11_Phase_D_Technology_Architecture.md) | Technology components; SIB compliance; Technology standards; Infrastructure; Technology Gap Analysis |
| 12 | Phase E — Opportunities and Solutions | [12_Phase_E_Opportunities_Solutions.md](12_Phase_E_Opportunities_Solutions.md) | ABB→SBB transition; Work Packages; Transition Architectures; Architecture Roadmap; implementation approach |
| 13 | Phase F — Migration Planning | [13_Phase_F_Migration_Planning.md](13_Phase_F_Migration_Planning.md) | Migration Plan; project sequencing; Transition Architecture delivery; business value prioritisation |
| 14 | Phase G — Implementation Governance | [14_Phase_G_Implementation_Governance.md](14_Phase_G_Implementation_Governance.md) | Architecture Compliance Reviews; Architecture Contracts; Dispensations; compliance status levels |
| 15 | Phase H — Architecture Change Management | [15_Phase_H_Change_Management.md](15_Phase_H_Change_Management.md) | Change Request classification; triggering new ADM cycles; Architecture Repository maintenance |
| 16 | Requirements Management | [16_Requirements_Management.md](16_Requirements_Management.md) | Continuous requirements process; Requirements Repository; requirements tracing through ADM |

---

## Part 2 — Cross-Cutting Concepts (Spans All ADM Phases)

| # | Topic | File | Key Concepts |
|---|-------|------|-------------|
| 17 | Stakeholder Management | [17_Stakeholder_Management.md](17_Stakeholder_Management.md) | Stakeholder identification and classification; concerns; Architecture Views; Stakeholder Map; RACI |
| 18 | Views and Viewpoints | [18_Views_Viewpoints.md](18_Views_Viewpoints.md) | View vs Viewpoint distinction; IEEE 42010; Architecture Views for stakeholder concerns; View catalogue |
| 19 | Architecture Principles | [19_Architecture_Principles.md](19_Architecture_Principles.md) | Four-part template (Name, Statement, Rationale, Implications); 21 example principles in four categories (Business 9, Data 6, Application 2, Technology 4); Primacy of Principles (BP-1); conflict resolution |
| 20 | Building Blocks | [20_Building_Blocks.md](20_Building_Blocks.md) | ABB (abstract/WHAT) vs SBB (specific/HOW); seven BB characteristics; many-to-many cardinality; Phase E transition; SIB relationship |
| 21 | Reference Models | [21_Reference_Models.md](21_Reference_Models.md) | TRM (12 service categories, Application Platform layer); III-RM (4 clusters, Boundaryless Information Flow, sits ON TOP of TRM); Foundation Architecture level |
| 22 | Architecture Maturity | [22_Architecture_Maturity.md](22_Architecture_Maturity.md) | PPTCG (5 dimensions); Maturity Levels 0–5; ACMM (9 capability areas); Architecture Board; Dispensations; assessed in Preliminary Phase |
| 23 | ADM Iteration and Partitioning | [23_ADM_Iteration_Partitioning.md](23_ADM_Iteration_Partitioning.md) | Four iteration cycles (Capability, Development, Transition Planning, Governance); three Architecture Landscape levels (Strategic/Segment/Capability); Architecture Landscape; governance per level; Agile context |
| 24 | Gap Analysis and ADD | [24_Gap_Analysis_ADD.md](24_Gap_Analysis_ADD.md) | Gap matrix technique (Included / Eliminated / New); consolidation in Phase E; ADD structure and lifecycle; Baseline vs Target; phases B/C/D |
| 25 | Architecture Governance | [25_Architecture_Governance.md](25_Architecture_Governance.md) | Architecture Board (five responsibilities); Dispensations; Architecture Contracts; Compliance Reviews; Governance established in Preliminary Phase |

---

## Part 3 — ADM Techniques and Applying the ADM

> These topics carry roughly **10 of the 40 Foundation marks** (ADM Techniques 6 + Applying the ADM 4) and dominate Practitioner scenarios.

| # | Topic | File | Key Concepts |
|---|-------|------|-------------|
| 27 | Architecture Capability | [27_Architecture_Capability.md](27_Architecture_Capability.md) | Capability Framework components; Architecture Maturity Levels 0–5; ACMM nine capability areas; Architecture Roles; TOGAF Skills Framework (7 × 4); Organisation Models; Capability Roadmap; value measurement |
| 29 | Capability-Based Planning | [29_Capability_Based_Planning.md](29_Capability_Based_Planning.md) | Business-driven and business-led; capability increments realised by Transition Architectures; horizontal vs vertical axes; capability dimensions; heat maps |
| 30 | Risk Management | [30_Risk_Management.md](30_Risk_Management.md) | Initial vs **residual** risk; effect × frequency classification; Extremely High/High/Moderate/Low; five-activity process; monitored in Phase G |
| 31 | Business Scenarios & Transformation Readiness | [31_Business_Scenarios_Readiness.md](31_Business_Scenarios_Readiness.md) | Process, environment, actors (human **and** computer), desired outcome; SMART; readiness factors; feeds risk and roadmap sequencing |
| 32 | Security Architecture & the ADM | [32_Security_Architecture.md](32_Security_Architecture.md) | Security is **cross-cutting, not a domain**; phase-by-phase security; authN vs authZ; securable Transition Architectures; time-limited dispensations |
| 33 | Using TOGAF with Other Frameworks | [33_TOGAF_With_Other_Frameworks.md](33_TOGAF_With_Other_Frameworks.md) | Zachman (ontology), ArchiMate (notation), ITIL (operations), COBIT (IT governance), PRINCE2/PMBOK (delivery), SAFe/Agile (intentional architecture, minimum viable architecture) |
| 34 | Architecture Patterns & Interoperability | [34_Patterns_Interoperability.md](34_Patterns_Interoperability.md) | Pattern content (Problem/Context/Forces/Solution); patterns in the Reference Library; interoperability degrees — Business → Information → Technical |
| 35 | Migration Planning Techniques & Architecture Alternatives | [35_Migration_Planning_Techniques.md](35_Migration_Planning_Techniques.md) | Implementation Factor Assessment & Deduction Matrix; Consolidated Gaps, Solutions & Dependencies Matrix; Architecture Definition Increments Table; Transition Architecture State Evolution Table; Business Value Assessment; trade-offs |

---

## Part 4 — Exam Preparation

| # | Topic | File | Content |
|---|-------|------|---------|
| 26 | Mock Exams | [26_Mock_Exam.md](26_Mock_Exam.md) | **Part 0: 10-question warm-up paper** (format taster, with answer key and score interpretation); Foundation: 60 questions (6 sections); Practitioner: 8 gradient-scored scenarios; Answer keys; Exam-day strategy |
| 28 | Study Prompt System | [28_Study_Prompt_System.md](28_Study_Prompt_System.md) | Master knowledge-guide prompt; topic-cycle → file mapping; quiz-me mode; mock test generator prompt; grade-me follow-up; corrected exam format facts |
| 36 | Syllabus Map & Readiness Checklist | [36_Syllabus_Map_and_Checklist.md](36_Syllabus_Map_and_Checklist.md) | Official exam formats; the Standard's six Fundamental Content documents mapped to topics; Part 1 and Part 2 checklists; study plan |
| 37 | Practitioner Exam Technique | [37_Practitioner_Exam_Technique.md](37_Practitioner_Exam_Technique.md) | Gradient scoring; five-step scenario method; best-answer patterns; distractor tells; time plan |

---

## Critical Facts for Foundation Exam — Quick Reference

```
ADM PHASE SEQUENCE (memorise cold):
  Preliminary → A → B → C → D → E → F → G → H
  Requirements Management = CENTRE (continuous)

KEY PHASE OUTPUTS:
  Preliminary  → Architecture Capability; Architecture Board; Architecture Principles
  Phase A      → Architecture Vision; Statement of Architecture Work
  Phase B      → Business Architecture; Business Gap Analysis
  Phase C      → Data Architecture; Application Architecture; Data/App Gap Analyses
  Phase D      → Technology Architecture; Technology Gap Analysis; ADD COMPLETE
  Phase E      → Work Packages; Transition Architectures; Architecture Roadmap; ABB→SBB
  Phase F      → Migration Plan; prioritised project sequencing
  Phase G      → Architecture Compliance Reports; Dispensations
  Phase H      → Change classification; Architecture Repository update

THE FOUR ARCHITECTURAL DOMAINS:
  Business | Data | Application | Technology
  (NOT: Infrastructure — common trap answer)

GAP ANALYSIS PHASES: B, C, and D (NOT E — Phase E consolidates results)

ARCHITECTURE PRINCIPLES:
  4 components (Open Group template): Name · Statement · Rationale · Implications
    [some third-party material adds "Metrics" as a 5th — see Corrections below]
  5 categories: Business (8) · Data (6) · Application (3) · Technology (4) · Security (4+)
  Quality criteria: Understandable · Robust · Complete · Consistent · Stable
  Highest-order principle: BP-1 — Primacy of Principles
  Total TOGAF sample principles: 21
  Defined in: PRELIMINARY PHASE

BUILDING BLOCKS:
  ABB = abstract / WHAT / technology-agnostic / Phases A–D
  SBB = specific / HOW / product/implementation / Phase E
  Cardinality: MANY-TO-MANY
  Pre-approved SBBs stored in: STANDARDS INFORMATION BASE (SIB)

REFERENCE MODELS:
  TRM: service taxonomy; Application Platform layer; FOUNDATION Architecture
  III-RM: Boundaryless Information Flow; described by the Standard as a
          COMMON SYSTEMS Architecture, and as a subset of the TRM in overall
          scope that EXPANDS certain parts   [see Corrections below]
  TOGAF 10: reference models moved OUT of core fundamental content

ENTERPRISE CONTINUUM (left to right):
  Foundation → Common Systems → Industry → Organisation-Specific
  TRM = Foundation level · III-RM = Common Systems level

ARCHITECTURE REPOSITORY — 6 COMPONENTS:
  Architecture Metamodel · Architecture Landscape · Reference Library
  Standards Information Base · Governance Log · Architecture Capability

GOVERNANCE:
  Architecture Board established in: PRELIMINARY PHASE
  Architecture Board issues: DISPENSATIONS (time-limited, formal, specific)
  Dispensations are: NEVER PERMANENT
  Compliance status levels — SIX official TOGAF terms:
    Irrelevant · Consistent · Compliant · Conformant · Fully Conformant · Non-Conformant
    ("Fully Compliant / Partially Compliant / Architecturally Divergent"
     are NOT TOGAF terms — see Corrections below)

ARCHITECTURE CAPABILITY:
  Definition: Organisational ability to perform and govern enterprise architecture work
  Established in: PRELIMINARY PHASE
  Standard's Architecture Capability Framework components:
    Architecture Board · Architecture Compliance · Architecture Contracts ·
    Architecture Governance · Architecture Maturity Models · Skills Framework
  PPTCG (People · Process · Technology · Culture · Governance) is a TEACHING
    MNEMONIC, not Open Group wording — see Corrections below
  8 Core Components: Architecture Board · Principles · Framework · Repository ·
                     Organisation/Roles · Skills/Training · Governance Processes · Maturity Assessment
  Organisation Models: Centralised · Federated (most common) · Decentralised · Virtual
  TOGAF Skills Framework: 7 categories (Generic; Business; EA; Programme/Project; IT General; Technical IT; Legal)

ARCHITECTURE MATURITY:
  Framework: ACMM (Architecture Capability Maturity Model) — 9 capability areas
  6 Levels (ACMM naming, 0–5):
    0 None → 1 Initial → 2 Under Development → 3 Defined → 4 Managed → 5 Measured
    [some material substitutes CMMI naming ending "Optimising" — see Corrections]
  Assessed in: PRELIMINARY PHASE
  Skills Framework: 7 categories × 4 proficiency levels
    (1 Background · 2 Awareness · 3 Knowledge · 4 Expert)
  NOTE: proficiency = 1–4 (people); maturity = 0–5 (the practice)
```

---

## Coverage Map — This Guide vs the Official TOGAF Documentation

**What the exams test:** OGEA-101 and OGEA-102 are based on the **Fundamental Content**. The Extended Guidance (TOGAF Series Guides) is supporting material — valuable for practice, but not the exam syllabus. This guide covers the Fundamental Content completely.

### Fundamental Content — exam scope, fully covered

| Official document | Covered by |
|-------------------|-----------|
| **Introduction and Core Concepts** | [01](01_TOGAF_Overview.md) · [03](03_Architecture_Content_Framework.md) · [04](04_Enterprise_Continuum.md) · [05](05_Architecture_Repository.md) |
| **Architecture Development Method (ADM)** | [02](02_ADM_Cycle_Overview.md) · [06](06_Preliminary_Phase.md)–[16](16_Requirements_Management.md) (all phases) |
| **ADM Techniques** | [17](17_Stakeholder_Management.md) · [19](19_Architecture_Principles.md) · [24](24_Gap_Analysis_ADD.md) · [29](29_Capability_Based_Planning.md) · [30](30_Risk_Management.md) · [31](31_Business_Scenarios_Readiness.md) · [34](34_Patterns_Interoperability.md) |
| **Applying the ADM** | [23](23_ADM_Iteration_Partitioning.md) · [32](32_Security_Architecture.md) · [33](33_TOGAF_With_Other_Frameworks.md) |
| **Architecture Content** | [03](03_Architecture_Content_Framework.md) · [05](05_Architecture_Repository.md) · [18](18_Views_Viewpoints.md) · [20](20_Building_Blocks.md) |
| **Enterprise Architecture Capability and Governance** | [14](14_Phase_G_Implementation_Governance.md) · [22](22_Architecture_Maturity.md) · [25](25_Architecture_Governance.md) · [27](27_Architecture_Capability.md) |

### Extended Guidance (Series Guides) — covered here

| Series Guide | Covered by |
|--------------|-----------|
| Business Scenarios | [31](31_Business_Scenarios_Readiness.md) |
| Business Capabilities · Business Capability Planning | [29](29_Capability_Based_Planning.md) · [08](08_Phase_B_Business_Architecture.md) |
| Value Streams · Organization Mapping | [08](08_Phase_B_Business_Architecture.md) |
| Architecture Maturity Models | [22](22_Architecture_Maturity.md) |
| Architecture Roles and Skills *(supersedes Architecture Skills Framework)* | [27](27_Architecture_Capability.md) |
| Integrating Risk and Security within a TOGAF EA | [30](30_Risk_Management.md) · [32](32_Security_Architecture.md) |
| Enabling Enterprise Agility · Applying the ADM using Agile Sprints | [33](33_TOGAF_With_Other_Frameworks.md) · [23](23_ADM_Iteration_Partitioning.md) |
| An Approach to Selecting Building Blocks | [20](20_Building_Blocks.md) |
| The Leader's Guide to Establishing and Evolving an EA Capability | [06](06_Preliminary_Phase.md) · [27](27_Architecture_Capability.md) |
| Related Standards (ArchiMate 4, IT4IT, DPBoK, Open Agile Architecture, O-RA, O-RT) | [33](33_TOGAF_With_Other_Frameworks.md) — named and positioned |

### Extended Guidance — deliberately NOT covered

These are **outside the exam syllabus**. They are practitioner depth, not Foundation or Practitioner exam content. Listed so you know the omission is a decision, not an oversight.

| Area | Series Guides not covered here |
|------|-------------------------------|
| **General how-to** | A Practitioners' Approach to Developing EA · Using the TOGAF Standard in the Digital Enterprise · Digital Technology Adoption |
| **Business Architecture** | Business Models · Information Mapping |
| **Data/Information Architecture** | Business Intelligence & Analytics · Customer Master Data Management · Metadata Management |
| **Sustainability** | Environmentally Sustainable Information Systems |
| **Reference Models & Method** | Architecture Project Management · **DBRM** · **GRM** · **MSA** *(the three current reference models — named and positioned in [21](21_Reference_Models.md))* |
| **Summary** | The TOGAF Pocket Guide |

> **Reference models — status change:** the **TRM and III-RM are not in the current Library's Reference Models & Method section**, and are not Fundamental Content. The current reference models are **DBRM, GRM, and MSA**. TRM/III-RM remain heavily examined by third-party question banks and are still covered in full in [21](21_Reference_Models.md) — but they are not a safe answer to "what is in the TOGAF 10 Standard?".

---

## Corrections — Where Common Study Material Diverges from the Standard

These points appear differently in much third-party TOGAF material (and in earlier revisions of this guide). Each is flagged inline in the relevant topic file. **Answer with the "Open Group Standard" column.**

**Verified against The Open Group's published certification pages (July 2026):**

| # | Point | Commonly Taught | Open Group Standard | Flagged in |
|---|-------|-----------------|---------------------|-----------|
| 0 | **Part 1 pass mark** | 55% (22/40) — *the TOGAF 9 figure* | **60% (24/40)** — both papers require 60% | [01](01_TOGAF_Overview.md) · [26](26_Mock_Exam.md) · [28](28_Study_Prompt_System.md) |
| 0b | **Exam codes** | OG0-091/092/093/094 (TOGAF 9) | **OGEA-101** (Part 1) · **OGEA-102** (Part 2) · **OGEA-103** (Combined) | [01](01_TOGAF_Overview.md) |
| 0c | **Compliance status levels** | Fully Compliant / Partially Compliant / Non-Compliant / Architecturally Divergent | **Six terms:** Irrelevant · Consistent · Compliant · Conformant · Fully Conformant · Non-Conformant | [14](14_Phase_G_Implementation_Governance.md) · [25](25_Architecture_Governance.md) |

**Verified against the TOGAF documentation and Standard content:**

| # | Point | Commonly Taught | Open Group Standard | Flagged in |
|---|-------|-----------------|---------------------|-----------|
| 1 | Architecture Principle components | **5** — Name, Statement, Rationale, Implications, **Metrics** | **4** — Name, Statement, Rationale, Implications | [19](19_Architecture_Principles.md) |
| 2 | III-RM placement on the Continuum | Foundation Architecture, "sits on top of the TRM" | **Common Systems Architecture**; a *subset of the TRM in overall scope that expands certain parts* | [21](21_Reference_Models.md) |
| 3 | ACMM maturity level names | 0 None, 1 Initial, 2 Defined, 3 Managed, 4 Measured, 5 Optimising | **0 None, 1 Initial, 2 Under Development, 3 Defined, 4 Managed, 5 Measured** (both are six levels, 0–5) | [22](22_Architecture_Maturity.md) |
| 4 | "PPTCG" capability dimensions | Presented as official TOGAF terminology | A **teaching mnemonic**; the Standard describes the capability via the Architecture Capability Framework components | [27](27_Architecture_Capability.md) |
| 5 | **Architecture Skills Framework** | Presented as current guidance | **[Superseded]** in the TOGAF Library — succeeded by the Series Guide **"Architecture Roles and Skills"**. The 7 categories × 4 proficiency levels are still examined, but cite the successor as current | [27](27_Architecture_Capability.md) |
| 6 | **Reference models in TOGAF 10** | TRM and III-RM presented as current TOGAF reference models | Neither appears in the current Library's *Reference Models & Method* section; the published reference models are **DBRM, GRM, MSA**. TRM/III-RM are still exam-relevant but are **not** Fundamental Content | [21](21_Reference_Models.md) |
| 7 | **ArchiMate version** | ArchiMate 3.x | The current specification is **ArchiMate 4** | [33](33_TOGAF_With_Other_Frameworks.md) |

**Also worth knowing:** gap-analysis category sets such as "REAP" or six-way new/retire/retain/replace/migrate/enhance schemes are training elaborations. The Standard's technique is the **gap matrix** — baseline as rows, target as columns, plus a **"New" row** and an **"Eliminated" column**. See [24](24_Gap_Analysis_ADD.md).

**TOGAF 10 structure (10th Edition):** the Standard is organised as **six Fundamental Content documents** — Introduction and Core Concepts · Architecture Development Method · ADM Techniques · Applying the ADM · Architecture Content · Enterprise Architecture Capability and Governance — supported by the **TOGAF Library** of Series Guides. The **TRM and III-RM moved out of the core** into the Library, so a Part 1 question about the Standard's content should not be answered with "reference models".

### Open Item — Architecture Repository component list

The Standard says **six classes of architectural information**, but which six appears to differ between editions. This guide currently uses the older list. See the flag in [05_Architecture_Repository.md](05_Architecture_Repository.md).

| | This guide (9.1-era) | Indicated for TOGAF 10 |
|---|---|---|
| 4 | Standards Information Base (SIB) | **Standards Library** *(apparent rename)* |
| 5 | Reference Library | **Architecture Requirements Repository** |
| 6 | Governance Log | **Solutions Landscape** |

**Safe exam strategy until confirmed:** learn **all eight** terms — Architecture Metamodel, Architecture Capability, Architecture Landscape, Standards Information Base / Standards Library, Reference Library, Governance Log, Architecture Requirements Repository, Solutions Landscape — and what each holds. **Resolve at:** https://pubs.opengroup.org/togaf-standard/architecture-content/chap07.html

---

> **Source access note:** `pubs.opengroup.org` now requires an Open Group login. Document-level links below remain correct, but you will be prompted to sign in. Exam facts above were confirmed from The Open Group's public certification pages.

---

## Official Open Group References — By Chapter

| Topic | Primary URL |
|-------|------------|
| **TOGAF Standard (all)** | https://www.opengroup.org/togaf |
| **TOGAF Publications** | https://pubs.opengroup.org/togaf-standard/ |
| **ADM Phases (Practitioners Guide)** | https://pubs.opengroup.org/togaf-standard/adm-practitioners/ |
| **Preliminary Phase** | https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap01.html |
| **Phase A — Architecture Vision** | https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap02.html |
| **Architecture Governance** | https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap04.html |
| **ADM Iteration and Partitioning** | https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap05.html |
| **Architecture Maturity** | https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap06.html |
| **Gap Analysis and ADD** | https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap08.html |
| **Architecture Content Framework** | https://pubs.opengroup.org/togaf-standard/arch-content/ |
| **Building Blocks** | https://pubs.opengroup.org/togaf-standard/arch-content/chap31.html |
| **Reference Models (TRM/III-RM)** | https://pubs.opengroup.org/togaf-standard/arch-content/chap32.html |
| **Architecture Capability** | https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap01.html |
| **Architecture Roles and Skills** *(current — supersedes Skills Framework)* | https://pubs.opengroup.org/togaf-standard/ |
| **Architecture Skills Framework** *(superseded)* | https://www.opengroup.org/togaf/togaf-skills-framework |
| **Certification (Foundation)** | https://www.opengroup.org/togaf/togaf-certification-for-people/togaf-10-foundation-certification |
| **Certification (Practitioner)** | https://www.opengroup.org/togaf/togaf-certification-for-people/togaf-10-practitioner-certification |

---

## File Completion Status

All 29 files have been fully enhanced with comprehensive TOGAF 10 content. Every topic file (01–25, 27) additionally ends with the five **Exam Lens** sections described above:

| File | Status | Key Enhancement |
|------|--------|----------------|
| 00_Master_Index.md | ✅ Complete | Navigation; Quick Reference; Official URLs |
| 01_TOGAF_Overview.md | ✅ Complete | Full TOGAF 10 context; Open Group references |
| 02_ADM_Cycle_Overview.md | ✅ Complete | Complete ADM phase descriptions |
| 03_Architecture_Content_Framework.md | ✅ Complete | Content metamodel; deliverables vs artefacts |
| 04_Enterprise_Continuum.md | ✅ Complete | Four levels; Repository relationship |
| 05_Architecture_Repository.md | ✅ Complete | Six components; SIB; Governance Log |
| 06_Preliminary_Phase.md | ✅ Complete | Architecture Capability; PPTCG |
| 07_Phase_A_Architecture_Vision.md | ✅ Complete | Architecture Vision; SoAW |
| 08_Phase_B_Business_Architecture.md | ✅ Complete | Capability Map; Value Streams |
| 09_Phase_C_Data_Architecture.md | ✅ Complete | Conceptual Data Model; data flows |
| 10_Phase_C_Application_Architecture.md | ✅ Complete | Application Portfolio; integration |
| 11_Phase_D_Technology_Architecture.md | ✅ Complete | Technology components; SIB compliance |
| 12_Phase_E_Opportunities_Solutions.md | ✅ Complete | ABB→SBB; Work Packages; Roadmap |
| 13_Phase_F_Migration_Planning.md | ✅ Complete | Migration Plan; sequencing |
| 14_Phase_G_Implementation_Governance.md | ✅ Complete | Compliance Reviews; Dispensations |
| 15_Phase_H_Change_Management.md | ✅ Complete | Change classification; new cycle triggers |
| 16_Requirements_Management.md | ✅ Complete | Continuous process; tracing |
| 17_Stakeholder_Management.md | ✅ Complete | Stakeholder classification; Views |
| 18_Views_Viewpoints.md | ✅ Complete | IEEE 42010; View vs Viewpoint |
| 19_Architecture_Principles.md | ✅ Complete | Four-part template; 21 example principles; Primacy of Principles |
| 20_Building_Blocks.md | ✅ Complete | ABB vs SBB; many-to-many; seven characteristics |
| 21_Reference_Models.md | ✅ Complete | TRM (12 categories); III-RM (4 clusters); Foundation Architecture |
| 22_Architecture_Maturity.md | ✅ Complete | PPTCG; Levels 0–5; ACMM; Architecture Board |
| 23_ADM_Iteration_Partitioning.md | ✅ Complete | Four iteration cycles; three Landscape levels |
| 24_Gap_Analysis_ADD.md | ✅ Complete | Gap matrix technique; ADD lifecycle |
| 25_Architecture_Governance.md | ✅ Complete | Architecture Board; Dispensations; Compliance Reviews |
| 26_Mock_Exam.md | ✅ Complete | **Part 0 warm-up (10 Q)** + 60 Foundation + 8 Practitioner scenarios; answer keys |
| 27_Architecture_Capability.md | ✅ Complete | Capability Framework components; ACMM; Roles; Skills Framework (7 × 4); Organisation Models; Capability Roadmap |
| 28_Study_Prompt_System.md | ✅ Complete | Master guide prompt; topic cycle; quiz-me mode; mock generator; grade-me follow-up; corrected exam facts |
| 29_Capability_Based_Planning.md | ✅ Complete | Business-led planning; capability increments; dimensions; heat maps |
| 30_Risk_Management.md | ✅ Complete | Initial vs residual risk; effect × frequency; five activities |
| 31_Business_Scenarios_Readiness.md | ✅ Complete | Business Scenarios (SMART); Business Transformation Readiness Assessment |
| 32_Security_Architecture.md | ✅ Complete | Security as cross-cutting concern; phase-by-phase security activity |
| 33_TOGAF_With_Other_Frameworks.md | ✅ Complete | Zachman, ArchiMate, ITIL, COBIT, PRINCE2, SAFe/Agile, DoDAF |
| 34_Patterns_Interoperability.md | ✅ Complete | Pattern content template; interoperability categories and degrees |

---

> *TOGAF® is a registered trademark of The Open Group.*
> **Start your study at:** https://www.opengroup.org/togaf
> **Exam registration:** https://www.opengroup.org/certifications/togaf-certification-for-people
