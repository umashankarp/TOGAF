# 16 — Requirements Management

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `15_Requirements_Management.md` + `Session_12_Requirements_Management.md`

---

## 1. Definition

**Requirements Management is NOT a sequential phase.** It is a **continuous process at the hub** of
the ADM wheel, operating throughout every phase from Preliminary through Phase H. It captures,
stores, prioritizes, traces, and feeds architecture requirements across the whole lifecycle.

It answers: *"How do we ensure requirements are captured, tracked, and never lost — no matter which
phase the ADM is in?"*

> **Critical exam fact:** Requirements Management sits at the **CENTRE** of the ADM diagram — always
> active, connecting all phases. It is **not** "Phase I."

---

## 2. Purpose

1. **Store** all requirements in a single Requirements Repository.
2. **Prioritize** requirements (not all carry equal weight).
3. **Identify changes** to requirements as they evolve.
4. **Assess impact** of changes across affected phases.
5. **Ensure requirements are addressed** — each has a home in one or more phases.
6. **Maintain traceability** — source → architecture decision → compliance evidence.
7. **Feed every phase** — each phase both receives from and returns requirements to the hub.

---

## 3. The Hub, Not a Phase

```
               Preliminary
                    |
                Phase A
              /          \
          Phase H        Phase B
             |     Req Mgmt    |
             |      [ * ]      Phase C
          Phase G             |
              \        Phase D
               Phase F -- Phase E

[*] = Requirements Management at the CENTRE — connects to ALL phases,
      always active. Every phase RECEIVES requirements from it and
      SENDS updated requirements BACK to it.
```

---

## 4. Requirement Types

| Type | Meaning | Example |
|------|---------|---------|
| **Business Requirement** | What the business needs the architecture to achieve | "Open accounts online in < 5 min" |
| **Architecture Requirement** | What the architecture must have to support the business | "Auth must support OAuth 2.0 / OIDC" |
| **Functional (NF sub-type)** | What the architecture must *do* | "Provide real-time fraud scoring" |
| **Non-Functional (NFR)** | *How well* it must perform | "API < 200ms at p99; 99.9% availability" |
| **Constraint** | Non-negotiable boundary (technical/financial/regulatory/temporal) | "Core banking can't be replaced until 2027" |
| **Assumption** | Accepted as true; if false, architecture changes | "Vendor delivers API by Q2" |

---

## 5. Key Concepts

### Architecture Requirements Specification (ARS)
The key document capturing Requirements Management output per phase: (1) Business Requirements,
(2) Architecture Requirements (functional + non-functional), (3) Constraints, (4) Assumptions,
(5) Requirement Status (open/addressed/deferred/removed with cross-references).

### Prioritization

| Priority | Criteria | Example |
|----------|----------|---------|
| **Mandatory** | Legal/regulatory | GDPR UK data residency |
| **Critical** | Business-critical | < 5 min account opening |
| **High** | Significant value | 99.9% availability |
| **Medium** | Desirable, good ROI | Audit log export to SIEM |
| **Low** | Nice to have | Custom report formatting |

### Traceability (trace everything)

```
REQ-047 "All API calls authenticated & authorised" (Source: CISO, Phase A · PSD2/GDPR · Critical)
   -> Architecture Decision AD-012: Entra ID selected (Phase E: ABB Auth Service -> SBB Entra ID)
   -> Compliance Criteria AC-WP02-SEC-001 (WP-02 security gate, Month 4)
   -> Status: Addressed · Evidence: Gate 2 PASSED
```

### Requirements Change Assessment

```
CHANGE DETECTED (e.g., new regulation) -> Requirements Management LOGS it
  -> IMPACT ASSESSMENT (which phases affected?) -> FEED to affected phases
  -> ARCHITECTURE UPDATED (affected phases re-run relevant design)
```

### Requirements → Gap Analysis
Every gap is an **unmet requirement**; the solution is how the architecture meets it. Requirements
Management feeds directly into each domain phase's gap analysis.

---

## 6. Inputs and Outputs (to/from all phases)

| Inputs (from) | Outputs (to) |
|---------------|--------------|
| Stakeholders (needs, constraints) | Phase A: confirmed business requirements |
| Phase A–D (vision/business/IS/tech requirements) | Phase B–D: design requirements per domain |
| Phase G (compliance evidence) | Phase E: guide solution selection |
| Phase H (change requests) | Phase F: inform work-package prioritization |
| External (regulatory/market/standards) | Phase G: Architecture Contract compliance criteria |
| | Phase H: changed requirements trigger change assessment |

---

## 7. Real-World Examples

- **Banking:** mid-Phase C, PSD2 mandates account-data APIs in 6 months → REQ logged as Mandatory →
  impacts C/D/E → WP-03 moved to Phase 1; contract gets regulatory criteria.
