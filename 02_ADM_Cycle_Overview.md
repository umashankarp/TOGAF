# 02 — The ADM Cycle: Overview of All Phases

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `02_ADM_Overview.md` + `Session_02_ADM_Cycle_Overview.md`
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — Part II: Architecture Development Method*
> https://pubs.opengroup.org/togaf-standard/adm/

---

## 1. Definition

The **Architecture Development Method (ADM)** is TOGAF's step-by-step, iterative process for creating and managing enterprise architectures. It is the **process core** of the framework — the practical "how-to" guide for Enterprise Architects.

The ADM answers one fundamental question:
> *"How do we move from where we are NOW to where we WANT to be, in a structured, governed, and repeatable way?"*

**Key properties of the ADM:**
- **Iterative** — designed to repeat at multiple levels (within phases, between phases, full cycles)
- **Requirements-driven** — Requirements Management sits at the centre, continuously feeding all phases
- **Tailorable** — the sequence, deliverables, and scope can all be adapted to organizational context
- **Governed** — Architecture Board reviews and approves phase transitions
- **Holistic** — covers all four BDAT domains in every cycle

> **Source:** "The ADM is the result of the contributions of many practicing architects…It has been developed and tested by many practitioners." — The Open Group, TOGAF Standard, 10th Edition, Part II

---

## 2. The ADM Wheel

The ADM comprises a **Preliminary Phase**, **nine lettered phases (A–H)**, and a central **Requirements Management** process that is active throughout. It is drawn as a wheel because architecture development is **ongoing and iterative**, not a one-time linear exercise.

```
+===========================================================+
||                 ADM CYCLE — FULL WHEEL                   ||
||                                                          ||
||          +----------------------------+                  ||
||          |  REQUIREMENTS MANAGEMENT   |                  ||
||          |  (Central — always active) |                  ||
||          +----------------------------+                  ||
||                                                          ||
||  [PRELIMINARY]                          [Phase H]        ||
||  "Build the kitchen"           "Architecture Change Mgmt"||
||                                                          ||
||  [Phase A]                              [Phase G]        ||
||  Architecture Vision            Implementation Governance||
||                                                          ||
||  [Phase B]                              [Phase F]        ||
||  Business Architecture              Migration Planning   ||
||                                                          ||
||  [Phase C]                              [Phase E]        ||
||  Information Systems                Opportunities &      ||
||  Architecture                          Solutions         ||
||                                                          ||
||                    [Phase D]                             ||
||                Technology Architecture                   ||
||                                                          ||
||  Flow: Preliminary → A → B → C → D → E → F → G → H → ↩ ||
+===========================================================+
```

**The bridge between design and delivery:**
- **Phases A–D** = Architecture Design (what should exist)
- **Phase E** = Transition planning (how do we get there architecturally)
- **Phase F** = Implementation planning (funded, scheduled delivery plan)
- **Phase G** = Implementation governance (ensuring it gets built correctly)
- **Phase H** = Change management (monitoring and adapting)

---

## 3. Each Phase at a Glance — Complete Reference

