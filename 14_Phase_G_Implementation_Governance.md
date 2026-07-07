# 14 — Phase G: Implementation Governance

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `13_Phase_G_Implementation_Governance.md` + `Session_11_Phase_G_Implementation_Governance.md`

---

## 1. Definition

**Phase G (Implementation Governance)** provides architecture oversight during the delivery of work
packages. The architect **does not build anything** — delivery projects do — but ensures what gets
built **conforms to the approved architecture**.

It answers: *"As projects deliver the work packages, how do we ensure they build what the
architecture specified — and don't drift?"*

> **Analogy:** the architect doesn't lay bricks, but visits the site, reviews work against the
> drawings, flags deviations, and decides whether a change is acceptable. Phase G is the site
> visits during construction.

---

## 2. Purpose

1. **Ensure architecture conformance** — projects build what the architecture specifies.
2. **Issue Architecture Contracts** — formal agreements with implementation projects.
3. **Govern change requests / non-compliance.**
4. **Populate the Architecture Repository** — record as-built information.
5. **Feed lessons learned** back into the Repository.
6. **Trigger Phase H** when significant change is detected.

---

## 3. Key Activities

```
1. Issue Architecture Contracts (what to build, standards, compliance criteria)
2. Conduct governance Compliance Reviews at defined gates
3. Handle change requests / non-compliance (minor deviation vs significant change)
4. Populate the Architecture Repository (as-built, new SBBs, Governance Log)
5. Produce Architecture Compliance Reports (escalate non-compliance to the Board)
6. Check implementation meets acceptance criteria (functional + NFRs + standards)
```

---

## 4. Inputs and Outputs

| Inputs | Outputs |
|--------|---------|
| ADD (final), Architecture Requirements Spec (B/C/D) | **Architecture Contracts** (executed) |
| Architecture Contracts, Migration Plan, Roadmap (F) | **Compliance Assessment Reports** |
| Change Requests from implementation teams | **Architecture Compliance Recommendations** |
| | Updated Repository (as-built, SBBs, **Governance Log**) |
| | Request for Architecture Work (triggers Phase H) |

---

## 5. Core Concepts

### Architecture Contract
Formal agreement between the Architecture Board and a delivery project — the instrument that makes
architecture **binding** on delivery. Specifies approved SBBs, standards, data/security
constraints, **compliance gates**, and acceptance criteria.

```
MUST COMPLY WITH: Entra ID auth · REST/OpenAPI 3.0 · UK Azure data residency ·
                  PCI-DSS L1 + OWASP Top 10 · centralized logging (90-day)
GATES: Design (M2) · Build (M4) · Test/NFR (M5) · Go-live sign-off (M6)
ACCEPTANCE: onboarding < 5 min · 99.9% availability · zero P1 vulns at go-live
```

### Compliance Levels (FCEND)

```
FULLY CONFORMANT            -> approve for production
CONFORMANT WITH EXCEPTIONS  -> approve with documented conditions
NON-CONFORMANT              -> remediate before go-live or escalate
DISPENSATION GRANTED        -> risk formally accepted, documented, review date set
```

### Non-Compliance Responses (four options)
**Corrective action · Dispensation · Architecture change · Escalation.**
A **Dispensation** is a formally approved, time-limited exception granted by the **Architecture
Board** (never by the project alone), documented in the Governance Log with rationale and risk.

### Governance Log (the key Phase G artifact)

```
DATE       | WP    | REVIEW TYPE       | OUTCOME
2025-03-01 | WP-02 | Design Review     | Conformant
2025-04-15 | WP-02 | Build Review      | Non-conformant: MD5 instead of SHA-256
2025-04-20 | WP-02 | Remediation check | Conformant after fix
2025-05-10 | WP-03 | Design Review     | Dispensation: IBM MQ vs Kafka (legacy)
```

### Architecture Handover
When a delivered solution is accepted as the **new Baseline Architecture**, the Architecture
Landscape is updated and Phase H readiness is signaled. A **Post-Implementation Review** informs
Phase H lessons learned.

---

## 6. Key Artifacts

| Type | Artifact |
|------|----------|
| **Document** | Architecture Contract; Architecture Dispensation |
| **Report** | Architecture Compliance Report / Assessment |
| **Log** | Governance Log (updated) |
| **Catalog** | Solutions Continuum (updated with as-built SBBs) |
| **Document** | Request for Architecture Work (triggers Phase H) |

---

## 7. Real-World Examples

- **Banking:** 12 projects in delivery; WP-05 proposes an unapproved ML vendor → architecture
  review → SBB added to SIB → dispensation granted for current project.
- **Healthcare (EPR):** gate reviews of HL7 FHIR profile, data residency, and DCB0129 clinical
  safety embedded in Phase G gates.
- **Retail:** POS vendor only supports proprietary XML → dispensation granted with a REST adapter
  at the boundary; logged for 18-month re-review.
