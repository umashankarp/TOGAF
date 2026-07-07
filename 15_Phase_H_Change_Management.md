# 15 — Phase H: Architecture Change Management

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `14_Phase_H_Architecture_Change_Management.md` + `Session_25_Phase_H_Change_Management.md`

---

## 1. Definition

**Phase H (Architecture Change Management)** manages changes to the architecture after (or during)
delivery. It keeps the architecture **alive, relevant, and authoritative** between ADM cycles, and
determines when a change is significant enough to trigger a new ADM cycle.

It answers: *"Now that we have (or are delivering) the target architecture, how do we manage changes
to it — from technology evolution, business strategy shifts, regulation, or lessons learned?"*

> Phase H is **NOT a terminal phase** — it is sustained, ongoing governance. It's the "keeper," not
> the "ender." It's the **gateway back into the ADM cycle**.

---

## 2. Purpose

1. **Monitor the architecture** — proactive surveillance for change triggers.
2. **Assess change requests** — minor (handle in H) vs major (new ADM cycle).
3. **Manage architecture changes** — update Repository, SIB, documents.
4. **Drive architecture evolution** — stay relevant as the organization changes.
5. **Capture Lessons Learned** — improve Architecture Capability.
6. **Keep the Governance Log current.**

---

## 3. The Three Change Categories — "SIR"

| Category | Impact | ADM Response |
|----------|--------|--------------|
| **S**implification | Low | Handle within current cycle; update docs. *E.g., consolidate 2 API gateways; remove a retired system.* |
| **I**ncremental | Medium | Mini ADM cycle (selected phases); Vision still valid. *E.g., new data-residency regulation affecting Data Architecture.* |
| **R**e-architecting | High | Full new ADM cycle from Phase A; Vision invalidated. *E.g., major merger; product-led → platform-led pivot.* |

> **Classification is made by the Architecture Board — not the ACR submitter.**

---

## 4. The Architecture Change Request (ACR)

The formal instrument for proposing changes. **Any stakeholder** may raise an ACR (delivery
projects, business units, operations, regulators, the Board itself). The Board **assesses →
classifies → approves / rejects / defers** — approval is **not** automatic. All decisions are
recorded in the Governance Log.

```
Change Identified -> ACR Submitted -> Architecture Assessment
   +--[MINOR]--> Phase H: update Repository + docs -> communicate -> close
   +--[MAJOR]--> issue Request for Architecture Work -> new ADM cycle (usually Phase A/B)
```

---

## 5. Change Triggers — "BTGR" (monitor all four, proactively)

| Category | Examples |
|----------|----------|
| **B**usiness | New strategy, M&A, divestiture, market disruption |
| **T**echnology | New capabilities (AI/ML), vendor EOL, new cloud service |
| **G**overnance/Regulatory | New regulation, audit findings |
| **R**isk/Operational | Security vulnerability, performance shortfall, lessons learned |

> Phase H monitoring is **proactive**, not passive — the Board acts before pressures become crises.
> An **Architecture Refresh** is a planned periodic reassessment (distinct from reactive
> re-architecting).

---

## 6. Architecture Performance Measurement

| Metric | What It Measures |
|--------|-----------------|
| Time-to-market for new capabilities | Is the architecture enabling speed? |
| Cost per architecture change | Flexible or rigid? |
| Number of dispensations granted | How often projects deviate |
| Technology lifecycle compliance | Retiring/retired tech still in use |
| Architecture principle violations | Decisions contradicting principles |

---

## 7. Inputs, Outputs, Key Artifacts

| Inputs | Outputs / Artifacts |
|--------|---------------------|
| Architecture Repository & Roadmap (current) | Updated Architecture Repository |
| Change Requests (business/projects/tech) | Architecture Updates (minor changes) |
| Compliance Reports (Phase G) | **Request for Architecture Work** (major changes) |
| Monitoring/technology forecasts | Updated **Governance Log** + Change Request Log |
| Architecture Principles | Updated SIB; Architecture Performance Report |

---

## 8. Real-World Examples

- **Banking (EU AI Act):** AI credit decisioning lacks explainability logging → Re-architecture →
  Request for Architecture Work → new ADM cycle for AI governance.
- **Healthcare (NHS federated data):** national mandate → major incremental change → new cycle
  entering at Phase C (Data).
- **Retail (vendor EOL):** e-commerce platform EOL in 18 months → SIB → Retiring → incremental
  change → new cycle at Phase E.
- **Insurance (merger):** acquired firm with different stack → Re-architecture → new cycle at
  Phase A.
- **Manufacturing (zero-day):** SCADA vulnerability → simplification (patch/replace) handled in H;
  SIB updated; plants notified via Governance Log.

---