| Phase | Nickname | Primary Objective | Key Inputs | Key Outputs |
|-------|----------|-------------------|------------|-------------|
| **Preliminary** | "Build the kitchen" | Prepare the organization for architecture work | Business strategy, existing frameworks, regulatory requirements | Tailored ADM, Architecture Principles, Architecture Framework, governance structure, Architecture Repository setup |
| **A — Vision** | "What are we building?" | Develop high-level vision of the change; secure sponsorship | Request for Architecture Work, Architecture Principles, business strategies | Architecture Vision document, Statement of Architecture Work, Stakeholder Map, approved Architecture Vision |
| **B — Business** | "How does the business work?" | Develop Baseline and Target Business Architecture | Architecture Vision, business strategy, performance requirements | Business Architecture (Baseline + Target) in the ADD, Gap Analysis results, candidate roadmap components |
| **C — Data** | "What information flows?" | Develop Baseline and Target Data Architecture | Business Architecture, existing data assets | Data Architecture in the ADD, data lifecycle models, Gap Analysis |
| **C — Application** | "Which systems support it?" | Develop Baseline and Target Application Architecture | Data Architecture, existing application portfolio | Application Architecture in the ADD, interface specifications, Gap Analysis |
| **D — Technology** | "Where does it run?" | Develop Baseline and Target Technology Architecture | Information Systems Architecture, SIB standards | Technology Architecture in the ADD, technology standards, Gap Analysis |
| **E — Opportunities** | "How do we get there?" | Identify delivery vehicles; sequence transitions | All domain architectures (ADD), Gap Analysis results | Architecture Roadmap (v1), Work Packages, Transition Architectures, Architecture Contract outline |
| **F — Migration** | "In what order?" | Produce funded, prioritized, sequenced plan | Architecture Roadmap, business value assessments | Implementation & Migration Plan, finalized Transition Architectures, updated Architecture Roadmap |
| **G — Governance** | "Is it being built correctly?" | Oversee implementation; ensure compliance | Architecture Contract, Implementation Plan | Architecture Contracts (per project), Compliance Assessments, Governance Log entries, updated Architecture Landscape |
| **H — Change Mgmt** | "What has changed?" | Monitor architecture fitness; manage change requests | Implemented architecture, monitoring data | Architecture Change Requests (ACRs), updated ADD/Repository, decision to re-enter ADM |
| **Req. Mgmt** | "What does everyone want?" | Store, manage, and flow requirements across all phases | All phase outputs | Architecture Requirements Repository, Requirements Traceability |

---

## 4. Preliminary Phase — Detailed

The Preliminary Phase is NOT Phase A. It is a **pre-ADM setup phase** that establishes the EA capability before any specific architecture project begins.

**Primary objectives:**
1. Determine the Architecture Capability desired — PPTCG dimensions (People, Process, Technology, Culture, Governance)
2. Establish the Architecture Capability — including the Architecture Board, governance, and Repository
3. Define and establish the Architecture Principles — enterprise, IT, and technology level
4. Tailor the TOGAF framework — adapt the ADM, deliverables, and terminology to the organization
5. Implement the Architecture Tools — establish the Architecture Repository and toolset

**Preliminary Phase outputs:**
- Organization-specific Architecture Framework (tailored TOGAF)
- Initial Architecture Repository populated
- Architecture Principles defined
- Architecture Governance structure established
- Architecture Board constituted

> **Critical exam point:** Architecture Principles are defined in the **Preliminary Phase**, NOT in Phase A. Phase A uses and applies the principles.

---

## 5. Phase A — Architecture Vision — Detailed

Phase A initiates a specific ADM cycle. It is triggered by a **Request for Architecture Work** (from the Architecture Board or a business sponsor).

**Primary objectives:**
1. Develop high-level aspirational view of where the organization needs to be
2. Determine stakeholders and their concerns
3. Confirm and document business goals, strategic drivers, and constraints
4. Secure formal approval to proceed (Statement of Architecture Work)

**Key activities:**
- Identify stakeholders and create the Stakeholder Map
- Conduct Business Scenarios (EGAO: Environment → Goals → Actors → Outcome)
- Produce high-level Architecture Vision document
- Produce and gain sign-off on the Statement of Architecture Work
- Initiate the Architecture Definition Document (ADD) template

**Key deliverables:**
- **Architecture Vision** — the high-level, aspirational target (12–24 pages max; executive-facing)
- **Statement of Architecture Work** — the formal authorization to undertake the architecture work (Phase A equivalent of a project charter)
- **Architecture Contract** (outline) — early outline of governance requirements
- **Stakeholder Map** — initial stakeholder register with concerns mapped

---

## 6. The Universal Phase Structure (B, C, D)

Every architecture-development phase (B, C, and each sub-phase of C) follows the same nine internal steps:

```
Phase B / C / D — Universal Nine-Step Structure:

Step 1: Select Reference Models, Viewpoints, and Tools
         (which Enterprise Continuum assets apply?)
Step 2: Develop Baseline Architecture Description (As-Is)
         (honest description of current state)
Step 3: Develop Target Architecture Description (To-Be)
         (desired future state)
Step 4: Perform Gap Analysis (REAP dispositions)
         (Retain · Eliminate · Acquire/Create · Promote)
Step 5: Define Candidate Roadmap Components
         (which gaps become work packages?)
Step 6: Resolve Impacts Across the ADM
         (how does this domain affect other domains?)
Step 7: Conduct Formal Stakeholder Review
         (Architecture Board and affected stakeholders)
Step 8: Finalize the Architecture
         (incorporate feedback; document decisions)
Step 9: Create / Update the Architecture Definition Document (ADD)
         (the primary deliverable; updated iteratively)
```

By the end of **Phase D**, Gap Analysis is complete across all four BDAT domains and the ADD contains both baseline and target for Business, Data, Application, and Technology.

---

## 7. ADM Iteration — Types and Triggers

The ADM is explicitly iterative at three levels:

```
LEVEL 1: WITHIN a phase
   Repeat activities within a single phase as understanding develops.
   Example: Phase B discovers additional business capabilities during stakeholder review → 
   revise the Target Business Architecture before finalizing.

LEVEL 2: BETWEEN phases
   Return to an earlier phase when later work reveals incorrect assumptions.
   Example: Phase C integration requirements reveal that Phase B process model 
   is wrong → return to Phase B, revise, then resume Phase C.

LEVEL 3: FULL ADM CYCLE
   Complete a new full cycle when enterprise context changes significantly.
   Example: Post-Phase H, a merger triggers a new Architecture Vision → restart at Phase A.
```

**Triggers for a new full ADM cycle:**
- Major business change (merger, acquisition, new market entry)
- Completed Transition Architecture establishing new Baseline
- Regulatory change requiring fundamental re-architecture
- Technology disruption making the current Target obsolete

**Agile Architecture compatibility (TOGAF 10):**
- Architecture sprints feed continuous delivery sprints
- "Just enough architecture, just in time"
- Architecture Runway concept: maintain a sufficient architecture backlog ahead of delivery teams
- Phases A+B as architecture sprint → C+D overview → E/F as backlog grooming

---

## 8. Inputs & Outputs — Detailed Summary

| Phase | Primary Inputs | Primary Outputs |
|-------|---------------|-----------------|
| **Preliminary** | Organization strategy, existing frameworks, regulatory environment | Tailored ADM, Principles, Architecture Repository, governance structure |
| **A** | Request for Architecture Work, Principles, business strategy | Architecture Vision, Statement of Architecture Work, Stakeholder Map |
| **B** | Architecture Vision, business strategy, performance goals | Business Architecture (B+T in ADD), Gap Analysis, roadmap components |
| **C (Data)** | Business Architecture, data inventory, data governance requirements | Data Architecture (B+T in ADD), Data Entity Catalog, Dissemination Diagram |
| **C (Application)** | Data Architecture, application inventory | Application Architecture (B+T in ADD), Application Portfolio Catalog |
| **D** | Information Systems Architecture, SIB, technology inventory | Technology Architecture (B+T in ADD), Technology Standards Catalog |
| **E** | All domain architectures, Gap Analysis, requirements | Architecture Roadmap v1, Work Packages, Transition Architectures |
| **F** | Architecture Roadmap, business value assessments, risk assessments | Implementation & Migration Plan, Transition Architecture definitions |
| **G** | Architecture Contract, Implementation Plan, project submissions | Signed Contracts, Compliance Assessments, Governance Log entries |
| **H** | Monitoring data, Change Requests, external triggers | ACRs, updated architecture, decision on re-entry point |
| **RM** | All phase outputs | Requirements Repository, traceability matrix |

