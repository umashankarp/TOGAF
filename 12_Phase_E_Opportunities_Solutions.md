# 12 — Phase E: Opportunities and Solutions

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `11_Phase_E_Opportunities_Solutions.md` + `Session_09_Phase_E_Opportunities_Solutions.md`

---

## 1. Definition

**Phase E (Opportunities and Solutions)** is the **bridge from architecture design to implementation
planning**. It takes the gap analysis results from Phases B, C, and D and identifies the actual
work packages, transition architectures, and solution building blocks needed to move from baseline
to target.

It answers: *"Now that we know what must change — how do we package and sequence that change into
deliverable work?"*

> **Phase E plans the architecture** (what Transition Architectures exist, in what order);
> **Phase F plans the implementation** (resources, costs, timelines). The **Architecture Roadmap
> is first produced in Phase E — not Phase F.**

---

## 2. Purpose

1. **Identify work packages** — discrete, deliverable chunks of change.
2. **Assess build / buy / reuse** for each capability gap.
3. **Identify Solution Building Blocks (SBBs)** — the first time specific products are named.
4. **Develop Transition Architectures** — coherent intermediate states.
5. **Create the initial Architecture Roadmap** — the sequence of work packages.

---

## 3. Key Activities

```
1. Assess implementation factors (constraints, risks, opportunities)
2. Consolidate all gap analyses from Phases B, C, D into one view
3. Evaluate build / buy / reuse options for each gap
4. Identify work packages (scope, dependencies, rough cost/timeline)
5. Identify Transition Architectures (year 1, year 2, year 3 states)
6. Develop the initial Architecture Roadmap (sequence by dependency + priority)
7. Produce the Implementation and Migration Strategy
```

---

## 4. Inputs and Outputs

| Inputs | Outputs |
|--------|---------|
| Architecture Vision (A) | **Architecture Roadmap (initial)** |
| ADD (B+C+D) + Gap Analyses | **Work Package List** |
| Architecture Requirements Spec | **Transition Architecture(s)** |
| Solutions Continuum (existing SBBs, vendors) | **Implementation and Migration Strategy** |
| Draft Architecture Roadmap | Updated ADD (solution options); Capability Assessment |

---

## 5. Core Concepts

### Work Packages
A discrete, deliverable unit of change with defined scope, dependencies, and rough estimate.
Traces back to one or more gap-analysis items. Keep each deliverable in ~3–6 months.

```
WP-01 Digital Identity Foundation  | depends: none  | 6 mo / £2M | enables WP-02,03,05
WP-02 Digital Account Opening      | depends: WP-01 | 4 mo / £1.5M
WP-03 Open Banking API Layer       | depends: WP-01 | 5 mo / £1.8M
```

### Transition Architectures
A **coherent, deployable intermediate state** between baseline and target — a real, operational
stop on the journey, not a half-finished system.

```
BASELINE (today)        TRANSITION 1 (yr1)       TARGET (yr3)
Legacy mainframe    ->  Mainframe + API      ->  Cloud-native core
Manual onboarding       Digital onboarding       Fully automated
No mobile app           Mobile app (basic)       AI-personalized
```

### ABB → SBB Translation (happens in Phase E)
Throughout B–D the architecture used **ABBs** (what a capability does). In Phase E each ABB is
assessed for sourcing and assigned an **SBB** (a specific product).

```
ABB (what)                 -->  SBB (which product)
Authentication Service     -->  Microsoft Entra ID
API Gateway                -->  Azure API Management
Event Streaming Platform   -->  Azure Event Hubs / Confluent Kafka
Core Banking Platform      -->  Thought Machine Vault
```

### Build / Buy / Reuse

| Option | When Appropriate |
|--------|-----------------|
| **Reuse existing** | Existing SBB in the Solutions Continuum fits (reuse before reinvent) |
| **Buy COTS** | Commercial product exists; cheaper than build |
| **Buy SaaS** | Cloud service available; operational burden offloaded |
| **Build custom** | No market fit; competitive differentiator; unique needs |
| **Open Source + customize** | Suitable OSS with acceptable customization cost |

### Consolidated Gaps, Solutions and Dependencies (key artifact)

```
CAPABILITY GAP        | PHASE | SOLUTION OPTION      | DEPENDENCY
Digital Identity      |   B   | Buy: Azure AD B2C    | None
API Gateway           |   C   | Buy: Azure APIM      | WP-01
Core Banking Replace  |   C   | Buy: Thought Machine | WP-01, WP-03
Zero Trust Network    |   D   | Buy: ZScaler + Entra | WP-01
```

---

## 6. Key Artifacts

| Type | Artifact |
|------|----------|
| **Catalog** | Solution Architecture Document (SBBs); Work Package List |
| **Matrix** | Consolidated Gaps, Solutions and Dependencies; Implementation Factor Assessment & Deduction |
| **Diagram** | Architecture Roadmap (timeline); Transition Architecture diagrams |

