# 13 — Phase F: Migration Planning

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `12_Phase_F_Migration_Planning.md` + `Session_10_Phase_F_Migration_Planning.md`

---

## 1. Definition

**Phase F (Migration Planning)** takes the Architecture Roadmap from Phase E and turns it into a
detailed, funded, resourced **Implementation and Migration Plan**, coordinating with portfolio,
programme, and project management.

It answers: *"We know WHAT work packages are needed and in what sequence — now HOW do we formally
plan, fund, and resource delivery?"*

> **Phase E = what and in what order** (initial roadmap). **Phase F = how much, who, when, funded**
> (detailed plan + **finalized** roadmap). Compliance reviews are **Phase G**, not F.

---

## 2. Purpose

1. **Finalize the Migration Plan** — detailed, funded, resourced.
2. **Prioritize work packages** — formal cost-benefit and priority ranking.
3. **Coordinate with corporate portfolio/programme management.**
4. **Confirm resources and funding.**
5. **Finalize the Architecture Roadmap** — the definitive version.

---

## 3. Key Activities

```
1. Confirm management framework interactions (portfolio/programme/project)
2. Assign business value to each work package (cost-benefit)
3. Estimate resource requirements (people, budget, timeline)
4. Prioritize migration projects (value x risk x dependencies)
5. Generate the FINAL Architecture Roadmap (funded, approved)
6. Generate the Implementation and Migration Plan
7. Establish the Architecture Contract (compliance criteria for Phase G)
```

Phase F also runs a **Business Transformation Readiness Assessment** — the organization's capacity
to absorb the change (a technique used across Phases E–F).

---

## 4. Inputs and Outputs

| Inputs | Outputs |
|--------|---------|
| Architecture Roadmap (initial), Work Packages, Transition Architectures (E) | **Implementation and Migration Plan** |
| Implementation & Migration Strategy (E) | **Architecture Roadmap (FINAL)** |
| ADD + Architecture Requirements Spec (B/C/D) | **Architecture Contract** (compliance criteria) |
| Corporate portfolio/programme plan (PMO) | Updated Business Case (per WP) |
| Financial forecasts/budgets | Transition Architecture milestones/signposts |

---

## 5. Core Concepts

### Work Package Prioritization

```
WORK PKG | BUSINESS VALUE | TECH RISK | STRATEGIC FIT | COMPLEXITY | PRIORITY
WP-01    | HIGH           | LOW       | HIGH          | LOW        | 1st
WP-04    | HIGH           | MEDIUM    | HIGH          | MEDIUM     | 2nd
WP-03    | HIGH           | HIGH      | HIGH          | HIGH       | 4th
Rule: HIGH value + LOW risk = do first · HIGH value + HIGH risk = govern carefully
      LOW value + LOW risk = opportunistic · LOW value + HIGH risk = challenge need
```

### Migration Plan vs Architecture Roadmap
The Migration Plan adds project owners, budgets, teams, dependencies, and milestones — it is
detailed, resourced, and funded, whereas the Roadmap is a high-level sequence.

### Architecture Contract (defined in F, enforced in G)
A formal agreement defining what implementation projects must deliver, which principles/standards
they must follow, and the compliance checkpoints — "a legal brief for the implementation team."

### Coordination with Portfolio Management (the architecture → delivery handoff)

```
ARCHITECTURE WORLD (Phase F)      DELIVERY WORLD (PMO)
Architecture Roadmap        -->   Programme Plan
Work Packages               -->   Projects
Transition Architectures    -->   Programme Milestones
Architecture Contracts      -->   Project Mandates
Migration Plan              -->   Portfolio Register Entry
```

---

## 6. Key Artifacts

| Type | Artifact |
|------|----------|
| **Plan** | Implementation and Migration Plan; Migration Plan (detailed schedule) |
| **Diagram** | Architecture Roadmap (final) |
| **Document** | Updated Business Case; Architecture Contract |
| **Matrix** | Project/Work Package Priority Matrix |

---

## 7. Real-World Examples

- **Banking:** quick wins first (digital account opening); foundation concurrent (cloud, API
  gateway); risky core-banking replacement deferred to Year 3; DORA compliance escalated to Year 1
  (hard deadline). Budget: Y1 £8M, Y2 £12M, Y3 £15M.