---

## 9. Key Deliverables and Where They Are Produced

| Deliverable | Produced In | Nature | Purpose |
|-------------|-------------|--------|---------|
| **Architecture Principles** | Preliminary | Document | Guide all architecture decisions |
| **Architecture Vision** | Phase A | Document | Aspirational high-level target |
| **Statement of Architecture Work** | Phase A | Contract | Authorization to do architecture work |
| **Architecture Definition Document (ADD)** | Phases B, C, D | Living document | Baseline + Target for all BDAT domains |
| **Architecture Requirements Specification** | Phases B, C, D | Requirements doc | Quantified requirements and success metrics |
| **Architecture Roadmap** | Phase E (initial), F (finalized) | Plan | Sequenced work packages over time |
| **Transition Architecture** | Phase E, F | Architecture | Deployable intermediate states |
| **Architecture Contract** | Phase G | Binding agreement | Delivery project implementing approved architecture |
| **Compliance Assessment** | Phase G | Review report | Assessment of project vs ADD/Spec |
| **Architecture Change Request (ACR)** | Phase H | Change control | Formal request to update the architecture |

---

## 10. ADM Phase Relationships — Detailed

```
PRELIMINARY  ────────────────────────────────────────────────►
(EA Capability, Principles, Governance)                      |
      |                                                       |
      ▼                                                       |
PHASE A (Architecture Vision)                                |
   ├── Architecture Vision document                          |
   ├── Statement of Architecture Work                        |
   └── Stakeholder Map                                       |
      |                                                       |
      ▼                                                       |
PHASE B (Business Architecture)                              |
   ├── Baseline Business Architecture                        |
   ├── Target Business Architecture                          |
   └── Business Gap Analysis                                 |
      |                                                       |
      ▼                                                       |
PHASE C — Data Architecture                                  |
   ├── Baseline Data Architecture                            |
   ├── Target Data Architecture                              |
   └── Data Gap Analysis                                     |
PHASE C — Application Architecture                           |
   ├── Baseline Application Architecture                     |
   ├── Target Application Architecture                       |
   └── Application Gap Analysis                              |
      |                                                       |
      ▼                                                       |
PHASE D (Technology Architecture)                            |
   ├── Baseline Technology Architecture                      |
   ├── Target Technology Architecture                        |
   └── Technology Gap Analysis                               |
      |                                                       |
      ▼                                                       |
PHASE E (Opportunities & Solutions)                          |
   ├── Consolidated Gap Analysis                             |
   ├── Work Packages (ABB→SBB translation)                   |
   ├── Transition Architectures                              |
   └── Architecture Roadmap v1                               |
      |                                                       |
      ▼                                                       |
PHASE F (Migration Planning)                                 |
   ├── Prioritized work packages                             |
   ├── Funded Implementation & Migration Plan                |
   └── Business cases per Transition Architecture            |
      |                                                       |
      ▼                                                       |
PHASE G (Implementation Governance)                          |
   ├── Architecture Contracts (per project)                  |
   ├── Compliance Assessments                                |
   └── Updated Architecture Landscape                        |
      |                                                       |
      ▼                                                       |
PHASE H (Architecture Change Management)                     |
   ├── Architecture Change Requests                          |
   ├── Updated ADD / Repository                              |
   └── Decision: iterate within H · re-enter ADM · new cycle|
      |                                                       |
      └──────────────────────────────────────────────────────┘
         (loop back to A, or E/F for implementation-only,
          or stay in H for monitoring)
```

---

## 11. Phase E vs Phase F — The Most Confused Pair

