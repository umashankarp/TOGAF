# 26 — Mock Exams: TOGAF Foundation and Practitioner

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Official Source:** https://www.opengroup.org/certifications/togaf-certification-for-people
> **Exam Syllabi:** https://www.opengroup.org/togaf/togaf-certification-for-people/togaf-10-foundation-certification
> **Supporting Reference:** https://www.opengroup.org/togaf · https://pubs.opengroup.org/togaf-standard/

---

## Introduction — About the Exams

### Foundation Exam — Part 1 (OGEA-101)
- **Format:** 40 multiple-choice questions
- **Duration:** 60 minutes
- **Pass Mark:** **60% (24/40)** — *not* the legacy TOGAF 9 figure of 55% (22/40)
- **Open/Closed book:** Closed book
- **Syllabus weighting:** Concepts 8 · ADM 14 · ADM Techniques 6 · Applying the ADM 4 · Architecture Governance 3 · Architecture Content 5
- **Delivery:** Proctored (in-person or online)
- **Focus:** Knowledge and comprehension of TOGAF terminology, concepts, and the ADM cycle

### Practitioner Exam — Part 2 (OGEA-102)
- **Format:** 8 gradient scoring questions (scenario-based, multiple choice)
- **Duration:** 90 minutes
- **Pass Mark:** 60% (24/40 points; 5 points per question maximum — best 5, second 3, third 1, worst 0)
- **Open/Closed book:** Open book (reference material provided)
- **Delivery:** Proctored (in-person or online)
- **Focus:** Application of TOGAF concepts to real-world scenarios; ability to justify architectural decisions

> **Exam Tip:** The Foundation exam tests WHAT you know. The Practitioner exam tests HOW you apply it. For Practitioner, there is often no single correct answer — the examiner is assessing the quality of your reasoning and your ability to select the MOST appropriate answer given the scenario constraints.

---

# PART 0 — STARTER WARM-UP PAPER (10 Questions)

**Purpose:** Get a feel for Foundation question format before committing to a full timed paper.
**Format:** 10 questions · 15 minutes · Pass = 7/10 (set deliberately above the real 60% — this is a warm-up, not a benchmark)
**Instructions:** Answer all 10 before scrolling to the answer key. Write your answers down as `1-B, 2-D, ...` so you can grade honestly.

> **Note on paper lengths in this file:** the real Foundation exam is **40 questions in 60 minutes**. Part 0 (10 questions) and Part A (60 questions) deliberately differ — Part 0 is a format taster, Part A over-provisions so you get more practice items than a single real paper.

---

## Warm-Up Questions

**Q1.** Which of the following best describes the primary purpose of the TOGAF ADM?
- A) To define enterprise IT security policy
- B) To provide a repeatable process for developing and managing enterprise architecture
- C) To document software design patterns
- D) To manage day-to-day IT operations

**Q2.** In which ADM phase is the Architecture Vision created?
- A) Phase A
- B) Phase B
- C) Phase C
- D) Preliminary Phase

**Q3.** What is the main purpose of Requirements Management in the ADM?
- A) To approve budgets for architecture projects
- B) To ensure requirements are identified, stored, and fed into and out of relevant ADM phases
- C) To replace the need for stakeholder engagement
- D) To define the technology architecture

**Q4.** The Enterprise Continuum is best described as:
- A) A governance board that approves architectures
- B) A view of the Architecture Repository showing the evolution from generic to organization-specific solutions
- C) A single diagram showing the current IT landscape
- D) A migration planning technique

**Q5.** Which artifact type in the Content Metamodel shows a structural mapping, such as an actor's role in a process?
- A) Catalog
- B) Matrix
- C) Diagram
- D) Building block

**Q6.** What is the primary output of Phase E (Opportunities & Solutions)?
- A) Architecture Vision
- B) Consolidated set of gap resolutions grouped into work packages/transition architectures
- C) Detailed technology roadmap
- D) Business case for governance

**Q7.** Who typically has final authority to approve an architecture at completion of a phase?
- A) The lead architect alone
- B) The Architecture Board
- C) The project sponsor's direct manager
- D) The enterprise CTO by default

**Q8.** Which of the following is NOT one of the four architecture domains in TOGAF?
- A) Business Architecture
- B) Data Architecture
- C) Security Architecture
- D) Technology Architecture

**Q9.** A Transition Architecture is best defined as:
- A) The final target architecture with no further change expected
- B) An architecture describing the enterprise at an agreed point in time between Baseline and Target
- C) A diagram used only in Phase A
- D) A governance artifact used to reject non-compliant designs

**Q10.** What is the main purpose of the Architecture Compliance review?
- A) To check that a project's architecture conforms to the agreed enterprise architecture
- B) To approve project budgets
- C) To select vendors for implementation
- D) To create the Statement of Architecture Work

---

--- ANSWER KEY ---

---

## Warm-Up — Answer Key

