# 28 — Study Prompt System (Knowledge Guides · Quiz Mode · Mock Test Generator)

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Purpose:** The reusable prompts that generated and maintain this guide, plus the self-test modes.
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition*
> https://pubs.opengroup.org/togaf-standard/

---

## 1. What This File Is For

This repository contains 27 topic files. This file contains the **prompts that produce and drill them**, so study output stays consistent in structure and exam-literal in wording.

| Mode | Use When | Prompt |
|------|----------|--------|
| **Knowledge Guide** | Building or rebuilding a topic file from scratch | §3 |
| **Quiz Me** | You've read a topic and want active recall | §5 |
| **Mock Test Generator** | You want a timed, full-paper simulation | §6 |
| **Grade Me** | After attempting a generated paper | §7 |

**Rule of thumb:** run the Knowledge Guide prompt **once per topic block**, not across all of TOGAF at once. Quality drops sharply when the ask is too broad.

---

## 2. ⚠️ Exam Format — Corrected Facts

Several widely circulated study prompts (including the one this file is based on) state exam parameters that do **not** match the current Open Group specification. Use the figures in this table — they are what the exam registration pages state.

| Parameter | ❌ Commonly Stated (wrong) | ✅ Open Group Actual |
|-----------|---------------------------|---------------------|
| Part 1 — time | 40 minutes | **60 minutes** |
| Part 1 — questions | 40 | 40 ✓ |
| Part 1 — pass mark | 55% (22/40) | **60% (24/40)** |
| Part 1 — book | Closed | Closed ✓ |
| Part 2 — time | 60 minutes | **90 minutes** |
| Part 2 — questions | 8 scenarios | 8 scenarios ✓ |
| Part 2 — pass mark | 55% | **60% (24 of 40 points)** |
| Part 2 — book | *(unstated)* | **Open book** (reference built into the exam) |

> **The 55% figure is the single most common error in TOGAF study material.** It was the TOGAF 9 Foundation pass mark. Under TOGAF 10, **both papers require 60%**.

**Full current specification:**

| | Part 1 — Foundation (Level 1) | Part 2 — Practitioner (Level 2) |
|---|---|---|
| **Official name / code** | TOGAF Enterprise Architecture Part 1 — **OGEA-101** | TOGAF Enterprise Architecture Part 2 — **OGEA-102** |
| **Questions** | 40 multiple choice | 8 scenario questions |
| **Time** | 60 minutes | 90 minutes |
| **Scoring** | 1 point per question | **Gradient: 5 / 3 / 1 / 0 points** per question (max 5 × 8 = 40) |
| **Pass mark** | **60% — 24 of 40** | 60% — **24 of 40 points** |
| **Book** | Closed book | Open book (reference built into the exam, via the REFERENCE button) |
| **Syllabus weighting** | Concepts 8 · ADM 14 · ADM Techniques 6 · Applying the ADM 4 · Governance 3 · Architecture Content 5 | Scenario-based across the syllabus |
| **Prerequisite** | None | Must hold/pass Part 1 (or sit the combined exam) |
| **Combined exam** | 48 questions, 150 minutes — both parts in one sitting | |
| **Extra time** | Additional time is available where English is not the candidate's first language — check at booking | |

> **Gradient scoring is the single biggest Practitioner surprise.** There is no single "right" answer. Each question has one **best** answer (5 points), a **second-best** (3 points), a **third** (1 point), and a **distractor** (0 points). You are rewarded for picking the *most* correct action, not merely a defensible one. Never leave a Practitioner question blank — a guess can still score 1 or 2.

---

## 3. Master Prompt — Build a Topic Knowledge Guide

Copy this block, fill in the `MY GOAL` line, and send.