| Aspect | Phase E — Opportunities & Solutions | Phase F — Migration Planning |
|--------|-------------------------------------|------------------------------|
| **Primary question** | WHAT do we build and in WHAT sequence? | HOW — with what resources, costs, and timelines? |
| **Nature** | Architectural (solution identification) | Managerial (implementation planning) |
| **ABB→SBB** | Yes — make/buy/reuse decisions here | No — SBBs already decided |
| **Transition Architectures** | First defined here | Refined and costed here |
| **Architecture Roadmap** | Initial version produced (v1) | Refined and finalized |
| **Business Cases** | Not detailed | Developed and presented for funding |
| **Work Packages** | Identified | Sequenced, prioritized, funded |
| **Key deliverable** | Architecture Roadmap v1 | Implementation & Migration Plan |

> **Exam rule:** If the question says "funded, scheduled, with resources and costs" → it is **Phase F**. If it says "architectural solution options and initial sequencing" → it is **Phase E**.

---

## 12. Real-World Example — Core Banking Transformation

A UK retail bank runs a full ADM cycle to replace a 30-year-old core banking system:

- **Preliminary:** Stand up EA function; appoint Architecture Board with CTO + Head of Retail + CRO; establish Architecture Repository in Sparx EA.
- **Phase A:** Vision = "Zero legacy by 2028, cloud-native on Azure." Statement of Architecture Work signed by CTO and Architecture Board.
- **Phase B:** Identify 47 business processes; document Business Capability Map; define target operating model.
- **Phase C Data:** Map 127 data entities; define canonical data model; resolve data sovereignty for EU customers.
- **Phase C Application:** 12 current apps mapped; 3 new microservices designed; API gateway architecture defined.
- **Phase D:** Azure landing zone designed; cloud-first technology standards; SIB aligned with TOGAF TRM.
- **Phase E:** Three transition architectures; ABB→SBB translation (Oracle Flexcube for Core Banking SBB); initial roadmap — decommission one legacy system per quarter.
- **Phase F:** Migration plan with FCA regulatory checkpoints; £45M business case; three-year programme structure.
- **Phase G:** Monthly compliance reviews with delivery teams; Architecture Contracts signed per workstream.
- **Phase H:** Monitor PSD2 and DORA regulation changes; monthly Architecture Review Board.

---

## 13. Frequently Confused Concepts

1. **Architecture Vision (Phase A) vs Architecture Vision (document)** — Phase A is the ADM step; the Architecture Vision is the deliverable it produces. The phase is named after its key output.
2. **Architecture Roadmap (E) vs Migration Plan (F)** — The roadmap is an architectural sequence showing *what* in *what order*; the migration plan is the funded, resourced delivery schedule with *how* and *when*.
3. **Phase E vs Phase F** — E = WHAT to build and in what architectural sequence (transition architectures); F = HOW to deliver (resources, costs, timelines, project structures).
4. **Architecture Contract (G) vs Statement of Architecture Work (A)** — Statement of Architecture Work authorizes the *architecture work* (design); Architecture Contract authorizes and governs the *delivery project* (build).
5. **Phase H vs new Phase A cycle** — Phase H is monitoring and incremental change management; a new Phase A cycle is triggered only when the Architecture Vision itself must be rethought.
6. **Requirements Management vs Phase A** — Requirements Management is the continuous hub (always running); Phase A is a specific phase producing the Architecture Vision.

---

## 14. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Skipping the Preliminary Phase | Always establish EA capability, governance, and principles FIRST |
| Treating phases as strictly sequential | Plan explicitly for iteration at all three levels |
| Confusing deliverables with artifacts | Deliverables = contractual, formally reviewed; Artifacts = work products (catalogs, matrices, diagrams) |
| Losing requirements between phases | Use Requirements Management actively — it is not optional |
| No baseline documented in B/C/D | Always document current state; gap analysis requires BOTH baseline and target |
| Confusing Phase C (Data) with Phase C (Application) | Both are sub-phases of "Phase C — Information Systems Architecture" |
| Architecture Roadmap first appears in Phase F | Roadmap FIRST appears in Phase **E**; Phase F refines and funds it |
| Statement of Architecture Work = Architecture Contract | Two different documents; produced in different phases for different purposes |

---

## 15. Foundation Exam Questions