| Q | Ans | Explanation | Concept Tested | Study File |
|---|-----|-------------|----------------|-----------|
| 1 | **B** | The ADM is the **method** — an iterative, repeatable process for developing and managing the lifecycle of an enterprise architecture. It is not a security policy, a design-pattern catalogue, or an operations process. | ADM purpose | [02](02_ADM_Cycle_Overview.md) |
| 2 | **A** | The **Architecture Vision** deliverable is created in **Phase A**. The Preliminary Phase precedes it and establishes the *capability*, not the vision. | Phase A outputs | [07](07_Phase_A_Architecture_Vision.md) |
| 3 | **B** | Requirements Management is the **continuous central process** — it does not *execute* a phase, it feeds requirements **into and out of** every phase. It never replaces stakeholder engagement and does not own budgets. | Requirements Management | [16](16_Requirements_Management.md) |
| 4 | **B** | The Enterprise Continuum is a **classification model / view of the Repository**, spanning Foundation → Common Systems → Industry → Organization-Specific. It is not a body, a diagram, or a technique. | Enterprise Continuum | [04](04_Enterprise_Continuum.md) |
| 5 | **B** | A **Matrix** shows relationships *between* model entities (e.g. Actor/Role matrix). A Catalog is a *list* of one entity type; a Diagram is a *picture*; a Building Block is not an artifact type at all. | Content Metamodel artifact types | [03](03_Architecture_Content_Framework.md) |
| 6 | **B** | Phase E consolidates the gap results from B/C/D into **work packages and Transition Architectures**. The Architecture Vision is Phase A; the detailed migration/implementation plan is Phase F. | Phase E outputs | [12](12_Phase_E_Opportunities_Solutions.md) |
| 7 | **B** | The **Architecture Board** holds approval authority for architectures and compliance decisions. Individual roles (lead architect, CTO, sponsor's manager) do not by default. | Architecture Governance | [25](25_Architecture_Governance.md) |
| 8 | **C** | The four domains are **Business, Data, Application, Technology (BDAT)**. **Security Architecture** is a cross-cutting concern applied across all four — the single most common Foundation trap. | Four architecture domains | [01](01_TOGAF_Overview.md) |
| 9 | **B** | A Transition Architecture describes the enterprise at an **agreed, intermediate point in time** between Baseline and Target — a deliverable state, not the final target and not a mere diagram. | Transition Architecture | [12](12_Phase_E_Opportunities_Solutions.md) |
| 10 | **A** | Architecture Compliance Review verifies that an implementation project **conforms to the agreed architecture**. Budgets, vendor selection and the SoAW are all different activities. | Compliance / Phase G | [14](14_Phase_G_Implementation_Governance.md) |

**Answer string for quick checking:** `1-B · 2-A · 3-B · 4-B · 5-B · 6-B · 7-B · 8-C · 9-B · 10-A`

---

### Warm-Up — What Your Score Means

| Score | Reading | Next Step |
|-------|---------|-----------|
| 9–10 | Format is not your problem — content depth is | Go straight to Part A (full 60-question mock) |
| 7–8 | Solid base, predictable gaps | Read the study files for your misses, then Part A |
| 5–6 | You recognise terms but don't yet separate them | Re-read files 01–04 and 12, focusing on the *Exam Traps* sections |
| ≤4 | Too early for mocks | Do a full first pass of files 01–16 before returning here |

### Topic Areas Covered in This Warm-Up

| Topic Area | Questions | If you missed these, restudy |
|-----------|-----------|------------------------------|
| ADM structure & purpose | Q1, Q2 | [01](01_TOGAF_Overview.md) · [02](02_ADM_Cycle_Overview.md) · [07](07_Phase_A_Architecture_Vision.md) |
| Content Framework & Metamodel | Q5 | [03](03_Architecture_Content_Framework.md) |
| Enterprise Continuum | Q4 | [04](04_Enterprise_Continuum.md) |
| Phase E / Transition Architecture | Q6, Q9 | [12](12_Phase_E_Opportunities_Solutions.md) |
| Requirements Management | Q3 | [16](16_Requirements_Management.md) |
| Governance & Compliance | Q7, Q10 | [14](14_Phase_G_Implementation_Governance.md) · [25](25_Architecture_Governance.md) |
| Core terminology (BDAT domains) | Q8 | [01](01_TOGAF_Overview.md) |

> **Pattern to notice:** 6 of 10 answers were option **B**. Real Open Group papers randomise answer positions — never use answer-letter distribution as a guessing strategy.

---

# PART A — FOUNDATION MOCK EXAM (60 Questions)

**Format:** 60 questions · 60 minutes · Pass = 60% (36/60) — matching the real Part 1 pass mark of 60%
**Instructions:** Choose the BEST single answer for each question. Correct answers are marked ✓. For self-testing, cover the ✓ marks and work through all questions before checking answers.

---

## Section 1: TOGAF Overview and Context (Q1–Q10)

**Q1.** What does TOGAF stand for?
- A) The Open Group Architecture Foundation
- B) **The Open Group Architecture Framework** ✓
- C) The Organisational Governance Architecture Framework
- D) The Open Governance and Architecture Foundation

**Q2.** Which organisation owns and maintains the TOGAF standard?
- A) ISO
- B) IEEE
- C) **The Open Group** ✓
- D) ISACA

**Q3.** TOGAF 10 (the 10th edition) was published in which year?
- A) 2018
- B) 2020
- C) **2022** ✓
- D) 2024

**Q4.** What is the primary purpose of the TOGAF ADM?
- A) To define technology standards for an organisation
- B) **To provide a tested, repeatable process for developing and managing enterprise architectures** ✓
- C) To document existing IT systems
- D) To govern software development projects

**Q5.** TOGAF defines enterprise architecture across how many architectural domains?
- A) Three
- B) **Four** ✓
- C) Five
- D) Six

**Q6.** Which of the following BEST describes the Architecture Development Method (ADM)?
- A) A linear methodology for software development
- B) A procurement framework for IT services
- C) **A cyclical method for developing and managing enterprise architectures** ✓
- D) A maturity model for assessing IT capabilities

**Q7.** Which phase of the ADM is at the CENTRE of the ADM cycle diagram?
- A) Phase A — Architecture Vision
- B) Phase H — Architecture Change Management
- C) **Requirements Management** ✓
- D) Preliminary Phase

**Q8.** The TOGAF ADM is BEST described as:
- A) A prescriptive step-by-step methodology that must be followed exactly
- B) **A flexible, adaptable method that should be tailored to the organisation's specific context** ✓
- C) A technology framework for cloud architecture
- D) A project management methodology

**Q9.** Which of the following is NOT one of the four TOGAF architectural domains?
- A) Business Architecture
- B) **Infrastructure Architecture** ✓
- C) Data Architecture
- D) Technology Architecture

**Q10.** What is the sequence of the ADM phases?
- A) A → B → C → D → E → F → G → H
- B) **Preliminary → A → B → C → D → E → F → G → H** ✓
- C) B → C → D → A → E → F → G → H
- D) A → B → D → C → E → F → G → H

---

