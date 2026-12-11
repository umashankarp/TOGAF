# 34 — Architecture Patterns and Interoperability Requirements

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — ADM Techniques*
> https://pubs.opengroup.org/togaf-standard/adm-techniques/
> *TOGAF® is a registered trademark of The Open Group.*

---

# PART A — ARCHITECTURE PATTERNS

## 1. Definition

> A **pattern** is a way of putting building blocks into context — it describes a **re-usable solution to a recurring problem** within a particular context.

Patterns are how an organization stops re-solving the same problem. TOGAF positions patterns as reusable assets held in the **Reference Library** of the Architecture Repository, and classified on the Enterprise Continuum by how generic or specific they are.

---

## Official Structure of Interoperability Requirements (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Defining Interoperability** | Agree what interoperability means for the enterprise, using categories and degrees. |
| 2 | **Enterprise Operating Model** | Base the interoperability needed on how the enterprise operates and who must share what. |
| 3 | **Refining Interoperability** | Refine requirements into implementation-level categories (presentation, information, application, technical). |
| 4 | **Determining Interoperability Requirements** | Identify requirements through the ADM phases, starting in Phase A and refined in B to D. |
| 5 | **Reconciling Interoperability Requirements with Potential Solutions** | In Phase E, check the candidate solutions can meet the requirements. |

---

## 2. TOGAF's Pattern Content Template

TOGAF describes the elements a properly documented pattern contains:

| Element | What it records |
|---------|----------------|
| **Name** | A meaningful, memorable handle for the pattern |
| **Problem** | The problem the pattern addresses |
| **Context** | The preconditions under which the pattern applies |
| **Forces** | The competing concerns and constraints to be balanced |
| **Solution** | How to achieve the desired outcome given the forces |
| **Resulting Context** | The state after the pattern is applied, including consequences and trade-offs |
| **Examples** | Sample applications of the pattern |
| **Rationale** | Why the pattern works — the reasoning behind it |
| **Related Patterns** | Patterns that are alternatives, refinements, or companions |
| **Known Uses** | Documented real-world uses |

> **Exam-critical elements:** **Problem, Context, Forces, Solution** — a "pattern" lacking a stated problem and context is just a design.

---

## 3. Architecture Patterns vs Design Patterns

| | **Architecture Pattern** | **Design Pattern** |
|---|---|---|
| **Level** | Enterprise / system structure | Software component structure |
| **Concerns** | Building blocks, their relationships, standards, integration | Class and object collaboration |
| **Audience** | Architects, and their stakeholders | Developers |
| **Example** | Layered enterprise integration; publish–subscribe backbone | Observer, Factory, Singleton |
| **TOGAF home** | Reference Library; classified on the Enterprise Continuum | Outside TOGAF's scope |

---

## 4. Patterns and the Enterprise Continuum

```
+======================================================================+
| PATTERNS ACROSS THE ENTERPRISE CONTINUUM                             |
+======================================================================+
| FOUNDATION      : universal patterns (layering, separation of        |
|                   concerns, service abstraction)                     |
| COMMON SYSTEMS  : cross-industry (publish-subscribe, API gateway,    |
|                   identity federation, event sourcing)               |
| INDUSTRY        : sector patterns (BIAN service landscapes,          |
|                   HL7 FHIR exchange patterns, ACORD messaging)       |
| ORGANIZATION    : your own proven patterns, promoted after use       |
+======================================================================+
| REUSE BEFORE REINVENT: search left to right before designing new     |
| Promotion of a proven org-specific pattern to reusable status is a   |
| GOVERNANCE decision (Architecture Board).                            |
+======================================================================+
```

---

# PART B — INTEROPERABILITY REQUIREMENTS

## 5. Definition

> **Interoperability** is the ability to **share information and services**.

TOGAF treats interoperability as a **requirement to be determined explicitly**, not an outcome to be hoped for. The technique exists because "the systems will integrate" is not a requirement — it states no degree, no level, and nothing testable.

---

## 6. Interoperability Categories and Degrees

