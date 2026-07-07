# 01 — TOGAF Overview & Framework Structure

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `01_What_Is_TOGAF.md` + `Session_01_TOGAF_Overview.md`

---

## 1. Definition

**TOGAF** stands for **The Open Group Architecture Framework** — the world's most widely
adopted enterprise architecture (EA) framework, developed and maintained by **The Open Group**,
a vendor-neutral technology consortium.

In plain English, TOGAF is a **structured method and set of tools** that helps large
organizations design, plan, implement, and govern their enterprise architecture. Think of it as
**project management for the entire organization's business and technology structure** rather
than for a single project.

> TOGAF is **a framework, not a rigid rulebook**. You *adapt* (tailor) it to your organization's
> context rather than applying it word-for-word. The current major versions are TOGAF 9.2 (most
> commonly examined) and **TOGAF 10 (Standard, 10th Edition)**.

---

## 2. Why TOGAF Exists

Organizations face a fundamental alignment problem between business ambition and IT reality:

```
+------------------+        +-------------------+        +------------------+
| Business Leaders |        | IT Leaders        |        | Project Managers |
| "We need digital |  GAP   | "We have 400      |  GAP   | "Every project   |
|  transformation" |        |  legacy systems"  |        |  runs in a silo" |
+------------------+        +-------------------+        +------------------+
         |                           |                            |
         +---------------------------+----------------------------+
                                     |
                      Without TOGAF: chaos, duplication,
                      wasted spend, misaligned systems
```

TOGAF solves this by providing:

1. **A common language** — so business and IT speak the same terms.
2. **A method (the ADM)** — so everyone follows the same process.
3. **A content framework** — so deliverables are consistent.
4. **Governance structures** — so architectures are enforced.

---

## 3. The Four Components of TOGAF

**Memory hook: "Method + Content + Continuum + Repository"**

| Component | Answers | Purpose |
|-----------|---------|---------|
| **ADM** (Architecture Development Method) | *HOW* | The step-by-step method for developing architecture |
| **Architecture Content Framework** | *WHAT* | Defines deliverables, artifacts, and building blocks produced |
| **Enterprise Continuum** | *WHERE (on a spectrum)* | Classifies assets from generic → organization-specific |
| **Architecture Repository** | *WHERE (stored)* | Holds all architecture assets and reference material |

TOGAF also includes **Reference Models** (TRM and III-RM) and the **Architecture Capability
Framework** (guidance on establishing the architecture function itself).

> **Exam rule:** The ADM is the *core* of TOGAF but **not the whole of TOGAF**.

---

## 4. The Four Architecture Domains (BDAT)

TOGAF organizes enterprise architecture into four interdependent domains:

```
+---------------------------------------------------------------+
|                    ENTERPRISE ARCHITECTURE                    |
|                                                               |
|   BUSINESS (B)     DATA (D)       APPLICATION (A)  TECH (T)   |
|   +-----------+   +-----------+   +-----------+  +---------+  |
|   | Processes |   | Data      |   | Systems   |  | Infra   |  |
|   | Functions |   | Entities  |   | APIs      |  | Cloud   |  |
|   | Org Units |   | Flows     |   | Interfaces|  | Networks|  |
|   | Roles     |   | Standards |   | Packages  |  | Servers |  |
|   +-----------+   +-----------+   +-----------+  +---------+  |
+---------------------------------------------------------------+
```

**Mnemonic: "Big Dogs Always Try"**

- **B**usiness — *HOW* the organization operates (the foundation that drives the rest).
- **D**ata — *WHAT* information flows through it.
- **A**pplication — *WHICH* systems support it.
- **T**echnology — *WHERE* those systems run.

The domains are hierarchically related: **Business drives Data → Data drives Application →
Application drives Technology.** EA spans the **whole enterprise, not just IT**.

---

## 5. What TOGAF Is NOT