## Section 2: Architecture Development Method — Phases (Q11–Q25)

**Q11.** In which ADM phase is the Architecture Vision developed?
- A) Preliminary Phase
- B) **Phase A** ✓
- C) Phase B
- D) Phase E

**Q12.** Which phase of the ADM is concerned with Business Architecture?
- A) Phase A
- B) **Phase B** ✓
- C) Phase C
- D) Phase D

**Q13.** Phase C of the ADM covers which architectural domains?
- A) Business and Technology
- B) Business and Data
- C) **Data and Application** ✓
- D) Application and Technology

**Q14.** Which phase of the ADM addresses Technology Architecture?
- A) Phase B
- B) Phase C
- C) **Phase D** ✓
- D) Phase E

**Q15.** In which phase are Architecture Roadmaps and Transition Architectures defined?
- A) Phase D
- B) **Phase E** ✓
- C) Phase F
- D) Phase G

**Q16.** What is the primary focus of Phase F (Migration Planning)?
- A) Identifying gaps between Baseline and Target architectures
- B) **Creating a prioritised Migration Plan and sequenced implementation plan** ✓
- C) Governing the implementation of the architecture
- D) Managing architecture change requests

**Q17.** In which phase does Implementation Governance occur?
- A) Phase F
- B) **Phase G** ✓
- C) Phase H
- D) Phase E

**Q18.** Phase H (Architecture Change Management) is primarily concerned with:
- A) Implementing the approved architecture
- B) **Monitoring the implemented architecture and managing change requests** ✓
- C) Defining the migration plan
- D) Conducting compliance reviews

**Q19.** What is the primary purpose of the Preliminary Phase?
- A) To develop the Architecture Vision for a specific project
- B) **To establish the Architecture Capability and governance frameworks** ✓
- C) To assess the current technology landscape
- D) To identify business requirements

**Q20.** Gap Analysis is conducted in which ADM phases?
- A) Only in Phase E
- B) Phases A and E only
- C) **Phases B, C, and D** ✓
- D) Phases D and E only

**Q21.** The Statement of Architecture Work is produced in which phase?
- A) Preliminary Phase
- B) **Phase A** ✓
- C) Phase B
- D) Phase E

**Q22.** What is the purpose of a Transition Architecture?
- A) To document the as-is state of the enterprise
- B) **To describe a stable intermediate state between the Baseline and Target architectures** ✓
- C) To define the final target state of the enterprise architecture
- D) To record deviations from the approved architecture

**Q23.** In which ADM phase are Architecture Principles first formally DEFINED?
- A) Phase A
- B) Phase B
- C) **Preliminary Phase** ✓
- D) Phase C

**Q24.** Which of the following BEST describes the role of Requirements Management in the ADM?
- A) It is a standalone phase completed before Phase A
- B) **It is a continuous process at the centre of the ADM that feeds and is fed by all phases** ✓
- C) It is conducted only in Phases B and C
- D) It replaces Phase A for requirements-focused projects

**Q25.** What document formally initiates an architecture development project?
- A) Architecture Definition Document
- B) Architecture Roadmap
- C) **Statement of Architecture Work** ✓
- D) Architecture Contract

---

## Section 3: Architecture Content Framework (Q26–Q35)

**Q26.** In TOGAF, what is the difference between an Architecture Building Block (ABB) and a Solution Building Block (SBB)?
- A) ABBs are for technology; SBBs are for business
- B) **ABBs specify capabilities (WHAT); SBBs are specific implementations (HOW)** ✓
- C) ABBs are produced in Phase E; SBBs in Phases B–D
- D) There is no practical difference

**Q27.** Where in the Architecture Repository are pre-approved technology products (SBBs) listed?
- A) Architecture Landscape
- B) **Standards Information Base (SIB)** ✓
- C) Reference Library
- D) Governance Log

**Q28.** The Architecture Definition Document (ADD) is the primary deliverable of which phases?
- A) Phase A and Phase E
- B) **Phases B, C, and D** ✓
- C) Phase E and Phase F
- D) Phases G and H

**Q29.** Which of the following is NOT a component of the Architecture Repository?
- A) Architecture Metamodel
- B) Architecture Landscape
- C) Standards Information Base
- D) **Architecture Vision Statement** ✓

**Q30.** How many components does the Architecture Repository have according to TOGAF?
- A) Four
- B) Five
- C) **Six** ✓
- D) Seven

**Q31.** The Technical Reference Model (TRM) is an example of which type of architecture?
- A) Segment Architecture
- B) Organisation-Specific Architecture
- C) **Foundation Architecture** ✓
- D) Common Systems Architecture

**Q32.** Which reference model in TOGAF specifically enables "Boundaryless Information Flow"?
- A) Technical Reference Model (TRM)
- B) **Integrated Information Infrastructure Reference Model (III-RM)** ✓
- C) Architecture Content Framework
- D) Enterprise Continuum

**Q33.** Which phase of the ADM marks the critical transition from ABBs to SBBs?
- A) Phase D
- B) **Phase E** ✓
- C) Phase F
- D) Phase G

**Q34.** Architecture Views in TOGAF are created to:
- A) Document the complete technical architecture
- B) **Address the concerns of specific stakeholders** ✓
- C) Replace the Architecture Definition Document
- D) Define project delivery milestones

**Q35.** A Viewpoint in TOGAF is BEST described as:
- A) A specific diagram of the architecture
- B) **A template or pattern that defines what a view should contain and how it should be created** ✓
- C) The perspective of a single stakeholder
- D) A compliance check against architecture standards

---

## Section 4: Enterprise Continuum and Reference Models (Q36–Q42)

**Q36.** The Enterprise Continuum ranges from:
- A) Strategic to Operational architectures
- B) **Foundation Architecture to Organisation-Specific Architecture** ✓
- C) Baseline to Target architectures
- D) Business to Technology architectures

**Q37.** The Technical Reference Model (TRM) has how many service categories in its Application Platform layer?
- A) 8
- B) 10
- C) **12** ✓
- D) 15