**Q1.** In which phase are Architecture Principles defined?
- A) Phase A — Architecture Vision
- B) Phase B — Business Architecture
- C) **Preliminary Phase** ✓
- D) Requirements Management

**Q2.** What does Phase C cover?
- A) Application Architecture only
- B) Technology Architecture
- C) **Data Architecture AND Application Architecture (Information Systems Architecture)** ✓
- D) Business Architecture and Data Architecture

**Q3.** Which phase FIRST produces the Architecture Roadmap?
- A) Phase D
- B) **Phase E — Opportunities & Solutions** ✓
- C) Phase F — Migration Planning
- D) Phase G — Implementation Governance

**Q4.** The role of Requirements Management in the ADM is:
- A) A sequential phase that occurs after Phase H
- B) **A central, continuous process that operates across all phases — not a lettered phase** ✓
- C) A Phase A-only activity for capturing business requirements
- D) A Phase G verification process

**Q5.** What does Phase G produce?
- A) Architecture Roadmap
- B) Implementation & Migration Plan
- C) **Architecture Contracts and Compliance Assessments** ✓
- D) Statement of Architecture Work

**Q6.** Which phase immediately precedes Phase A?
- A) Phase H
- B) Requirements Management
- C) **Preliminary Phase** ✓
- D) There is no phase preceding Phase A

**Q7.** What is the PRIMARY difference between Phase E and Phase F?
- A) Phase E covers data; Phase F covers applications
- B) **Phase E identifies architectural solutions and initial sequencing; Phase F produces the funded, resourced, scheduled implementation plan** ✓
- C) Phase E is optional; Phase F is mandatory
- D) Phase F produces the Architecture Roadmap; Phase E does not

**Q8.** In TOGAF, what does the universal nine-step structure define?
- A) The nine deliverables produced across the ADM
- B) **The internal steps followed within each of Phases B, C, and D** ✓
- C) The nine principles that govern architecture work
- D) The nine levels of architecture maturity

**Q9.** The ADM is best described as:
- A) A linear, sequential process that must be followed exactly once
- B) An optional guideline for technology architecture
- C) **An iterative, repeatable process for developing and managing enterprise architectures, tailored to organizational context** ✓
- D) The entirety of the TOGAF framework

**Q10.** A Phase G Compliance Assessment primarily compares a delivery project against:
- A) The Architecture Vision and Statement of Architecture Work
- B) **The Architecture Definition Document and Architecture Requirements Specification** ✓
- C) The Enterprise Continuum and Standards Information Base
- D) The Implementation & Migration Plan

---

## 16. Practitioner Scenario

**Scenario:** A financial-services firm has completed target architecture across B, C, and D. The CTO now wants a funded, phased delivery plan showing which projects launch in which financial year, with business cases for the architecture board. Which phase is the architect PRIMARILY operating in?

- A) Phase D — Technology Architecture
- B) Phase E — Opportunities & Solutions
- C) **Phase F — Migration Planning** ✓
- D) Phase G — Implementation Governance

**Why F:** Phase E creates the initial roadmap and work packages plus architectural solution decisions. **Phase F** produces the *funded, prioritized, sequenced* Implementation & Migration Plan with business cases and cost-benefit analysis — "funded, with financial-year allocation and business cases" are unambiguous Phase F indicators.

---

## 17. Interview Questions

1. **Walk through the ADM phases, naming one key deliverable per phase.** — Preliminary (Principles); A (Architecture Vision); B (Business Architecture in ADD); C (Data+Application in ADD); D (Technology in ADD); E (Architecture Roadmap); F (Migration Plan); G (Architecture Contract); H (Change Requests); RM (Requirements Repository).
2. **Difference between Phase E and F?** — E identifies solutions, sequences transitions, and creates the architectural roadmap; F develops the funded, resourced, scheduled implementation plan with business cases.
3. **How does Requirements Management fit into the ADM?** — Central continuous hub, bidirectional with all phases; Requirements Management captures requirements, flows them to relevant phases, and adjusts them when phase work generates new information.
4. **When do you re-enter at H vs restart at A?** — H for incremental monitoring and change management; restart at A when the Architecture Vision itself must be fundamentally reconsidered (major business change).
5. **What triggers phase transitions in the ADM?** — Formal Architecture Board review and approval, not calendar dates. Phase transitions require governance sign-off.