| Misconception | Reality |
|---------------|---------|
| TOGAF is a software tool | It is a framework/method; tools like Sparx EA or Archi implement it |
| TOGAF must be followed 100% exactly | It is designed to be tailored to your organization |
| TOGAF replaces project management | It works *alongside* PMBOK, PRINCE2, Agile |
| TOGAF only applies to IT | It covers all four BDAT domains, including Business |
| TOGAF is only for large enterprises | It scales to organizations of any size |
| The ADM is the entirety of TOGAF | The ADM is one component among several |

---

## 6. Where TOGAF Fits with Other Frameworks

TOGAF **integrates with** — it does not replace — other frameworks:

```
STRATEGY          ARCHITECTURE      DELIVERY         OPERATION
Balanced          TOGAF (ADM)       PMBOK            ITIL
Scorecard         ArchiMate         PRINCE2          COBIT
PESTLE            Zachman / FEAF    SAFe / Agile     ISO 27001
```

- **PMBOK / PRINCE2** — project delivery governance.
- **ITIL** — service management and operations.
- **COBIT** — IT governance and audit (TOGAF's governance aligns with COBIT principles).
- **ArchiMate** — the modeling language used to express TOGAF architectures.
- **SAFe / Agile** — iterative delivery within the TOGAF roadmap.

---

## 7. Key Terminology

| Term | Plain-English Meaning |
|------|----------------------|
| **Architecture** | A structured description of a system and its components |
| **Enterprise** | The organization (or part of it) being architected |
| **Framework** | A reusable structure of concepts and methods |
| **ADM** | The step-by-step method for developing architectures |
| **Artifact** | A specific work product (diagram, matrix, catalogue) |
| **Deliverable** | A contractually agreed output from a phase |
| **Building Block** | A reusable component of capability or architecture |
| **Architecture Domain** | One of Business, Data, Application, Technology |
| **Baseline** | The current state ("as-is") |
| **Target** | The desired future state ("to-be") |
| **Gap** | The difference between baseline and target |
| **Concern** | Something a stakeholder cares about |
| **View / Viewpoint** | Architecture from a stakeholder perspective / the template for it |
| **Tailoring** | Deliberate adaptation of TOGAF to an organization's context |

---

## 8. Real-World Industry Examples

- **Banking** — A bank consolidating 15 siloed core systems into one platform uses TOGAF to
  define the target, identify gaps, and govern a phased migration so teams integrate rather
  than build in isolation.
- **Healthcare** — A hospital network documents all patient-data flows (Data Architecture) to
  meet new regulations and build a compliance roadmap.
- **Retail** — A retailer launching e-commerce alongside physical stores uses Business
  Architecture to identify shared capabilities and avoid duplicate inventory systems.
- **Government** — A department merging 12 agencies uses TOGAF to structure which services
  merge, which systems retire, and which data migrates — governed via Architecture Contracts.
- **Insurance** — An insurer digitizing claims defines the process (B), data (C), applications
  (C), and cloud infrastructure (D) as one coherent change.

---

## 9. Frequently Confused Concepts

1. **TOGAF vs the ADM** — TOGAF is the whole framework; the ADM is its process core.
2. **Framework vs Methodology** — A framework provides structure and vocabulary; the ADM within
   it is the closest thing to a step-by-step methodology.
3. **Enterprise Architecture vs IT Architecture** — EA covers the whole enterprise (including
   business); IT architecture covers only technology and information systems.
4. **Architecture Domain vs Architecture Phase** — A *domain* is a subject area (B/D/A/T);
   a *phase* is an ADM step (Preliminary, A–H).
5. **Architecture vs Design** — Architecture sets structure, principles, and constraints;
   design fills in detail within those constraints.

---

## 10. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Treating TOGAF as a documentation exercise | Use it to drive future-state decisions |
| Creating architectures nobody reads | Produce stakeholder-appropriate, actionable views |
| Running TOGAF as pure waterfall | Use architecture sprints alongside delivery |
| Skipping the Preliminary Phase | Set up EA capability, principles, governance first |
| No Architecture Board | Establish a board to review and approve work |

---

## 11. Foundation Exam Questions

**Q1.** What is TOGAF?
- A) A project management methodology for IT programmes
- B) **The Open Group Architecture Framework — for developing, managing, and governing enterprise architecture** ✓
- C) A technology standard for software interoperability
- D) A vendor-specific method developed by IBM