**Q38.** Where does the Integrated Information Infrastructure Reference Model (III-RM) sit relative to the Technical Reference Model (TRM)?
- A) Below the TRM (as a lower-level reference)
- B) As an alternative to the TRM
- C) **On top of the TRM (as a complementary architecture above it)** ✓
- D) They are the same model with different names

**Q39.** The Enterprise Continuum is a classification of which of the following?
- A) Business strategies and operating models
- B) **Architecture assets from most generic to most organisation-specific** ✓
- C) Technology products and vendor solutions
- D) ADM phases and their deliverables

**Q40.** Which level of the Enterprise Continuum is represented by the TRM and III-RM?
- A) Industry Architecture
- B) Organisation-Specific Architecture
- C) Common Systems Architecture
- D) **Foundation Architecture** ✓

**Q41.** The Standards Information Base (SIB) is a component of which TOGAF concept?
- A) Enterprise Continuum
- B) **Architecture Repository** ✓
- C) Architecture Content Framework
- D) Architecture Governance Framework

**Q42.** In the Enterprise Continuum, Industry Architectures are:
- A) The most generic architectures (applicable to all industries)
- B) The most specific architectures (unique to one organisation)
- C) **Architectures that are specific to an industry sector but shared across organisations in that sector** ✓
- D) The same as Foundation Architectures but with industry branding

---

## Section 5: Governance, Principles, and Stakeholders (Q43–Q55)

**Q43.** An Architecture Principle has how many mandatory components in TOGAF?
- A) Three
- B) Four
- C) **Five** ✓
- D) Six

**Q44.** Which of the following is NOT one of the five mandatory components of an Architecture Principle?
- A) Name
- B) Statement
- C) Rationale
- D) **Priority** ✓

**Q45.** How many sample Architecture Principles does TOGAF provide across all categories?
- A) 15
- B) 19
- C) **21** ✓
- D) 25

**Q46.** What is the name of the highest-order Business Architecture Principle in TOGAF?
- A) BP-5: Business Continuity
- B) BP-3: Common Use Applications
- C) **BP-1: Primacy of Principles** ✓
- D) BP-8: Interoperability

**Q47.** What is a Dispensation in the context of TOGAF Architecture Governance?
- A) A permanent exception to an Architecture Principle
- B) **A formal, time-limited permission to deviate from an approved architecture standard** ✓
- C) Approval to cancel an architecture project
- D) A governance report on architecture compliance

**Q48.** Which body in TOGAF is responsible for issuing Dispensations?
- A) The Chief Architect
- B) The CIO
- C) The Project Review Board
- D) **The Architecture Board** ✓

**Q49.** In which ADM phase is Architecture Governance established?
- A) Phase A
- B) Phase B
- C) **Preliminary Phase** ✓
- D) Phase G

**Q50.** The TOGAF Architecture Governance Framework has how many key components?
- A) Two
- B) Three
- C) **Four** ✓
- D) Five

**Q51.** A Stakeholder in TOGAF is defined as:
- A) An individual who is affected by the outcome of architecture work
- B) **An individual, team, organisation, or class who has an interest in an architecture** ✓
- C) A member of the Architecture Board
- D) A project sponsor with financial authority over an architecture programme

**Q52.** Stakeholder Management in TOGAF is primarily concerned with:
- A) Managing stakeholder conflicts during the ADM
- B) **Identifying and classifying stakeholders and addressing their concerns through appropriate architecture views** ✓
- C) Assigning stakeholders to ADM phases
- D) Reporting architecture progress to senior management

**Q53.** The Architecture Contract is an agreement between:
- A) The Architecture Board and the CIO
- B) The Chief Architect and the Enterprise Architect
- C) **Development partners and sponsors on the deliverables and quality of an architecture** ✓
- D) The IT function and external vendors

**Q54.** Architecture Compliance Reviews in TOGAF are primarily associated with which phase?
- A) Phase D
- B) Phase E
- C) Phase F
- D) **Phase G** ✓

**Q55.** Which of the following BEST describes the Standards Information Base (SIB)?
- A) A catalogue of all technology products available in the market
- B) The complete list of architecture principles
- C) **A repository of approved technology standards (pre-approved SBBs) for the organisation** ✓
- D) A library of reference architectures from industry bodies

---

## Section 6: Building Blocks and Architecture Maturity (Q56–Q60)

**Q56.** Which of the following BEST describes a characteristic of a well-defined Building Block?
- A) It is tied to a specific vendor product
- B) **It has a published interface specification** ✓
- C) It can only be used once in an architecture
- D) It is defined by the Infrastructure team

**Q57.** Architecture Maturity in TOGAF is assessed using which framework?
- A) CMMI (Capability Maturity Model Integration)
- B) **ACMM (Architecture Capability Maturity Model)** ✓
- C) ITIL Maturity Framework
- D) Gartner Architecture Maturity Model (primary TOGAF reference)

**Q58.** TOGAF describes architecture maturity using how many levels?
- A) Four
- B) Five
- C) **Six (0–5)** ✓
- D) Seven

**Q59.** At what TOGAF Architecture Maturity Level is architecture formally defined and documented with documented processes?
- A) Level 1 — Initial
- B) **Level 2 — Defined** ✓
- C) Level 3 — Managed
- D) Level 4 — Measured

**Q60.** Which of the following is the CORRECT cardinality relationship between ABBs and SBBs?
- A) One ABB maps to exactly one SBB
- B) One ABB maps to many SBBs (one-to-many)
- C) One SBB maps to many ABBs (many-to-one)
- D) **Many ABBs can map to many SBBs (many-to-many)** ✓

---

## Foundation Exam — Answer Key and Review Notes