- **Healthcare (NHS EPR):** site-by-site rollout; smallest/lowest-risk site as pilot; 3-month
  parallel run mandatory per site (hospitals can't go offline).
- **Retail:** prioritize by revenue impact; November–December is a **freeze period** — roadmap
  restructured around it.
- **Government:** GOV.UK Verify identity is a blocking dependency for 40 services → moved to Month
  1–3; budget reforecast delays other WPs.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Treating Phase F as just a Gantt chart | Include Architecture Contracts, not only timelines |
| No formal prioritization | Use explicit value/risk/dependency criteria |
| Ignoring corporate planning cycles | Align milestones to financial planning |
| Underestimating transition costs | Include dual-running, migration, training |
| No freeze windows identified | Identify blackout dates (peak trading, regulatory) |
| Not engaging programme management | Produce a plan the PMO can execute |

---

## 9. Frequently Confused Concepts

1. **Phase E vs Phase F** — what/order vs how/funded.
2. **Architecture Roadmap vs Migration Plan** — high-level sequence vs detailed resourced plan.
3. **Architecture Contract vs Statement of Architecture Work** — implement commission (F/G) vs
   design commission (A).
4. **Migration Plan vs project plan** — programme-level vs single-project detail.
5. **Phase F vs Phase G** — planning delivery vs governing delivery / compliance reviews.

---

## 10. Foundation Exam Questions

**Q1.** Phase F primarily produces:
- A) The initial roadmap  B) Target design  C) **The detailed Migration Plan and finalized Architecture Roadmap** ✓  D) Architecture Principles

**Q2.** The Migration Plan differs from the Architecture Roadmap because:
- A) It covers business vs technology
- B) **It is detailed, resourced, and funded; the Roadmap is a high-level sequence** ✓
- C) The Board vs PMs produce them
- D) It covers only transition architectures

**Q3.** Work packages are prioritized using:
- A) Technology complexity alone
- B) Stakeholder politics
- C) **Business value, strategic fit, technical risk, and delivery complexity** ✓
- D) Alphabetical order

**Q4.** Phase F and programme management:
- A) Phase F replaces it
- B) They run independently
- C) **Phase F coordinates with and feeds into programme/portfolio management** ✓
- D) Phase F applies only to small projects

**Q5.** Which phase produces the FINAL (not initial) Architecture Roadmap?
- A) Phase E  B) **Phase F** ✓  C) Phase G  D) Phase D

**Q6.** After Phase F, the architect proceeds to:
- A) Phase E  B) Phase D  C) Phase H  D) **Phase G** ✓

---

## 11. Practitioner Scenario

**Scenario:** A retailer finished Phase E with 18 work packages. CPO allows max 5 simultaneous WPs;
CFO confirms £10M for Year 1; the core ERP has a vendor upgrade deadline in Month 8; Nov–Dec is a
freeze period. THREE most important Phase F actions?

- A) **Place the ERP upgrade as a time-constrained mandatory WP before Month 8** ✓
- B) Reduce work packages from 18 to 5
- C) **Sequence the 18 WPs into Year 1/Year 2 within the £10M and 5-simultaneous limits** ✓
- D) Return to Phase E to change the roadmap
- E) **Mark Nov–Dec as a delivery freeze and adjust all milestones** ✓

**Why A, C, E:** The ERP deadline and freeze period are hard constraints; budget and WIP limits
drive sequencing. B is wrong (scope is set by gap analysis); D is unnecessary (design stays valid,
delivery plan adapts).

---

## 12. Interview Questions

1. **Phase E vs Phase F?** — What/order (initial roadmap) vs funded, resourced Migration Plan.
2. **How does Phase F relate to project management?** — It's the architecture→delivery handoff:
   WP definitions, priorities, and the Architecture Contract feed project initiation.
3. **What is an Architecture Contract and when produced?** — Compliance criteria defined in F,
   enforced in G.
4. **Budget insufficient for the full plan?** — Prioritize high-value/low-risk WPs; produce a
   phased business case; escalate to Board/sponsors (governance decision).
5. **What is a quick win in Phase F prioritization?** — High-visibility, low-risk WP delivered
   early to build confidence and secure continued funding.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|              PHASE F: MIGRATION PLANNING — REVISION SHEET           |
+======================================================================+
| PURPOSE: Turn the Roadmap into a funded, resourced delivery plan    |
|   Phase E = WHAT & ORDER · Phase F = HOW (resources/costs/time)     |
+----------------------------------------------------------------------+
| KEY OUTPUTS: Implementation & Migration Plan · Architecture Roadmap  |
|   (FINAL) · Architecture Contracts · Business Cases (per WP)        |
| PRIORITIZE BY: value / strategic fit / risk / complexity (VRD)      |
| RESPECT: budget · change capacity · regulatory deadlines · freezes  |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Roadmap is FIRST produced in E; FINALIZED in F                |
|   x Phase F does NOT do compliance reviews (that is Phase G)      |
|   x Implementation & Migration Plan != Architecture Roadmap       |
+======================================================================+
```
