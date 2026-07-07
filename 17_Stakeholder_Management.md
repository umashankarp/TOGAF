# 17 — Stakeholder Management

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `Session_16_Stakeholder_Management.md`

---

## 1. Definition

**Stakeholder Management** is the discipline of identifying who is affected by the architecture,
understanding what matters to them, and engaging them appropriately throughout the ADM. A
**stakeholder** is any individual, team, or organization with an interest in — or affected by — the
outcome of the architecture (not just executives or IT leaders).

> Architecture has no value unless it is understood, accepted, and acted upon by the people it
> affects.

---

## 2. The Stakeholder Map

Produced in **Phase A**, the Stakeholder Map is the primary instrument of stakeholder management.
It identifies all stakeholders, captures their **concerns**, assesses their **power and interest**,
and defines **engagement strategies**. It is a **living artefact** — updated throughout all ADM
phases as stakeholders, concerns, and positions change.

> **Exam fact:** The Stakeholder Map is produced in **Phase A**, not the Preliminary Phase (which
> establishes governance structures).

---

## 3. The Power/Interest Grid

```
              INTEREST
           Low          High
        +-----------+-----------+
   High | KEEP      | ACTIVELY  |
        | SATISFIED | MANAGE    |
 POWER  +-----------+-----------+
   Low  | MONITOR   | KEEP      |
        |           | INFORMED  |
        +-----------+-----------+
```

| Quadrant | Strategy | Meaning |
|----------|----------|---------|
| High Power / High Interest | **Actively Manage** | Engage closely, address concerns directly |
| High Power / Low Interest | **Keep Satisfied** | Inform regularly, avoid surprises |
| Low Power / High Interest | **Keep Informed** | Consult, share updates |
| Low Power / Low Interest | **Monitor** | Minimal, periodic engagement |

**Mnemonic — "ASIM":** Actively manage · Satisfy · Inform · Monitor.

---

## 4. The Chain: Concerns → Viewpoints → Views

The fundamental chain of stakeholder-driven communication, **always in one direction**:

```
CONCERNS  ->  VIEWPOINTS  ->  VIEWS  ->  Architecture Description
(what stakeholders    (lens / rules for   (the actual picture
 care about)           a type of view)     produced through the lens)
```

- **Concern** — a stakeholder interest, objective, or worry (their own terms).
- **Viewpoint** — a specification/lens defining conventions for a type of view; held in the
  Reference (Viewpoint) Library; reusable.
- **View** — the architectural picture produced through a Viewpoint; one Viewpoint can produce many
  Views.

The chain **cannot run backwards** — you cannot start from a View and reverse-engineer the concern.

---

## 5. Architecture Communication Plan

Derived from the Stakeholder Map. It defines **what** information is communicated, **to which**
stakeholders, through **which channels**, and on **what schedule**. Slogan: *"Communication Plan =
Stakeholder Map in action."*

---

## 6. Negative Stakeholders

A **negative stakeholder** may oppose or be adversely affected by the architecture. They **must be
identified and engaged — never excluded.** Reasons:
1. Their opposition/concerns are legitimate.
2. Early engagement is far cheaper than late-discovered opposition.
3. Ignoring them is a **governance failure**.

> "Negative" refers to their stance, not their legitimacy.

---

## 7. Real-World Examples

- **Banking (regulator):** A regulator can halt the whole programme but shows little interest in
  detail → High Power / Low Interest → **Keep Satisfied**, no surprises.
- **Reorganization (opposition):** A business-unit manager opposes a change that reorganizes her
  team → identify as a **negative stakeholder** and engage her concerns directly in Phase A.
- **Scope expansion:** A new cloud migration adds the security operations team as a stakeholder
  mid-ADM → Stakeholder Map updated (living artefact).

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Stakeholder Map produced in Preliminary Phase | It is produced in **Phase A** |
| Excluding negative stakeholders | Identify and engage them |
| Treating it as a Phase A-only activity | Continuous across **all** phases |
| Chain as Viewpoints → Concerns → Views | Always **Concerns → Viewpoints → Views** |
| High/High = Keep Satisfied | High/High = **Actively Manage** |

