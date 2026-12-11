# 23 — ADM Iteration and Architecture Partitioning

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Official Source:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap05.html
> **Supporting Reference:** https://www.opengroup.org/togaf · https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Purpose

The ADM is drawn as a simple cycle, but real enterprise architecture work in large, complex organisations is never a single, sequential pass through the phases. TOGAF addresses this reality through two complementary concepts:

- **ADM Iteration** — the deliberate, designed repetition of ADM phases, activities, or full cycles as understanding develops, requirements clarify, and architecture evolves. Iteration is intentional — it is not a sign of failure or poor planning.

- **Architecture Partitioning** — the division of the full enterprise architecture into manageable, governable segments or "partitions" that can be developed independently by different teams, at different times, while remaining consistent and integrated through shared standards and governance.

```
WHY ITERATION AND PARTITIONING ARE ESSENTIAL
=============================================

  Without Iteration:                   Without Partitioning:
  ─────────────────────                ──────────────────────────
  Architecture "big bang" approach      Single monolithic architecture
  Never deployed; always updating       Requires one team, years of work
  Requirements change faster than      No team can own entire enterprise
  architecture can be documented        architecture
  Architecture becomes irrelevant       Governance impossible at scale
  before it is finished

  With Iteration AND Partitioning:
  ──────────────────────────────────
  ✓ Architecture delivered incrementally
  ✓ Multiple teams work in parallel
  ✓ Architecture stays relevant as requirements evolve
  ✓ Governance scaled appropriately per partition
  ✓ Architecture remains coherent through shared standards
```

---

## 2. ADM Iteration — The Four Iteration Cycles

```diagram
{
  "type": "columns",
  "title": "The four ADM iteration cycles",
  "columns": [
    {
      "title": "Architecture Context",
      "items": [
        "Preliminary Phase",
        "Phase A: Architecture Vision"
      ],
      "text": "Establish the approach, principles, scope and vision",
      "tone": "accent"
    },
    {
      "title": "Architecture Definition",
      "items": [
        "Phase B: Business",
        "Phase C: Information Systems",
        "Phase D: Technology"
      ],
      "text": "Create the architecture content",
      "tone": "pass"
    },
    {
      "title": "Transition Planning",
      "items": [
        "Phase E: Opportunities and Solutions",
        "Phase F: Migration Planning"
      ],
      "text": "Plan the move from Baseline to Target",
      "tone": "flag"
    },
    {
      "title": "Architecture Governance",
      "items": [
        "Phase G: Implementation Governance",
        "Phase H: Architecture Change Management",
        "Requirements Management"
      ],
      "text": "Govern delivery and manage change"
    }
  ],
  "notes": [
    "Each cycle can be iterated on its own before moving on, and the ADM as a whole can be iterated."
  ],
  "source": {
    "label": "TOGAF Standard — Applying Iteration to the ADM",
    "url": "https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap05.html"
  }
}
```


> **Accuracy correction.** Earlier versions of this guide said TOGAF has "three forms of iteration". That is not how the Standard puts it. The *Applying the ADM* document ("Applying Iteration to the ADM") groups the ADM phases into **four iteration cycles**. Learn these four for the Foundation exam. The three patterns further down (between phases, full cycle, across levels) are useful ways to picture iteration, not the Standard's official list.

### 2.0 The Four Iteration Cycles (as defined in the Standard)

| Iteration cycle | Phases it groups | What each iteration does |
|---|---|---|
| **Architecture Capability iteration** | Preliminary, A | Creates or adjusts the architecture capability itself: the organization, principles, framework and tools needed to do architecture work. |
| **Architecture Development iterations** | B, C, D (with A revisited as needed) | Develop the architecture content. Each pass adds detail or breadth across the Business, Data, Application and Technology domains. |
| **Transition Planning iterations** | E, F | Support the creation of formal change roadmaps: Transition Architectures, work packages and the Implementation and Migration Plan. |
| **Architecture Governance iterations** | G, H | Support governance of change towards the Target Architecture: compliance during implementation and management of change afterwards. |

Requirements Management runs throughout and feeds every cycle.

```
FOUR ITERATION CYCLES
=====================

   ┌───────────────────────────┐
   │ Architecture Capability   │  Preliminary + A
   └─────────────┬─────────────┘
                 ▼
   ┌───────────────────────────┐
   │ Architecture Development  │  B + C + D   (iterate across domains)
   └─────────────┬─────────────┘
                 ▼
   ┌───────────────────────────┐
   │ Transition Planning       │  E + F
   └─────────────┬─────────────┘
                 ▼
   ┌───────────────────────────┐
   │ Architecture Governance   │  G + H  ──► may trigger a new cycle
   └───────────────────────────┘
```

**Key points the exam checks:**

