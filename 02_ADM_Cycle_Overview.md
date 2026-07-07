# 02 — The ADM Cycle: Overview of All Phases

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `02_ADM_Overview.md` + `Session_02_ADM_Cycle_Overview.md`

---

## 1. Definition

The **Architecture Development Method (ADM)** is TOGAF's step-by-step, **iterative** process for
creating and managing enterprise architectures. It is the **process core** of the framework —
the practical "how-to" guide for Enterprise Architects.

Think of the ADM as a **cooking recipe for building architectures**: it has ordered steps, you
adapt it to your situation, skipping steps causes problems — but unlike most recipes it is
**iterative**, repeating as the organization evolves.

The ADM answers one fundamental question:

> *"How do we move from where we are NOW to where we WANT to be, in a structured, governed, and
> repeatable way?"*

---

## 2. The ADM Wheel

The ADM comprises a **Preliminary Phase**, **nine lettered phases (A–H)**, and a central
**Requirements Management** process that operates throughout. It is drawn as a wheel to show that
architecture development is **ongoing and iterative**, not a one-time linear exercise.

```
+===========================================================+
||                 ADM CYCLE OVERVIEW                       ||
||          +----------------------------+                  ||
||          |  REQUIREMENTS MANAGEMENT   |                  ||
||          | (Central — always active) |                  ||
||          +----------------------------+                  ||
||    +-------------------+-------------------+             ||
||  [PRELIMINARY]                          [Phase H]        ||
||  Set up EA Capability          Architecture Change Mgmt  ||
||  [Phase A]                            [Phase G]          ||
||  Architecture Vision           Implementation Governance ||
||  [Phase B]                            [Phase F]          ||
||  Business Architecture             Migration Planning    ||
||  [Phase C]                            [Phase E]          ||
||  Info Systems Architecture        Opportunities & Solns  ||
||    +-------------------+-------------------+             ||
||                   [Phase D]                              ||
||               Technology Architecture                    ||
+===========================================================+
```

**Flow:** Preliminary → A → B → C → D → E → F → G → H → (loop back to A or H).

---

## 3. Each Phase at a Glance

| Phase | Nickname | Question Answered | Key Output |
|-------|----------|-------------------|-----------|
| **Preliminary** | "Build the kitchen" | Are we ready to do architecture? | Tailored ADM, Principles, Governance, Board, Repository |
| **A — Vision** | "What are we building?" | What is the high-level goal? | Architecture Vision, Statement of Architecture Work |
| **B — Business** | "How does the business work?" | What must the business look like? | Business Architecture (in ADD) |
| **C — Info Systems** | "What data & apps?" | What data and applications are needed? | Data + Application Architecture (in ADD) |
| **D — Technology** | "Where does it run?" | What infrastructure supports it? | Technology Architecture (in ADD) |
| **E — Opportunities** | "How do we get there?" | What is the initial delivery plan? | Architecture Roadmap (v1), Work Packages, Transition Architectures |
| **F — Migration** | "In what order?" | What is the funded, sequenced plan? | Implementation & Migration Plan |
| **G — Governance** | "Is anyone following the plan?" | Are projects building what was agreed? | Architecture Contract, Compliance Assessments |
| **H — Change Mgmt** | "What changed?" | Is our architecture still valid? | Change Requests, updated architecture, lessons learned |
| **Requirements Mgmt** | "What does everyone want?" | Are requirements captured & flowing? | Stored, categorized requirements (continuous) |

---

## 4. The Universal Phase Structure (B, C, D)

Every architecture-development phase follows the same nine internal steps:

```
1. Select reference models, viewpoints, tools
2. Develop Baseline Architecture Description (as-is)
3. Develop Target Architecture Description (to-be)
4. Perform Gap Analysis
5. Define candidate roadmap components
6. Resolve impacts across the ADM
7. Conduct formal stakeholder review
8. Finalize the architecture
9. Create the Architecture Definition Document (ADD)
```

By the end of **Phase D**, Gap Analysis is complete across all four BDAT domains.

---

## 5. ADM Iteration

The ADM is explicitly iterative at multiple levels:

- **Architecture Landscape iteration** — run the cycle for Strategic, then Segment, then
  Capability architectures.
- **Phase iteration** — revisit phases (e.g., B ↔ C) when new information changes assumptions.
- **Full-cycle iteration** — after Phase H, either run a new full cycle (major change),
  re-enter at E/F (implementation only), or stay in H (monitoring).

**Agile compatibility:** "Just enough architecture, just in time." Architecture sprints (e.g.,
A+B overview, then C+D overview) feed continuous delivery sprints governed by E/F.

---

## 6. Inputs & Outputs Summary

| Phase | Key Input | Key Output |
|-------|-----------|-----------|
| Preliminary | Organization strategy, existing frameworks | Architecture Principles, tailored ADM |
| A | Approved request for architecture work | Architecture Vision, Statement of Architecture Work |
| B | Architecture Vision, business strategy | Business Architecture (baseline + target) |
| C | Business Architecture | Data + Application Architecture |
| D | Information Systems Architecture | Technology Architecture |
| E | All domain architectures | Architecture Roadmap (initial), Work Packages |
| F | Architecture Roadmap | Migration Plan, Transition Architecture |
| G | Migration Plan | Architecture Contract, Compliance reports |
| H | Implemented architecture | Change requests, updated architecture |
| RM | All phase outputs | Stored and categorized requirements |

---

## 7. Key Deliverables and Where They Are Produced

