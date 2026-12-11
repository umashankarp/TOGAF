# 01 — TOGAF Overview & Framework Structure

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `01_What_Is_TOGAF.md` + `Session_01_TOGAF_Overview.md`
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition* — https://www.opengroup.org/togaf
> **Online Library:** https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition

**TOGAF** stands for **The Open Group Architecture Framework** — the world's most widely adopted enterprise architecture (EA) framework, owned and maintained by **The Open Group**, a vendor-neutral global technology consortium founded in 1996.

TOGAF is a **structured method, vocabulary, and set of tools** that helps organizations of any size design, plan, implement, and govern enterprise architecture. Think of it as a **project management discipline for the entire organization's business and technology structure** — covering not just IT but the whole enterprise.

> **Key principle:** TOGAF is **a framework, not a rigid rulebook.** Organizations *adapt* (tailor) it to their context. The current published versions are TOGAF 9.2 (widely examined) and **TOGAF 10 — the TOGAF Standard, 10th Edition**, published in 2022.

**The Open Group definition (verbatim):**
> *"TOGAF is an architecture framework — a set of tools used to develop a broad range of different architectures. It establishes a common vocabulary, contains a list of recommended standards and compliant products, defines methods and processes for designing architectures, and provides architecture governance."*
— The Open Group, TOGAF Standard, 10th Edition, Introduction, https://pubs.opengroup.org/togaf-standard/introduction/

---

## 2. TOGAF 10 — What Changed from TOGAF 9.2

TOGAF 10 (officially the *TOGAF Standard, 10th Edition*) was published by The Open Group in April 2022. Key changes from TOGAF 9.2:

| Area | TOGAF 9.2 | TOGAF 10 |
|------|-----------|----------|
| **Document structure** | Monolithic document | Six modular Series documents |
| **Architecture Capability** | Part VII of the document | Separate dedicated series |
| **Business Architecture** | Summary coverage | Expanded; Business Architecture Guild alignment |
| **Agile guidance** | Limited | Explicit Agile Architecture guidance |
| **Digital Transformation** | Minimal | Digital Enterprise Architecture series |
| **Security** | Phase D section | Expanded security architecture guidance |
| **Accessibility** | Not addressed | Accessibility considerations added |

**TOGAF 10 Series Structure — Six Modular Components:**

| Series | Title | Content |
|--------|-------|---------|
| **TOGAF Fundamental** | The core standard | ADM + Concepts + Content Framework + Continuum + Repository |
| **ADM Techniques** | Detailed ADM techniques | Business scenarios, gap analysis, migration planning techniques |
| **Architecture Skills** | Practitioner skills | Architecture skills framework, competency levels |
| **Architecture Capability** | Building EA capability | Capability maturity, EA function setup |
| **Business Architecture** | Business domain depth | Value streams, capability mapping |
| **Reference Models** | TRM and III-RM | Technical and information infrastructure reference models |

> **Exam note for Foundation:** The exam primarily tests TOGAF Fundamental content. TOGAF 10 expanded the standard into a series rather than a single document — this is a key structural difference from 9.2.

---

## 3. Why TOGAF Exists — The Business Problem

Organizations face a fundamental alignment problem between business ambition and IT reality:

```diagram
{
  "type": "layers",
  "layers": [
    {
      "row": [
        {
          "title": "Business leaders",
          "text": "“We need digital transformation”"
        },
        {
          "title": "IT leaders",
          "text": "“We have 400 legacy systems”"
        },
        {
          "title": "Project managers",
          "text": "“Every project runs in a silo”"
        }
      ]
    },
    {
      "title": "Without TOGAF",
      "text": "Gaps between every group: chaos, duplication, wasted spend, misaligned systems",
      "tone": "fail"
    }
  ],
  "arrows": [
    "the gaps between them lead to"
  ]
}
```

**Organizational problems TOGAF solves:**
- Strategy-execution gap (business decides; IT builds something different)
- Duplication of capability across departments
- Uncoordinated change creating incompatible systems
- No agreed vocabulary between business and technology
- Shadow IT and ungoverned architecture drift
- Inability to manage enterprise-wide change coherently

TOGAF provides:
1. **A common language** — business and IT speak the same terms
2. **A repeatable method (the ADM)** — consistent process for architecture development
3. **A content framework** — consistent, auditable deliverables
4. **Governance structures** — enforced architecture decisions

