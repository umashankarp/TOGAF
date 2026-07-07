# 07 — Phase A: Architecture Vision

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `07_Phase_A_Architecture_Vision.md` + `Session_04_Phase_A_Architecture_Vision.md`

---

## 1. Definition

**Phase A (Architecture Vision)** is the first phase of the ADM cycle proper. It establishes the
high-level, aspirational picture of where the organization wants to go and — critically — secures
**formal approval and commitment** from sponsors before any detailed work begins.

It answers: *"Before we invest in detailed design, can we agree on WHAT we're trying to achieve
and WHY?"*

**Analogy:** Before drawing detailed floor plans, an architect presents the client a **sketch** —
what we're building, why, for whom, and the key constraints. The client signs off the sketch
first. That sketch is the Architecture Vision.

> Phase A is deliberately **high-level, not detailed design**. Detailed architecture is Phases
> B–D. Phase A is a **governance gate**.

---

## 2. What Phase A Must Accomplish — "Scope, Stake, Vision, Sign-off"

1. **Scope** — the boundaries of this architecture cycle (domains, units, time horizons).
2. **Stakeholders** — identify them and capture their concerns (Stakeholder Map).
3. **Vision** — a high-level view of the target state, justified by a business case.
4. **Sign-off** — the Statement of Architecture Work, approved by the **sponsoring organization**.

---

## 3. Trigger, Inputs, Outputs

**Trigger — the Request for Architecture Work** (the formal commission that initiates Phase A):
comes from a new strategy, regulation, major technology change, M&A, or DR event. Contains
sponsors, business requirements, constraints, and high-level risks.

| Inputs | Outputs (Deliverables) |
|--------|------------------------|
| Architecture Principles (Preliminary) | **Architecture Vision** document |
| Organizational strategy | **Statement of Architecture Work** (approved) |
| **Request for Architecture Work** | **Stakeholder Map** (living artefact) |
| Enterprise Continuum assets | **Communications Plan** |
| Architecture Repository (Landscape, SIB) | Refined Architecture Principles |
| Governance framework / Architecture Board | **ADD stub** (initiated; developed in B/C/D), Risk Log |

---

## 4. The Architecture Vision Document

Intentionally **high-level** (not detailed design). Contents:

```
ARCHITECTURE VISION
+-- Problem Statement    : what business problem are we solving?
+-- Objectives           : the business goals
+-- Business Scenario     : narrative ("A CEO at a bank needs to...")
+-- Key Stakeholders      : who cares and why
+-- Constraints           : budget, timeline, regulatory
+-- High-Level Target      : concept diagram of the future state
+-- KPIs                  : how we measure success
+-- Risk Summary          : top architecture-level risks
```

**Vision vs Target Architecture:** the Vision is the qualitative *direction* (Phase A); the Target
Architecture is the detailed, domain-by-domain *destination* (Phases B–D).

---

## 5. The Statement of Architecture Work (SoAW)

The **contract/commission** between architect and sponsoring organization. Defines: **scope,
schedule, deliverables, resources, risks/constraints, and acceptance criteria.** It must be
approved before Phase B begins.

> **Do not confuse:** SoAW = commission to **DESIGN** (Phase A). Architecture Contract = commission
> to **IMPLEMENT** (Phase G). And the **Request for Architecture Work** is the *trigger*; the SoAW
> is the *response*.

---

## 6. Stakeholders — Power/Interest Grid

Phase A formally identifies stakeholders and their **concerns** (which later drive **viewpoints**,
which produce **views** — the chain *Concerns → Viewpoints → Views* starts here).

```
             LOW INTEREST        HIGH INTEREST
HIGH POWER   Keep Satisfied      Manage Closely
             (uninvolved board)  (CTO, CFO, BU heads)
LOW POWER    Monitor             Keep Informed
             (general staff)     (project teams, end users)
```

The Stakeholder Map is a **living artefact** — updated throughout the ADM. **Negative
stakeholders** (those who may oppose) must be identified and engaged, not ignored. The map drives
the Communications Plan.

---

## 7. Business Scenarios

A **Business Scenario** captures stakeholder needs in concrete narrative form and both **discovers**
and **validates** requirements. Four components: **Environment, Goals, Actors (people + computing),
Desired Outcome** (mnemonic **EGAO**).

*Example (Banking):* "As Head of Retail Banking, I need customers to open a current account in
under 5 minutes through any channel with full identity verification, because we lose 30% of
applications to a 3-day manual process; goal: cut abandonment from 30% to under 5%." → implies
multi-channel design, a Digital Identity ABB, and clear success metrics.

---

## 8. Real-World Examples

- **Banking:** Vision = "By 2028 every customer journey is digital-first, AI-augmented, omnichannel";
  sponsor = Group CEO; constraint = FCA reporting must continue; legacy mainframe off by Dec 2027.
- **Healthcare:** Vision = "Unified patient record across all care settings, real-time to
  authorized staff"; scenario driven by GPs lacking hospital results.
