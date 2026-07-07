# 25 — Architecture Governance and the Architecture Board

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `Session_24_Architecture_Governance.md`

---

## 1. Definition

**Architecture Governance** is the practice and orientation by which enterprise architectures are
managed and controlled. Without governance, an architecture is merely a document; with it, an
enforceable standard. Established in the **Preliminary Phase**, it operates continuously across all
ADM phases.

> **Governance = Authority + Accountability + Audit Trail.** Miss any one and you have governance in
> name only.

---

## 2. The Architecture Board — Five Responsibilities

| # | Responsibility |
|---|----------------|
| 1 | **Policy-setting** — establish/maintain standards, principles, guidelines |
| 2 | **Architecture approval** — review and approve architectures from the ADM |
| 3 | **Dispensation management** — assess/approve formal exceptions |
| 4 | **Compliance oversight** — oversee Phase G Compliance Reviews |
| 5 | **Dispute resolution** — final arbiter of architecture conflicts |

> **Membership must include architects AND business stakeholders.** An all-architect board lacks the
> business authority to enforce decisions.

---

## 3. Architecture Contract

A formal written agreement between the **Architecture Board** and a **delivery project** — the
bridge between design and delivery. It specifies:

- **What** architecture to implement (references the ADD and Architecture Landscape).
- **Which** standards/principles to comply with (references the Standards Information Base).
- **What** governance checkpoints apply (Compliance Review schedule).

Produced and monitored in **Phase G**; makes architecture **binding**, not advisory.

---

## 4. Dispensations — Three Required Properties

```
A LEGITIMATE DISPENSATION IS:
   1. Board-approved     (never self-granted)
   2. Time-limited       (expiry date / review condition)
   3. Governance-Log recorded  (full audit trail)
```

> A dispensation is a **controlled exception, not an open door.** It does **not** repeal the
> standard — the project is expected to achieve compliance when it expires. An unrecorded,
> self-granted, or permanent "exception" is **non-compliance**, not a dispensation.

---

## 5. Governance Log

The formal record of all governance activity (dispensation requests, compliance decisions,
architecture-change decisions, disputes) — stored in the Architecture Repository. The **memory and
audit trail** of governance.

---

## 6. Non-Compliance Responses (Phase G)

When a Compliance Review reveals non-compliance, the Board chooses among:

```
1. CORRECTIVE ACTION   -- remediate within a defined timeframe
2. DISPENSATION        -- time-limited, if constraint is legitimate
3. ARCHITECTURE CHANGE -- if the architecture itself is wrong (-> Phase H)
4. ESCALATION          -- to Steering Committee / executives / Corporate Governance
```

All outcomes are **recorded in the Governance Log** — no informal resolution.

---

## 7. Real-World Examples

- **Banking:** a project can't meet an encryption standard due to a legacy platform → submits a
  **dispensation** request; Board grants a 6-month, logged exception with compensating controls.
- **Insurance:** an all-architect board can't force a business unit to comply → adding a senior
  business sponsor gives the mandate.
- **Government:** a project quietly deviates from the ADD and notes it only in its own log →
  **non-compliance**, because there was no Board approval or Governance Log entry.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Board = technical quality review | Board = **governance authority** |
| Governance only in Phase G | Continuous across **all** phases |
| Board = architects only | Must include **business stakeholders** |
| Dispensation = permanent waiver | **Time-limited**, standard still applies |
| Teams self-approve minor exceptions | **All** exceptions need Board approval + log |

---

## 9. Frequently Confused Concepts

1. **Architecture Governance vs Corporate/IT Governance** — a distinct domain spanning all four BDAT
   domains (incl. Business), not a subset of IT Governance.
2. **Architecture Board vs Steering Committee** — architecture standards/compliance vs project
   scope/schedule/budget.
3. **Architecture Contract vs Statement of Architecture Work** — Phase G delivery agreement vs Phase
   A commission to do architecture work.
4. **Compliance Review vs Architecture Review** — formal Phase G conformance assessment vs any formal
   review.