> **Accuracy correction.** Earlier versions of this guide called the three rows below "degrees". In the Standard they are **categories** of interoperability. The **degrees** are a separate maturity scale, given after the table. Exam options mix up the two words, so keep them apart.

**Categories:** what kind of interoperability is needed.

| Category | Question it answers | Example |
|--------|--------------------|---------|
| **Operational / Business Interoperability** | How do **business processes** work together across organizational boundaries? | Two merged banks running one end-to-end complaint process |
| **Information Interoperability** | How is **information** shared with common meaning? | Both organizations mean the same thing by "customer" and "arrears" |
| **Technical Interoperability** | How do **systems** physically connect and exchange? | Agreed protocols, message formats, security context propagation |

> **The nesting rule:** technical interoperability without information interoperability produces systems that exchange data neither side understands. Business interoperability is the hardest and is usually the actual blocker.

**Degrees:** how far information sharing goes. The Standard illustrates these with a scale used by the Canadian Government:

| Degree | Name | Meaning |
|---|---|---|
| **1** | Unstructured Data Exchange | Human-readable, unstructured data is exchanged, such as free text in email or documents. |
| **2** | Structured Data Exchange | Structured, machine-processable data is exchanged, but each side interprets it in its own way. |
| **3** | Seamless Sharing of Data | Data is shared automatically using a common exchange model. |
| **4** | Seamless Sharing of Information | Data and its meaning are shared, so information is interpreted consistently across organizations. |

Interoperability requirements should state the **category** and **degree** needed, **between which parties**, and **for what purpose**. They are recorded in the Architecture Requirements Specification and refined in Phases B to D. Phase E checks that the chosen solutions can deliver them.

---

## 7. TOGAF's Interoperability Categories

TOGAF also describes interoperability in terms of integration categories:

| Category | Meaning |
|----------|---------|
| **Presentation Integration/Interoperability** | A common look-and-feel or single entry point over multiple underlying systems |
| **Information Integration/Interoperability** | Corporate information seamlessly shared with common meaning |
| **Application Integration/Interoperability** | Functionality shared and invoked between applications |
| **Technical Integration/Interoperability** | Common methods and shared services for application development and operation |

---

## 8. Determining Interoperability Through the ADM

| Phase | Interoperability activity |
|-------|--------------------------|
| **A** | Interoperability requirements identified at a high level as part of the Architecture Vision |
| **B** | **Business** (operational) interoperability determined — how processes must work across boundaries |
| **C — Data** | **Information** interoperability — shared semantics, common data definitions, mastering |
| **C — Application** | **Application** interoperability — which applications must exchange what |
| **D** | **Technical** interoperability — protocols, standards, and platform services, checked against the SIB |
| **E** | Solutions selected must actually deliver the specified degree of interoperability |
| **F** | Sequencing ensures interoperability is not broken in intermediate states |
| **G** | Compliance review verifies the delivered degree of interoperability |

> **Practitioner rule:** interoperability requirements must state **the degree required between which parties for which purpose**. "Systems must be interoperable" is not a requirement and is a common distractor.

---

## 9. How These Connect — TOGAF Pillar Map

| Pillar | Relationship |
|--------|-------------|
| **ADM** | Patterns are consulted in every design phase; interoperability is determined progressively from A through D and verified in G |
| **Architecture Content Framework** | Patterns inform building block definition; interoperability requirements enter the Architecture Requirements Specification |
| **Content Metamodel** | Patterns describe relationships between metamodel entities; interoperability constrains those relationships |
| **Enterprise Continuum** | Patterns are classified generic-to-specific; reuse before reinvent applies directly |
| **Architecture Repository** | Patterns live in the **Reference Library**; interoperability standards are mandated via the **SIB** |
| **Architecture Governance** | The board approves promotion of patterns to reusable status and verifies interoperability compliance |
| **Building Blocks** | A pattern puts **building blocks into context** — the two concepts are defined in terms of each other |

---

## 10. Common Mistakes