- **Retail:** Request = "grow e-commerce from 20% to 60% of revenue in 3 years"; constraint = SAP
  ERP must be integrated, not replaced.
- **Government:** Vision = "API-first digital service platform, GOV.UK identity, any device"; scenario
  = Universal Credit applied for in one online session.

---

## 9. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Producing detailed design in Phase A | Keep it high-level; detail is B/C/D |
| No formal Architecture Vision document | Always produce and approve it |
| Ignoring the SoAW | It is contractual — get it signed |
| Skipping stakeholder mapping | Identify all stakeholders in Phase A |
| Rushing the Phase A gate | Approval is a gate — do not rush |
| Vision too vague | Must be specific enough to direct B–D |

---

## 10. Frequently Confused Concepts

1. **Architecture Vision (document) vs (phase)** — the phase produces the document.
2. **SoAW vs Architecture Contract** — design commission (A) vs delivery commission (G).
3. **Concerns vs Requirements** — interests/worries vs specific measurable statements.
4. **Vision vs Target Architecture** — direction vs detailed destination.
5. **Request for Architecture Work vs SoAW** — trigger vs response.

---

## 11. Foundation Exam Questions

**Q1.** The primary output of Phase A is:
- A) Business Architecture Document  B) Architecture Roadmap  C) **Architecture Vision** ✓  D) Architecture Principles

**Q2.** The Statement of Architecture Work BEST describes:
- A) The high-level target picture
- B) A list of stakeholders
- C) **A formal commitment to perform specific architecture work within defined scope and schedule** ✓
- D) Adopted technology standards

**Q3.** The formal trigger that initiates Phase A is:
- A) Architecture Vision  B) Architecture Principles  C) **Request for Architecture Work** ✓  D) Architecture Roadmap

**Q4.** A Business Scenario is used to:
- A) Define technology standards
- B) **Understand stakeholder needs in concrete, narrative form** ✓
- C) Produce the Architecture Roadmap
- D) Assess technology compliance

**Q5.** Who approves the Statement of Architecture Work?
- A) Delivery projects  B) **The sponsoring organization** ✓  C) End users  D) External auditors

**Q6.** How detailed is the Phase A Architecture Vision?
- A) Fully detailed across all BDAT domains
- B) **High-level and aspirational — direction without foreclosing design options** ✓
- C) Detailed for Business only
- D) As detailed as the sponsor specifies

---

## 12. Practitioner Scenario

**Scenario:** For a new digital claims platform, the CTO wants API specs immediately, the COO wants
a roadmap, the CEO wants costs, and the CISO is concerned about data security. What should the
architect prioritize in Phase A?

- A) Design the API specs (CTO)
- B) Produce a full cost estimate (CEO)
- C) **Identify all key stakeholders, capture their concerns, and develop an Architecture Vision addressing them** ✓
- D) Begin gap analysis (Phase B/C/D)

**Why C:** Phase A's job is a unifying Vision addressing *all* concerns. API specs are Phase C/D;
cost estimates come from E/F; gap analysis is B/C/D. Sequence: stakeholders → concerns → Vision →
SoAW → Architecture Board approval.

---

## 13. Interview Questions

1. **Architecture Vision vs Statement of Architecture Work?** — Content (the sketch) vs the
   contract (engagement letter).
2. **What is a Business Scenario and why useful?** — Narrative of context/goal/actors/outcome that
   makes requirements concrete.
3. **What triggers Phase A and its key approval?** — Request for Architecture Work; Architecture
   Board + sponsoring organization approve Vision and SoAW.
4. **Handling conflicting stakeholder concerns?** — Map conflicts explicitly, find shared framing
   in the Vision, escalate unresolved ones to the sponsor.
5. **Why is Phase A important even for experienced teams?** — Forces explicit scope, sponsor
   commitment, and buy-in before spend; prevents scope creep.

---

## 14. Five-Minute Revision Sheet

```
+======================================================================+
|             PHASE A: ARCHITECTURE VISION — REVISION SHEET           |
+======================================================================+
| PURPOSE: Scope · Stakeholders · Vision · Sign-off (high-level)      |
| TRIGGER: Request for Architecture Work                             |
+----------------------------------------------------------------------+
| KEY OUTPUTS:                                                        |
|   Architecture Vision (high-level target state)                    |
|   Statement of Architecture Work (approved commission to DESIGN)   |
|   Stakeholder Map (LIVING) · Communications Plan · ADD stub        |
+----------------------------------------------------------------------+
| TECHNIQUES: Business Scenarios (EGAO) · Power/Interest Grid         |
|   Concerns -> Viewpoints -> Views chain STARTS here                |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Phase A produces ADD STUB, not full ADD                        |
|   x SoAW != Architecture Contract (design vs implement)            |
|   x No detailed Business Architecture in Phase A                   |
|   x Stakeholder Map is LIVING (updated throughout)                 |
|   x Approval by SPONSORING ORGANISATION (not just the Board)       |
+======================================================================+
```