| Deliverable | Phase | What It Is |
|-------------|-------|------------|
| Architecture Vision | A | High-level overview of change, approved by sponsor |
| Statement of Architecture Work | A | Contract to *do the architecture work* |
| Architecture Definition Document (ADD) | B, C, D | Detailed architecture per domain |
| Architecture Requirements Specification | B, C, D | Quantified requirements per domain |
| Architecture Roadmap | E, F | Prioritized work packages over time |
| Transition Architecture | E, F | Intermediate states between baseline and target |
| Architecture Contract | G | Agreement for a *delivery project* to implement architecture |
| Compliance Assessment | G | Assessment of project compliance |
| Change Request | H | Formal request to update the architecture |

---

## 8. Real-World Example — Core Banking Transformation

A UK retail bank runs a full ADM cycle to replace a 30-year-old core banking system:

- **Preliminary:** stand up EA function; appoint Architecture Board.
- **A:** Vision = "Zero legacy by 2028, fully cloud-native."
- **B:** identify 47 business processes that must continue uninterrupted.
- **C:** 12 current apps mapped; 3 new microservices designed.
- **D:** Azure landing zone designed.
- **E:** roadmap = decommission one legacy system per quarter.
- **F:** migration plan with FCA regulatory checkpoints.
- **G:** monthly compliance reviews with project teams.
- **H:** monitor PSD2 changes that may trigger a new cycle.

---

## 9. Frequently Confused Concepts

1. **Architecture Vision (phase) vs Architecture Vision (document)** — one is the ADM step,
   the other the deliverable produced in it.
2. **Architecture Roadmap (E) vs Migration Plan (F)** — roadmap = architectural sequence;
   migration plan = detailed schedule with costs/resources.
3. **Phase E vs Phase F** — E = *what* and *in what order*; F = *how* (resources, cost, timeline).
4. **Architecture Contract (G) vs Statement of Architecture Work (A)** — one commissions
   *delivery*, the other commissions *the architecture work*.
5. **Phase H vs Phase A for a new cycle** — H is the decision point; A is the restart point.

---

## 10. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Skipping the Preliminary Phase | Always establish EA capability first |
| Treating phases as strictly sequential | Plan explicitly for iteration |
| Confusing deliverables with artifacts | Know the distinction |
| Losing requirements between phases | Use RM actively — it is not optional |
| No baseline documented | Always document current state for gap analysis |

---

## 11. Foundation Exam Questions

**Q1.** In which phase are Architecture Principles defined?
- A) Phase A  B) Phase B  C) **Preliminary Phase** ✓  D) Requirements Management

**Q2.** What does Phase C cover?
- A) Application only  B) Technology  C) **Data AND Application (Information Systems)** ✓  D) Business + Data

**Q3.** Which phase FIRST produces the Architecture Roadmap?
- A) Phase D  B) **Phase E** ✓  C) Phase F  D) Phase G

**Q4.** The role of Requirements Management is:
- A) A sequential phase after H
- B) **A central, continuous process across all phases — not a lettered phase** ✓
- C) A Phase A-only activity
- D) A Phase G verification process

**Q5.** What does Phase G produce?
- A) Architecture Roadmap  B) Migration Plan  C) **Architecture Contracts and Compliance Assessments** ✓  D) Statement of Architecture Work

**Q6.** Which phase immediately precedes Phase A?
- A) Phase H  B) Requirements Management  C) **Preliminary Phase** ✓  D) None

---

## 12. Practitioner Scenario

**Scenario:** A financial-services firm has completed target architecture across B, C, and D.
The CTO now wants a funded, phased delivery plan showing which projects launch in which financial
year, with business cases. Which phase is the architect PRIMARILY operating in?

- A) Phase D  B) Phase E  C) **Phase F** ✓  D) Phase G

**Why F:** Phase E creates the initial roadmap and work packages; **Phase F** produces the
*funded, prioritized, sequenced* Implementation & Migration Plan with business cases and
cost-benefit analysis — the "funded, phased delivery plan" is the key indicator.

---

## 13. Interview Questions

1. **Walk through the ADM phases.** — Preliminary + A–H + RM; iterative; main output of each.
2. **Difference between Phase E and F?** — E identifies solutions and initial roadmap; F sequences,
   funds, and schedules them.
3. **How does Requirements Management fit?** — Central continuous hub, bidirectional with all phases.
4. **When re-enter at H vs restart at A?** — H for incremental monitoring; A for strategic change
   that invalidates existing architecture.
5. **What triggers phase transitions?** — Formal Architecture Board review/approval, not a date.

---

## 14. Five-Minute Revision Sheet

```
+======================================================================+
|              ADM CYCLE — REVISION SHEET                              |
+======================================================================+
| PHASES:  Preliminary -> A -> B -> C -> D -> E -> F -> G -> H -> loop |
|   A=Vision  B=Business  C=Info Systems  D=Technology                 |
|   E=Opportunities  F=Migration  G=Governance  H=Change Mgmt          |
|   Requirements Management = CENTRAL HUB (not a lettered phase)       |
+----------------------------------------------------------------------+
| THE BRIDGE: E and F connect design (A-D) to delivery (G)            |
|   E = WHAT and in WHAT ORDER (architectural)                        |
|   F = HOW - resources, costs, timelines, project structure         |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Principles in PRELIMINARY, not Phase A                          |
|   x Phase C = Data AND Application (not app only)                   |
|   x Roadmap first in Phase E (not F)                               |
|   x Requirements Mgmt = hub, not Phase I                           |
|   x Phase G GOVERNS delivery - it does NOT build                   |
+======================================================================+
```