---

## 4. The Four Components of TOGAF

**Memory hook: "Method + Content + Continuum + Repository = MCCR"**

| Component | Answers | Purpose |
|-----------|---------|---------|
| **ADM** (Architecture Development Method) | *HOW* — the process | Step-by-step method for developing architecture through Preliminary + A–H phases |
| **Architecture Content Framework** | *WHAT* — the products | Defines deliverables, artifacts (Catalogs/Matrices/Diagrams), and Building Blocks produced |
| **Enterprise Continuum** | *WHERE on a spectrum* | Classifies assets from generic foundation → organization-specific; subdivided into Architecture Continuum and Solutions Continuum |
| **Architecture Repository** | *WHERE stored* | Six-component store holding all architecture assets, reference material, and governance records |

**Beyond the four components — also included in TOGAF:**
- **Reference Models** — Technical Reference Model (TRM) and Integrated Information Infrastructure Reference Model (III-RM)
- **Architecture Capability Framework** — guidance on establishing and running the EA function itself
- **ADM Techniques** — specialized techniques for business scenarios, gap analysis, migration planning, etc.

> **Exam rule:** The ADM is the *core* of TOGAF but **not the whole of TOGAF**. When asked "what is TOGAF?", the correct answer covers all four components plus reference models and capability framework.

---

## 5. The Four Architecture Domains (BDAT)

TOGAF organizes enterprise architecture into four interdependent domains covered by the ADM:

```diagram
{
  "type": "columns",
  "title": "Enterprise Architecture",
  "heading": "Four architecture domains (BDAT)",
  "columns": [
    {
      "title": "Business (B)",
      "items": [
        "Processes",
        "Functions",
        "Org units",
        "Roles",
        "Capabilities"
      ],
      "tone": "accent"
    },
    {
      "title": "Data (D)",
      "items": [
        "Data entities",
        "Flows",
        "Standards",
        "Lifecycle"
      ],
      "tone": "accent"
    },
    {
      "title": "Application (A)",
      "items": [
        "Systems",
        "APIs",
        "Interfaces",
        "Packages",
        "Services"
      ],
      "tone": "accent"
    },
    {
      "title": "Technology (T)",
      "items": [
        "Infrastructure",
        "Cloud",
        "Networks",
        "Servers",
        "Security"
      ],
      "tone": "accent"
    }
  ]
}
```

**Mnemonic: "Big Dogs Always Try"**

| Domain | Full Name | Covered in ADM | Example Artifacts |
|--------|-----------|----------------|-------------------|
| **B** | Business Architecture | Phase B | Process Maps, Business Capability Maps, Org Charts, Value Streams |
| **D** | Data Architecture | Phase C | Entity-Relationship Diagrams, Data Flow Diagrams, Data Lifecycle models |
| **A** | Application Architecture | Phase C | Application Portfolio Catalog, Application Communication Diagrams |
| **T** | Technology Architecture | Phase D | Technology Standards Catalog, Platform Decomposition Diagrams |

**The BDAT dependency chain:**
```
Business (B) --> drives --> Data (D) --> shapes --> Application (A) --> runs on --> Technology (T)
```

Business requirements drive the data needed; data shapes the applications required; applications define the technology platform. **EA spans the whole enterprise, not just IT.** Business Architecture is just as important as Technology Architecture.

---

## 6. What TOGAF Is NOT

| Misconception | Reality |
|---------------|---------|
| TOGAF is a software tool | A framework/method; tools like Sparx EA, Archi, or BiZZdesign implement it |
| TOGAF must be followed 100% exactly | Explicitly designed to be tailored to organizational context |
| TOGAF replaces project management | Works *alongside* PMBOK, PRINCE2, Agile, SAFe |
| TOGAF only applies to IT | Covers all four BDAT domains, including Business Architecture |
| TOGAF only applies to large enterprises | Scales to organizations of any size; core concepts apply universally |
| The ADM is the entirety of TOGAF | ADM is one of four components plus reference models and capability framework |
| TOGAF produces finished systems | It produces architectures that guide delivery projects |
| TOGAF guarantees success | It provides a framework; success depends on capability and governance |

---

## 7. Where TOGAF Fits with Other Frameworks

TOGAF **integrates with** — it does not replace — other frameworks and standards:

```
STRATEGY          ARCHITECTURE       DELIVERY           OPERATION
Balanced          TOGAF (ADM)        PMBOK / MSP        ITIL v4
Scorecard         ArchiMate 3.x      PRINCE2            COBIT 2019
PESTLE / SWOT     Zachman / FEAF     SAFe / Scrum       ISO 27001
                  DODAF / MODAF      DevOps             ISO 38500
```

| Framework | Relationship to TOGAF |
|-----------|-----------------------|
| **ArchiMate 3.x** | The Open Group's modeling language for expressing TOGAF architectures; companion standard |
| **ITIL v4** | Service management/operations; TOGAF designs the architecture that ITIL operates |
| **COBIT 2019** | IT governance and audit; TOGAF governance aligns with COBIT principles |
| **PRINCE2 / PMBOK** | Project delivery; TOGAF Architecture Contracts feed into project mandates |
| **SAFe / Agile** | Iterative delivery within the TOGAF roadmap; TOGAF Agile Architecture guidance in v10 |
| **Zachman Framework** | Ontological classification; complementary to TOGAF's process-oriented ADM |
| **ISO 42010** | International standard for architecture description; underpins TOGAF Views/Viewpoints |
| **FEAF / DODAF** | US government EA frameworks aligned with TOGAF principles |

> **Source:** The Open Group publishes guidance on TOGAF integration with these frameworks at https://www.opengroup.org/togaf

---

## 8. The Architecture Capability Framework

TOGAF 10 includes a dedicated series on **Architecture Capability** — the organizational structures, processes, roles, skills, and responsibilities needed to operate and sustain an effective enterprise architecture practice.

**Key components of Architecture Capability:**

| Component | Description |
|-----------|-------------|
| **Architecture Board** | Cross-organizational governance body; reviews/approves architectures |
| **Architecture Contracts** | Formal agreements between governance and delivery |
| **Architecture Maturity Models** | ACMM — assessing EA maturity across 0–5 levels |
| **Architecture Skills Framework** | Individual competency levels for architects |
| **IT Architecture Compliance** | Compliance review process in Phase G |
| **Architecture Governance** | Policies, processes, roles for managing architecture decisions |

> **Source:** The Open Group, *Architecture Capability Framework* series — https://pubs.opengroup.org/togaf-standard/arch-capability/

---

## 9. TOGAF Certification — Foundation and Practitioner

The Open Group offers two main TOGAF certification levels:

| Level | Exam | Format | Pass Mark | Duration |
|-------|------|--------|-----------|----------|
| **Foundation — Part 1** | **OGEA-101** (TOGAF 10) | 40 multiple-choice questions | **60% (24/40)** | 60 minutes (closed book) |
| **Practitioner — Part 2** | **OGEA-102** (TOGAF 10) | 8 scenario-based questions (gradient scoring 5/3/1/0) | 60% (24/40 points) | 90 minutes (open book) |
| **Combined** | **OGEA-103** | Both parts in one sitting (48 questions) | Both parts must pass | 150 minutes |

> **Two corrections to widely circulated figures:** the TOGAF 10 exam codes are **OGEA-101 / OGEA-102 / OGEA-103** (OG0-09x codes belong to TOGAF 9), and the Part 1 pass mark is **60%, not the legacy 55%**.

**Foundation exam tests:**
- Knowledge recall of TOGAF terminology, concepts, and structure
- Understanding of ADM phases and their outputs
- Core concepts: BDAT, Building Blocks, Repository, Continuum, Governance

**Practitioner exam tests:**
- Application of TOGAF concepts to scenarios
- Selecting the most appropriate action in complex situations
- OPEN BOOK — you may reference the TOGAF Standard

> **Certification portal:** https://www.opengroup.org/certifications/togaf

---

## 10. Key Terminology