| # | Mistake | Why it is wrong |
|---|---------|-----------------|
| 1 | Confusing a pattern with a building block | A building block is a **component**; a pattern puts building blocks **into context** |
| 2 | Confusing architecture and design patterns | Different levels and audiences |
| 3 | Documenting a "pattern" with no problem or context | Without them it is a design, not a pattern |
| 4 | Storing patterns in the SIB | Patterns are reusable guidance → **Reference Library**; the SIB is for **mandated** standards |
| 5 | Treating interoperability as purely technical | Business and information categories usually dominate |
| 6 | "The systems must be interoperable" as a requirement | States no degree, parties, or purpose; untestable |
| 7 | Assuming shared format means shared meaning | Same schema, different semantics is the classic integration failure |
| 8 | Determining interoperability only in Phase D | It is progressive from A through D |
| 9 | Ignoring interoperability in transition states | An intermediate state that breaks integration is not acceptable |
| 10 | Promoting a pattern without governance | Reusable status is a **board** decision |

---

## 11. Foundation Exam Questions

**Q1.** In TOGAF, a pattern is BEST described as:
- A) A specific product implementation
- B) **A way of putting building blocks into context — a re-usable solution to a recurring problem** ✓
- C) A mandated technology standard
- D) A governance artifact

**Q2.** Which of the following is NOT part of TOGAF's described pattern content?
- A) Problem
- B) Context
- C) Forces
- D) **Procurement cost** ✓

**Q3.** Interoperability is defined in TOGAF as:
- A) The ability to run software on multiple platforms
- B) **The ability to share information and services** ✓
- C) Compliance with the Standards Information Base
- D) The use of open source technology

**Q4.** Reusable architecture patterns are held in which Repository component?
- A) Standards Information Base
- B) **Reference Library** ✓
- C) Governance Log
- D) Architecture Metamodel

**Q5.** Two organizations exchange messages successfully but disagree on what "active customer" means. Which category of interoperability is deficient?
- A) Technical
- B) **Information** ✓
- C) Presentation
- D) None — interoperability is achieved

**Q6.** Business (operational) interoperability requirements are primarily determined in:
- A) **Phase B** ✓
- B) Phase D
- C) Phase F
- D) Phase H

---

## 12. Practitioner Scenarios

### Scenario 1 — Integration that technically works and practically fails

**Background:** After a merger, two insurers' claims systems exchange messages successfully over an agreed API. However, reporting is inconsistent: one company counts a claim as "settled" at payment authorisation, the other at funds transfer. Executives no longer trust the merged claims figures.

**Question:** What should the architect do?

- A) Increase the frequency of data synchronisation between the systems
- B) **Address information interoperability — establish common semantics and agreed definitions for the shared data entities, record them in the data architecture, and govern them; technical interoperability is already achieved and is not the deficiency** ✓ (5 points)
- C) Select a single claims product and migrate both organizations to it
- D) Produce reports from each system separately and reconcile manually (0 points)

**Reasoning the assessor expects:** the messages flow, so technical interoperability is satisfied; the failure is at the **information** category — shared syntax without shared semantics. The remedy is definitional and architectural (Phase C data work with governance), not a bigger integration or a premature product decision. Option C is a disproportionate response to a semantics problem. Option D institutionalises the defect.

### Scenario 2 — The pattern that keeps being reinvented

**Background:** An enterprise architect notices four delivery teams have each independently built a different approach to event distribution over 18 months, with duplicated cost and no consistency. One of the four is demonstrably sound.

**Question:** What is the MOST appropriate action?

- A) Mandate the sound approach immediately as a standard in the SIB
- B) **Document the proven approach as an architecture pattern with problem, context, forces, solution, and resulting context; place it in the Reference Library for reuse; and take it through the Architecture Board to decide whether it should be promoted to a mandated standard in the SIB** ✓ (5 points)
- C) Let teams continue choosing, since all four work
- D) Require all four teams to rebuild on the sound approach immediately (0 points)