---

## 9. Frequently Confused Concepts

1. **Concern vs Requirement** — an interest/worry in the stakeholder's terms vs a formal, measurable
   statement.
2. **Viewpoint vs View** — the specification/lens vs the produced picture.
3. **Stakeholder Map vs Communications Plan** — who + what vs how, when, and which channel.
4. **Power vs Interest** — ability to affect the programme vs degree of care.
5. **Actively Manage vs Keep Satisfied** — both are High Power; differ by interest level.

---

## 10. Foundation Exam Questions

**Q1.** Where is the Stakeholder Map produced? — **Phase A** ✓

**Q2.** A key executive has high power but rarely attends reviews → **Keep Satisfied** ✓

**Q3.** Correct chain: **Concerns → Viewpoints → Views** ✓

**Q4.** A manager opposes a change reorganizing her team → **Identify as a negative stakeholder and
engage her concerns directly** ✓

**Q5.** The Communication Plan defines **what information goes to which stakeholders, via which
channels, on what schedule** ✓

**Q6.** The Stakeholder Map is **a living artefact updated throughout all phases** ✓

**Q7.** A Viewpoint is **a specification (lens) defining conventions for constructing a View** ✓

**Q8.** A regulator can halt the programme but has minimal interest → **High Power / Low Interest →
Keep Satisfied** ✓

**Q9.** Concerns precede Viewpoints because **Viewpoints are selected to address specific concerns**
✓

**Q10.** Stakeholder management occurs **throughout ALL ADM phases** ✓

---

## 11. Practitioner Scenario

**Scenario:** Mid-Phase C, a powerful compliance director — previously uninvolved — raises data
residency concerns that could block the programme. What is the correct response?

- A) Ignore until Phase G
- B) **Update the Stakeholder Map, reclassify her on the Power/Interest Grid (now High/High →
  Actively Manage), capture her concerns, and feed them to Requirements Management** ✓
- C) Classify her as Low/Low and monitor
- D) Escalate to remove her from the programme

**Why B:** The Stakeholder Map is living; new/changed stakeholders must be captured and engaged, and
their concerns flow into Requirements Management.

---

## 12. Interview Questions

1. **Why is stakeholder management central to TOGAF?** — Architecture must be understood and
   accepted; the Concerns → Viewpoints → Views chain makes communication purposeful.
2. **How does the Power/Interest Grid work?** — Classifies stakeholders on power and interest into
   four engagement strategies, allocating effort rationally.
3. **What makes the Stakeholder Map a living artefact?** — Stakeholders, concerns, and positions
   change; the map must reflect current reality throughout the ADM.
4. **Why engage negative stakeholders?** — Legitimacy, cost of late opposition, governance
   requirement.
5. **Explain Concerns → Viewpoints → Views.** — Concerns drive Viewpoint selection which produce
   Views; the chain runs one way only.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|                 STAKEHOLDER MANAGEMENT — REVISION SHEET           |
+======================================================================+
| STAKEHOLDER MAP: produced in Phase A; LIVING (updated throughout)   |
|   Captures: who · concerns · power/interest · engagement strategy   |
+----------------------------------------------------------------------+
| POWER/INTEREST GRID (ASIM):                                         |
|   High/High = Actively Manage   High/Low = Keep Satisfied           |
|   Low/High  = Keep Informed     Low/Low  = Monitor                  |
+----------------------------------------------------------------------+
| THE CHAIN (one direction only):                                     |
|   Concerns -> Viewpoints -> Views -> Architecture Description        |
+----------------------------------------------------------------------+
| COMMUNICATION PLAN = Stakeholder Map in action                      |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Map produced in Phase A, NOT Preliminary                     |
|   x Negative stakeholders MUST be engaged                        |
|   x Stakeholder mgmt spans ALL phases                            |
|   x Chain is Concerns->Viewpoints->Views                         |
|   x High/High = Actively Manage (not Keep Satisfied)             |
+======================================================================+
```