- **Healthcare:** DCB0129 clinical safety discovered mid-Phase C → Vision updated (safety
  stakeholder added); contracts include DCB0129 evidence gate.
- **Insurance:** GDPR data-residency requirement AT RISK → Phase D constrained to UK Azure regions;
  all projects certify data stays in UK.
- **Manufacturing:** IoT platform fails IEC 61508 safety requirement → non-conformant, dispensation
  rejected → Phase H triggered → new cycle at Phase E.
- **Telecom:** latency requirement (<1ms) conflicts with AES-256 encryption (+2–4ms) → Board
  decision: relax latency to <5ms internal backhaul, keep encryption; documented in ARS.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Treating Requirements Management as a phase | It runs continuously — centre of the ADM wheel |
| No traceability | Trace requirement → decision → compliance evidence |
| Requirements frozen after Phase A | Always open — new requirements arise in any phase |
| No prioritization | Explicit Mandatory/Critical/High/Medium/Low |
| Requirements in a personal notebook | Store in the Repository (single source of truth) |
| Ignoring requirement conflicts | Escalate to the Architecture Board for resolution |
| No impact assessment on change | Every change triggers a formal cross-phase assessment |

---

## 9. Frequently Confused Concepts

1. **Requirements Management vs a phase** — continuous hub vs sequential lettered phase.
2. **Business vs Architecture requirement** — outcome needed vs what the architecture must have.
3. **Functional vs Non-Functional** — what it does vs how well.
4. **Constraint vs Assumption** — fixed boundary vs accepted-as-true condition.
5. **Requirements conflict vs compliance finding** — contradictory requirements vs project
   deviation.

---

## 10. Foundation Exam Questions

**Q1.** Requirements Management is:
- A) A phase between A and B
- B) Optional for large orgs only
- C) **A continuous process at the centre of the ADM diagram** ✓
- D) A PM tool for delivery tracking

**Q2.** Requirements traceability is:
- A) Prioritizing by business value
- B) **The documented relationship between requirements and the architecture decisions that address them** ✓
- C) Identifying conflicts
- D) Estimating cost

**Q3.** A new security requirement appears in Phase D. Correct response:
- A) Defer to next ADM cycle
- B) **Capture it, assess impact across phases, feed it to relevant phases** ✓
- C) Refer to the Board for dispensation
- D) Log it as a compliance risk

**Q4.** A constraint is:
- A) A requirement to achieve
- B) **A restriction limiting design options (technical/organizational/regulatory/temporal)** ✓
- C) A quality attribute
- D) A governance rule

**Q5.** Requirements conflicts must be:
- A) Suppressed
- B) Treated as equal and all satisfied
- C) **Resolved through governance (Architecture Board)** ✓
- D) Ignored until Phase G

---

## 11. Practitioner Scenario

**Scenario:** In Phase D, a latency requirement (REQ-019: <1ms) conflicts with an encryption
requirement (REQ-031: AES-256, +2–4ms). What is the correct Requirements Management response?

- A) Drop the encryption requirement silently
- B) **Log the conflict and escalate to the Architecture Board for a prioritization decision, then update the ARS/ADD** ✓
- C) Let the Phase D architect decide alone
- D) Defer both to Phase H

**Why B:** Conflicts must be resolved through governance, not suppressed. The Board decides
priority (e.g., relax latency to <5ms internally, keep encryption), and the decision is documented
in the ARS for future reference.

---

## 12. Interview Questions

1. **Where does Requirements Management sit?** — The central hub of the ADM wheel, continuous, not
   a lettered phase.
2. **What is traceability and why does it matter?** — Requirement → decision → evidence; enables
   impact assessment and proves fitness for purpose.
3. **New requirement mid-ADM — what do you do?** — Capture, assess cross-phase impact, feed to
   affected phases; requirements are living.
4. **Constraint vs assumption?** — Fixed restriction vs accepted-as-true condition needing
   monitoring.
5. **Why resolve conflicts rather than suppress?** — Suppression yields an architecture satisfying
   neither; governance produces better outcomes.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|                REQUIREMENTS MANAGEMENT — REVISION SHEET            |
+======================================================================+
| POSITION: Central HUB of the ADM wheel — NOT a lettered phase       |
|   Operates CONTINUOUSLY across all phases                           |
+----------------------------------------------------------------------+
| FUNCTIONS: Capture · Store · Maintain · Feed · Trace · Resolve       |
|   conflicts                                                          |
| TYPES: Functional (WHAT) · Non-Functional (HOW WELL) · Constraints · |
|   Assumptions                                                        |
| PRIORITY: Mandatory / Critical / High / Medium / Low                 |
| KEY DOC: Architecture Requirements Specification (ARS)               |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x NOT "Phase I" — a continuous hub                              |
|   x Requirements are NOT captured once in A and frozen           |
|   x NFRs are NOT less important than functional                  |
|   x Conflicts must be RESOLVED, not ignored                      |
+======================================================================+
```