| Term | Plain-English Meaning | TOGAF Definition Source |
|------|----------------------|-------------------------|
| **Architecture** | A structured description of a system and its components | ADM Introduction |
| **Enterprise** | The organization (or scope of it) being architected | Part I: Introduction |
| **Framework** | A reusable structure of concepts, methods, and tools | TOGAF Definition |
| **ADM** | The step-by-step method for developing architectures | Part II: ADM |
| **Artifact** | A specific architectural work product (diagram, catalog, matrix) | Part IV: Content Framework |
| **Deliverable** | A formally reviewed, contractually agreed output from a phase | Part IV: Content Framework |
| **Building Block** | A reusable component of business, application, data, or technology capability | Part IV: Content Framework |
| **Architecture Domain** | One of Business, Data, Application, or Technology | Part I: Terminology |
| **Baseline** | The current state ("as-is") of the architecture | ADM Introduction |
| **Target** | The desired future state ("to-be") of the architecture | ADM Introduction |
| **Gap** | The difference between baseline and target | Phase B/C/D |
| **Concern** | Something a stakeholder cares about regarding the architecture | Part V: Continuum |
| **View** | A representation of the architecture addressing specific stakeholder concerns | Part III: Deliverables |
| **Viewpoint** | The specification (template) that defines how a View is constructed | IEEE 42010 / Part III |
| **Tailoring** | Deliberate, documented adaptation of TOGAF to organizational context | Preliminary Phase |
| **Stakeholder** | An individual, team, or organization with interests in the outcome of the architecture | Part I |

---

## 11. TOGAF and Digital Transformation

TOGAF 10 adds explicit guidance on **Digital Enterprise Architecture** — addressing how EA frameworks support digital transformation programs:

**Digital Transformation in TOGAF context:**
- Digital transformation requires simultaneous changes across ALL four BDAT domains
- Business Architecture must model new digital business capabilities and customer journeys
- Data Architecture must address real-time data, analytics, and AI/ML data flows
- Application Architecture must support API-first, microservices, and cloud-native patterns
- Technology Architecture must encompass cloud, edge computing, and DevSecOps platforms

**TOGAF's role in digital transformation:**
```
BUSINESS VISION (digital strategy)
         |
   Phase A: Architecture Vision for Digital
         |
   Phase B: New digital business capabilities
         |
   Phase C: API-first data/application design
         |
   Phase D: Cloud/DevOps technology platform
         |
   Phase E/F: Phased migration from legacy
         |
   Phase G: Governance ensures cloud standards
         |
   Phase H: Continuous adaptation as technology evolves
```

---

## 12. Real-World Industry Examples

| Industry | TOGAF Application | Key Benefit |
|----------|-------------------|-------------|
| **Banking** | Consolidating 15 siloed core systems into one platform; phased migration with FCA compliance checkpoints | Integration vs silo build; regulatory compliance |
| **Healthcare** | Documenting all patient-data flows (Data Architecture) to meet GDPR/HIPAA; building compliance roadmap | Regulatory compliance; patient data governance |
| **Retail** | E-commerce alongside physical stores; shared inventory capabilities | Avoiding duplicate systems; omnichannel consistency |
| **Government** | Merging 12 agencies; governing which services merge, which retire, which data migrate | Coherent organizational change; accountable governance |
| **Insurance** | Digitizing claims: process (B), data (C), applications (C), cloud infrastructure (D) as one coherent change | End-to-end digital transformation governance |
| **Telecommunications** | TM Forum ODA alignment; 5G network architecture with cloud-native NFV/SDN | Industry standard alignment; rapid service launch |
| **Manufacturing** | Industry 4.0 IoT integration; OT/IT convergence architecture | Safe legacy integration; operational continuity |

---

## 13. Frequently Confused Concepts

1. **TOGAF vs the ADM** — TOGAF is the whole framework (four components + reference models + capability); the ADM is its process core — one part of TOGAF.
2. **Framework vs Methodology** — A framework provides structure, vocabulary, and tools; a methodology is a prescriptive step-by-step process. TOGAF is a framework that *contains* a methodology (the ADM).
3. **Enterprise Architecture vs IT Architecture** — EA covers the whole enterprise including Business Architecture; IT architecture is a subset covering only technology and information systems.
4. **Architecture Domain vs Architecture Phase** — A *domain* is a subject area (B/D/A/T); a *phase* is an ADM step (Preliminary, A–H). Phase B develops Business Architecture; Phase C develops Data and Application; Phase D develops Technology.
5. **Architecture vs Design** — Architecture sets structure, principles, and constraints at governance-appropriate abstraction; design fills in detailed implementation decisions within those constraints.
6. **TOGAF 9.2 vs TOGAF 10** — 9.2 is a single comprehensive document; TOGAF 10 is a modular series of six documents. Both share the same core ADM and concepts.

