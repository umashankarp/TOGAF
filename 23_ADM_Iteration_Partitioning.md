# 23 — ADM Iteration and Architecture Partitioning

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `Session_22_ADM_Iteration_Partitioning.md`

---

## 1. Definition

The ADM is drawn as a cycle, but real architecture work proceeds through **iteration** at multiple
levels and across multiple **partitions** simultaneously.

- **ADM Iteration** — deliberate repetition of ADM activities, phases, or full cycles as
  understanding develops. **Designed in — not a sign of failure.**
- **Architecture Partitioning** — division of enterprise architecture into manageable, governable
  segments developed by different teams while remaining consistent.

---

## 2. Three Forms of ADM Iteration

```
1. WITHIN a phase   -- repeat activities as understanding develops
2. BETWEEN phases   -- return to an earlier phase when new info requires it
3. FULL ADM cycle   -- run a new cycle as the enterprise evolves
```

> Returning to Phase B from Phase C is responsible architecture development, **not** an error.

---

## 3. Three Partition Levels (by breadth)

```
   +---------------------------------------------+
   |  STRATEGIC  (enterprise-wide, summary,      |  cycles: years
   |             long-term direction)            |
   |   +-------------------------------------+   |
   |   |  SEGMENT (business domain/unit,     |   |  cycles: months–year
   |   |          medium detail)             |   |
   |   |   +-----------------------------+   |   |
   |   |   |  CAPABILITY (specific       |   |   |  cycles: weeks–months
   |   |   |   solution, implementation) |   |   |
   |   |   +-----------------------------+   |   |
   |   +-------------------------------------+   |
   +---------------------------------------------+

Constraint flows DOWN: Strategic -> Segment -> Capability.
Each level runs its OWN ADM cycle; all must be consistent with the level above.
```

---

## 4. Three Temporal States (every partition has all three)

| State | Meaning |
|-------|---------|
| **Baseline** | Current state — honest, accurate (including technical debt) |
| **Transition** | Coherent, deployable **intermediate** state; a real milestone (defined in Phase E) |
| **Target** | Desired future state — aspirational but realistic |

Transition Architectures matter because the Baseline→Target gap is usually too large for one wave;
each Transition must be operable in its own right.

---

## 5. Governance of Partitions

- **Architecture Landscape** — repository component holding all partitions (Strategic/Segment/
  Capability) in Baseline/Transition/Target states.
- **Architecture Board** — governs across partition boundaries.
- **Governance alignment:** Strategic ↔ Strategic Governance; Segment ↔ Segment Governance;
  Capability ↔ Capability Governance (Contracts, Compliance Reviews).

> "Partitioning solves scale; governance solves partitioning."

---

## 6. Iteration vs New Cycle

**Practical test:** *Can the current Architecture Vision, with modification, still guide the work?*
- **Yes → iterate** (new requirements, refined understanding, later-phase discoveries).
- **No → new cycle** (major business change, a completed Transition establishing a new Baseline,
  technology change making the Target obsolete).

---

## 7. Real-World Examples

- **Bank:** Strategic cycle sets multi-year direction; three Segment teams (Retail, Corporate,
  Wealth) run parallel cycles; Capability teams deliver projects — all coordinated by the Board.
- **Phase C feedback:** integration requirements change the Phase B process model → return to
  Phase B, revise, resume Phase C.
- **Programme delivery:** Baseline → Transition 1 (cloud lift) → Transition 2 (re-platform) →
  Target, each a coherent operable state.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| ADM must complete in strict sequence | Iteration is designed in |
| Partitions are independent architectures | Coordinated views of one enterprise architecture |
| Transition Architectures are optional | Effectively mandatory for significant change |
| Strategic = Enterprise Architecture | Strategic is one partition within EA |
| Partitions run with no coordination | Board + Landscape provide cross-partition governance |

---

## 9. Frequently Confused Concepts

1. **Strategic Architecture vs Enterprise Architecture** — highest-level partition vs the whole.
2. **Transition vs Target** — deployable intermediate state vs desired end state.
3. **ADM Iteration vs Restart** — within the current cycle vs new cycle when Vision invalidated.
4. **Segment vs Capability** — broad/directional vs narrow/implementable.
5. **Architecture Landscape vs Roadmap** — repository of partitions vs plan to reach the Target.

---

## 10. Foundation Exam Questions

**Q1.** ADM iteration is **deliberate repetition of activities/phases/cycles as understanding
develops** ✓

**Q2.** Capability solution contradicts a Strategic constraint → **raise it with the Architecture
Board** ✓

**Q3.** Holds all partitions in Baseline/Transition/Target: **Architecture Landscape** ✓

**Q4.** Transition vs Target: **Target = desired future state; Transition = coherent deployable
intermediate state** ✓

**Q5.** Parallel Segment teams **run coordinated ADM cycles within Strategic constraints, governed by
the Board** ✓

**Q6.** A new full ADM cycle is triggered by **a fundamental change that invalidates the Architecture
Vision** ✓

**Q7.** Constraint relationship: **Strategic → Segment → Capability** ✓

**Q8.** Transition Architectures provide **coherent deployable intermediate states for incremental
progress** ✓

**Q9.** Phase C changes the Phase B model → **return to Phase B, revise, then resume Phase C** ✓

**Q10.** Governance pairing: **Strategic↔Strategic, Segment↔Segment, Capability↔Capability** ✓

---

## 11. Practitioner Scenario

**Scenario:** Three Segment teams work in parallel after Strategic approval; one proposes a data
standard that conflicts with another Segment's. How is this resolved?

- A) Let each Segment keep its own standard
- B) **Escalate to the Architecture Board, which governs across partition boundaries using the
  Architecture Landscape to ensure a consistent enterprise-wide standard** ✓
- C) The first team to publish wins
- D) Defer to Phase G compliance

**Why B:** Partitions are coordinated views of one architecture; cross-partition consistency is a
Board/Landscape responsibility.

---

## 12. Interview Questions

1. **Why is ADM iteration necessary and what forms?** — Progressive understanding; within-phase,
   between-phase, full-cycle.
2. **How does partitioning work and what governance is needed?** — Strategic/Segment/Capability
   parallel cycles; Board + Landscape + constraint flow.
3. **Baseline vs Transition vs Target?** — Current, coherent intermediate, desired future.
4. **How do partitions align with governance levels?** — Match governance effort to partition scope.
5. **Iterate vs new cycle?** — Vision-validity test.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|        ADM ITERATION & PARTITIONING — REVISION SHEET             |
+======================================================================+
| THREE FORMS OF ITERATION (designed in, NOT failure):                |
|   within a phase · between phases · full cycle                     |
+----------------------------------------------------------------------+
| THREE PARTITION LEVELS (constraint flows DOWN):                     |
|   Strategic -> Segment -> Capability                               |
|   each runs its own ADM cycle; all must be consistent              |
+----------------------------------------------------------------------+
| THREE TEMPORAL STATES:                                             |
|   Baseline (now) · Transition (intermediate) · Target (future)     |
+----------------------------------------------------------------------+
| GOVERNANCE: Architecture Landscape (holds partitions) +            |
|   Architecture Board (governs across boundaries)                   |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x ADM is NOT a strict waterfall                                |
|   x Partitions are NOT independent                               |
|   x Transition Architectures NOT optional for major change       |
|   x Strategic != Enterprise Architecture                         |
+======================================================================+
```