---

## 18. Five-Minute Revision Sheet

```
+======================================================================+
|              ADM CYCLE — REVISION SHEET                              |
+======================================================================+
| PHASES (10 total):                                                   |
|   Preliminary → A → B → C → D → E → F → G → H → (loop)             |
|   A=Vision  B=Business  C=InfoSystems(Data+App)  D=Technology       |
|   E=Opportunities  F=Migration  G=Governance  H=Change Mgmt          |
|   Requirements Management = CENTRAL HUB (runs always, not lettered)  |
+----------------------------------------------------------------------+
| DESIGN → PLANNING → DELIVERY → MONITORING:                          |
|   A-D = Architecture Design (what should exist)                      |
|   E = Architectural Solution Options + Initial Roadmap               |
|   F = Funded Sequenced Delivery Plan (costs + resources)            |
|   G = Governance (Architecture Contracts + Compliance)              |
|   H = Monitoring + Change Management                                 |
+----------------------------------------------------------------------+
| UNIVERSAL NINE-STEP STRUCTURE (Phases B, C, D):                     |
|   1.Ref models 2.Baseline 3.Target 4.Gap(REAP) 5.Roadmap            |
|   6.Impacts 7.Review 8.Finalize 9.Update ADD                        |
+----------------------------------------------------------------------+
| KEY DELIVERABLE LOCATIONS:                                          |
|   Principles → Preliminary   Vision → A   ADD → B+C+D              |
|   Roadmap v1 → E             Migration Plan → F   Contract → G      |
|   Change Requests → H                                               |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Principles in PRELIMINARY, not Phase A                         |
|   x Phase C = Data AND Application (not app only)                   |
|   x Roadmap FIRST in Phase E (not F)                               |
|   x Statement of Arch Work (Phase A) != Architecture Contract (G)  |
|   x ADM is iterative — returning to earlier phases is CORRECT       |
+======================================================================+

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/
```

---

## 19. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **ADM** | The Architecture Development Method — an iterative method for developing and managing the lifecycle of an Enterprise Architecture | NOT a project methodology; NOT a waterfall sequence run once and stopped |
| **ADM Cycle** | Preliminary → A → B → C → D → E → F → G → H, with Requirements Management continuously at the centre | NOT a one-way loop — phases iterate, revisit, and may run concurrently |
| **Requirements Management** | The continuous central process managing requirements flowing *into and out of* every ADM phase | NOT a phase — it has no position in the sequence and is never "completed" |
| **Phase Objectives** | The stated goals a phase must achieve before exit | NOT the same as *steps* — TOGAF phases have both and the exam distinguishes them |
| **Deliverable** | A contractually specified, formally reviewed and approved work product | NOT an artifact — deliverables *contain* artifacts |
| **ADM Iteration** | Repeating phases or groups of phases to progressively deepen or extend architecture | NOT rework or failure — iteration is the intended operating mode |
| **Baseline Architecture** | The existing as-is architecture at the start of a cycle | NOT necessarily documented — it often has to be discovered and captured |
| **Target Architecture** | The intended future-state architecture | NOT necessarily reachable in one step — Transition Architectures bridge the gap |

---