- Iteration can happen **within a cycle** (repeating phases B–D several times, each at more depth) and **across cycles** (one cycle's Phase H triggers a new Preliminary or Phase A).
- An enterprise can run **several ADM cycles at the same time**, at different levels of the Architecture Landscape.
- **Approaches to Architecture Development: baseline first or target first.** The Standard (*Applying the ADM*, "Approaches to Architecture Development") describes two approaches. **Baseline first:** assess the current state first, then define the target; useful when the current landscape is complex or poorly understood and change must build on it. **Target first:** define the target first and describe the baseline only as far as needed to plan the transition; useful when the aim is a significantly different future state. The choice is made when tailoring the engagement. Neither is mandatory.
- How many iterations to run, and in what order, is decided when the architecture engagement is **scoped and tailored** (Preliminary Phase and Phase A), taking account of the organization's maturity, the scope, and stakeholder needs.

### 2.0a Classes of Architecture Engagement

The Standard also describes the kinds of engagement in which the ADM is applied. Learn the three:

| Class | Typical purpose |
|---|---|
| **Identification of Required Change** | Architecture used outside a change initiative to understand the current state and decide what change is needed, for example strategy or portfolio analysis. |
| **Definition of Change** | Architecture used to define the scope and approach of a change initiative before it starts. |
| **Implementation of Change** | Architecture used to support and govern a change initiative while it is delivered. |

---

The three patterns below show how those cycles play out in practice.

### 2.1 Architecture Development Cycle Iteration (Between Phases)

**Definition:** Revisiting earlier phases as new information emerges during the current phase.

**When it occurs:** During a single ADM cycle, when work in a later phase reveals new information or changes that require revisiting an earlier phase.

```
BETWEEN-PHASE ITERATION (Example)
====================================

  Phase B (Business Architecture)
  ────────────────────────────────
  Architect discovers that the business process model
  requires a capability that was NOT in the Phase A
  Architecture Vision scope.

           │
           │ Triggers iteration back
           ▼

  Phase A (Architecture Vision)
  ──────────────────────────────
  Architecture Vision updated to include new capability.
  Stakeholder confirmation of updated scope.

           │
           │ Proceed forward with updated Vision
           ▼

  Phase B (Business Architecture)
  ────────────────────────────────
  Continue with correct scope.
```

**Key principle:** This is designed in — TOGAF explicitly expects architects to loop back when new information is discovered. The ADM is iterative by nature.

### 2.2 Architecture Development Cycle Iteration (Full Cycle Repetition)

**Definition:** Repeating the full ADM cycle (or significant portions) after completing an iteration.

**When it occurs:** After completing a full cycle, the outputs are implemented (Phases F–H), and then a new ADM cycle begins to address the next architecture horizon or update the architecture based on implementation experience.

```
FULL CYCLE ITERATION
=======================

  ADM Cycle 1                    ADM Cycle 2                    ADM Cycle 3
  (Transition Architecture 1)    (Transition Architecture 2)    (Target Architecture)
  ───────────────────────────    ───────────────────────────    ────────────────────
  Preliminary                    A → H (second cycle)           A → H (third cycle)
  ↓                              • Builds on Cycle 1            • Delivers final
  A → H (first cycle)            • Addresses next horizon         target state
  • Establishes first            • Adjusts based on             • Architecture
    Transition Architecture        implementation lessons          re-baselined
```

**Why full cycle repetition matters:**
- Architectures are too complex to fully define in a single cycle
- Implementation always reveals new insights and requirements
- Technology and business contexts change between cycles
- Each cycle produces a "Transition Architecture" that moves closer to the long-term Target Architecture

### 2.3 Architecture Level Iteration

**Definition:** Moving between different levels of architecture detail — from strategic/conceptual through to segment-level and solution-level — using the same ADM phases but at different granularity.

```
ARCHITECTURE LEVEL ITERATION
================================

  ┌──────────────────────────────────────────────────────────────┐
  │  STRATEGIC ARCHITECTURE                                      │
  │  (Enterprise-wide; 5–10 year horizon)                        │
  │  • High-level ABBs; broad capability requirements            │
  │  • Enterprise Architecture team; Architecture Board          │
  │  ADM phases: Abbreviated; strategic focus                    │
  └──────────────────────────────────┬───────────────────────────┘
                                     │ informs
                                     ▼
  ┌──────────────────────────────────────────────────────────────┐
  │  SEGMENT ARCHITECTURE                                        │
  │  (Business domain / capability; 2–3 year horizon)            │
  │  • Domain-level ABBs; detailed capability requirements       │
  │  • Domain Architects; domain governance                      │
  │  ADM phases: Full; domain-scoped                             │
  └──────────────────────────────────┬───────────────────────────┘
                                     │ informs
                                     ▼
  ┌──────────────────────────────────────────────────────────────┐
  │  CAPABILITY ARCHITECTURE / SOLUTION ARCHITECTURE             │
  │  (Project / system; 6–18 month horizon)                      │
  │  • ABB→SBB mapping; specific product selections             │
  │  • Solution Architects; project governance                   │
  │  ADM phases: Phase E–H focus; solution-scoped                │
  └──────────────────────────────────────────────────────────────┘
```

---

## 3. Architecture Partitioning — Full Specification

### 3.1 What Is Architecture Partitioning?

**Architecture Partitioning** is the technique of dividing the full enterprise architecture into discrete, manageable segments. Each partition:
- Has a defined scope (which business/technology domains it covers)
- Has a defined team responsible for its development
- Has its own governance process
- Is consistent with other partitions through shared standards and principles

```diagram
{
  "type": "layers",
  "title": "Architecture partitioning concept",
  "layers": [
    {
      "title": "Full enterprise scope",
      "side": "Too large for one team",
      "items": [
        "Business: 12 business units, 450 processes",
        "Data: 3,000+ data entities",
        "Applications: 340 applications",
        "Technology: 95 approved technology products"
      ]
    },
    {
      "row": [
        {
          "title": "Customer Domain Partition",
          "text": "Team: 3 architects",
          "items": [
            "Scope: customer-facing apps, CRM, portal"
          ]
        },
        {
          "title": "Finance Domain Partition",
          "text": "Team: 2 architects",
          "items": [
            "Scope: finance reporting, GL, payments"
          ]
        },
        {
          "title": "Operations Domain Partition",
          "text": "Team: 3 architects",
          "items": [
            "Scope: supply chain, logistics, fulfilment"
          ]
        }
      ]
    },
    {
      "title": "Governed by shared",
      "tone": "accent",
      "items": [
        "Architecture Principles",
        "Standards (SIB)",
        "Enterprise Architecture Vision",
        "Cross-domain integration standards"
      ]
    }
  ],
  "arrows": [
    "partitioned into",
    null
  ]
}
```

### 3.2 Why Partition?

TOGAF identifies four key drivers for partitioning:

| Driver | Explanation |
|--------|------------|
| **Size** | The enterprise architecture is too large for one team to develop and maintain |
| **Pace** | Different domains change at different speeds — customer-facing systems change faster than core finance |
| **Authority** | Different parts of the organisation have different governance authority and accountability |
| **Specialism** | Different architectural domains require different specialist knowledge |

### 3.3 Architecture Landscape Levels: Strategic, Segment, Capability

> **Accuracy correction.** The Standard defines **three** levels for organizing the Architecture Landscape: **Strategic, Segment and Capability Architecture**. Solution architecture is how projects apply the architecture, and is shown below as a fourth row for practical context only. In the exam, the answer to "what levels of the Architecture Landscape does TOGAF define?" is the three. The year ranges below are typical practice, not figures from the Standard.

The Standard describes architectures by characteristics that can be used to partition them: **subject matter (breadth)**, **viewpoint**, **level of detail (depth)**, **level of abstraction**, **accuracy** and **time**. When scoping an engagement (Preliminary Phase and Phase A), the four scope dimensions are **breadth, depth, time period and architecture domains**.

```
THREE LANDSCAPE LEVELS (+ solution level for context)
=====================================================

  1. STRATEGIC ARCHITECTURE
  ──────────────────────────
  Scope: Enterprise-wide
  Level: Most abstract/strategic
  Horizon: 5–10 years
  Team: Enterprise Architecture function
  ADM: Abbreviated, strategic pass
  Content: Enterprise capabilities, strategic change, high-level ABBs

  2. SEGMENT ARCHITECTURE
  ─────────────────────────
  Scope: Business domain or capability cluster
  Level: Intermediate
  Horizon: 2–3 years
  Team: Domain architects + business stakeholders
  ADM: Full ADM cycle for the segment
  Content: Domain capabilities, domain ABBs, domain integration

  3. CAPABILITY ARCHITECTURE
  ───────────────────────────
  Scope: Specific business capability or workstream
  Level: Detailed
  Horizon: 6–18 months
  Team: Capability architects + delivery leads
  ADM: Phases E–H focus
  Content: Capability design, ABB→SBB mapping, detailed standards

  (Context only, not a Landscape level) SOLUTION ARCHITECTURE
  ─────────────────────────────────────────────────────────────
  Scope: Specific project or system
  Level: Most detailed
  Horizon: Project duration (weeks to months)
  Team: Solution architects + project team
  ADM: Abbreviated; project-focused
  Content: System design, SBB selection, integration specs
```

---

## 4. Relationships Between Partitions — Integration and Consistency

Partitions must not become silos. TOGAF specifies how partitions relate to each other:

```
PARTITION RELATIONSHIPS — VERTICAL AND HORIZONTAL
===================================================

  VERTICAL ALIGNMENT (top-down direction):
  ─────────────────────────────────────────
  Strategic Architecture
         │
         │ defines context and constraints for
         ▼
  Segment Architecture
         │
         │ defines context and constraints for
         ▼
  Capability / Solution Architecture

  RULE: Lower-level partitions must be CONSISTENT WITH
  (not contradict) higher-level partition decisions.

  HORIZONTAL INTEGRATION (cross-partition):
  ──────────────────────────────────────────
  Customer Domain      Finance Domain      Operations Domain
  Partition       ←──► Partition      ←──► Partition
       │               │                   │
       └───────────────┴───────────────────┘
              Shared integration standards:
              • API standards (OpenAPI 3.0)
              • Data exchange formats (JSON, Avro)
              • Event architecture (CloudEvents 1.0)
              • Security standards (OAuth 2.0, OIDC)

  RULE: Partitions must share cross-domain integration
  standards defined at the Strategic level.
```

**The Integration Catalogue:** A key cross-partition artefact that documents all integration points between partitions, ensuring architects in different partitions design consistent integration interfaces.

---

## 5. Iteration in Practice — The Three-Horizon Model

TOGAF's iteration concepts map to the "Three-Horizon" strategic planning model:

```
THREE-HORIZON MODEL WITH ADM CYCLES
======================================

  HORIZON 3: FUTURES (5–10 years)
  ──────────────────────────────────
  ADM Strategic Pass:
  • Architecture Vision (Phase A) — high level
  • Enterprise capability targets identified
  • Strategic ABBs defined
  • No detailed architecture design yet

  HORIZON 2: CAPABILITIES (2–3 years)
  ──────────────────────────────────────
  ADM Segment Architecture:
  • Full ADM cycle per segment
  • Transition Architectures defined
  • Segment ABBs → SBB selections
  • Migration planning (Phase F)

  HORIZON 1: DELIVERY (6–18 months)
  ─────────────────────────────────────
  ADM Capability / Solution Architecture:
  • Solution Architecture per project
  • SBBs selected and specified
  • Implementation and deployment
  • Architecture governance (Phase G)

  CYCLE: As H1 completes and H2 progresses, H3 is updated
  with new strategic insights → continuous ADM iteration
```

---

## 6. The Architecture Landscape — How Partitions Are Stored

The **Architecture Landscape** in the Architecture Repository stores all partitions in a structured, navigable way:

```
ARCHITECTURE LANDSCAPE — PARTITION STORAGE
============================================

  Architecture Repository
  │
  └── Architecture Landscape
      ├── Foundation Architecture (TRM + III-RM)
      │   └── Applies to ALL partitions (universal)
      │
      ├── Strategic Architecture
      │   ├── Enterprise Architecture Vision
      │   ├── Enterprise Principles
      │   └── Target Enterprise Architecture (high-level)
      │
      ├── Segment Architectures
      │   ├── Customer Domain Segment Architecture
      │   │   ├── Business Architecture (Customer)
      │   │   ├── Data Architecture (Customer)
      │   │   ├── Application Architecture (Customer)
      │   │   └── Technology Architecture (Customer)
      │   ├── Finance Domain Segment Architecture
      │   └── Operations Domain Segment Architecture
      │
      └── Capability/Solution Architectures
          ├── Digital Channel Programme Architecture
          ├── Cloud Migration Architecture
          └── Data Platform Architecture
```

---

## 7. Governance Across Partitions

Each partition level has appropriate governance:

| Partition Level | Governance Body | Governance Focus |
|----------------|-----------------|-----------------|
| **Strategic** | Architecture Board (full) | Enterprise-wide decisions; Architecture Principles; cross-domain standards |
| **Segment** | Domain Architecture Board | Domain decisions; domain standards; cross-capability integration |
| **Capability** | Capability Review Group | Capability design decisions; SBB selections |
| **Solution** | Solution Architecture Review | Project-level compliance; SBB verification; integration conformance |

```
ARCHITECTURE GOVERNANCE ESCALATION MODEL
==========================================

  Solution Level Issue
  (e.g., SBB not in SIB)
          │
          │ if cannot resolve at solution level
          ▼
  Capability Review Group
  (domain architects; domain standards)
          │
          │ if impacts multiple domains or violates segment architecture
          ▼
  Segment Domain Architecture Board
  (domain architects + business leads)
          │
          │ if impacts enterprise architecture or Architecture Principles
          ▼
  Architecture Board (Enterprise Level)
  (Chief Architect + senior stakeholders)
  Issues: Dispensation, Architecture Principle change, or rejects proposal
```

---

## 8. Iteration and Partitioning in Large Programmes

In large transformation programmes, iteration and partitioning work together:

```diagram
{
  "type": "columns",
  "title": "Large programme — iteration and partitioning combined",
  "columns": [
    {
      "title": "Year 1: Strategic Architecture",
      "text": "1st full ADM cycle",
      "tone": "accent",
      "items": [
        "Preliminary Phase — Architecture Capability; governance established",
        "Phase A — Enterprise Vision; high-level ABBs",
        "Phases B–D — Enterprise ABBs per domain (high-level)",
        "Phase E — Transition Architecture 1; programme structure defined"
      ]
    },
    {
      "title": "Year 2: Segment Architectures",
      "text": "Parallel ADM cycles",
      "tone": "pass",
      "items": [
        "Customer Segment — Phases A–D complete; E–H underway",
        "Finance Segment — Phases A–D underway",
        "Operations Segment — Phases A–B complete",
        "All segments governed by: Strategic Principles, cross-domain standards, Enterprise Architecture Board"
      ]
    },
    {
      "title": "Year 3: Solution Architectures",
      "text": "ADM abbreviated",
      "tone": "flag",
      "items": [
        "Project A (CRM) — solution architecture; SBB selection; implementation",
        "Project B (Data) — solution architecture; SBB selection; implementation"
      ]
    }
  ]
}
```

---

## 9. Iteration Patterns in Agile and DevOps Contexts

Modern enterprises use Agile and DevOps delivery. TOGAF 10 explicitly acknowledges how iteration and partitioning apply in Agile contexts:

```
TOGAF ADM AND AGILE DELIVERY
================================

  ENTERPRISE ARCHITECTURE LAYER          AGILE DELIVERY LAYER
  (slower cycle; strategic)              (faster cycle; tactical)
  ─────────────────────────────          ─────────────────────────────
  ADM Full Cycle (months)                Agile Sprint (2 weeks)
  • Architecture Vision defined          • Feature developed
  • Segment Architecture developed       • Architecture compliance checked
  • Target Architecture established      • ABBs/SBBs applied from EA

  INTERACTION MODEL:
  ─────────────────
  1. Architecture Vision sets guardrails for all Agile teams
  2. Architecture Principles define what teams can and cannot do
  3. SIB defines which technologies teams can use (no new SBBs without EA approval)
  4. Architecture Compliance Review at key milestones (not every sprint)
  5. Agile retrospectives feed learning BACK into Architecture Repository
     (Architecture evolves based on delivery experience → ADM iteration)

  ARCHITECTURE RUNWAY CONCEPT:
  ────────────────────────────
  Architecture stays "ahead" of delivery:
  • Enterprise ABBs defined (minimum 1 cycle ahead of delivery)
  • SBBs selected and SIB-approved (before delivery teams need them)
  • Integration standards published (before cross-team integration begins)
```

---

## 10. Real-World Examples Across Four Industries

### 10.1 Financial Services (Global Bank — Multi-Domain Architecture Programme)

**Context:** Major bank running a £500M multi-year digital transformation across Retail, Wealth, and Corporate banking.

**Partitioning Strategy:**

```
BANK ARCHITECTURE PARTITIONING
================================

  Strategic Architecture (Chief Architect)
  ├── Enterprise Digital Vision (5 years)
  ├── Enterprise Data Strategy (ABBs for data platform)
  └── Enterprise Technology Standards (SIB)

  Segment Architectures (Domain Teams):
  ├── Retail Banking (4 architects)
  │   ├── Customer Digital Channel
  │   ├── Current Account Platform
  │   └── Mortgage Origination
  ├── Wealth Management (2 architects)
  │   ├── Investment Platform
  │   └── Advisory Services Platform
  └── Corporate Banking (3 architects)
      ├── Trade Finance Platform
      └── Cash Management

  Solution Architectures (Solution Architects embedded in projects):
  ├── Mobile Banking App v3 (Retail → Customer Digital)
  ├── Robo-Advisory Platform (Wealth → Investment Platform)
  └── Trade Finance Blockchain Pilot (Corporate → Trade Finance)
```

**Iteration used:** Retail Banking Segment Architecture completed 3 full ADM cycles in 2 years as initial Customer Digital assumptions proved incorrect (target market segment changed; mobile-first assumption challenged by data showing 60% tablet usage).

### 10.2 Healthcare (NHS — National Digital Infrastructure Programme)

**Context:** Multi-year NHS national digital programme affecting 215 NHS Trusts.

**Partitioning by geography and domain:**

| Partition | Scope | Team | ADM Cycle |
|-----------|-------|------|-----------|
| National Infrastructure | NHS-wide shared services (NHS Spine, Spine2) | NHS England EA team | Strategic Architecture |
| Regional Infrastructure | Regional network, shared compute | Regional CIO teams | Segment Architecture |
| Trust Clinical Systems | EHR, PAS per Trust | Trust CDIO teams | Capability Architecture |
| Clinical Programme | Specific clinical pathway digitisation | Programme architects | Solution Architecture |

**Iteration challenge:** National Infrastructure Architecture iterated 4 times as NHS Spine performance characteristics were discovered to be different from documented specifications. Each iteration updated the national ABBs and cascaded changes to regional and trust-level architectures.

### 10.3 Government (UK Cabinet Office — Government Digital Platform)

**Context:** GOV.UK platform serving 60+ government departments.

**GDS Architecture Partitioning:**

| Partition | Owner | Scope |
|-----------|-------|-------|
| GOV.UK Platform Architecture | GDS Chief Architect | Shared platform components (GOV.UK Notify, GOV.UK Pay, GOV.UK Forms) |
| Department Architectures | Department CDOs | Department-specific applications using GOV.UK platform |
| Cross-Government Standards | GDS Standards Team | Technology Standards; API standards; Security standards |
| Citizen Identity Architecture | GDS + CDDO | GOV.UK One Login; national identity infrastructure |

**ADM iteration:** Government Digital Platform has completed 3 full ADM cycles since 2013, with each cycle incorporating lessons from the previous cycle (Alpha, Beta, Live iterations) — exactly as Agile-aligned ADM recommends.

### 10.4 Retail (Global E-Commerce — Microservices Architecture)

**Context:** Large retailer with 180+ microservices; architecture team of 15.

**Partitioning by capability domain:**

| Domain Partition | Services | Architecture Team |
|-----------------|---------|------------------|
| Customer Experience | Product search, recommendations, reviews, personalisation | 3 platform architects |
| Order Fulfilment | Order management, warehouse, shipping, returns | 3 platform architects |
| Commerce Platform | Catalogue, pricing, promotions, payments | 3 platform architects |
| Data Platform | Data warehouse, analytics, ML platform, data products | 3 data architects |
| Infrastructure | Kubernetes, security, observability, CI/CD | 3 infrastructure architects |

**Iteration in Agile context:** Each domain partition runs 6-week architecture sprints aligned with delivery team 2-week sprints (3:1 ratio — architecture stays 1 sprint ahead of delivery). This is the "architecture runway" concept — architecture is always ahead enough that delivery teams never wait for architecture decisions.

---

## 11. Common Mistakes and Examiner Traps

| # | Mistake | Correct Understanding |
|---|---------|----------------------|
| 1 | Thinking iteration in ADM means the process is broken or incomplete | Iteration is **designed into the ADM** — it is the expected way to handle evolving requirements and new information |
| 2 | Confusing Architecture Partitioning with architecture decomposition | Partitioning = dividing GOVERNANCE of architecture across teams; Decomposition = breaking architecture into finer detail within a single scope |
| 3 | Believing all ADM phases must complete before the next begins | TOGAF explicitly supports iteration between phases; phases can and should be revisited as understanding develops |
| 4 | Thinking partitions are independent silos | Partitions are governed independently but must be CONSISTENT with shared principles, standards, and the strategic architecture |
| 5 | Confusing Segment Architecture with Solution Architecture | Segment = business domain or capability cluster (2–3 year horizon); Solution = specific project or system (weeks to months) |
| 6 | Believing Strategic Architecture is more detailed than Segment | The opposite: Strategic is LESS detailed (high-level, long-horizon); Segment is MORE detailed (domain-specific, shorter horizon) |
| 7 | Thinking only large enterprises need partitioning | Any organisation with more than one architecture team or multiple simultaneous architecture efforts benefits from formal partitioning |
| 8 | Confusing full ADM cycle iteration with phase-level iteration | Full cycle = complete new ADM pass after implementation; Phase-level = revisiting an earlier phase during a single cycle |
| 9 | Believing partitions can independently contradict Architecture Principles | Architecture Principles apply across ALL partitions — they are the non-negotiable constraints that keep partitions consistent |
| 10 | Thinking iteration is the same as Agile sprints | ADM iteration operates at architecture level (weeks to months per iteration); Agile sprints operate at delivery level (1–4 weeks). They are complementary but different |

---

## 12. Frequently Confused Concepts

| Concept A | Concept B | Key Distinction |
|-----------|-----------|-----------------|
| **ADM Iteration** | **ADM Cycle** | Iteration = revisiting phases within or across cycles; Cycle = one complete pass through all ADM phases (Preliminary to H) |
| **Architecture Partitioning** | **Architecture Decomposition** | Partitioning = dividing governance and team ownership; Decomposition = increasing detail level within a scope |
| **Strategic Architecture** | **Segment Architecture** | Strategic = enterprise-wide, 5–10 year, least detail; Segment = domain-specific, 2–3 year, more detail |
| **Segment Architecture** | **Solution Architecture** | Segment = business domain (capability cluster); Solution = specific project or system implementation |
| **Architecture Landscape** | **Architecture Partitioning** | Landscape = the storage structure in the Architecture Repository for all partition outputs; Partitioning = the governance and team-ownership concept |
| **Between-phase iteration** | **Full cycle iteration** | Between-phase = revisiting Phase A while in Phase B (single cycle); Full cycle = starting a new complete ADM cycle after completing the previous one |

---

## 13. Foundation Exam Questions and Model Answers

**Q1. What is the difference between ADM Iteration and Architecture Partitioning?**
A: **ADM Iteration** is the deliberate repetition of ADM phases or cycles as understanding develops — it operates in the time dimension (repeating phases/cycles over time). **Architecture Partitioning** divides the enterprise architecture into manageable segments with different teams and governance — it operates in the scope dimension (dividing work across teams simultaneously).

**Q2. What are the four iteration cycles defined in the TOGAF Standard?**
A: (1) **Architecture Capability iteration** — Preliminary and Phase A, creating or adjusting the architecture capability; (2) **Architecture Development iterations** — Phases B, C and D, developing architecture content; (3) **Transition Planning iterations** — Phases E and F, building the roadmap and migration plan; (4) **Architecture Governance iterations** — Phases G and H, governing implementation and change. Iteration can happen within a cycle and across cycles.

**Q3. What levels does TOGAF use to organize the Architecture Landscape?**
A: Three: (1) **Strategic Architecture** — the whole enterprise, long-term, least detail; (2) **Segment Architecture** — one business area or programme, more detail; (3) **Capability Architecture** — the architecture for delivering a particular capability increment, most detail. Solution architecture is not one of the Landscape levels.

**Q4. Why is iteration described as "designed in" rather than a sign of failure?**
A: TOGAF explicitly designs iteration into the ADM because enterprise architecture is too complex to define fully in a single pass. Requirements evolve, implementation reveals new insights, and technology changes. Iteration allows the architecture to remain relevant and accurate as these changes occur. The ADM circle diagram itself represents the cyclic, iterative nature of the method.

**Q5. What must be shared across all partitions to maintain consistency?**
A: All partitions must share: **Architecture Principles** (the non-negotiable enterprise rules), **Technology Standards** (from the Standards Information Base), **Cross-domain integration standards** (API standards, data exchange formats), and the **Strategic Architecture** vision and target state. These shared elements keep independently governed partitions consistent with each other.

**Q6. What is the difference between Segment Architecture and Solution Architecture?**
A: **Segment Architecture** covers a business domain or capability cluster over a 2–3 year horizon, typically developed by domain architects. **Solution Architecture** covers a specific project or system over the project duration (weeks to months), developed by solution architects embedded in delivery teams. Solution Architecture decisions must be consistent with the relevant Segment Architecture.

**Q7. How does architecture partitioning relate to the Architecture Repository?**
A: The **Architecture Landscape** component of the Architecture Repository stores the outputs of each partition at the appropriate level: Foundation Architecture (TRM/III-RM), Strategic Architecture, Segment Architectures, and Capability/Solution Architectures. The repository provides the mechanism for different partition teams to access and stay consistent with each other's work.

**Q8. What governance structure supports Architecture Partitioning?**
A: Each partition level has its own governance: Architecture Board for strategic decisions, Domain Architecture Boards for segment decisions, Capability Review Groups for capability-level decisions, and Solution Architecture Reviews for project-level compliance. Governance escalates upward when issues exceed a partition's authority.

**Q9. How does TOGAF ADM iteration relate to Agile delivery?**
A: ADM iteration operates at the architecture level (weeks to months per cycle), while Agile sprints operate at the delivery level (1–4 weeks). They are complementary: the Architecture maintains a "runway" ahead of delivery — ABBs are defined and SBBs selected before delivery teams need them. Delivery insights feed back into the Architecture Repository, triggering the next ADM iteration cycle. TOGAF 10 explicitly supports this Agile-compatible iteration model.

**Q10. What is the Architecture Landscape and how does it support partitioning?**
A: The **Architecture Landscape** is the component of the Architecture Repository that stores all architecture outputs organised by level of abstraction: Foundation Architecture (most generic), Strategic Architecture, Segment Architectures, and Organisation-Specific (most specific). It provides the storage and navigation structure that allows different partition teams to access each other's work and understand where their partition fits in the overall enterprise architecture.

---

## 14. Practitioner Scenarios

### Scenario 1: Designing an Architecture Partitioning Strategy for a Multi-National

**Background:** A global manufacturing company (UK HQ; operations in 24 countries) is undertaking a multi-year ERP consolidation and digital transformation. The Architecture team has 18 architects across 4 regions. The Chief Architect must design an Architecture Partitioning strategy.

**Task:** Design the Architecture Partitioning strategy, including partition definitions, team assignments, and governance.

**Model Answer:**

**Step 1 — Define partition boundaries.**
Partitioning criteria: business domain (ERP modules), geography (where architectural authority differs), and pace (different transformation timelines per region).

**Partitioning Structure:**

```
Strategic Architecture (Global)
├── Global Technology Standards (SIB - 24 countries)
├── Global Data Architecture Strategy
├── Global Security Architecture
└── Global Integration Standards

Segment Architectures (by ERP domain):
├── Finance Segment (SAP FI/CO) — 3 global architects
├── Supply Chain Segment (SAP MM/SD/WM) — 3 global architects
├── Manufacturing Segment (SAP PP/PM/QM) — 2 global architects
└── HR Segment (SAP SuccessFactors) — 2 global architects

Capability Architectures (by region):
├── UK/Europe Region — 3 architects (primary deployment region)
├── Americas Region — 2 architects
├── APAC Region — 2 architects
└── Middle East/Africa Region — 1 architect

Solution Architectures (by project):
└── Project teams with embedded Solution Architects
    (drawn from regional architecture pools)
```

**Step 2 — Define governance structure.**

| Level | Governance Body | Frequency | Authority |
|-------|----------------|-----------|-----------|
| Strategic | Global Architecture Board | Monthly | Enterprise standards; dispensations for global decisions |
| Segment | Domain Architecture Review | Bi-weekly | Domain decisions; cross-domain integration |
| Regional | Regional Architecture Forum | Weekly | Regional adaptation; local compliance |
| Solution | Solution Review | Ad hoc | Project compliance; SBB verification |

**Step 3 — Define integration points between partitions.**
Cross-partition Integration Catalogue maintained by Enterprise Architecture team:
- Finance → Supply Chain: Invoice matching interface (SAP standard IDoc format)
- Supply Chain → Manufacturing: Production order interface (SAP standard)
- All domains → HR: Headcount and cost centre master data (SAP MDG)

**Step 4 — Define iteration cadence.**
- Global Strategic Architecture: Annual review; full ADM cycle every 3 years
- Segment Architectures: 6-month ADM cycles; updated as SAP releases new versions
- Regional Architectures: 3-month cycles; aligned with regional deployment schedules
- Solution Architectures: Project-duration (typically 3–18 months)

**Risk managed:** Without partitioning, 18 architects trying to cover 24 countries and 4 ERP domains would create a governance bottleneck. Partitioning distributes authority while maintaining coherence through shared global standards.

---

### Scenario 2: Managing Iteration in a Rapidly Changing Environment

**Background:** A fintech startup has grown from 50 to 500 employees in 18 months. The initial Architecture Vision assumed 50,000 customer accounts; actual growth has reached 2M accounts, requiring significant architectural revision. The Architecture team (3 architects) must manage the ADM iteration triggered by this growth.

**Task:** Describe how to manage ADM iteration in response to this dramatic scale change.

**Model Answer:**

**Step 1 — Trigger formal ADM between-phase iteration.**
The scale change (50K → 2M accounts) represents a fundamental change to the Architecture Vision assumptions. This triggers between-phase iteration: return to Phase A to update the Architecture Vision before continuing other phases.

**Updated Architecture Vision must address:**
- Data volume: 40x more customer data than planned → Data Architecture assumptions invalid
- Transaction throughput: 30x more transactions → Performance assumptions invalid
- Compliance: 2M customers triggers PSD2 and FCA's stronger customer authentication requirements → new compliance ABBs needed
- Cost model: Infrastructure costs 35x over budget → Technology Architecture must be redesigned for cost efficiency

**Step 2 — Identify which architectural decisions must be revisited.**

| Domain | Original Decision | Scale Impact | Required Change |
|--------|------------------|--------------|-----------------|
| Data | PostgreSQL single instance | 2M accounts; 50TB data | Migrate to distributed PostgreSQL + read replicas |
| Application | Monolithic API | 10,000 req/sec at 2M accounts | Decompose into microservices (async patterns) |
| Technology | Single availability zone | 2M customers require 99.99% SLA | Multi-AZ + CDN + global load balancing |
| Security | Basic rate limiting | 2M accounts = PSD2 SCA required | Implement FIDO2 + advanced fraud detection |

**Step 3 — Conduct targeted ADM phases (not full restart).**
- Phase A: Update Architecture Vision (2 weeks — fast; reuse existing vision structure)
- Phase C: Revise Data + Application Architecture (6 weeks — most impacted)
- Phase D: Revise Technology Architecture (4 weeks)
- Phase E–F: New migration plan for scale-out (4 weeks)
- Total: 16 weeks to complete iteration — much faster than starting from scratch

**Step 4 — Apply lessons to ADM iteration management.**
Establish **Architecture Horizon Monitoring** — quarterly review of scale assumptions against actual growth:
- If accounts grow 25% faster than forecast → trigger Phase C iteration review
- If transaction volume exceeds 150% of Architecture Vision forecast → trigger Phase D review
- If new regulatory requirement → trigger Phase A + affected domain phases

**Lesson:** This scenario demonstrates that ADM iteration is not reactive failure management — it is proactive architecture evolution. The 3-architect team manages this efficiently by identifying the minimum phases requiring revision, rather than restarting the entire ADM cycle from scratch.

---

## 15. Revision Sheet

```
╔══════════════════════════════════════════════════════════════════════════════╗
║       ADM ITERATION AND ARCHITECTURE PARTITIONING — RAPID REVISION         ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  ADM ITERATION: Deliberate repetition — DESIGNED IN, not a failure sign     ║
║                                                                              ║
║  4 ITERATION CYCLES (the Standard's list):                                  ║
║  1. Architecture Capability   — Preliminary + A                             ║
║  2. Architecture Development  — B + C + D                                   ║
║  3. Transition Planning       — E + F                                       ║
║  4. Architecture Governance   — G + H                                       ║
║  Baseline-first or target-first: architect's choice, neither mandatory      ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ARCHITECTURE PARTITIONING: Divide enterprise architecture into             ║
║  manageable segments with separate teams and governance.                     ║
║                                                                              ║
║  3 LANDSCAPE LEVELS:                                                         ║
║  1. Strategic Architecture   — whole enterprise, long term, least detail    ║
║  2. Segment Architecture     — one business area, medium detail             ║
║  3. Capability Architecture  — one capability increment, most detail        ║
║  (Solution architecture = project level, NOT a Landscape level)             ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  PARTITION CONSISTENCY: Partitions are NOT silos.                            ║
║  All partitions share: Architecture Principles, SIB (technology standards), ║
║  cross-domain integration standards, strategic architecture vision.          ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  GOVERNANCE PER LEVEL:                                                       ║
║  Strategic → Architecture Board                                              ║
║  Segment → Domain Architecture Board                                         ║
║  Capability → Capability Review Group                                        ║
║  Solution → Solution Architecture Review                                     ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  AGILE CONTEXT: Architecture stays ahead on "runway" — ABBs/SBBs defined   ║
║  before delivery teams need them; delivery insights feed ADM iteration.      ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  EXAM TRAPS:                                                                 ║
║  ✗ Iteration = process failure → WRONG (it is designed in)                  ║
║  ✗ Partitions are independent silos → WRONG (share principles and standards)║
║  ✗ Strategic = most detailed → WRONG (Strategic is LEAST detailed)           ║
║  ✗ Solution Architecture = Segment Architecture → WRONG (different scope)   ║
║  ✗ All phases must complete before revisiting → WRONG (between-phase OK)    ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

---

> **Official TOGAF Reference:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap05.html
> **TOGAF Standard Overview:** https://www.opengroup.org/togaf
> **ADM Practitioners Guide:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/
> *TOGAF® is a registered trademark of The Open Group.*

---

## 16. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **ADM Iteration** | Repeating phases or groups of phases to progressively elaborate architecture, at increasing levels of depth or across increasing scope | NOT rework and NOT failure — iteration is the ADM's intended operating mode |
| **Iteration to develop a baseline first** | Approach where the Baseline Architecture is established before target design | NOT mandatory — target-first is legitimate where the baseline is irrelevant or unknowable |
| **Architecture Partitioning** | Dividing the enterprise's architecture into distinct, manageable pieces to reduce complexity and enable parallel work | NOT organizational restructuring — it partitions the *architecture*, not the business |
| **Strategic Architecture** | Broad, long-term, enterprise-wide architecture providing direction and context | NOT detailed — it deliberately trades depth for breadth |
| **Segment Architecture** | Detailed architecture for a specific business area, within the strategic context | NOT enterprise-wide, and NOT a single project's design |
| **Capability Architecture** | Detailed architecture for a particular capability increment being delivered | NOT the same as a Business Capability — this is the *architecture for delivering* one |
| **Partitioning criteria** | Subject matter, viewpoint, level of detail, time horizon, and organizational scope | NOT arbitrary — partitions must be governable |
| **Governance per partition** | Each partition has its own governance and ownership, nested within enterprise governance | NOT independent — partitions must remain consistent with the strategic level |

---

## 17. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Iteration and Partitioning |
|--------|---------------------------------------------|
| **ADM** | Determines *how* the ADM is actually run — which phases repeat, in what order, at what depth, and over which partition |
| **Architecture Content Framework** | Each partition produces its own deliverables at its own level of detail |
| **Content Metamodel** | Partitioning determines which metamodel extensions are needed where — strategic work needs less detail than capability work |
| **Enterprise Continuum** | Partitions map onto Continuum levels — strategic work reuses generic assets, capability work becomes organization-specific |
| **Architecture Repository** | The **Architecture Landscape's three levels (Strategic, Segment, Capability)** are the direct expression of partitioning |
| **Architecture Governance** | Each partition needs a governance owner; the Architecture Board maintains coherence across them |
| **Capability-Based Planning** | Capability Architectures exist precisely to deliver capability increments — the two concepts are designed to interlock |

---

## 18. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | The three Architecture Landscape levels; that the ADM is iterative | How to structure architecture work in a large or federated organization |
| **Typical stem** | "Which level of the Architecture Landscape provides broad, long-term enterprise direction?" | "A group has five divisions with different regulators and delivery speeds. How should architecture work be organised?" |
| **Correct-answer signal** | Strategic / Segment / Capability, wide to narrow | **Partition** by division or segment with nested governance, keeping a strategic layer for coherence |
| **Distractor style** | Confusing Landscape levels with Continuum levels | Options imposing one uniform architecture on all divisions, or letting each division architect independently with no strategic layer |

**Flag:** This is the most Practitioner-weighted topic in the syllabus — Foundation barely tests it beyond naming the levels. Practitioner scenarios about **large, federated, or multi-speed organizations** are almost always partitioning questions, and the best answer preserves both **local autonomy** and **enterprise coherence**.

---

## 19. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Landscape levels vs Continuum levels | Landscape = **granularity** (Strategic/Segment/Capability); Continuum = **generality** (Foundation→Org-Specific) |
| Iteration vs rework | Iteration is **planned elaboration**; rework is unplanned correction |
| Partitioning vs reorganisation | Partitioning divides **architecture**, not the business |
| Capability Architecture vs Business Capability | Capability Architecture = **architecture for delivering an increment**; Business Capability = **what the business can do** |
| Segment vs Strategic | Segment = **one business area in detail**; Strategic = **whole enterprise, low detail** |
| Federated autonomy | Divisions may architect locally **within** a strategic frame — never in isolation |
| One ADM cycle per enterprise | Multiple cycles run **concurrently** across partitions at different levels |
| Depth uniformity | Different partitions legitimately sit at **different levels of detail** |

---

## 20. 30-Second Memory Aid

**Landscape levels — "Wide, Middle, Narrow":**
> **Strategic** (whole enterprise, long horizon) → **Segment** (one business area) → **Capability** (one increment)

**Partitioning test question — "Can this piece be owned, governed, and changed on its own?"** If not, it is not a valid partition.

```
+======================================================================+
| ADM ITERATION AND PARTITIONING - ONE BOX                             |
+======================================================================+
| ARCHITECTURE LANDSCAPE - THREE LEVELS (granularity)                  |
|                                                                      |
|   STRATEGIC    | whole enterprise | long term  | low detail          |
|       |                                                              |
|   SEGMENT      | one business area| mid term   | medium detail       |
|       |                                                              |
|   CAPABILITY   | one increment    | short term | high detail         |
+======================================================================+
| ITERATION: phases repeat to deepen or widen - by design, not failure |
| PARTITION BY: subject - viewpoint - detail - time - org scope        |
| EACH PARTITION: has an OWNER and its own GOVERNANCE, nested in       |
|                 enterprise governance                                |
+======================================================================+
| x Landscape levels != Enterprise Continuum levels                    |
| x Federated != independent - keep a strategic layer for coherence    |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm-practitioners/
