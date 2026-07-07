# 18 — Views and Viewpoints

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `Session_17_Views_Viewpoints.md`

---

## 1. Definition

**Views and Viewpoints** are TOGAF's mechanism for making complex architecture communicable — a
system of targeted representations, each designed to address specific stakeholder concerns. No
single diagram can fully represent an enterprise architecture to all audiences.

- **Viewpoint = the lens** — a *specification* defining the conventions, rules, notations, and
  models used to construct a particular type of View. **Reusable**; held in the Viewpoint Library.
- **View = the picture** — a *representation* of the architecture from the perspective of a specific
  Viewpoint, addressing specific concerns. Produced for a specific engagement.

> **Mnemonic:** *"Viewpoint = Lens, View = Picture."* You can take many photographs (Views) with one
> lens (Viewpoint).

---

## 2. IEEE 42010

The international standard **ISO/IEC/IEEE 42010** underpins TOGAF's approach. It defines the
vocabulary (View, Viewpoint, Architecture Description) and the principle that an architecture
description must be organized as a set of views, each conforming to a viewpoint.

> **Exam fact:** IEEE 42010 is an **international standard TOGAF adopts** — not a TOGAF invention.

---

## 3. The Chain: Concerns → Viewpoints → Views

```
CONCERNS  ->  VIEWPOINTS  ->  VIEWS  ->  Architecture Description
(stakeholder    (lens selected      (pictures produced,
 interests)      to address them)    addressing concerns)
```

Always runs one direction. Starting with Views and working back ("we'll produce these and see who
they're for") produces documentation nobody needs.

---

## 4. System of Views

The **System of Views** (a.k.a. the **Architecture Description**) is the complete, coherent set of
Views produced for an engagement, representing the architecture from all relevant perspectives.

> **No single View is the architecture.** Each View is a partial perspective; the whole system
> represents it.

---

## 5. Viewpoint Types

| Type | Scope | Examples |
|------|-------|----------|
| **Domain Viewpoint** | One BDAT domain | Business, Data, Application, Technology |
| **Cross-cutting Viewpoint** | Spans multiple domains | Security, Performance, Risk, Compliance |

A **cross-cutting Security Viewpoint** produces Views across Business (access policies), Data
(encryption/classification), Application (auth), and Technology (network security) simultaneously —
because security is a systemic quality no single domain View can capture.

---

## 6. Where They Live

- **Viewpoints** → reusable specifications in the **Viewpoint Library** (part of the **Reference
  Library**, one of the six Architecture Repository components).
- **Views** → produced artefacts within the architecture's documentation (the System of Views).

> "Viewpoints live in the Library — Views live in the Architecture."

---

## 7. Real-World Examples

- **Banking:** CISO's data-protection concern → select **Security (cross-cutting) Viewpoint** →
  produce baseline and target Security Views spanning all four domains.
- **Operations:** ops manager needs availability understanding → select an Availability/Operational
  Viewpoint → produce an availability View.
- **Reuse:** a defined Security Viewpoint is reused across multiple programmes to produce consistent
  Security Views.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Calling a Viewpoint a "picture" | Viewpoint = specification/lens; View = picture |
| Views drive Viewpoint selection | **Concerns** drive Viewpoint selection |
| Viewpoint Library in Solutions Continuum | It's in the **Reference Library** |
| One Viewpoint → exactly one View | One Viewpoint can produce **many** Views |
| IEEE 42010 is TOGAF-invented | It's an **international standard** TOGAF adopts |

---

## 9. Frequently Confused Concepts

1. **View vs Viewpoint** — output/picture vs specification/lens.
2. **Viewpoint Library vs Reference Library** — the former is a subset of the latter.
3. **System of Views vs Architecture Vision** — full multi-perspective documentation vs a single
   high-level Phase A View.
4. **Concern vs Requirement** — raw stakeholder interest vs formal measurable statement.
5. **Cross-cutting vs Domain Viewpoint** — spans domains vs confined to one BDAT domain.

---

## 10. Foundation Exam Questions

**Q1.** A Viewpoint is **a specification defining conventions/rules for constructing a type of View**
✓

**Q2.** Correct chain: **Concerns → Viewpoints → Views** ✓

**Q3.** Viewpoints are stored in the **Viewpoint Library (part of the Reference Library)** ✓

**Q4.** The underlying international standard is **IEEE 42010** ✓

**Q5.** A single Viewpoint can produce **many Views** ✓

**Q6.** A security officer concerned across all layers → **cross-cutting Security Viewpoint** ✓

**Q7.** The System of Views is **the complete, coherent set of Views representing the architecture
from all perspectives** ✓

**Q8.** Views are **produced for a specific engagement to address identified concerns** ✓

**Q9.** A Viewpoint is analogous to **a camera lens** ✓

**Q10.** Concerns precede Viewpoints because **Viewpoints are selected in response to concerns** ✓

---

## 11. Practitioner Scenario

**Scenario:** A programme has produced dozens of detailed diagrams, but stakeholders complain they
can't find answers to their questions. What went wrong and how do you fix it?

- A) Produce even more diagrams
- B) **The team produced Views without grounding them in stakeholder concerns; re-establish the
  Concerns → Viewpoints → Views chain — capture concerns, select Viewpoints to address them, then
  produce only the Views needed** ✓
- C) Archive all diagrams and restart in Phase A
- D) Ask the Architecture Board to approve the diagrams

**Why B:** Documentation must be stakeholder-driven. The fix is to reverse the anti-pattern and
drive View production from captured concerns.

---

## 12. Interview Questions

1. **View vs Viewpoint?** — Reusable specification/lens vs the produced picture; many Views per
   Viewpoint.
2. **How does this link to stakeholder management?** — Via Concerns → Viewpoints → Views; concerns
   captured in Phase A drive Viewpoint selection.
3. **What is the System of Views and why is no single View sufficient?** — Full multi-perspective
   set; different stakeholders and cross-cutting qualities need multiple perspectives.
4. **What is IEEE 42010's role?** — International standard providing the vocabulary and principles
   TOGAF adopts.
5. **What is a cross-cutting Viewpoint?** — One spanning multiple domains (e.g., Security) to
   address systemic qualities.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|                 VIEWS AND VIEWPOINTS — REVISION SHEET             |
+======================================================================+
| VIEWPOINT = lens/specification (REUSABLE; in Viewpoint Library)     |
| VIEW = picture/output (produced for a specific architecture)        |
+----------------------------------------------------------------------+
| THE CHAIN (one direction):                                          |
|   Concerns -> Viewpoints -> Views -> Architecture Description        |
+----------------------------------------------------------------------+
| IEEE 42010 = international standard underpinning TOGAF's approach    |
| System of Views = Architecture Description (complete set)           |
+----------------------------------------------------------------------+
| VIEWPOINT TYPES:                                                    |
|   Domain: Business / Data / Application / Technology                |
|   Cross-cutting: Security / Performance / Risk / Compliance         |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Viewpoint = specification (NOT a picture)                     |
|   x Concerns drive Viewpoint choice (not Views)                   |
|   x Viewpoint Library is in the Reference Library                 |
|   x One Viewpoint CAN produce many Views                          |
|   x IEEE 42010 is an international standard, not TOGAF-invented    |
+======================================================================+
```