## 9. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| No Phase H process established | Set up change management during/after Phase G |
| Treating all changes as major | Right-size using SIR classification |
| No change request log | Maintain a formal Change Request Log |
| Architecture team disbanded after delivery | Sustain capability — Phase H is ongoing |
| Ignoring technology monitoring | Actively monitor SIB lifecycle and vendor roadmaps |
| Skipping the Board on major changes | All re-architecture goes through the Board |

---

## 10. Frequently Confused Concepts

1. **Phase H vs Phase G** — changes to the *approved architecture* vs compliance of *delivery
   projects*.
2. **ACR vs Compliance Review finding** — proposal to change architecture vs observation of project
   deviation.
3. **Simplification vs Incremental** — no extra ADM phases vs a mini cycle of selected phases.
4. **Architecture Refresh vs Re-architecting** — planned periodic review vs event-driven full cycle.
5. **Phase H vs Requirements Management** — a named phase vs the continuous hub process.

---

## 11. Foundation Exam Questions

**Q1.** Phase H primarily manages:
- A) Detailed design  B) Migration baseline→target  C) **Changes to the existing architecture** ✓  D) Governance of implementation projects

**Q2.** A re-architecture change:
- A) Handled in H via docs
- B) Requires dissolving the Board
- C) **Triggers a new Request for Architecture Work and a new ADM cycle** ✓
- D) Is auto-rejected

**Q3.** Who can submit an ACR?
- A) Only Enterprise Architects
- B) Only the Board
- C) **Any stakeholder with a legitimate interest** ✓
- D) Only the Chief Architect

**Q4.** A simplification change is best handled by:
- A) A new Request for Architecture Work
- B) **Updating the Repository and documents within Phase H** ✓
- C) An emergency Board meeting
- D) Pausing all projects

**Q5.** Phase H differs from other ADM phases because:
- A) Only for small orgs
- B) Runs before Phase G
- C) **It is ongoing and continuous, not one-time** ✓
- D) Optional for TOGAF

**Q6.** A new data-residency regulation affects Data Architecture but the Vision stays valid. Classification?
- A) Re-architecting  B) Simplification  C) **Incremental** ✓  D) No ACR required

---

## 12. Practitioner Scenario

**Scenario:** Three ACRs arrive at once: (1) add Azure OpenAI to the SIB; (2) DORA requires
independently tested DR (architecture has DR, never independently tested); (3) CTO announces a
product-led → platform-led pivot in 18 months. How to classify and respond?

- A) All three are major (new cycles)
- B) All three are minor (Phase H)
- C) **CR1: Incremental (SIB update in H); CR2: Incremental (add testing requirement to compliance in H); CR3: Re-Architecture (new Request for Architecture Work → new ADM cycle from Phase A)** ✓
- D) CR1/CR2 minor; CR3 handled by updating the roadmap

**Why C:** CR1 is a standard SIB addition; CR2 adds a compliance/testing requirement (not an
architectural redesign); CR3 changes every domain and invalidates the Vision → full new cycle.

---

## 13. Interview Questions

1. **How decide if a change triggers a new ADM cycle?** — Assess scope: simplification/incremental/
   re-architecture. Test: "Does it invalidate core architecture decisions?"
2. **Relationship between Phase H and Phase A?** — H's Request for Architecture Work is the same
   document that initiates A; the ADM is a cycle.
3. **How keep an architecture current?** — Proactive monitoring (SIB lifecycle, business,
   regulation), a formal ACR process, regular Board performance reviews.
4. **Governance Log's role in H?** — Audit trail of every change decision and rationale.
5. **Can H re-enter at Phase D directly?** — Yes; the ADM can be entered at any phase; the Request
   for Architecture Work specifies where.

---

## 14. Five-Minute Revision Sheet

```
+======================================================================+
|        PHASE H: ARCHITECTURE CHANGE MANAGEMENT — REVISION SHEET     |
+======================================================================+
| PURPOSE: Keep the architecture alive, relevant, governed            |
|   NOT terminal — sustained, ongoing governance; gateway to new cycle|
+----------------------------------------------------------------------+
| THREE CHANGE TYPES (SIR):                                            |
|   Simplification  -> low   -> handle in current cycle               |
|   Incremental     -> medium-> mini ADM cycle (selected phases)      |
|   Re-architecting -> high  -> full new ADM cycle from Phase A       |
|   Classified by the Architecture Board (not the submitter)          |
+----------------------------------------------------------------------+
| ACR: any stakeholder may raise · Board assess->classify->approve/   |
|   reject/defer (NOT automatic) · logged in Governance Log           |
| TRIGGERS (BTGR): Business · Technology · Governance · Risk/Ops       |
|   Monitored PROACTIVELY                                              |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Phase H does NOT end the ADM — it sustains it                  |
|   x Not all changes = full re-architecture (three levels)         |
|   x ANY stakeholder can raise an ACR                              |
|   x ACR approval is NOT automatic                                 |
|   x Phase H monitoring is PROACTIVE, not passive                  |
+======================================================================+
```