5. **Dispensation vs Waiver** — TOGAF "dispensation" is always time-limited/logged; "waiver" may
   imply permanence (invalid in TOGAF).

---

## 10. Foundation Exam Questions

**Q1.** The Architecture Board's primary role: **governance authority (approve, set policy, ensure
compliance, resolve disputes)** ✓

**Q2.** Genuine technical constraint → **submit a formal dispensation request to the Board** ✓

**Q3.** Architecture Contract: **formal agreement between Board and delivery project specifying
architecture, standards, governance checkpoints** ✓

**Q4.** Legitimate dispensation: **Board-approved, time-limited, Governance-Log recorded** ✓

**Q5.** Governance is **established in the Preliminary Phase and operates continuously across all
phases** ✓

**Q6.** Material deviation from the ADD → **assess via the Board (dispensation / corrective action /
architecture change)** ✓

**Q7.** Best board membership: **senior enterprise architects, domain leads, and senior business
stakeholders** ✓

**Q8.** Architecture vs IT Governance: **Architecture Governance spans all four domains and is a
related but distinct domain** ✓

**Q9.** Governance Log: **formal record of all governance decisions, stored in the Architecture
Repository** ✓

**Q10.** Documenting a deviation only in the project log and proceeding = **non-compliant; all
exceptions need Board approval + Governance Log** ✓

---

## 11. Practitioner Scenario

**Scenario:** A Phase G Compliance Review finds a delivery project has materially deviated from the
ADD because a platform limitation discovered in detailed design made compliance infeasible. What is
the correct governance response?

- A) Accept it informally since the constraint is genuine
- B) **Refer to the Architecture Board, which may grant a time-limited dispensation, require
  corrective action, or — if the ADD itself is wrong — initiate an architecture change (Phase H);
  record the outcome in the Governance Log** ✓
- C) Cancel the project
- D) Silently update the ADD to match what was built

**Why B:** All non-compliance outcomes are Board decisions, formally logged; legitimate constraints
justify a dispensation, not informal acceptance.

---

## 12. Interview Questions

1. **What is the Architecture Board and its responsibilities?** — Governance authority: policy,
   approval, dispensations, compliance, disputes; needs business membership.
2. **Role of the Architecture Contract?** — Makes approved architecture binding on delivery;
   reference for Phase G compliance.
3. **What is a dispensation and how managed?** — Board-approved, time-limited, logged controlled
   exception.
4. **How does Architecture Governance relate to Corporate/IT Governance?** — Consistent with, but a
   distinct broader domain spanning all four domains.
5. **What happens on non-compliance in Phase G?** — Corrective action / dispensation / architecture
   change / escalation, all logged.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|        ARCHITECTURE GOVERNANCE & THE BOARD — REVISION SHEET       |
+======================================================================+
| GOVERNANCE = Authority + Accountability + Audit Trail               |
|   Established in Preliminary; continuous across ALL phases          |
+----------------------------------------------------------------------+
| ARCHITECTURE BOARD - five responsibilities:                        |
|   Policy · Approval · Dispensations · Compliance · Disputes         |
|   Membership = architects + BUSINESS stakeholders                   |
+----------------------------------------------------------------------+
| ARCHITECTURE CONTRACT: Board <-> Delivery Project                  |
|   what to build · standards · checkpoints ; makes it BINDING (Ph G) |
+----------------------------------------------------------------------+
| DISPENSATION - three properties:                                   |
|   1. Board-approved  2. Time-limited  3. Governance-Log recorded    |
+----------------------------------------------------------------------+
| NON-COMPLIANCE (Phase G): corrective action / dispensation /       |
|   architecture change / escalation - ALL logged                     |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Board = governance authority, not tech review                |
|   x Governance spans ALL phases, not just Phase G                |
|   x Board must include business stakeholders                     |
|   x Dispensations are time-limited, not permanent                |
|   x No self-approved exceptions                                  |
+======================================================================+
```