---

## 14. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Treating TOGAF as a documentation exercise | Use it to drive future-state decisions and govern delivery |
| Creating architectures nobody reads | Produce stakeholder-appropriate, actionable views addressing real concerns |
| Running TOGAF as pure waterfall | Use architecture sprints; TOGAF 10 explicitly supports Agile Architecture |
| Skipping the Preliminary Phase | Always set up EA capability, principles, and governance first |
| No Architecture Board | Establish a board with both architect and business stakeholder membership |
| Confusing Architecture Vision (document) with Phase A (process step) | Phase A is the step; Architecture Vision is the deliverable it produces |
| Thinking TOGAF ends at Phase H | Phase H loops back to Phase A (new cycle) or re-enters at A/E/F |

---

## 15. Foundation Exam Questions

**Q1.** What is TOGAF?
- A) A project management methodology for IT programmes
- B) **The Open Group Architecture Framework — a structured method and set of tools for developing, managing, and governing enterprise architecture** ✓
- C) A technology standard for software interoperability
- D) A vendor-specific method developed by IBM

**Q2.** Which organization owns and maintains TOGAF?
- A) IEEE
- B) ISO
- C) **The Open Group** ✓
- D) OMG

**Q3.** What are the four architecture domains in TOGAF?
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
- A) The ADM
- B) The Architecture Content Framework
- C) **The Balanced Scorecard** ✓
- D) The Enterprise Continuum

**Q6.** Which best describes the ADM?
- A) The entirety of TOGAF
- B) **The architecture development method — the process core of TOGAF, but not the whole framework** ✓
- C) A project management methodology
- D) Applicable only to Technology Architecture

**Q7.** What is the TOGAF Architecture Capability Framework?
- A) A list of software tools approved for TOGAF use
- B) **Guidance on establishing and running an effective enterprise architecture practice** ✓
- C) The set of reference architectures in the Enterprise Continuum
- D) The governance process for Phase G

**Q8.** Which domain provides the FOUNDATION that drives all other architecture domains?
- A) Data Architecture
- B) Technology Architecture
- C) Application Architecture
- D) **Business Architecture** ✓

**Q9.** TOGAF 10 differs from TOGAF 9.2 primarily in that it:
- A) Removes the ADM phases A through H
- B) Replaces the Architecture Repository with a cloud-based system
- C) **Is structured as a modular series of six documents rather than a single monolithic document** ✓
- D) Eliminates the Enterprise Continuum

**Q10.** What is the TOGAF 10 Foundation (Part 1, OGEA-101) certification pass mark?
- A) **60% (24/40)** ✓
- B) 55% (22/40)
- C) 70% (28/40)
- D) 50% (20/40)

> **Note:** B was the correct answer under TOGAF 9 and is still quoted in much third-party material. For TOGAF 10 (OGEA-101) the pass mark is **60%**.

---

## 16. Practitioner Scenario

**Scenario:** A mid-size insurer already uses ITIL for operations and PRINCE2 for projects. The CIO worries that adopting TOGAF means discarding these. What is the *best* architectural response?

- A) Replace ITIL and PRINCE2 with TOGAF equivalents
- B) **Adopt TOGAF for enterprise architecture and integrate it with ITIL (operations) and PRINCE2 (delivery); use the Preliminary Phase to define how TOGAF tailors and integrates with existing governance** ✓
- C) Use TOGAF only after retiring ITIL
- D) Avoid TOGAF because it conflicts with existing frameworks

**Why B:** TOGAF is explicitly designed to complement other frameworks. The Preliminary Phase includes tailoring TOGAF to integrate with existing organizational processes, governance structures, and methods. ITIL governs service operations; PRINCE2 governs project delivery; TOGAF governs enterprise architecture — all three have distinct, complementary scopes.

---

## 17. Interview Questions

