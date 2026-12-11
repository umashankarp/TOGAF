# 35 — Migration Planning Techniques and Architecture Alternatives

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Where this sits in the Standard:** *ADM Techniques* document, chapters on Migration Planning Techniques and on Architecture Alternatives and Trade-Offs.
> **Official site (Open Group login required):** https://pubs.opengroup.org/togaf-standard/index.html

---

## 1. Why These Techniques Matter

Phases E and F turn the gaps found in Phases B, C and D into a plan that can be funded and delivered. The ADM Techniques document gives a small set of tools for that job. Foundation questions ask what each tool is for and in which phase it is used. Practitioner scenarios ask which tool fits a situation, for example a sponsor who wants to know which work packages deliver value soonest at the lowest risk.

| Technique | Main phase | One-line purpose |
|---|---|---|
| Implementation Factor Catalog | E | Record the factors that affect how the architecture can be implemented, and what to do about each |
| Consolidated Gaps, Solutions and Dependencies Matrix | E | Bring together the gaps from every domain, the possible solutions, and the dependencies between them |
| Architecture Definition Increments Table | E, F | Plan the architecture as a series of increments (Transition Architectures) and the projects in each |
| Transition Architecture State Evolution Table | E, F | Show how each building block changes state across the Transition Architectures |
| Business Value Assessment Technique | F | Compare work packages by business value against risk to set priorities |

---

## 2. Implementation Factor Catalog

> **Name change.** TOGAF 10 calls this the **Implementation Factor Catalog** (ADM Techniques, Migration Planning Techniques). TOGAF 9 called it the *Implementation Factor Assessment and Deduction Matrix*, and much training material still uses that name. Both refer to the same technique.

**What it is:** a matrix that lists the **implementation factors**, the things that affect how the change can be carried out, and the conclusions drawn from each.

**Columns:**

| Column | Content |
|---|---|
| **Factor** | The issue that will shape implementation, for example risk, an issue, a constraint, an assumption or a dependency |
| **Description** | What the factor is and why it matters |
| **Deduction** | The conclusion or action that follows, for example "phase the rollout by region" |

**Typical factors:** risks, issues, assumptions, dependencies, actions, and any constraint on the implementation such as funding cycles, skills, or regulatory deadlines.

**Example row:**

| Factor | Description | Deduction |
|---|---|---|
| Change freeze in Q4 | Retail peak trading forbids production change from October to December | Schedule no cut-overs in Q4; plan Transition Architecture 1 to complete by September |

**When:** Phase E, early, before work packages are formed. Its deductions shape the implementation approach.

---

## 3. Consolidated Gaps, Solutions and Dependencies Matrix

**What it is:** one matrix that pulls together the gap analysis results from **all** domains (Business, Data, Application, Technology), with the **potential solutions** and the **dependencies** between gaps.

**Columns:**

| Column | Content |
|---|---|
| **No.** | Reference number |
| **Architecture** | The domain the gap came from (Business, Data, Application, Technology) |
| **Gap** | The gap from the domain gap analysis |
| **Potential Solutions** | Candidate ways to close the gap |
| **Dependencies** | Other gaps or solutions this depends on |

**Why it matters:** gaps are found per domain, but they must be solved together. A new customer data platform (Data gap) may depend on a new integration platform (Technology gap). The matrix makes these links visible, so related gaps are grouped into the same **work package**.

**When:** Phase E. It is the main input for identifying work packages.

---

## 4. Architecture Definition Increments Table

**What it is:** a table that lays out the architecture as a series of **increments**, each one a **Transition Architecture**, and lists the projects or work packages that deliver each increment.

```
ARCHITECTURE DEFINITION INCREMENTS TABLE (simplified)
=====================================================

 Project / work package   | Transition Arch 1 | Transition Arch 2 | Transition Arch 3
                          | (end Year 1)      | (end Year 2)      | (Target)
 -------------------------+-------------------+-------------------+-------------------
 Customer data platform   | Build core MDM    | Add analytics     | Real-time feeds
 Online channel           | New web portal    | Mobile app        | Personalisation
 Legacy CRM               | Read-only         | Decommissioned    |
```

**Why it matters:** it shows what the enterprise will look like at each stable step, so each Transition Architecture delivers usable business value rather than half-finished components.

**When:** Phase E (draft) and Phase F (finalized).

---

## 5. Transition Architecture State Evolution Table

**What it is:** a table showing the **state of each architecture building block** in each Transition Architecture. States are usually given as the solution in use, or as labels such as new, retained, changed or retired.