**Reasoning the assessor expects:** the correct sequence is **document as a reusable pattern first, govern the promotion decision second**. A pattern captures the context and forces that tell a future team *whether it applies* — mandating it straight into the SIB (option A) skips that and imposes a standard without stated applicability. Option D incurs rework cost with no analysis of whether existing implementations need replacing. Option C accepts the duplication that prompted the question.

---

## 13. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Pattern vs Building Block | A building block **is** a component; a pattern puts building blocks **into context** |
| Architecture vs design pattern | Enterprise/system structure vs software component structure |
| Pattern location vs standard location | Patterns → **Reference Library**; mandated standards → **SIB** |
| Interoperability definition | "**The ability to share information and services**" |
| Technical vs Information interoperability | Messages flow vs **both sides mean the same thing** |
| Which phase determines which category | Business → **B**; Information/Application → **C**; Technical → **D** |
| Vague interoperability requirements | Must state **degree, parties, and purpose** |
| Promoting a pattern | Reusable/mandated status is an **Architecture Board** decision |

---

## 14. 30-Second Memory Aid

**Pattern core — "P-C-F-S": Problem · Context · Forces · Solution.** (No problem and context ⇒ not a pattern.)

**Interoperability categories — "B-I-T": Business → Information → Technical.**
> Technical is the easiest and the least often the real blocker; **Business** is the hardest.

**Storage rule — "Library = may reuse. SIB = must comply."**

```
+======================================================================+
| PATTERNS + INTEROPERABILITY - ONE BOX                                |
+======================================================================+
| PATTERN = a way of putting BUILDING BLOCKS INTO CONTEXT              |
|   content: Name - PROBLEM - CONTEXT - FORCES - SOLUTION -            |
|            Resulting Context - Examples - Rationale -                |
|            Related Patterns - Known Uses                             |
|   stored in: REFERENCE LIBRARY   (mandated standards -> SIB)         |
|   classified on the Enterprise Continuum, generic -> specific        |
+======================================================================+
| INTEROPERABILITY = "the ability to share information and services"   |
|   BUSINESS / OPERATIONAL : processes work across boundaries  (B)     |
|   INFORMATION            : shared MEANING, not just format   (C)     |
|   TECHNICAL              : protocols and connectivity        (D)     |
|                                                                      |
|   categories: Presentation | Information | Application | Technical   |
+======================================================================+
| x Same schema != same meaning                                        |
| x "Must be interoperable" is not a requirement                       |
+======================================================================+
```

---

## 15. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Pattern** | A way of putting building blocks into context; a reusable solution to a recurring problem | NOT a building block, product, or mandated standard |
| **Forces** | The competing concerns the pattern must balance | NOT risks |
| **Resulting Context** | The state after applying the pattern, including trade-offs | NOT the same as the initial Context |
| **Interoperability** | The ability to share information and services | NOT merely connectivity |
| **Information interoperability** | Shared information with **common meaning** | NOT a shared message format alone |
| **Reference Library** | Repository component holding reusable patterns and guidance | NOT the SIB |

---

## 16. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Pattern definition and content; interoperability definition, categories and degrees | Diagnosing which category of interoperability has failed, and how to make a solution reusable |
| **Typical stem** | "In TOGAF, a pattern is best described as…" | "Messages exchange fine but the two sides disagree on definitions. What should the architect do?" |
| **Correct-answer signal** | Building blocks in context; share information and services | Identify the **failing category** and fix it at that level; document patterns before mandating them |
| **Distractor style** | Confusing pattern with building block; storing patterns in the SIB | More integration, or a product replacement, when the real gap is semantic |

**Flag:** Foundation tests **definitions verbatim**. Practitioner tests **diagnosis** — nearly every interoperability scenario is a case where the technical degree is satisfied and the business or information degree is not, and the tempting wrong answer adds more technical integration.

---

> *TOGAF® is a registered trademark of The Open Group.*
> **Back to:** [00_Master_Index.md](00_Master_Index.md) · **Related:** [04](04_Enterprise_Continuum.md) · [05](05_Architecture_Repository.md) · [09](09_Phase_C_Data_Architecture.md) · [20](20_Building_Blocks.md)
