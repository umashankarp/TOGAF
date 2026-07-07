# TOGAF 10 — Complete Study Guide (Consolidated)

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> A single, deduplicated study set merging the detailed numbered guide with the Session
> revision-coach series. Original files are left untouched; these consolidated files live in the
> `Consolidated/` folder.

---

## How to Use This Guide

Each topic file follows a consistent structure: definition → core concepts → tables and ASCII
diagrams → mnemonics → real-world examples → common mistakes → frequently confused concepts →
Foundation exam questions → practitioner scenario → interview questions → a five-minute revision
sheet. Correct exam answers are marked with ✓.

- **First pass:** read topics 1–16 in order (the Preliminary Phase through the full ADM cycle plus
  Requirements Management).
- **Cross-cutting depth:** topics 17–25 cover the concepts that span the whole ADM.
- **Self-test:** finish with the mock exam (topic 26).

---

## Part 1 — Core Framework & ADM Phases

| # | Topic | Consolidated File |
|---|-------|-------------------|
| 01 | TOGAF Overview | [01_TOGAF_Overview.md](01_TOGAF_Overview.md) |
| 02 | ADM Cycle Overview | [02_ADM_Cycle_Overview.md](02_ADM_Cycle_Overview.md) |
| 03 | Architecture Content Framework | [03_Architecture_Content_Framework.md](03_Architecture_Content_Framework.md) |
| 04 | Enterprise Continuum | [04_Enterprise_Continuum.md](04_Enterprise_Continuum.md) |
| 05 | Architecture Repository | [05_Architecture_Repository.md](05_Architecture_Repository.md) |
| 06 | Preliminary Phase | [06_Preliminary_Phase.md](06_Preliminary_Phase.md) |
| 07 | Phase A — Architecture Vision | [07_Phase_A_Architecture_Vision.md](07_Phase_A_Architecture_Vision.md) |
| 08 | Phase B — Business Architecture | [08_Phase_B_Business_Architecture.md](08_Phase_B_Business_Architecture.md) |
| 09 | Phase C — Data Architecture | [09_Phase_C_Data_Architecture.md](09_Phase_C_Data_Architecture.md) |
| 10 | Phase C — Application Architecture | [10_Phase_C_Application_Architecture.md](10_Phase_C_Application_Architecture.md) |
| 11 | Phase D — Technology Architecture | [11_Phase_D_Technology_Architecture.md](11_Phase_D_Technology_Architecture.md) |
| 12 | Phase E — Opportunities & Solutions | [12_Phase_E_Opportunities_Solutions.md](12_Phase_E_Opportunities_Solutions.md) |
| 13 | Phase F — Migration Planning | [13_Phase_F_Migration_Planning.md](13_Phase_F_Migration_Planning.md) |
| 14 | Phase G — Implementation Governance | [14_Phase_G_Implementation_Governance.md](14_Phase_G_Implementation_Governance.md) |
| 15 | Phase H — Change Management | [15_Phase_H_Change_Management.md](15_Phase_H_Change_Management.md) |
| 16 | Requirements Management | [16_Requirements_Management.md](16_Requirements_Management.md) |

## Part 2 — Cross-Cutting Concepts

| # | Topic | Consolidated File |
|---|-------|-------------------|
| 17 | Stakeholder Management | [17_Stakeholder_Management.md](17_Stakeholder_Management.md) |
| 18 | Views & Viewpoints | [18_Views_Viewpoints.md](18_Views_Viewpoints.md) |
| 19 | Architecture Principles | [19_Architecture_Principles.md](19_Architecture_Principles.md) |
| 20 | Building Blocks (ABBs & SBBs) | [20_Building_Blocks.md](20_Building_Blocks.md) |
| 21 | Reference Models (TRM & III-RM) | [21_Reference_Models.md](21_Reference_Models.md) |
| 22 | Architecture Capability & Maturity | [22_Architecture_Maturity.md](22_Architecture_Maturity.md) |
| 23 | ADM Iteration & Partitioning | [23_ADM_Iteration_Partitioning.md](23_ADM_Iteration_Partitioning.md) |
| 24 | Gap Analysis & the ADD | [24_Gap_Analysis_ADD.md](24_Gap_Analysis_ADD.md) |
| 25 | Architecture Governance & the Board | [25_Architecture_Governance.md](25_Architecture_Governance.md) |

## Part 3 — Practice

| # | Topic | Consolidated File |
|---|-------|-------------------|
| 26 | Mock Exam 1 (Foundation) | [26_Mock_Exam.md](26_Mock_Exam.md) |

---

## Quick-Reference: The ADM at a Glance

```
                        Preliminary
                             |
                         Phase A  (Architecture Vision)
                        /                \
              Phase H                      Phase B  (Business)
        (Change Mgmt)          [ Requirements ]        |
                  |             [  Management  ]     Phase C  (Data + Application)
              Phase G                (HUB)              |
     (Implementation Gov.)                          Phase D  (Technology)
                    \                                 /
                     Phase F -------- Phase E --------
                  (Migration       (Opportunities
                    Planning)       & Solutions)

Requirements Management sits at the CENTRE, active throughout every phase.
```

## Key Mnemonics Across the Guide

| Mnemonic | Topic |
|----------|-------|
| **BDAT** — Business, Data, Application, Technology | The four architecture domains |
| **NSRIM** — Name, Statement, Rationale, Implications, Risk | Architecture Principle components |
| **PPTCG** — People, Process, Technology, Culture, Governance | Architecture Capability dimensions |
| **REAP** — Retain, Eliminate, Acquire/Create, Promote | Gap Analysis dispositions |
| **ASIM** — Actively manage, Satisfy, Inform, Monitor | Power/Interest Grid strategies |
| **Concerns → Viewpoints → Views** | Stakeholder-driven communication chain |
| **ABB = WHAT, SBB = HOW** | Building Blocks |
| **III-RM sits on top of the TRM** | Reference Models |
| Compliance: Irrelevant → Consistent → Compliant → Conformant → Fully Conformant | Phase G |
