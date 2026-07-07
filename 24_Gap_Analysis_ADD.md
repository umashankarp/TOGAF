# 24 — Gap Analysis and the Architecture Definition Document

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `Session_23_Gap_Analysis_ADD.md`

---

## 1. Definition

Two demanding deliverables produced primarily in Phases B–D:

- **Gap Analysis** — structured comparison of the **Baseline** with the **Target** architecture to
  identify what must be created, eliminated, retained, or promoted. Required in every domain phase
  (B, C, D). Primary input to the Architecture Roadmap.
- **Architecture Definition Document (ADD)** — the primary deliverable of Phases B, C, D; a
  comprehensive description of the architecture across all four domains in both Baseline and Target
  states. **Not** a project plan — an architecture description; a living document updated through
  Phase H.

---

## 2. Gap Analysis — the Four Dispositions (REAP)

```
                 Target has it?    Baseline has it?    Disposition
                 --------------    ----------------    -----------
   RETAIN            yes                yes            no change (still documented)
   ELIMINATE         no                 yes            decommission
   ACQUIRE/CREATE    yes                no             build or buy
   PROMOTE           yes (enterprise)   yes (local)    standardise / formalise / extend
```

| Disposition | Meaning |
|-------------|---------|
| **R**etain | Exists in both; no change (still documented in both states) |
| **E**liminate | Exists in Baseline, not needed in Target → decommission |
| **A**cquire/Create | Needed in Target, absent in Baseline → build/buy |
| **P**romote | Exists locally/informally → standardise or extend enterprise-wide |

> **Mnemonic — "REAP the gaps."** Every element gets exactly one disposition. **Promote = "hidden
> gold"** — the most overlooked and most cost-effective disposition (leverages existing investment,
> not a rebuild).

**Practitioner vocabulary note:** REAP (Retain / Eliminate / Acquire-Create / Promote) is the
canonical TOGAF set. Practical programmes sometimes label these New / Retire / Enhance / Transform —
map to REAP for exam answers ("Eliminate," not "Retire").

---

## 3. Gap → Roadmap Chain

```
GAP ANALYSIS (Phases B/C/D)
      |  each E / A / P gap = required work
      v
WORK PACKAGES  ->  TRANSITION ARCHITECTURES  ->  ARCHITECTURE ROADMAP (Phase E)
      v
MIGRATION PLAN (Phase F: costs, resources, timelines)
```

> No Gap Analysis → no Roadmap.

---

## 4. Architecture Definition Document (ADD)

- **Produced across Phases B, C, D** (initiated in B, extended in C, completed in D) — not Phase B
  alone.
- Contains **Baseline + Target for all four BDAT domains**; records **decisions + rationale**.
- **Not** a project plan, technical spec, or contract — an architecture description at
  governance-appropriate abstraction.
- Living document; stored in the Architecture Repository for future cycles.

> "ADD = architecture photo album — before AND after pictures; the difference is the gap."

---

## 5. ADD vs Architecture Requirements Specification

| | ADD | Architecture Requirements Specification |
|-|-----|------------------------------------------|
| Nature | **Descriptive** — what the architecture **IS** | **Prescriptive** — what it must **DO** / how well |
| Produced | Phases B/C/D | Phases B/C/D |
| Phase G use | Does the project implement the correct architecture? | Does it meet performance/quality levels? |

Neither alone is sufficient: ADD without the spec has no success criteria; the spec without the ADD
is requirements with no coherent architectural response.

---

## 6. Real-World Examples

- **Banking:** Baseline batch fraud detection → Target real-time ML → **Acquire/Create** gap → work
  package in the Roadmap.
- **Retail:** one region's loyalty engine works well → Target needs it group-wide → **Promote**
  (standardise), avoiding a costly rebuild.
- **Insurance:** legacy policy admin system unused in Target → **Eliminate** (decommissioning cost
  captured).

---

## 7. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Gap Analysis is optional if Target is clear | Required in **every** domain phase |
| ADD produced only in Phase B | Produced across **B, C, D** |
| Promote means rebuild | Promote **leverages** existing investment |
| Only "new build" counts as a gap | Retain elements are documented too |
| ADD = Requirements Specification | Descriptive vs prescriptive — different docs |

