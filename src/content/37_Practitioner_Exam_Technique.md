# 37 — Practitioner (Part 2) Exam Technique

> **TOGAF 10 — Consolidated Study Guide** · Practitioner
> **Official exam format:** The Open Group, *TOGAF Examinations* datasheet, https://certification.opengroup.org/docs/datasheets/togaf-exams.pdf
> **Official TOGAF Standard (Open Group login required):** https://pubs.opengroup.org/togaf-standard/index.html

Part 2 is passed by judgement, not memory. This page shows how to read a scenario, how gradient scoring rewards you, and the patterns that separate the best answer from the plausible ones.

---

## 1. The Format and What It Rewards

- **8 scenarios, 90 minutes**: about 11 minutes each.
- **Four options per question.** The best scores **5**, the second best **3**, the third **1**, and the distractor **0**.
- **Pass: 24 of 40 points (60%).** You can pass without picking a single best answer: eight second-best answers score 24.
- **Open book.** The Standard is built into the exam. Use it to confirm a term or a phase's steps, not to read from scratch. If you have to look everything up, you'll run out of time.

> **What gradient scoring means for you:** the exam rewards being **close**. Avoid the distractor (0) above all, then choose between the strongest two. A safe, well-governed answer that is slightly too general still earns 3.

---

## 2. A Five-Step Method for Every Scenario

1. **Read the question first, then the scenario.** The question tells you what to look for, for example "what should the architect do next?" or "which approach best addresses the CIO's concern?"
2. **Find the phase.** Ask where in the ADM the organization is. Most scenarios sit in one phase (often Preliminary, A, B to D, E/F or G), and the best answer does what that phase is for.
3. **Find the real concern.** Underline the stakeholder whose worry the question names, and any constraint (deadline, regulation, budget, maturity, agile teams).
4. **Eliminate the distractor.** It usually breaks a basic rule: it skips a phase, ignores governance, lets one person decide alone, or picks technology before understanding the business.
5. **Rank the remaining three.** The best answer is usually the most **complete and TOGAF-aligned**: it addresses the named concern, uses the right technique for the phase, involves the right stakeholders, and keeps governance intact.

---

## 3. Patterns of the Best Answer

| The best answer usually… | The weaker answers usually… |
|---|---|
| Works **within the ADM** and the current phase's purpose | Jump ahead (choose products in Phase B) or skip back without reason |
| **Engages stakeholders** and addresses their stated concerns | Have the architect decide alone, or ignore the named stakeholder |
| Uses **governance**: Architecture Board, compliance review, dispensation, change request | Approve informally, or reject outright with no route forward |
| Applies the **right technique** for the situation (business scenarios, gap analysis, readiness assessment, value assessment) | Use a generic project-management step instead |
| **Tailors** the ADM to the context (maturity, agile, regulation) | Apply the ADM rigidly, or drop it entirely |
| Is **balanced**: delivers value and manages risk | Optimize one thing (speed, cost, purity) at the expense of everything else |
| Starts from **business goals and principles** | Start from technology preferences |

---

## 4. Recurring Scenario Types and Where to Look

| Scenario type | What the best answer tends to do | Look in |
|---|---|---|
| New EA practice, low maturity | Establish the capability first: principles, governance, a tailored framework, scope sized to maturity | Preliminary ([06](06_Preliminary_Phase.md), [27](27_Architecture_Capability.md)) |
| Unclear or contested scope | Use business scenarios and stakeholder analysis to agree the vision and scope; document in the Statement of Architecture Work | Phase A ([07](07_Phase_A_Architecture_Vision.md), [31](31_Business_Scenarios_Readiness.md)) |
| Many stakeholders, conflicting concerns | Stakeholder map, concerns, and views tailored to each group | [17](17_Stakeholder_Management.md), [18](18_Views_Viewpoints.md) |
| Merger, consolidation, rationalization | Baseline and target per domain, gap analysis, then consolidated work packages | B to E ([24](24_Gap_Analysis_ADD.md), [35](35_Migration_Planning_Techniques.md)) |
| Too much to deliver at once | Transition Architectures and value/risk prioritization | E/F ([12](12_Phase_E_Opportunities_Solutions.md), [13](13_Phase_F_Migration_Planning.md)) |
| Organization not ready for change | Business Transformation Readiness Assessment; treat weak factors as risks with actions | [31](31_Business_Scenarios_Readiness.md), [30](30_Risk_Management.md) |
| Project breaks a principle or standard | Compliance review, then a dispensation with conditions and a time limit, or a change request if the standard is wrong | G ([14](14_Phase_G_Implementation_Governance.md), [25](25_Architecture_Governance.md)) |
| Something changes after implementation | Assess impact: small change handled within the current architecture, large change triggers a new cycle | H ([15](15_Phase_H_Change_Management.md)) |
| Agile teams want to skip architecture | Iterate the ADM at the right level and keep just enough architecture and governance | [23](23_ADM_Iteration_Partitioning.md), [33](33_TOGAF_With_Other_Frameworks.md) |
| Large enterprise, several units | Partition the architecture (Strategic, Segment, Capability) with shared principles and standards | [23](23_ADM_Iteration_Partitioning.md) |

---

## 5. Distractor Tells

An option is very likely the 0-point distractor if it:

- **Skips or reverses the ADM** for no stated reason ("go straight to implementation", "defer the vision").
- **Removes governance** ("let the project decide", "approve without review").
- **Is absolute** ("reject the project", "mandate a single vendor everywhere", "ignore the regulator's concern").
- **Picks technology first** before business needs are understood.
- **Ignores the concern named in the question.**

---

## 6. Time Plan

| Time | Do |
|---|---|
| 0–80 min | About 10 minutes per scenario. If one is taking more than 14 minutes, choose your best option, flag it, and move on. |
| 80–90 min | Revisit flagged questions. Make sure every question has an answer. A blank scores 0, while any choice may score. |

---

## 7. Worked Example

**Scenario (short).** A retailer's board has approved a move to online-first sales. The new Chief Digital Officer wants an architecture "in six weeks". Business units disagree on priorities, and the enterprise has a small EA team that has never used TOGAF formally.

**Question.** What should the architect do first?

| Option | Score | Why |
|---|---|---|
| Run a short Preliminary Phase to agree principles, governance and a tailored ADM sized to the six weeks; then in Phase A use business scenarios with the business units to agree a scoped vision and record it in a Statement of Architecture Work | **5** | Establishes what's missing (capability, governance), tailors to the deadline, resolves the conflict through stakeholder engagement, and produces the right Phase A outputs |
| Start Phase A immediately: interview the business units, draft the Architecture Vision and present it to the CDO for approval | **3** | Right phase and engages stakeholders, but skips establishing governance and principles in an organization that lacks them |
| Ask the CDO to rank the business units' priorities and build the architecture around the top one | **1** | Fast, but avoids stakeholder engagement and narrows scope without analysis |
| Select an e-commerce platform now so delivery can start, and document the architecture afterwards | **0** | Technology first, skips the ADM and governance |

---

## 8. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Best answer (5 points)** | The option that most completely applies the Standard to the scenario's stated concern and phase | NOT necessarily the only "correct" action; others may be partly right |
| **Distractor (0 points)** | The option that conflicts with the Standard or ignores the scenario | NOT always obviously wrong; it often sounds decisive |
| **Scenario phase** | The ADM phase the organization is in, which determines what the best action is | NOT always stated; infer it from what has and hasn't been done |
| **Named concern** | The stakeholder worry or constraint the question explicitly asks you to address | NOT background detail; the best answer must address it |