```
FOUNDATION EXAM ANSWER KEY
============================

  Q1  B   Q11 B   Q21 B   Q31 C   Q41 B   Q51 B
  Q2  C   Q12 B   Q22 B   Q32 B   Q42 C   Q52 B
  Q3  C   Q13 C   Q23 C   Q33 B   Q43 C   Q53 C
  Q4  B   Q14 C   Q24 B   Q34 B   Q44 D   Q54 D
  Q5  B   Q15 B   Q25 C   Q35 B   Q45 C   Q55 C
  Q6  C   Q16 B   Q26 B   Q36 B   Q46 C   Q56 B
  Q7  C   Q17 B   Q27 B   Q37 C   Q47 B   Q57 B
  Q8  B   Q18 B   Q28 B   Q38 C   Q48 D   Q58 C
  Q9  B   Q19 B   Q29 D   Q39 B   Q49 C   Q59 B
  Q10 B   Q20 C   Q30 C   Q40 D   Q50 C   Q60 D

  Pass mark: 36/60 (60%)  [real Part 1 = 24/40 = 60%]
  Score yourself and review any incorrect answers using the section references in this guide.
```

**Most-Commonly-Missed Questions — Review Focus Areas:**

| Question | Topic | Reference Chapter |
|---------|-------|------------------|
| Q7 | Requirements Management at centre of ADM | Chapter 02 (ADM Overview) |
| Q20 | Gap Analysis in Phases B, C, D (not just E) | Chapter 24 (Gap Analysis) |
| Q23 | Principles defined in Preliminary Phase (not Phase A) | Chapter 19 (Principles) |
| Q30 | Architecture Repository has SIX components | Chapter 05 (Architecture Repository) |
| Q33 | ABB → SBB transition is Phase E | Chapter 20 (Building Blocks) |
| Q38 | III-RM is ON TOP of TRM | Chapter 21 (Reference Models) |
| Q45 | TOGAF has 21 sample principles | Chapter 19 (Principles) |
| Q46 | BP-1 Primacy of Principles is the highest-order | Chapter 19 (Principles) |
| Q60 | ABB:SBB is many-to-many | Chapter 20 (Building Blocks) |

---

# PART B — PRACTITIONER MOCK EXAM (8 Scenario Questions)

**Format:** 8 scenario-based questions · 90 minutes · Open book
**Scoring:** Each question has 5 options scored: 5-3-1-0-0 (gradient scoring)
**Pass Mark:** 60% (24/40 points)

**How gradient scoring works:**
- The BEST answer scores 5 points
- The SECOND BEST answer scores 3 points
- The THIRD BEST answer scores 1 point
- The remaining two answers score 0 points
- There is no negative marking

**Exam Tip:** In the Practitioner exam, read each scenario very carefully. Identify: (a) the ADM phase, (b) the key stakeholder concerns, (c) any constraints mentioned. The TOGAF open book reference helps confirm terminology — it will not give you the answer directly. You must apply TOGAF concepts to the specific scenario.

---

## Scenario 1: Architecture Vision and Scope

**Background:** A large telecommunications company is launching a new digital transformation initiative. The CTO has appointed you as the Enterprise Architect. The transformation will affect the Customer Experience division (3,000 staff), the Network Operations division (5,000 staff), and the IT organisation (800 staff). The company is regulated by Ofcom. The CIO is concerned that the architecture scope is too broad and the programme will not deliver value within the next 12 months.

**Question:** You are beginning Phase A (Architecture Vision) of the ADM. Which of the following actions MOST appropriately addresses the CIO's concern while complying with TOGAF?

- A) Restrict the scope of the Architecture Vision to the Customer Experience division only, excluding Network Operations and IT from the architecture
- B) **Define the Architecture Vision with enterprise-wide scope but produce a phased Architecture Roadmap in Phase E that delivers an initial Transition Architecture within 12 months, addressing Customer Experience priorities first** ✓ (5 points)
- C) Produce two separate Architecture Visions — one for the Customer Experience division and one for Network Operations — to make each manageable
- D) Complete the Architecture Vision at a high level for all divisions, then request a 24-month extension from the CIO to complete the remaining phases
- E) Defer the Architecture Vision and proceed directly to Phase B (Business Architecture) to begin capturing detailed requirements from the Customer Experience division

**Explanation:** TOGAF requires the Architecture Vision (Phase A) to establish the full scope and context of the architecture programme. Restricting scope prematurely (Option A) risks creating an incomplete, inconsistent architecture. Two separate Visions (Option C) would require separate governance and risk inconsistency. Deferring the Vision (Option E) skips a required ADM phase. Option D delays value delivery. Option B correctly maintains full architectural scope while using the Architecture Roadmap and Transition Architectures (Phase E) to deliver value incrementally — this is the TOGAF-recommended approach to managing scope and pace.

---

## Scenario 2: Architecture Principles Application

**Background:** A financial services organisation has defined twelve Architecture Principles, including: **"AP-01: Technology Independence — Applications shall be designed to operate with any technology platform."** A project team proposes building a new customer analytics platform that uses Google BigQuery as the only data processing engine, with no ability to migrate to any other platform. The project team argues this is justified because BigQuery offers unique capabilities not available elsewhere, and it will reduce time-to-market by 6 months.

**Question:** As Enterprise Architect reviewing this proposal, which approach MOST appropriately applies TOGAF Architecture Governance?

- A) Approve the project as presented because business benefits (6-month reduction) outweigh the Architecture Principle violation
- B) Reject the project entirely and require the team to redesign using a technology-agnostic approach, regardless of the time-to-market impact
- C) Advise the team to redefine the Architecture Principle before approving the project, since the principle no longer applies in a cloud-native context
- D) **Request a formal Dispensation from the Architecture Board, with a documented risk assessment of the vendor lock-in, a migration plan for future portability, and a time-limited approval that requires the team to monitor for alternative solutions** ✓ (5 points)
- E) Approve the project with a condition that the team investigates BigQuery alternatives and reports back in 12 months, without formal Architecture Board involvement

**Explanation:** This is a classic Dispensation scenario. Option A approves without governance. Option B is too rigid — rejecting based solely on principle without considering business context. Option C changes the principle for one project's convenience, which is not how Architecture Principle changes work. Option E is informal governance (not compliant with TOGAF governance). Option D correctly follows the TOGAF Dispensation process: formal Architecture Board involvement, documented risk assessment, conditions (migration plan), and time-limitation. The Architecture Board has the authority to approve deviations; no individual architect or project team can approve their own violation.