- **Government:** every project must pass NCSC Cyber Essentials+; the Board can **block** go-live
  for non-conformance.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Architecture team disappears after Phase F | Continuous architect engagement through delivery |
| No Architecture Contracts issued | Mandatory for every significant work package |
| Rubber-stamp compliance reviews | Substantive checks of artifacts, not attestations |
| Undocumented dispensations | Every dispensation logged with rationale/risk |
| Treating Phase G as policing | Collaborative governance — help projects succeed |
| Not updating Solutions Continuum | Add as-built SBBs for future reuse |

---

## 9. Frequently Confused Concepts

1. **Phase G vs project management** — governs *what* is built vs *how* it's delivered.
2. **Architecture Contract vs Statement of Architecture Work** — implement commission vs design
   commission.
3. **Dispensation vs architecture change** — accept a documented exception vs formally revise the
   architecture (may trigger Phase H).
4. **Compliance Review (G) vs Change Management (H)** — conformance during delivery vs managing
   change to the baseline after.
5. **Conformant with exceptions vs dispensation** — minor accepted deviations vs formal
   time-limited exception.

---

## 10. Foundation Exam Questions

**Q1.** The primary purpose of Phase G is:
- A) Design the target architecture
- B) Plan migration projects
- C) **Ensure implementation projects conform to the approved architecture** ✓
- D) Identify opportunities and solutions

**Q2.** An Architecture Contract is:
- A) A financial agreement
- B) A Preliminary-phase governance document
- C) **A formal agreement specifying standards/decisions implementation must comply with** ✓
- D) The Architecture Vision

**Q3.** When a project cannot conform due to a vendor limitation, the architect should:
- A) Cancel the project
- B) Change the architecture to fit the vendor
- C) Allow it silently
- D) **Grant a formal dispensation and document rationale/risk in the Governance Log** ✓

**Q4.** Which Repository component is primarily updated in Phase G?
- A) Metamodel  B) Reference Library  C) **Governance Log** ✓  D) Standards Information Base

**Q5.** The four possible responses to non-compliance are:
- A) Approve, Defer, Escalate, Archive
- B) **Corrective action, Dispensation, Architecture change, Escalation** ✓
- C) Reject, Redesign, Resubmit, Accept
- D) Warning, Notice, Suspension, Cancellation

**Q6.** Phase G triggers Phase H when:
- A) The contract is signed
- B) The project team requests it
- C) **Significant changes are detected requiring architecture change management** ✓
- D) The Board is dissolved

---

## 11. Practitioner Scenario

**Scenario:** In Phase G overseeing 8 projects, WP-06's specified cloud storage vendor is
discontinued; the team proposes an alternative not on the SIB; go-live is in 6 weeks and cannot
slip. THREE most important actions?

- A) **Conduct an emergency architecture review of the alternative against requirements** ✓
- B) Reject the change; insist on the original (discontinued) product
- C) **Grant a conditional dispensation while the alternative is added to the SIB** ✓
- D) Pause all 8 projects
- E) **Update the Governance Log with the non-conformance, decision, rationale, and risk** ✓

**Why A, C, E:** Assess the alternative substantively; a conditional dispensation fits the 6-week
constraint; the decision trail must be logged. B is impossible (product discontinued); D is
disproportionate for a single-project issue.

---

## 12. Interview Questions

1. **Architecture Governance (G) vs project management?** — Controls *what* is built (conformance)
   vs *how* (budget/time/resources) — complementary.
2. **What is a dispensation and when granted?** — A documented, time-limited accepted deviation;
   granted for vendor limits, time/budget, or regulatory conflicts — always logged.
3. **Effective reviews without slowing delivery?** — Define gates upfront; focus on high-risk
   elements; self-assess + spot-check; architects help, not just judge.
4. **What goes in a Governance Log?** — Date, project, review type, outcome, rationale, risk
   accepted, approver, conditions — the audit trail.
5. **How does Phase G feed the Repository?** — As-built SBBs to Solutions Continuum; decisions to
   Governance Log; new standards to SIB; lessons to Reference Library.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|          PHASE G: IMPLEMENTATION GOVERNANCE — REVISION SHEET        |
+======================================================================+
| PURPOSE: Govern delivery — ensure conformance to the architecture   |
|   Architect is a REFEREE/ADVISOR, not a project manager             |
+----------------------------------------------------------------------+
| KEY OUTPUTS: Architecture Contracts · Compliance Reports ·           |
|   Dispensations (documented) · Governance Log · updated Landscape    |
| COMPLIANCE (FCEND): Fully / Exceptions / Non-conformant / Dispensation|
| NON-COMPLIANCE: Corrective action · Dispensation · Arch change · Escalate|
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Phase G does NOT build — it governs building                  |
|   x Dispensations need Architecture Board approval (not project)  |
|   x Compliance Reviews are Phase G, not Phase H                   |
|   x Governance Log is the key artifact                            |
+======================================================================+
```