```
You are an expert TOGAF 10 trainer preparing me for the Open Group TOGAF 10
Foundation and Practitioner certification exams (two separate papers: Part 1
Foundation - multiple choice on concepts/terminology, and Part 2 Practitioner -
scenario-based application questions).

MY GOAL: [swap this line — see the topic cycle table]

Create a knowledge guide with this structure:

1. CORE DEFINITION
   - Precise, exam-accurate definition of the topic (match Open Group wording,
     not a loose paraphrase)
   - Why it exists / what problem it solves in an enterprise architecture

2. KEY TERMS TABLE
   - Term | Definition | Common confusion / what it's NOT

3. STRUCTURE / COMPONENTS
   - Break down sub-parts (e.g. ADM phases, artifact types, governance
     bodies) as a numbered list or table with: name, purpose, key
     inputs, key outputs, who owns it

4. HOW IT CONNECTS
   - Show relationships to other TOGAF pillars: ADM, Enterprise Continuum,
     Architecture Content Framework, Architecture Governance,
     Architecture Repository, Content Metamodel, Capability-Based Planning

5. FOUNDATION-LEVEL RECALL QUESTIONS (5)
   - Straight definition/recall, multiple choice, 4 options, mark correct
     answer, one-line explanation for why the distractors are wrong

6. PRACTITIONER-LEVEL SCENARIO QUESTIONS (3)
   - Short business scenario (2-3 sentences), ask what the architect
     should do / which artifact / which phase applies, 4 options,
     mark correct answer, explain the reasoning an assessor expects

7. COMMON EXAM TRAPS
   - Things people confuse this topic with, and the 1-line rule to
     tell them apart

8. MEMORY AID
   - A mnemonic, analogy, or compressed table I can review in <30 seconds

Constraints:
- Use TOGAF 10 terminology (not TOGAF 9, unless flagging a difference matters)
- Be precise and exam-literal — I'd rather have exact Open Group phrasing
  than a friendly paraphrase that misleads me
- Flag anywhere the Foundation exam and Practitioner exam test the same
  topic differently
- Keep it dense and scannable — tables and bullets over long prose
```

---

## 4. Topic Cycle — Which Prompt Run Maps to Which File

Run the master prompt once per row. The **File(s)** column tells you where the output belongs in this repository.

| # | `MY GOAL:` line | File(s) in this guide |
|---|-----------------|----------------------|
| 1 | Build a complete study guide for TOGAF structure & key concepts (Foundation, Capability, EA basics) | [01](01_TOGAF_Overview.md) · [27](27_Architecture_Capability.md) |
| 2 | Build a complete study guide for the ADM overview, Preliminary Phase and Phase A | [02](02_ADM_Cycle_Overview.md) · [06](06_Preliminary_Phase.md) · [07](07_Phase_A_Architecture_Vision.md) |
| 3 | Build a complete study guide for Phases B, C and D | [08](08_Phase_B_Business_Architecture.md) · [09](09_Phase_C_Data_Architecture.md) · [10](10_Phase_C_Application_Architecture.md) · [11](11_Phase_D_Technology_Architecture.md) |
| 4 | Build a complete study guide for Phases E and F | [12](12_Phase_E_Opportunities_Solutions.md) · [13](13_Phase_F_Migration_Planning.md) |
| 5 | Build a complete study guide for Phases G, H and Requirements Management | [14](14_Phase_G_Implementation_Governance.md) · [15](15_Phase_H_Change_Management.md) · [16](16_Requirements_Management.md) |
| 6 | Build a complete study guide for the Architecture Content Framework & Content Metamodel | [03](03_Architecture_Content_Framework.md) · [20](20_Building_Blocks.md) |
| 7 | Build a complete study guide for the Enterprise Continuum & Architecture Repository | [04](04_Enterprise_Continuum.md) · [05](05_Architecture_Repository.md) · [21](21_Reference_Models.md) |
| 8 | Build a complete study guide for Architecture Governance & the Architecture Board | [25](25_Architecture_Governance.md) · [14](14_Phase_G_Implementation_Governance.md) |
| 9 | Build a complete study guide for Stakeholder Management & Architecture Views/Viewpoints | [17](17_Stakeholder_Management.md) · [18](18_Views_Viewpoints.md) |
| 10 | Build a complete study guide for Architecture Maturity Models & Capability-Based Planning | [22](22_Architecture_Maturity.md) · [27](27_Architecture_Capability.md) |
| 11 | Build a Practitioner-specific guide: adapting the ADM, using TOGAF with other frameworks (SAFe, ITIL), and techniques (gap analysis, risk management, business scenarios) | [23](23_ADM_Iteration_Partitioning.md) · [24](24_Gap_Analysis_ADD.md) · [30](30_Risk_Management.md) · [31](31_Business_Scenarios_Readiness.md) · [33](33_TOGAF_With_Other_Frameworks.md) |
| 12 | Build a complete study guide for Capability-Based Planning | [29](29_Capability_Based_Planning.md) · [08](08_Phase_B_Business_Architecture.md) |
| 13 | Build a complete study guide for Security Architecture and the ADM | [32](32_Security_Architecture.md) |
| 14 | Build a complete study guide for Architecture Patterns and Interoperability Requirements | [34](34_Patterns_Interoperability.md) |