---

## 7. Real-World Examples

- **Banking:** mainframe → API wrapper → parallel cloud run → cloud-only; SBB = Thought Machine
  Vault (buy); WPs = API wrapper, migration tooling, parallel run, cutover.
- **Healthcare (NHS EPR):** 34 legacy apps → single EPR co-running → 20 decommissioned → all on
  EPR; SBB = Epic (buy); site-by-site rollout.
- **Retail:** OMS = buy (Salesforce), PIM = OSS+customize (Akeneo), real-time inventory = build,
  identity = buy (Auth0).
- **Government:** sequence WPs by citizen impact; shared identity platform (WP-04) identified as
  dependency → repriorized to first.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Selecting products in Phases B–D | SBBs are named in Phase E, not before |
| Work packages too large | Deliverable in 3–6 months each |
| No transition architectures | Always define intermediate states for multi-year change |
| Not consolidating all gaps | Pull all B/C/D gaps into one view |
| Roadmap with no dependencies | Map dependencies before sequencing |
| Over-specifying SBBs | SBBs define solution; procurement defines contract |

---

## 9. Frequently Confused Concepts

1. **Architecture Roadmap vs project plan** — what changes when vs how one WP is delivered.
2. **Phase E vs Phase F** — architecture plan vs implementation plan.
3. **ABB vs SBB** — abstract capability vs specific product (translation happens here).
4. **Transition Architecture vs Target** — coherent interim state vs final destination.
5. **Work package vs architecture increment** — the unit of change vs a delivery that moves between
   transition states.

---

## 10. Foundation Exam Questions

**Q1.** Phase E primarily produces:
- A) Detailed capability map  B) **The initial Architecture Roadmap and work packages** ✓  C) Technology designs  D) Data governance policies

**Q2.** A Transition Architecture is:
- A) A legacy retirement plan
- B) An integration diagram
- C) **A coherent, deployable intermediate state between baseline and target** ✓
- D) A risk register

**Q3.** In Phase E, ABBs are:
- A) Retired  B) **Mapped to specific Solution Building Blocks (SBBs)** ✓  C) Converted to data entities  D) Sent to the Board

**Q4.** Build/buy/reuse refers to:
- A) PM methodology choice
- B) Internal vs external architects
- C) **The sourcing strategy for each Solution Building Block** ✓
- D) Governance framework selection

**Q5.** Which phase produces the first Architecture Roadmap?
- A) Phase D  B) **Phase E** ✓  C) Phase F  D) Phase G

**Q6.** After Phase E, the architect proceeds to:
- A) Phase D  B) Phase G  C) Phase A  D) **Phase F** ✓

---

## 11. Practitioner Scenario

**Scenario:** After Phases B–D for a global insurer, gap analysis shows 23 gaps. CTO wants to "start
everything at once"; CFO caps budget at £5M/year; Head of Change allows max 3 simultaneous major
changes. THREE most important Phase E actions?

- A) **Package the 23 gaps into sequenced work packages respecting the £5M/year cap** ✓
- B) Immediately procure products for all 23 gaps
- C) **Define at least two Transition Architectures (year 1, year 2)** ✓
- D) Return to Phase B to reduce the number of gaps
- E) **Map each gap to a build/buy/reuse decision before sequencing** ✓

**Why A, C, E:** Budget and change-capacity limits are implementation factors that drive
work-package sizing/sequencing; multi-year change needs coherent transition states; sourcing
decisions must precede sequencing. B is premature (Phase F); D is unnecessary — gaps are valid.

---

## 12. Interview Questions

1. **Architecture Roadmap vs project plan?** — High-level what/when vs detailed how for one WP.
2. **What is a Transition Architecture and why needed?** — A coherent interim state; transformations
   take years so the enterprise must always be in a usable state.
3. **When do ABBs become SBBs?** — In Phase E, after evaluating market options.
4. **How do you sequence work packages?** — By dependencies, business priority, and constraints.
5. **What is build/buy/reuse?** — Per-gap sourcing decision; reuse first (reuse before reinvent).

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|         PHASE E: OPPORTUNITIES AND SOLUTIONS — REVISION SHEET       |
+======================================================================+
| PURPOSE: Bridge design (A-D) to implementation planning (F/G)       |
|   Gaps -> Work Packages -> Transition Architectures -> Roadmap      |
+----------------------------------------------------------------------+
| KEY OUTPUTS: Architecture Roadmap (FIRST version) · Transition       |
|   Architectures · Work packages · Make/Buy/Reuse decisions · SBBs   |
| ABB -> SBB translation happens HERE                                 |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Roadmap is produced in Phase E, NOT Phase F                   |
|   x Transition Architectures are NOT optional                     |
|   x Phase E plans architecture; Phase F plans implementation      |
|   x Products (SBBs) named in E, not in B-D                        |
+======================================================================+
```