**Q2.** Which organization owns and maintains TOGAF?
- A) IEEE  B) ISO  C) **The Open Group** ✓  D) OMG

**Q3.** What are the four architecture domains?
- A) Strategic, Tactical, Operational, Technical
- B) **Business, Data, Application, Technology** ✓
- C) People, Process, Technology, Governance
- D) Infrastructure, Application, Information, Business Service

**Q4.** Which statement about tailoring TOGAF is correct?
- A) No tailoring is permitted
- B) Tailoring is optional for advanced practitioners only
- C) **Tailoring is explicitly required — organizations adapt TOGAF to their context** ✓
- D) Tailoring means replacing TOGAF phases entirely

**Q5.** Which is NOT a component of TOGAF?
- A) The ADM  B) The Architecture Content Framework  C) **The Balanced Scorecard** ✓  D) The Enterprise Continuum

**Q6.** Which best describes the ADM?
- A) The entirety of TOGAF
- B) **The architecture development method — the process core of TOGAF, but not the whole framework** ✓
- C) A project management methodology
- D) Applies only to Technology Architecture

---

## 12. Practitioner Scenario

**Scenario:** A mid-size insurer already uses ITIL for operations and PRINCE2 for projects. The
CIO worries that adopting TOGAF means discarding these. What is the *best* architectural response?

- A) Replace ITIL and PRINCE2 with TOGAF equivalents
- B) **Adopt TOGAF for enterprise architecture and integrate it with ITIL (operations) and PRINCE2 (delivery); use the Preliminary Phase to define the integration** ✓
- C) Use TOGAF only after retiring ITIL
- D) Avoid TOGAF because it conflicts with existing frameworks

**Why B:** TOGAF is explicitly designed to complement other frameworks. The Preliminary Phase
includes tailoring TOGAF to integrate with existing organizational processes and governance.

---

## 13. Interview Questions

1. **What is TOGAF and why is it widely adopted?** — Comprehensive (all BDAT domains), flexible
   (tailorable), and provides a common vocabulary; certification is globally recognized.
2. **Name the four domains and how they relate.** — BDAT; Business drives Data drives Application
   drives Technology; consistency must be preserved across all four.
3. **What does TOGAF include beyond the ADM?** — Content Framework, Enterprise Continuum,
   Repository, Reference Models (TRM, III-RM), Capability Framework.
4. **What does tailoring mean and why is it required?** — Adapting the ADM to context/maturity
   without removing its fundamental structure (governance, requirements, iteration).
5. **How does TOGAF relate to ITIL/COBIT/PRINCE2?** — Complements each: EA design vs service
   management vs governance vs project delivery.

---

## 14. Five-Minute Revision Sheet

```
+======================================================================+
|                 TOGAF OVERVIEW — REVISION SHEET                      |
+======================================================================+
| WHAT IT IS: Enterprise Architecture framework, owned by The Open     |
|             Group. Vendor-neutral. Versions 9.2 and 10. Tailorable.  |
+----------------------------------------------------------------------+
| FOUR COMPONENTS:  Method + Content + Continuum + Repository          |
|   ADM = HOW · Content = WHAT · Continuum = WHERE (spectrum)          |
|   Repository = WHERE (stored)                                        |
+----------------------------------------------------------------------+
| FOUR DOMAINS (BDAT): Business - Data - Application - Technology       |
|   "Big Dogs Always Try" · EA is NOT just IT                          |
+----------------------------------------------------------------------+
| KEY RULES:                                                           |
|   Tailoring is REQUIRED · TOGAF COMPLEMENTS other frameworks          |
|   ADM != all of TOGAF                                                |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x TOGAF is NOT IT-only        x Does NOT replace ITIL/COBIT        |
|   x ADM != TOGAF                x NOT only for large enterprises     |
+======================================================================+
```