1. **What is TOGAF and why is it widely adopted?** — Comprehensive (all BDAT domains), flexible (tailorable), provides common vocabulary; backed by The Open Group; certification globally recognized; adopted by 80%+ of Fortune 500.
2. **Name the four domains and how they relate.** — BDAT; Business drives Data drives Application drives Technology; consistency must be preserved across all four during ADM cycles.
3. **What does TOGAF include beyond the ADM?** — Content Framework, Enterprise Continuum, Architecture Repository, Reference Models (TRM, III-RM), Architecture Capability Framework, ADM Techniques series.
4. **What does tailoring mean and why is it required?** — Adapting the ADM, deliverables, and processes to organizational context without removing fundamental governance, requirements management, or iteration structures.
5. **How does TOGAF relate to ITIL/COBIT/PRINCE2?** — Complements each: TOGAF designs the architecture; ITIL operates the services; COBIT governs IT; PRINCE2 delivers the projects.
6. **What changed in TOGAF 10 vs 9.2?** — Modular series structure; expanded Business Architecture; explicit Agile Architecture guidance; Digital Enterprise Architecture; improved accessibility.

---

## 18. Five-Minute Revision Sheet

```
+======================================================================+
|                 TOGAF OVERVIEW — REVISION SHEET                      |
+======================================================================+
| WHAT IT IS: EA framework owned by The Open Group (opengroup.org)     |
|   Vendor-neutral · Tailorable · TOGAF 9.2 → TOGAF 10 (2022)         |
|   TOGAF 10 = modular 6-series; 9.2 = single document                |
+----------------------------------------------------------------------+
| FOUR COMPONENTS (MCCR):                                              |
|   ADM = HOW (method) · Content Framework = WHAT (deliverables)      |
|   Enterprise Continuum = WHERE on spectrum · Repository = WHERE stored|
+----------------------------------------------------------------------+
| FOUR DOMAINS (BDAT): Business > Data > Application > Technology      |
|   "Big Dogs Always Try"  ·  Business drives all others               |
|   EA spans WHOLE enterprise, not just IT                             |
+----------------------------------------------------------------------+
| ARCHITECTURE CAPABILITY FRAMEWORK: setting up the EA practice        |
|   Architecture Board · Contracts · ACMM · Skills Framework           |
+----------------------------------------------------------------------+
| CERTIFICATION:                                                       |
|   Part 1: 40Q, 60% pass, 60 min, closed book      (OGEA-101)        |
|   Part 2: 8 scenarios, 60% pass, 90 min, open book (OGEA-102)       |
|   Combined: 48Q, 150 min                          (OGEA-103)        |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x TOGAF is NOT IT-only (Business Architecture is equally core)    |
|   x ADM != all of TOGAF (one component of four + more)              |
|   x Does NOT replace ITIL/COBIT/PRINCE2 (complements them)         |
|   x NOT only for large enterprises                                   |
|   x Tailoring is REQUIRED, not optional                             |
+======================================================================+

SOURCE: The Open Group — https://pubs.opengroup.org/togaf-standard/
```

---

## 19. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **TOGAF** | The Open Group Architecture Framework — a framework providing methods and tools for developing, using, and maintaining an Enterprise Architecture | NOT a methodology to be followed verbatim; NOT a tool, product, or maturity model. TOGAF is **intended to be tailored**. |
| **Architecture** | *(ISO/IEC/IEEE 42010)* "The fundamental concepts or properties of a system in its environment embodied in its elements, relationships, and in the principles of its design and evolution" | NOT a diagram. A diagram is a *representation* of architecture, not the architecture. |
| **Enterprise** | "A collection of organizations that has a common set of goals" | NOT necessarily one legal company — an enterprise may be a division, an agency, or span several companies (e.g. a supply chain). |
| **Enterprise Architecture** | The practice of describing the current and future structure and behaviour of an organization's processes, information systems, personnel and sub-units so they align with core goals and strategic direction | NOT "IT architecture" — EA covers business, not just technology. |
| **Architecture Framework** | A conceptual structure used to develop, implement, and govern an architecture | NOT the architecture itself — the framework is the *scaffolding*, the architecture is the *building*. |
| **ADM** | The core of TOGAF — an iterative, phase-based method for developing and managing the lifecycle of an Enterprise Architecture | NOT a project management method (not PRINCE2/PMBOK) and NOT a software development lifecycle. |
| **Architecture Domain** | One of the four subsets of an overall EA: **Business, Data, Application, Technology** | Security, Integration, and Infrastructure are **NOT** domains — they are cross-cutting concerns addressed across all four. |
| **Architecture Capability** | The organization's ability to perform and govern enterprise architecture work | NOT a *business* capability (Phase B sense) — different concept, same word. |
| **TOGAF Library** | A reference portfolio of guidance, templates, and Series Guides supporting the Standard | NOT part of the normative Standard — it is supporting material. |