---

## 5. Quiz-Me Mode

Use after reading a topic. One question at a time forces retrieval instead of recognition.

```
Quiz me on TOGAF 10 [topic]. Ask me one question at a time, mix Foundation
recall and Practitioner scenario style, don't reveal the answer until I
respond, then tell me if I'm right and explain why concisely. Track my
score as we go.
```

**Optional add-ons that make this drill harder and more exam-like:**

| Add-on line | Effect |
|-------------|--------|
| `Use gradient scoring on the scenario questions — tell me if I picked the 5, 3, 1 or 0 point answer.` | Trains Practitioner "best vs merely defensible" judgement |
| `Don't tell me whether it's a Foundation or Practitioner question until after I answer.` | Removes the format cue you won't get in real revision |
| `If I get one wrong, immediately ask me a second question on the same concept.` | Closes the gap while the error is fresh |
| `Keep going until I've got 5 right in a row, then stop.` | Mastery-based rather than count-based session |

---

## 6. Mock Test Generator Prompt

Run the Foundation and Practitioner versions **separately** — the real exams are separate papers with different formats and different pass marks.

```
Create a mock exam for the TOGAF 10 [FOUNDATION / PRACTITIONER] certification.

FORMAT RULES:
- Foundation paper: 40 questions, simple multiple choice, 4 options each,
  1 correct answer, 60 minutes, 60% pass mark (24/40), closed book
  Weight the paper: Concepts 8, ADM 14, ADM Techniques 6, Applying the
  ADM 4, Architecture Governance 3, Architecture Content 5
- Practitioner paper: scenario-based, each item has a short business
  scenario followed by a question, gradient/ranking style (best to worst
  of 4 options, scoring 5/3/1/0 points), 90 minutes, 8 scenarios,
  60% pass mark (24/40 points), open book

SCOPE: [e.g. "cover the whole syllabus, weighted toward ADM phases" OR
"only Phase B, C, D and the Content Metamodel" OR "weak areas: Enterprise
Continuum, Governance, Stakeholder Management"]

OUTPUT STRUCTURE:
1. Present ALL questions first, numbered, without answers, so I can
   attempt the full paper like a real exam
2. After the last question, add a page break marker "--- ANSWER KEY ---"
3. Then list: question number | correct answer | 1-2 line explanation |
   which TOGAF concept it tests
4. At the very end, give a pass/fail cutoff reminder and a short note on
   which topic areas showed up most, so I know what to restudy if I
   score low there

Keep questions exam-realistic in difficulty and phrasing — not easier or
harder than the real Open Group style. Do not reveal answers until after
question 40 (or the last scenario for Practitioner).
```

> **Note the format-rule corrections** vs. the commonly circulated version of this prompt: Part 1 is **60 minutes at a 60% pass mark** (not 40 minutes at 55%); Part 2 is **90 minutes at 60%** on **gradient 5/3/1/0** scoring (not 60 minutes at 55%). See §2.

**Recommended scope lines by readiness stage:**

| Stage | `SCOPE:` line |
|-------|--------------|
| First attempt | `cover the whole syllabus, weighted toward ADM phases` |
| Mid-revision | `weight 50% to ADM phases, 25% to Content Framework and Continuum, 25% to governance and stakeholders` |
| Targeted repair | `weak areas only: [list the topics you scored below 60% on]` |
| Final week | `whole syllabus, hardest realistic difficulty, heavy on distractors that differ by one word` |

