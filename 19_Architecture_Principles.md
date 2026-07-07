# 19 — Architecture Principles

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `Session_18_Architecture_Principles.md`

---

## 1. Definition

**Architecture Principles** are high-level, enduring rules that govern the enterprise's approach to
architecture development and decision-making. They are not about specific technologies or design
decisions — they are fundamental statements of the values, priorities, and universal constraints
that guide all architecture work.

> They provide consistency, a basis for conflict resolution, and an expression of enterprise values
> (e.g., "Reuse before Buy before Build," "Data is an Asset").

---

## 2. Where They Are Defined

Principles are **defined in the Preliminary Phase** — before any ADM development cycle begins — so
they can inform every decision in Phases A–H. **Phase A confirms and applies** them; it does not
define them.

> **Exam fact:** Defined in the **Preliminary Phase**, NOT Phase A.

---

## 3. The Five Components — NSRIM

| Component | Answers | Example |
|-----------|---------|---------|
| **N**ame | Memorable, unambiguous label | "Technology Independence" |
| **S**tatement | Concise declaration | "Applications are independent of specific technology choices" |
| **R**ationale | *Why* it exists / value served | Avoid vendor lock-in; enable portability |
| **I**mplications | *What it costs* to honour it | Proprietary protocols require Board approval |
| **R**isk | What's at stake if not followed | Lock-in, higher switching costs |

> **Most important component: Implications.** Stakeholders agree to Statements easily but disagree
> when Implications surface the real cost. A principle without Implications is a slogan; with them,
> a governance instrument.

**Note on the 5th component:** This guide uses **NSRIM** (Risk as the 5th). Some TOGAF materials
list the 5th as **Metrics/Measures** instead. Either may appear — the first four (Name, Statement,
Rationale, Implications) are always canonical.

---

## 4. Three Levels & Conflict Resolution

```
Enterprise Principles      (highest — govern the whole enterprise; may be non-technical)
        |  overrides
IT / Architecture Principles  (govern the IT & architecture function)
        |  overrides
Technology Principles      (govern specific technology domains)
```

**Conflict rule:** the **higher level always wins.** Rationale strength does *not* determine
precedence. Same-level conflicts are escalated to the Architecture Board and recorded in the
Governance Log.

---

## 5. Principle vs Standard vs Requirement

| Concept | Nature | Example |
|---------|--------|---------|
| **Principle** | High-level, enduring, general | "Technology Independence" |
| **Standard** | Specific, enforceable spec that operationalizes a principle | "All external APIs must use OAuth 2.0" |
| **Requirement** | Specific, measurable, engagement-scoped | "The new portal must reuse the existing auth service" |

Principles **inform** standards and requirements; standards must not conflict with principles.

---

## 6. Real-World Examples

- **Banking:** Enterprise Principle "Data is a shared enterprise asset" overrides an IT Principle
  "each unit manages its own data" → enterprise data governance wins.
- **Technology lock-in:** Principle "Technology Independence" with Implication "proprietary tech
  needs Board approval" → a team's proposed proprietary platform becomes a governance decision, not
  a unilateral one.
- **Cloud vs residency:** IT Principle "cloud-native first" overridden by Enterprise Principle "no
  sensitive data outside our data centres."

---

## 7. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Principles defined in Phase A | Defined in the **Preliminary Phase** |
| Statement is the key component | **Implications** are most important |
| Conflict resolved by stronger rationale | **Higher level wins** |
| Principles have 3 components | **Five** (NSRIM) |
| Principles apply to technology only | Apply to **all BDAT domains** |

---

## 8. Frequently Confused Concepts

1. **Principle vs Standard** — enduring general rule vs specific enforceable spec.
2. **Principle vs Requirement** — governs all decisions of a type vs one engagement/system.
3. **Rationale vs Implications** — *why it exists* vs *what it costs*.
4. **Enterprise vs IT Principles** — highest level (may be non-technical) vs IT-function level;
   Enterprise wins.
5. **Preliminary defines vs Phase A applies** — definition before the cycle; application throughout.

---

## 9. Foundation Exam Questions

**Q1.** Principles are defined in the **Preliminary Phase** ✓

**Q2.** The five components are **Name, Statement, Rationale, Implications, Risk** ✓

**Q3.** Most important component for governance: **Implications** ✓

**Q4.** Enterprise vs IT principle conflict → **Enterprise Principle takes precedence** ✓

**Q5.** Phase A **confirms and applies** principles defined in the Preliminary Phase ✓

**Q6.** "Reuse before Buy before Build" is **an Architecture Principle** ✓

**Q7.** Relationship: **Principles inform Standards; Standards operationalize Principles** ✓

**Q8.** The level governing the whole enterprise and winning conflicts: **Enterprise Principles** ✓

**Q9.** Rationale answers **why the principle exists and what value it serves** ✓

**Q10.** An Implication "proprietary tech needs Board approval" **creates a governance requirement**
✓

---

## 10. Practitioner Scenario

**Scenario:** A Technology Principle favors a proprietary platform for speed, but an Enterprise
Principle demands vendor independence. The delivery team argues the Technology Principle's rationale
is stronger. What do you do?

- A) Adopt the proprietary platform because the rationale is stronger
- B) **Apply the hierarchy — the Enterprise Principle overrides the Technology Principle; document
  the decision and seek Board approval for any exception** ✓
- C) Let the delivery team decide
- D) Merge the two principles

**Why B:** Conflict resolution is by hierarchy, not rationale strength. Enterprise > IT > Technology.

---

## 11. Interview Questions

1. **What are Architecture Principles and why important?** — Enduring rules ensuring consistency, a
   conflict-resolution basis, and expression of enterprise values.
2. **Five components and the most important?** — NSRIM; Implications matter most.
3. **How are conflicts resolved?** — By hierarchy (higher wins); same-level → Board + Governance Log.
4. **Why defined in Preliminary, not Phase A?** — To inform all decisions consistently and gain
   agreement before commitments.
5. **Principle vs Standard?** — General enduring rule vs specific enforceable spec that operationalizes it.

---

## 12. Five-Minute Revision Sheet

```
+======================================================================+
|                ARCHITECTURE PRINCIPLES — REVISION SHEET           |
+======================================================================+
| DEFINED IN: Preliminary Phase (before the ADM cycle)                |
| APPLIED IN: all phases — confirmed in Phase A                       |
+----------------------------------------------------------------------+
| FIVE COMPONENTS (NSRIM):                                            |
|   Name · Statement · Rationale · Implications · Risk                |
|   MOST IMPORTANT: Implications (what following it costs)            |
|   (some sources use Metrics/Measures as the 5th)                    |
+----------------------------------------------------------------------+
| THREE LEVELS: Enterprise -> IT/Architecture -> Technology           |
|   CONFLICT: higher level ALWAYS wins                                |
+----------------------------------------------------------------------+
| PRINCIPLE = general enduring rule                                   |
| STANDARD  = specific enforceable spec (derived from principle)      |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Defined in Preliminary, NOT Phase A                          |
|   x Implications most important, NOT Statement                   |
|   x Conflict -> higher level, NOT stronger rationale             |
|   x FIVE components, not three                                   |
|   x Apply to ALL domains, not technology only                    |
+======================================================================+
```