## 20. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to the ADM Cycle |
|--------|-------------------------------|
| **ADM** | *(this topic)* The engine — all other pillars feed it or are produced by it |
| **Architecture Content Framework** | Specifies the deliverables and artifacts each phase must produce, giving cross-phase consistency |
| **Content Metamodel** | Provides the entities (actor, process, data entity, application component, technology component) the ADM populates as it moves B → C → D |
| **Enterprise Continuum** | Phases B/C/D work in the **Architecture Continuum** (ABBs); Phase E crosses into the **Solutions Continuum** (SBBs) |
| **Architecture Repository** | Read at the start of each phase (reuse) and written to at the end (new assets); Phase H maintains it |
| **Architecture Governance** | A gate at every phase exit; Phase G is where governance becomes the primary activity; the Architecture Board approves phase outputs |
| **Capability-Based Planning** | Shapes Phase B (capability gaps) and Phase E (grouping work packages around capability increments rather than technology) |

---

## 21. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Phase order, phase names, which output belongs to which phase | Which phase the scenario is *actually in*, and what the architect should do next |
| **Typical stem** | "In which phase is the Statement of Architecture Work created?" | "Mid-way through Phase D the sponsor changes the scope. What should the architect do?" |
| **Correct-answer signal** | Exact phase-to-output mapping | Returns to the affected phase, updates requirements via Requirements Management, and re-engages governance |
| **Distractor style** | Adjacent phases (A vs Preliminary; E vs F) | Options that skip governance, bypass Requirements Management, or jump straight to implementation |

**Flag:** Foundation asks **where** something happens; Practitioner asks **what to do when the cycle is disturbed**. At Practitioner level, the option that updates requirements and re-engages governance beats the option that simply presses on.

---

## 22. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Preliminary vs Phase A | Preliminary sets up the **capability to do architecture**; Phase A sets up **this particular architecture project** |
| Phase E vs Phase F | E **identifies and groups** (work packages, Transition Architectures); F **schedules and resources** (Migration Plan) |
| Phase G vs Phase H | G governs **implementation of the current cycle**; H manages **change after it lands** |
| Requirements Management as a phase | It is the **centre**, not a phase — never answer "the last phase" |
| Which phases do gap analysis | Gap analysis happens in **B, C and D**; Phase E *consolidates* gaps, it does not perform them |
| ADM as linear | The ADM is **iterative** — "complete each phase once, in order, then stop" is always wrong |
| Phase D vs Phase E boundary | Phase D ends with ABBs defined; the **ABB→SBB** translation happens in Phase E |
| Architecture Vision vs ADD | Vision = Phase A, high-level; Architecture Definition Document = built across B/C/D, detailed |

---

## 23. 30-Second Memory Aid

**Phase mnemonic — "Prepare, A Very Careful Design Enables Faster Governed Handover"**
> **P**reliminary · **A** Vision · **B** Business · **C** Information Systems · **D** Technology · **E** Opportunities & Solutions · **F** Migration Planning · **G** Implementation Governance · **H** Change Management

**E→F→G→H — "Group, Schedule, Police, Patrol":**
> E = **Group** the gaps · F = **Schedule** the work · G = **Police** the build · H = **Patrol** for change

```
+======================================================================+
| THE ADM CYCLE - ONE BOX                                              |
+======================================================================+
|   PRELIM  -> capability, principles, board, tailored framework       |
|      A    -> Architecture Vision + Statement of Architecture Work    |
|      B    -> Business Architecture       \                           |
|      C    -> Data + Application Arch      >  each does GAP ANALYSIS  |
|      D    -> Technology Architecture     /   ADD complete end of D   |
|      E    -> Work Packages, Transition Architectures, Roadmap (SBBs) |
|      F    -> Migration Plan (sequenced, resourced, costed)           |
|      G    -> Compliance reviews, Architecture Contracts, dispensation|
|      H    -> Change requests classified -> may trigger a new cycle   |
|                                                                      |
|   CENTRE  -> REQUIREMENTS MANAGEMENT (continuous, never "done")      |
+======================================================================+
| x Gap analysis = B, C, D  (NOT E)                                    |
| x ABB -> SBB happens in E (NOT D)                                    |
| x Req Mgmt is the centre, NOT a phase                                |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/