```
TRANSITION ARCHITECTURE STATE EVOLUTION TABLE (simplified)
==========================================================

 Building block (ABB)     | Transition Arch 1 | Transition Arch 2 | Target
 -------------------------+-------------------+-------------------+------------------
 Customer Management      | Legacy CRM        | New CRM (pilot)   | New CRM
 Payment Processing       | Legacy gateway    | Legacy gateway    | Cloud gateway
 Identity Management      | On-prem directory | Cloud IdP         | Cloud IdP
```

**Difference from the Increments Table:** the Increments Table is organized by **project** (what each project delivers in each increment). The State Evolution Table is organized by **building block** (what state each block is in at each increment). Both are views across the same Transition Architectures.

**When:** Phases E and F.

---

## 6. Business Value Assessment Technique

**What it is:** a way to compare work packages (or projects) by plotting each on a **value index** against a **risk index**.

```diagram
{
  "type": "quadrant",
  "title": "Business value assessment matrix",
  "x": {
    "label": "Risk",
    "low": "High",
    "high": "Low"
  },
  "y": {
    "label": "Value",
    "low": "Low",
    "high": "High"
  },
  "cells": [
    {
      "title": "Do these with care",
      "text": "High value, high risk",
      "tone": "flag"
    },
    {
      "title": "Do these first",
      "text": "High value, low risk",
      "tone": "pass"
    },
    {
      "title": "Avoid / rethink",
      "text": "Low value, high risk",
      "tone": "fail"
    },
    {
      "title": "Quick wins only if cheap",
      "text": "Low value, low risk"
    }
  ]
}
```

**Value index** criteria typically include compliance, contribution to strategy, financial benefit, and visibility to stakeholders. **Risk index** criteria typically include size and complexity, technology novelty, organizational capacity, and the impact if it fails. The criteria and weightings are agreed with stakeholders, so the ranking reflects the enterprise's priorities rather than the architect's.

**When:** Phase F, when work packages are prioritized and sequenced into the Implementation and Migration Plan.

---

## 7. Architecture Alternatives and Trade-Offs

**What it is:** the ADM Techniques document describes how to develop **more than one candidate architecture** and choose between them openly, instead of presenting a single design as the only option.

**The approach:**

1. **Identify alternatives.** Develop two or more candidate architectures (or solution options) that could meet the requirements. Alternatives can be considered in Phase A (at the vision level), in Phases B, C and D (per domain), and in Phase E (solution options).
2. **Define the criteria.** Agree the criteria for comparing them with stakeholders: for example cost, time to deliver, risk, fit with Architecture Principles, and how well each meets the stakeholders' concerns.
3. **Assess each alternative** against the criteria, often in a trade-off matrix that shows strengths and weaknesses side by side.
4. **Select and record.** Choose an alternative with the stakeholders, and **record the rationale** (for example in the Architecture Definition Document), so later decisions and governance can see why it was chosen.

**Exam signals:**
- The trade-off decision is made **with stakeholders**, not by the architect alone.
- The **rationale is documented**.
- Trade-offs are measured against **stakeholder concerns, requirements and Architecture Principles**.

---

## 8. How the Techniques Fit Together in Phases E and F

```
PHASES B, C, D: domain gap analysis
        │
        ▼
PHASE E
  1. Implementation Factor Catalog                            (what constrains delivery?)
  2. Consolidated Gaps, Solutions and Dependencies Matrix    (all gaps, solutions, links)
  3. Group gaps into work packages
  4. Architecture Definition Increments Table                (increments = Transition Architectures)
  5. Transition Architecture State Evolution Table           (each block's state per increment)
        │
        ▼
PHASE F
  6. Business Value Assessment                               (value vs risk per work package)
  7. Finalize the Architecture Roadmap and the Implementation and Migration Plan
```

---

## 9. Common Mistakes

| # | Mistake | Correct view |
|---|---|---|
| 1 | Doing gap analysis for the first time in Phase E | Gaps are found in B, C and D; Phase E **consolidates** them |
| 2 | Treating the Increments Table and State Evolution Table as the same | Increments = by project per increment; State Evolution = by building block per increment |
| 3 | Prioritizing work packages by technical convenience | Business Value Assessment ranks by **business value against risk** |
| 4 | Presenting one design as the only option | Develop alternatives, agree criteria with stakeholders, record the rationale |
| 5 | Placing Business Value Assessment in Phase A | It is a Phase F prioritization technique (business value is also considered when drafting the roadmap in E) |

---

## 10. Foundation Exam Questions