---

## 8. Frequently Confused Concepts

1. **Gap Analysis vs Impact Analysis** — Baseline→Target comparison (B/C/D) vs consequences of a
   proposed change (Phase H).
2. **ADD vs Statement of Architecture Work** — the output vs the commission (Phase A).
3. **Eliminate vs "Retire"** — same concept; TOGAF term is **Eliminate**.
4. **ADD vs Architecture Contract** — description vs Phase G implementation agreement.
5. **Gap Matrix vs Roadmap** — what must change vs when/how (Phase E/F).

---

## 9. Foundation Exam Questions

**Q1.** Gap Analysis dispositions: **Retain, Eliminate, Acquire/Create, Promote** ✓

**Q2.** Exists informally in one unit; Target needs it enterprise-wide → **Promote** ✓

**Q3.** The ADD is primarily produced in **Phases B, C, and D** ✓

**Q4.** ADD purpose: **comprehensive architecture description across four domains in Baseline and
Target states** ✓

**Q5.** Gap Analysis → **gaps → work packages → Architecture Roadmap** ✓

**Q6.** Exists in Baseline, absent from Target → **Eliminate** ✓

**Q7.** ADD vs Requirements Spec: **ADD describes what it IS; Spec defines what it must DO** ✓

**Q8.** Phase G primary compliance criteria: **ADD and Architecture Requirements Specification** ✓

**Q9.** Retain elements are included **to provide a complete audit trail** ✓

**Q10.** Promote: **exists locally/informally, must be standardised or extended enterprise-wide** ✓

---

## 10. Practitioner Scenario

**Scenario:** A Baseline assessment lists a well-functioning regional analytics platform. The Target
needs enterprise analytics, and the team proposes building a new one from scratch. What disposition
and why?

- A) Acquire/Create — build new
- B) **Promote — standardise and extend the existing regional platform enterprise-wide, leveraging
  the investment; only Acquire/Create for genuinely missing capability** ✓
- C) Eliminate the regional platform
- D) Retain unchanged

**Why B:** Promote is the "hidden gold" disposition; rebuilding proven capability wastes investment.

---

## 11. Interview Questions

1. **How does Gap Analysis work and why essential?** — REAP dispositions; makes change explicit and
   feeds the Roadmap.
2. **What is the ADD and how does it relate to the phases?** — Primary B/C/D deliverable; Baseline +
   Target for all domains; not a plan.
3. **What is Promote and why strategic?** — Leverages existing capability; cheap, political, often
   missed.
4. **How does the Requirements Spec complement the ADD?** — Prescriptive success criteria alongside
   the descriptive architecture.
5. **How does Gap Analysis connect to Roadmap and Migration Plan?** — Gaps → work packages →
   Transitions → Roadmap (E) → Migration Plan (F).

---

## 12. Five-Minute Revision Sheet

```
+======================================================================+
|          GAP ANALYSIS & ADD — REVISION SHEET                     |
+======================================================================+
| FOUR DISPOSITIONS (REAP):                                          |
|   Retain · Eliminate · Acquire/Create · Promote                    |
|   Promote = hidden gold (standardise existing, not rebuild)        |
+----------------------------------------------------------------------+
| CHAIN: Gap (E/A/P) -> Work Package -> Transition -> Roadmap (E)     |
|        -> Migration Plan (F)                                        |
|   Gap Analysis performed in Phases B, C, D                         |
+----------------------------------------------------------------------+
| ADD (Architecture Definition Document):                            |
|   Primary deliverable of Phases B, C, D                            |
|   Baseline + Target for ALL FOUR domains + rationale               |
|   NOT a project plan                                               |
+----------------------------------------------------------------------+
| ADD = descriptive (what it IS)                                     |
| Requirements Spec = prescriptive (what it must DO)                 |
|   Both -> Phase G compliance                                       |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Gap Analysis is NOT optional                                 |
|   x ADD spans B+C+D, not Phase B alone                           |
|   x Promote != rebuild                                           |
|   x ADD != Requirements Spec                                     |
+======================================================================+
```