---

## 7. Grade-Me Follow-Up

After attempting a generated paper:

```
Here are my answers: [list them, e.g. 1-B, 2-D, 3-A ...]
Grade me, show my score, and tell me which topic areas I got wrong so I
know what to restudy.
```

**Make the feedback more useful by appending:**

```
For each one I got wrong, also tell me: (a) what the distractor I chose
would have been the right answer to, and (b) the one-line rule that
separates my wrong answer from the right one.
```

That (a) clause is the highest-value revision tool in this file — most TOGAF errors are *correct answers to the wrong question*, and naming the question your answer actually belonged to fixes the confusion permanently.

---

## 8. Standard Structure of Every Topic File

Every topic file in this repository ends with the same five **Exam Lens** sections, so you can revise the same way in every file:

| Section | Content | Maps to Master Prompt |
|---------|---------|----------------------|
| **Key Terms — Definition vs What It Is NOT** | Term \| exam-accurate definition \| the thing people wrongly equate it with | §2 |
| **How It Connects — TOGAF Pillar Map** | Row per pillar: ADM, Content Framework, Content Metamodel, Enterprise Continuum, Repository, Governance, Capability-Based Planning | §4 |
| **Foundation vs Practitioner — How This Topic Is Tested** | Stem style, answer signal, distractor style, per exam | Constraint: *flag where the two exams differ* |
| **Exam Traps — One-Line Discriminators** | Confusion \| the single sentence that separates them | §7 |
| **30-Second Memory Aid** | Mnemonic + compressed ASCII box | §8 |

Sections 1–N of each file (definition, components, diagrams, worked examples, Foundation Q&A, Practitioner scenarios) cover master-prompt sections 1, 3, 5 and 6.

---

## 9. Study Sequence — Putting the Modes Together

```
+======================================================================+
|  WEEK-BY-WEEK USE OF THIS FILE                                       |
+======================================================================+
| PASS 1 — Understand                                                  |
|   Read files 01-16 in order. Don't quiz yet. Don't memorise yet.     |
|                                                                      |
| PASS 2 — Cross-cutting depth                                         |
|   Read files 17-25, 27. These span the whole ADM cycle and are       |
|   where Practitioner scenarios actually live.                        |
|                                                                      |
| PASS 3 — Active recall                                               |
|   Quiz-Me mode (§5), one topic per session. Log every miss.          |
|                                                                      |
| PASS 4 — Simulate                                                    |
|   Warm-up paper (26, Part 0) -> full Foundation mock (26, Part A)    |
|   -> Practitioner mock (26, Part B). Timed. No notes for Part A.     |
|                                                                      |
| PASS 5 — Repair                                                      |
|   Mock Test Generator (§6) with SCOPE = weak areas only.             |
|   Repeat until you clear 75%+ on a whole-syllabus paper.             |
|                                                                      |
| LAST DAY — Revision Sheets + 30-Second Memory Aids only.             |
+======================================================================+
```

**Target margins before booking:** Foundation mock ≥ 75% (pass is 60% — you want headroom for exam-day phrasing). Practitioner mock ≥ 75% of available points (pass is 60%).

---

## 10. Official Open Group References

| Resource | URL |
|----------|-----|
| TOGAF Standard, 10th Edition | https://pubs.opengroup.org/togaf-standard/ |
| Certification for People | https://www.opengroup.org/certifications/togaf-certification-for-people |
| Foundation (Part 1) exam page | https://www.opengroup.org/certifications/togaf-enterprise-architecture-part-1-exam |
| Practitioner (Part 2) exam page | https://www.opengroup.org/certifications/togaf-enterprise-architecture-part-2-exam |
| ADM Practitioners Guide | https://pubs.opengroup.org/togaf-standard/adm-practitioners/ |
| Architecture Content Framework | https://pubs.opengroup.org/togaf-standard/arch-content/ |

---

> *TOGAF® is a registered trademark of The Open Group.*
> **Back to:** [00_Master_Index.md](00_Master_Index.md) · **Next:** [26_Mock_Exam.md](26_Mock_Exam.md)