**Q1.** Which technique brings together the gaps identified in all architecture domains, their potential solutions and the dependencies between them?
- A) Implementation Factor Catalog
- B) **Consolidated Gaps, Solutions and Dependencies Matrix** ✓
- C) Business Value Assessment
- D) Transition Architecture State Evolution Table

**Q2.** What does the Business Value Assessment technique compare?
- A) Baseline and Target building blocks
- B) Stakeholder power and interest
- C) **Work packages by value index and risk index** ✓
- D) Architecture maturity across capability areas

**Q3.** In which phase is the Implementation Factor Catalog first produced?
- A) Phase A
- B) Phase C
- C) **Phase E** ✓
- D) Phase G

**Q4.** Which table shows the state of each architecture building block across successive Transition Architectures?
- A) Architecture Definition Increments Table
- B) **Transition Architecture State Evolution Table** ✓
- C) Consolidated Gaps, Solutions and Dependencies Matrix
- D) Requirements Impact Assessment

---

## 11. Practitioner Scenario

**Scenario.** A government agency has finished Phases B to D for a benefits modernization programme. There are 40 gaps across all four domains. The sponsor wants to know which work should start first, and the finance director insists the first release must not risk the annual benefits uprating in April.

**Best answer (5 points):** Consolidate the gaps in a Consolidated Gaps, Solutions and Dependencies Matrix, record the April uprating in the Implementation Factor Catalog (with the deduction that no cut-over may touch payment systems before April), group gaps into work packages, then use a Business Value Assessment agreed with stakeholders to rank work packages by value against risk, and define the first Transition Architecture around high-value, low-risk packages that avoid the payment systems.

**Why the other options score less:** sequencing by technical layer (infrastructure first) ignores business value; letting the sponsor pick favourites skips agreed criteria; starting delivery without consolidating gaps misses cross-domain dependencies.

---

## 12. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|---|---|
| Gap analysis vs consolidated gaps | Domain gaps are found in **B, C, D**; consolidated in **E** |
| Increments vs State Evolution | **Project** view vs **building block** view of the same Transition Architectures |
| Value assessment axes | **Value** index against **risk** index |
| Implementation factors | Things that affect **how** change can be delivered, recorded with a **deduction** |
| Trade-offs | Agreed **with stakeholders**, rationale **recorded** |

---

## 13. 30-Second Memory Aid

**"I Can Define The Business value":** **I**mplementation factors → **C**onsolidated gaps → **D**efinition increments → **T**ransition state evolution → **B**usiness value assessment.

```
+==================================================================+
| MIGRATION PLANNING TECHNIQUES - ONE BOX                          |
+==================================================================+
| E | Implementation Factor Catalog (TOGAF 9: Assessment & Deduction Matrix) |
| E | Consolidated Gaps, Solutions & Dependencies Matrix            |
| E/F | Architecture Definition Increments Table (by project)       |
| E/F | Transition Architecture State Evolution Table (by block)    |
| F | Business Value Assessment (value index vs risk index)         |
+------------------------------------------------------------------+
| ALTERNATIVES & TRADE-OFFS: several options -> agreed criteria -> |
| assess -> choose WITH stakeholders -> record the rationale       |
+==================================================================+
```

---

## 14. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Implementation Factor Catalog** | Phase E catalog (TOGAF 9: Implementation Factor Assessment and Deduction Matrix) listing factors that affect implementation (risks, issues, assumptions, dependencies, constraints), their description and the deduction drawn | NOT a risk register for the whole programme; it captures factors shaping the implementation approach |
| **Consolidated Gaps, Solutions and Dependencies Matrix** | Phase E matrix combining gaps from all domains with potential solutions and dependencies | NOT where gaps are first found; domain gap analysis happens in B, C and D |
| **Architecture Definition Increments Table** | Table showing which projects deliver what in each Transition Architecture | NOT organized by building block; that is the State Evolution Table |
| **Transition Architecture State Evolution Table** | Table showing the state of each building block in each Transition Architecture | NOT a project plan; it describes architecture states |
| **Business Value Assessment** | Technique comparing work packages on a value index against a risk index to set priorities | NOT a business case; it ranks options, it does not justify the programme |
| **Work Package** | A set of actions grouped to close related gaps and deliver a business outcome | NOT a single gap; it groups related gaps and solutions |
| **Architecture Alternatives and Trade-Offs** | Developing several candidate architectures, comparing them against agreed criteria with stakeholders, and recording the choice and rationale | NOT the architect choosing alone, and NOT a vendor bake-off only |