---

## 20. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to TOGAF Structure and Core Concepts |
|--------|---------------------------------------------------|
| **ADM** | The method at the centre of TOGAF; every other pillar exists to feed it, populate it, or govern it |
| **Architecture Content Framework** | Defines **what the ADM produces** — deliverables, artifacts, building blocks — so outputs are consistent across phases |
| **Content Metamodel** | The formal entity/relationship model underpinning the Content Framework; defines the *things* an architect describes |
| **Enterprise Continuum** | The classification scheme for all assets TOGAF produces or consumes, from generic (Foundation) to Organization-Specific |
| **Architecture Repository** | The physical store holding everything the Continuum classifies |
| **Architecture Governance** | The control layer ensuring architectures are produced, approved, and complied with; established in the Preliminary Phase |
| **Capability-Based Planning** | A business-driven planning technique TOGAF adopts to link architecture work to business outcomes and investment, feeding Phases B and E |

**TOGAF 10 structural change to know:** the 10th Edition reorganised the Standard into **modular Fundamental Content plus a Series Guides library**, and the TRM and III-RM reference models were **moved out of the core content**. If a question asks what sits in the core Standard, reference models are no longer the safe answer they were in TOGAF 9.

---

## 21. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Recall of definitions, counts, and structure | Judgement about *tailoring* TOGAF to a context |
| **Typical stem** | "Which of the following is NOT one of the four architecture domains?" | "The organization has no prior EA practice and a 12-month mandate. Which approach to adopting TOGAF is most appropriate?" |
| **Correct-answer signal** | Matches Open Group wording exactly | Reflects *proportionate, tailored* adoption — never "apply all of TOGAF as written" |
| **Distractor style** | Plausible extra domains (Security, Infrastructure); TOGAF 9 facts presented as TOGAF 10 | Options that are technically valid but disproportionate, or that skip establishing capability first |

**Flag:** Foundation rewards *literal* TOGAF; Practitioner rewards *adapted* TOGAF. An option saying "apply the full ADM without tailoring" sounds right at Foundation level and is almost always wrong at Practitioner level.

---

## 22. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Domains vs cross-cutting concerns | Four domains only — **B-D-A-T**; Security is applied *across* them, never listed *among* them |
| TOGAF vs the ADM | TOGAF is the whole framework; the ADM is the method *inside* it |
| Framework vs architecture | The framework tells you *how to build*; the architecture is *what you built* |
| Enterprise vs organization | Enterprise = scope of common goals, which may be smaller or larger than the legal organization |
| Architecture Capability vs Business Capability | Architecture Capability = ability to *do EA*; Business Capability = ability to *do business* |
| Standard vs Library | The Standard is normative; the Library is supporting guidance |
| TOGAF 9 vs TOGAF 10 structure | TOGAF 10 = modular Fundamental Content + Series Guides; reference models moved out of core |
| "TOGAF is a methodology" | It is a **framework** — methodologies prescribe, frameworks are tailored |

---

## 23. 30-Second Memory Aid

**Mnemonic — what TOGAF gives you: "M-C-C-G"**
> **M**ethod (ADM) · **C**ontent (what it produces) · **C**ontinuum (how it is classified) · **G**overnance (how it is controlled)

**Domains — "BDAT":** **B**usiness → **D**ata → **A**pplication → **T**echnology. Data + Application together = **Information Systems Architecture** (Phase C).

```
+======================================================================+
| TOGAF IN ONE BOX                                                     |
+======================================================================+
| WHAT IT IS : A framework (tailorable), not a methodology (prescribed)|
| CORE       : The ADM - iterative, phase-based, Requirements at centre|
| DOMAINS    : Business | Data | Application | Technology  (BDAT)      |
|              -> Data + Application = Information Systems (Phase C)   |
| NOT DOMAINS: Security - Integration - Infrastructure (cross-cutting) |
| 10th ED    : Modular Fundamental Content + Series Guides             |
|              TRM / III-RM moved OUT of core content                  |
| ENTERPRISE : "Collection of organizations with a common set of goals"|
+======================================================================+
| EXAM TRAPS: x Security is not a domain                               |
|             x TOGAF is not a methodology                             |
|             x Framework is not the architecture                      |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/