---

## Scenario 3: Gap Analysis and Architecture Roadmap

**Background:** A government department is completing Phase D (Technology Architecture) of the ADM. The Gap Analysis across all four domains has identified: 12 NEW components (applications and infrastructure), 8 RETIRE components, 5 MIGRATE components, and 3 REPLACE components. The programme sponsor wants to implement all changes simultaneously in a single "big bang" release. The Chief Architect has concerns about risk.

**Question:** Which approach to translating the Gap Analysis into an Architecture Roadmap MOST appropriately applies TOGAF guidance?

- A) Accept the sponsor's preference for a single implementation, as it is the fastest path to the Target Architecture
- B) Group all 28 gaps into a single Work Package and implement them simultaneously to achieve the Target Architecture in the shortest possible time
- C) **Sequence the Work Packages across multiple Transition Architectures, prioritised by business value and dependency, managing risk by implementing changes incrementally** ✓ (5 points)
- D) Prioritise the RETIRE components first in all cases, as decommissioning legacy systems reduces cost and risk before new systems are introduced
- E) Implement only the NEW components (12) in the first Transition Architecture, then address RETIRE, MIGRATE, and REPLACE in later Transition Architectures to simplify the first release

**Explanation:** Phase E (Opportunities and Solutions) produces the Architecture Roadmap by sequencing Work Packages across Transition Architectures. TOGAF recommends incremental delivery through Transition Architectures (Option C) rather than "big bang" implementation (Options A, B). Option D incorrectly assumes RETIRE must always come first — sequencing must be driven by dependency analysis (you can't retire a system that a new replacement depends on for data migration). Option E incorrectly applies a mechanical sequencing rule (NEW first) — TOGAF requires sequencing based on business value, dependency, and risk, not component type. Option C correctly applies the TOGAF Phase E/F approach.

---

## Scenario 4: Architecture Partitioning

**Background:** A global retail company has 18 enterprise architects and must develop architectures for 5 business domains simultaneously: Customer, Marketing, Supply Chain, Finance, and Digital Commerce. Each domain has different technology environments, different business stakeholders, and different delivery timelines. The Chief Architect is designing the Architecture Partitioning strategy.

**Question:** Which partitioning approach MOST appropriately applies TOGAF architecture partitioning concepts?

- A) Create a single enterprise architecture team of 18 architects to develop the full architecture collectively, ensuring maximum consistency
- B) **Establish a Strategic Architecture for the enterprise, then create independent Segment Architectures for each domain (Customer, Marketing, Supply Chain, Finance, Digital Commerce), each with its own team, governed by shared Architecture Principles and integration standards** ✓ (5 points)
- C) Assign each domain to an individual architect, giving each complete autonomy to develop their domain architecture independently without a strategic overview
- D) Develop the Customer and Digital Commerce domains first (highest business value), then sequentially develop the remaining domains, each waiting for the previous to complete
- E) Create separate Architecture Boards for each domain, each with independent authority to approve Architecture Principles and technology standards for their domain

**Explanation:** TOGAF architecture partitioning (Option B) requires a Strategic Architecture that sets the context for all partitions, with Segment Architectures for each domain. Partitions have their own teams (distributed governance) but are governed by SHARED principles and integration standards — they are NOT independent silos (Option C). Single-team (Option A) creates a governance bottleneck at scale. Sequential development (Option D) is inefficient for parallel domains. Option E creates conflicting standards (each domain inventing its own Principles and SIB), which defeats the purpose of enterprise architecture governance.

---

## Scenario 5: Stakeholder Management

**Background:** You are the Enterprise Architect for a national public sector organisation. A new Enterprise Content Management (ECM) platform is being proposed. Stakeholders include: (1) The CIO — sponsor, wants cost reduction; (2) Legal department — concerned about document retention compliance; (3) HR department — concerned about employee privacy and data access; (4) IT Operations — concerned about technical complexity and maintenance; (5) Front-line staff (3,000 users) — concerned about ease of use and training.

**Question:** Applying TOGAF Stakeholder Management in Phase A, which action MOST appropriately addresses the diversity of stakeholder concerns?

- A) Prioritise only the CIO's concerns (as sponsor) and create a single Architecture View that addresses cost reduction for all stakeholders
- B) Conduct a stakeholder analysis and create one comprehensive Architecture View that covers all stakeholder concerns in a single document
- C) Meet with each stakeholder group individually, capture their concerns, then create appropriate Architecture Views (e.g., Compliance View for Legal, Data Privacy View for HR, Operations View for IT Operations, User Experience View for front-line staff) that address each group's specific concerns ✓ (5 points) — see below
- D) Address only IT stakeholder concerns (CIO, IT Operations) in the Architecture View, since they are the primary architecture consumers
- E) Defer stakeholder management to Phase B, where detailed requirements will be captured from each group

**(C is the best answer — 5 points):** TOGAF stakeholder management requires identifying ALL stakeholders, classifying their concerns, and creating tailored Architecture Views for each concern type. One comprehensive view (Option B) is too generic to satisfy specific stakeholder concerns. Prioritising only the sponsor (Option A) ignores compliance, privacy, and user experience risks that could undermine the programme. Deferring (Option E) means Phase A architecture scope will be incomplete — stakeholder concerns must inform the Architecture Vision from the start. Option D excludes critical non-IT stakeholder concerns. Option C correctly applies TOGAF stakeholder management.

---

## Scenario 6: Building Blocks and SIB

**Background:** A healthcare organisation is developing the Application Architecture (Phase C) for a new clinical decision support system. The Enterprise Architect has defined an Architecture Building Block (ABB): "Clinical Decision Engine — a capability to evaluate patient data against clinical guidelines and generate evidence-based recommendations." The project team wants to fulfil this ABB using an AI platform that is NOT currently in the organisation's Standards Information Base (SIB).

