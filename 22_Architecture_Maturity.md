# 22 — Architecture Capability and Maturity

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `Session_21_Architecture_Maturity.md`

---

## 1. Definition

**Architecture Capability and Maturity** concerns whether the enterprise has the people, processes,
technology, culture, and governance needed to execute TOGAF effectively — and what must be developed
to reach the desired level. Capability is established and assessed in the **Preliminary Phase**,
before any ADM development cycle begins.

---

## 2. Five Dimensions of Capability — PPTCG

| Dimension | Concerns |
|-----------|----------|
| **P**eople | Architecture skills, roles, staffing |
| **P**rocess | Defined development processes & governance procedures |
| **T**echnology | Tools, modelling environments, repository infrastructure |
| **C**ulture | Organizational attitudes toward architecture, change, structured thinking |
| **G**overnance | Boards, decision rights, accountability, escalation |

> **Mnemonic — "PPTCG."** None can be omitted. Skilled People in a weak-Culture organization still
> struggle.

---

## 3. Architecture Capability Maturity Model (ACMM)

**Six levels, 0 through 5:**

```
Level 0  None              no formal architecture capability
Level 1  Initial           ad hoc, unpredictable, reactive
Level 2  Under Development  repeatable in some areas, not systematic
Level 3  Defined            standard processes documented & applied; governance in place
Level 4  Managed            processes quantitatively measured & managed
Level 5  Optimising         continuous improvement of architecture processes
```

Most enterprises operate between Levels 2 and 4.

> **Exam fact:** SIX levels (0–5). Level 0 (None) is a valid level, not the absence of the scale.

---

## 4. Capability Before Ambition

Tailor the ADM to match the enterprise's **actual** maturity — not an aspirational level. A Level 1
enterprise attempting a Level 5 programme produces **governance theatre** (forms completed, nothing
governed). Tailoring is good practice, **not** a compromise; a simpler ADM that is followed beats a
sophisticated one that is ignored.

---

## 5. ACMM vs TOGAF Skills Framework

| | ACMM | TOGAF Skills Framework |
|-|------|------------------------|
| Assesses | **Organizational** capability | **Individual** practitioner competency |
| Scale | Levels 0–5 across PPTCG | Foundation / Practitioner / Proficient / Expert |
| Answers | "How capable is this organization?" | "How capable is this architect?" |

> Do not conflate them — different instruments, different levels of analysis.

---

## 6. Real-World Examples

- **Startup (Level 1):** ad hoc architecture → tailor a lightweight ADM, build capability
  incrementally rather than imposing a full governance programme.
- **Large bank (Level 4):** measures architecture-process performance; targets Level 5 continuous
  improvement where it adds value.
- **Government dept (Level 3):** documented, consistently applied processes with a functioning
  Architecture Board — optimal for its needs; Level 5 not required.

---

## 7. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| ACMM has five levels | It has **six** (0–5) |
| Capability assessed in Phase A | Assessed in the **Preliminary Phase** |
| Always target Level 5 | Target the level **appropriate** to the enterprise |
| Culture isn't a capability dimension | Culture (C) **is** one of PPTCG |
| Skills Framework = ACMM | Individual competency vs organizational maturity |

---

## 8. Frequently Confused Concepts

1. **ACMM vs Skills Framework** — organization (0–5) vs individual competency levels.
2. **Preliminary assesses vs Phase A exercises** — capability built before, used during.
3. **Level 3 vs Level 4** — "we have defined processes" vs "we measure whether they work."
4. **Tailoring vs compromise** — appropriate fit vs cutting corners; over-reaching is the real
   failure.
5. **People vs Culture** — individual skills/roles vs collective attitudes and buy-in.

---

## 9. Foundation Exam Questions

**Q1.** Architecture Capability is established/assessed in the **Preliminary Phase** ✓

**Q2.** PPTCG = **People, Process, Technology, Culture, Governance** ✓

**Q3.** The ACMM has **six levels (0 through 5)** ✓

**Q4.** Defined, documented, consistently applied processes with governance = **Level 3 (Defined)** ✓

**Q5.** No formal architecture capability = **Level 0 (None)** ✓

**Q6.** "Capability before Ambition" means **tailor the ADM to actual maturity, not a level the
enterprise can't sustain** ✓

**Q7.** ACMM vs Skills Framework: **organizational capability (0–5) vs individual competency** ✓

**Q8.** Culture is a PPTCG dimension because **it reflects organizational attitudes that determine
whether architecture decisions are enacted** ✓

**Q9.** Quantitatively measured processes with performance data = **Level 4 (Managed)** ✓

**Q10.** A Level 1 enterprise should **tailor the ADM to a simpler scope and build capability
incrementally** ✓

---

## 10. Practitioner Scenario

**Scenario:** A CIO at a Level 1 organization mandates a full, governance-heavy ADM programme with
every deliverable and board review. What is the risk and better approach?

- A) Proceed — more governance is always better
- B) **Warn that imposing a Level 5 programme on a Level 1 capability produces governance theatre;
  conduct an ACMM assessment, tailor the ADM to current maturity, deliver value, and grow capability
  incrementally** ✓
- C) Skip the Preliminary Phase to save time
- D) Wait until Level 3 before doing any architecture

**Why B:** Capability before Ambition — match ADM complexity to actual maturity.

---

## 11. Interview Questions

1. **Five capability dimensions and why each matters?** — PPTCG; each is necessary and none
   compensates for another's absence.
2. **Explain the ACMM levels.** — 0 None → 5 Optimising; most enterprises at 2–4.
3. **What does "Capability before Ambition" mean?** — Tailor the ADM to actual maturity, honestly
   assessed in the Preliminary Phase.
4. **ACMM vs Skills Framework?** — Organizational maturity vs individual competency.
5. **Why assess capability in the Preliminary Phase?** — To tailor the ADM and fix capability gaps
   before high-stakes work begins.

---

## 12. Five-Minute Revision Sheet

```
+======================================================================+
|          ARCHITECTURE CAPABILITY & MATURITY — REVISION SHEET      |
+======================================================================+
| ASSESSED IN: Preliminary Phase (before any ADM cycle)               |
+----------------------------------------------------------------------+
| FIVE DIMENSIONS (PPTCG):                                            |
|   People · Process · Technology · Culture · Governance              |
+----------------------------------------------------------------------+
| ACMM — SIX LEVELS (0-5):                                           |
|   0 None · 1 Initial · 2 Under Development                          |
|   3 Defined · 4 Managed · 5 Optimising                             |
+----------------------------------------------------------------------+
| KEY PRINCIPLE: Capability Before Ambition                           |
|   Tailor the ADM to ACTUAL maturity, not aspiration                |
+----------------------------------------------------------------------+
| ACMM = organisation (PPTCG, 0-5)                                   |
| Skills Framework = individual practitioner competency              |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x ACMM has SIX levels (0-5), not five                          |
|   x Capability assessed in Preliminary, not Phase A              |
|   x Target the appropriate level, not always Level 5             |
|   x Culture IS a capability dimension                            |
+======================================================================+
```