**Question:** Which of the following actions MOST appropriately handles this situation according to TOGAF?

- A) Reject the AI platform and require the project team to identify an alternative from the current SIB, regardless of clinical capability fit
- B) Approve the AI platform immediately, as clinical capability requirements override technology standards
- C) Update the SIB to include the AI platform before Phase C completes, without Architecture Board review
- D) **Accept the ABB definition as correct, but require the project team to either identify an SIB-approved alternative or submit a formal Dispensation request to the Architecture Board, including risk assessment and a migration plan if the AI platform is approved** ✓ (5 points)
- E) Defer the SBB selection to Phase E, where Opportunities and Solutions will identify the appropriate technology

**Explanation:** The ABB (Clinical Decision Engine) correctly specifies the required capability. The SBB selection (which specific AI platform) should normally be from the SIB. Option D correctly navigates this: the ABB is sound; the SBB must either come from the SIB or go through formal governance (Dispensation). Note that Option E is partially correct — Phase E is where ABB→SBB mapping is confirmed — but the issue here is SIB compliance, which requires Architecture Board governance, not just phase deferral. Option A is too rigid (SIB should evolve based on capability needs). Option B bypasses governance. Option C updates SIB without Architecture Board approval, which is not compliant with TOGAF governance.

---

## Scenario 7: Architecture Compliance and Phase G

**Background:** You are conducting an Architecture Compliance Review in Phase G for a major cloud migration project. The project team has submitted their self-assessment Architecture Compliance Report. The review reveals: (1) The application is fully compliant with the approved data architecture; (2) The application uses AWS services not listed in the SIB (2 services); (3) The application integrates with a third-party system using a non-standard API protocol that was not in the approved Architecture Definition Document (ADD); (4) The application's security implementation has not been assessed against the approved security standards.

**Question:** Based on your findings, which compliance rating and action MOST appropriately applies TOGAF Implementation Governance?

- A) Rate the project as Fully Compliant because the data architecture compliance is the most critical element
- B) Rate the project as Non-Compliant and halt the project until all four findings are resolved
- C) Rate the project as Partially Compliant, issue a remediation plan for items (2) and (3), require the security assessment be completed before go-live, and escalate item (3) to the Architecture Board as it represents an unapproved integration
- D) **Rate the project as Partially Compliant; require a Dispensation request for the two unapproved AWS services (item 2); require the non-standard API integration (item 3) to be assessed as an Architecture Change Request (as it changes the approved ADD); and mandate security assessment completion (item 4) before go-live** ✓ (5 points)
- E) Rate the project as Partially Compliant and advise the project team to update the ADD themselves to include the non-standard API protocol, resolving the compliance issue

**Explanation:** This scenario tests understanding of compliance status levels and the difference between Dispensation and Architecture Change Request. Option D correctly identifies: items 2 (AWS services not in SIB) → Dispensation required; item 3 (non-standard API not in ADD) → Architecture Change Request required (it changes the approved architecture, not just a project deviation); item 4 (security assessment missing) → must be completed before go-live. Option C is close but incorrectly classifies item 3 as a remediation plan rather than an Architecture Change Request. Option E allows the project team to update the ADD without Architecture Board approval — not compliant. Option B is too extreme. Option A ignores three non-compliant items.

> ⚠️ **Terminology note:** this scenario's options use the informal phrase "Partially Compliant". That is **not** a TOGAF term. The Standard's six compliance status levels are **Irrelevant · Consistent · Compliant · Conformant · Fully Conformant · Non-Conformant**. In TOGAF terms the project here is **Non-Conformant** — some features are implemented not in accordance with the specification. Expect the official wording in the real exam; see [25_Architecture_Governance.md](25_Architecture_Governance.md) and [14_Phase_G_Implementation_Governance.md](14_Phase_G_Implementation_Governance.md).

---

## Scenario 8: ADM Iteration and Change Management

**Background:** A telecommunications company completed its Enterprise Architecture programme 18 months ago, delivering the Target Architecture and implementing the first two Transition Architectures. The company is now in Phase H (Architecture Change Management). Three significant changes have been proposed: (1) A new government regulation requires major changes to data retention practices — affects Data Architecture; (2) The company has acquired a smaller competitor with an incompatible technology stack — affects Technology Architecture significantly; (3) A new mobile app feature is required — minimal architecture impact.

**Question:** Which approach to managing these changes MOST appropriately applies TOGAF Phase H guidance?

- A) Treat all three changes as equally significant and initiate a full new ADM cycle for all three simultaneously
- B) Reject all three changes until the next scheduled annual architecture review
- C) **Assess each change independently: (1) regulation change → initiate new ADM cycle for Data Architecture (significant impact); (2) acquisition → initiate new ADM cycle addressing Technology and potentially all domains (significant impact); (3) mobile app feature → process as a minor architecture change within current cycle** ✓ (5 points)
- D) Assign all three changes to the project teams to manage independently, without Architecture Board involvement
- E) Process all three as minor changes within the current architecture cycle, updating the ADD accordingly without new ADM cycles

**Explanation:** Phase H requires architects to distinguish between changes that require a new ADM cycle and those that can be addressed within the current cycle. The TOGAF criteria: significant impact on the Architecture Vision → new ADM cycle; minor change → update within current cycle. Option C correctly applies this: regulatory change (significant Data Architecture impact → new cycle); acquisition (significant cross-domain impact → new cycle); mobile feature (minimal impact → current cycle update). Option A over-governs by treating all three equally significant. Option B defers necessary governance. Option D removes Architecture Board governance. Option E under-governs by treating all as minor — the acquisition and regulatory change are significant enough to require new ADM cycles.

---

## Practitioner Exam — Scoring Guide

```
PRACTITIONER EXAM SCORING
============================

  For each scenario, score as follows:

  SCENARIO   BEST ANSWER   SECOND BEST   THIRD BEST
  ─────────  ─────────────  ────────────  ──────────
  1          B (5 pts)      D (3 pts)     A (1 pt)
  2          D (5 pts)      B (3 pts)     E (1 pt)
  3          C (5 pts)      E (3 pts)     D (1 pt)
  4          B (5 pts)      A (3 pts)     D (1 pt)
  5          C (5 pts)      B (3 pts)     E (1 pt)
  6          D (5 pts)      E (3 pts)     A (1 pt)
  7          D (5 pts)      C (3 pts)     B (1 pt)
  8          C (5 pts)      D (3 pts)     A (1 pt)

  Maximum: 40 points
  Pass mark: 24 points (60%)

  If you scored:
  32–40 pts: Excellent — well prepared for exam
  24–31 pts: Passing — review scenarios you missed
  16–23 pts: Close — study the missed concepts more deeply
  0–15 pts: Needs significant revision — revisit core concepts
```

**Practitioner Exam — Commonly Tested Scenarios:**

| Theme | Key Concept to Apply |
|-------|---------------------|
| Governance vs. rejection | Default to Dispensation process, not outright rejection, when Architecture Principles are challenged |
| Scope management | Architecture Vision sets full scope; phasing delivers value incrementally |
| Phase E sequencing | Work Packages sequenced by business value + dependency, not component type |
| Phase H change classification | Significant impact → new ADM cycle; minor → current cycle update |
| Partitioning | Shared principles and integration standards prevent silos |
| Compliance rating | Partial Compliance + remediation plan > Non-Compliant + project halt (proportionality) |
| ABB vs SBB | ABB = capability specification; SBB = specific product (from SIB unless dispensation) |
| Dispensation vs Change Request | Dispensation = one project temporary deviation; Change Request = permanent standard change |

---

## Key Definitions for Revision — Quick Reference

```
TOGAF QUICK REFERENCE — KEY TERMS
====================================

  TERM                      DEFINITION
  ─────────────────────     ────────────────────────────────────────────────────
  ADM                       Architecture Development Method — the core of TOGAF;
                            cyclical process: Preliminary → A → B → C → D → E → F → G → H

  ADD                       Architecture Definition Document — primary deliverable
                            of Phases B, C, D; describes Baseline + Target architecture

  ABB                       Architecture Building Block — abstract capability
                            specification (WHAT); produced Phases A–D

  SBB                       Solution Building Block — specific product/implementation
                            (HOW); selected Phase E from SIB or by Dispensation

  SIB                       Standards Information Base — catalogue of approved SBBs
                            (pre-approved technology standards); component of Repository

  Enterprise Continuum      Classification of architecture assets from Foundation
                            (TRM/III-RM) to Organisation-Specific

  TRM                       Technical Reference Model — 12 service categories;
                            Foundation Architecture; provides universal ABBs

  III-RM                    Integrated Information Infrastructure Reference Model —
                            4 clusters; ON TOP of TRM; enables Boundaryless Info Flow

  Dispensation              Formal, time-limited Architecture Board permission to
                            deviate from an approved architecture standard

  Gap Analysis              Comparison of Baseline vs Target to identify NEW /
                            RETIRE / RETAIN / REPLACE / MIGRATE / ENHANCE

  Transition Architecture   Stable intermediate state between Baseline and Target;
                            defined in Phase E

  Architecture Board        Primary governance body; approves Principles; issues
                            Dispensations; ensures architectural consistency

  Architecture Contract     Joint agreement on architecture deliverables and quality
                            between development partners and sponsors

  PPTCG                     People, Process, Technology, Culture, Governance —
                            five dimensions of Architecture Capability

  Architecture Partition    Division of enterprise architecture into manageable
                            segments with separate teams and governance

  Statement of Arch Work    Formal initiation document for an architecture project
                            (produced Phase A)
```

---

## Exam-Day Strategy Notes

```
EXAM STRATEGY — FOUNDATION
============================

  ✓ Read every answer option before selecting — distractors are close
  ✓ Watch for: "ONLY", "NEVER", "ALWAYS", "PRIMARY" — TOGAF rarely uses absolutes
  ✓ "Best" answer: If two answers look right, choose the one that uses TOGAF terminology correctly
  ✓ Time: 60 questions in 60 minutes = 1 minute per question. Don't spend 5 minutes on one question.
  ✓ Phase order: Preliminary → A → B → C → D → E → F → G → H (memorise this cold)
  ✓ Gap Analysis phases: B, C, D (NOT E — Phase E consolidates, not analyses)
  ✓ Architecture Board establishes in Preliminary (NOT Phase A)
  ✓ Dispensations are ALWAYS time-limited (never permanent)

EXAM STRATEGY — PRACTITIONER
============================

  ✓ Read the scenario carefully — identify the ADM phase, the stakeholder concern, and constraints
  ✓ Gradient scoring: getting the BEST answer = 5pts; second = 3pts. Think "what would a senior
    TOGAF-certified architect recommend?" not just "what's technically possible?"
  ✓ Open book: use it to confirm terminology, not to learn during the exam
  ✓ Time: 8 questions in 90 minutes = ~11 minutes per scenario. Structured reading pays off.
  ✓ Governance scenarios: default to Dispensation (not rejection, not self-approval)
  ✓ Scope scenarios: Vision covers full scope; Roadmap delivers incrementally
  ✓ Phase H scenarios: classify change first (significant vs. minor), then select response
  ✓ Stakeholder scenarios: tailored views per stakeholder concern, not one view for all
```

---

> **Certification Information:** https://www.opengroup.org/certifications/togaf-certification-for-people
> **Foundation Exam Syllabus:** https://www.opengroup.org/togaf/togaf-certification-for-people/togaf-10-foundation-certification
> **Practitioner Exam Syllabus:** https://www.opengroup.org/togaf/togaf-certification-for-people/togaf-10-practitioner-certification
> **Official TOGAF Standard:** https://www.opengroup.org/togaf
> **TOGAF Publications:** https://pubs.opengroup.org/togaf-standard/
> *TOGAF® is a registered trademark of The Open Group.*
