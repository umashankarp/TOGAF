# 27 — Architecture Capability

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Official Source:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap01.html
> **Skills Framework:** https://www.opengroup.org/togaf/togaf-skills-framework
> **Supporting Reference:** https://www.opengroup.org/togaf · https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Purpose

**Architecture Capability** is the ability of an organisation to perform and govern enterprise architecture work. It encompasses everything the organisation needs to create, manage, and evolve enterprise architectures in a repeatable, scalable, and effective way.

TOGAF defines Architecture Capability as one of the primary outcomes of the **Preliminary Phase** — the "zeroth" step that must be in place before any architecture development begins. Without a functioning Architecture Capability, the ADM is just a process description; with it, the ADM becomes a living, governed practice that shapes the organisation's strategy and investment decisions.

> **Architecture Capability = the organisational muscle that makes architecture happen, not just the architecture artefacts themselves.**

```
WHY ARCHITECTURE CAPABILITY MATTERS
=======================================

  WITHOUT ARCHITECTURE CAPABILITY:
  ─────────────────────────────────
  • Architecture work depends on heroic individuals
  • Results are inconsistent — quality varies by architect
  • Architecture artefacts are not maintained (stale quickly)
  • No governance → architecture is advisory at best
  • No skills development → capability erodes over time
  • Architecture effort is invisible → easily defunded

  WITH ARCHITECTURE CAPABILITY:
  ──────────────────────────────
  • Architecture delivered through repeatable, governed processes
  • Consistent quality through defined standards and methods
  • Architecture Repository maintained; artefacts stay current
  • Governance enforced → architecture shapes investment decisions
  • Skills systematically developed → capability grows over time
  • Architecture value measured and reported → programme funded
```

---

## 2. The PPTCG Framework — Five Dimensions of Architecture Capability

TOGAF structures Architecture Capability across five dimensions, remembered by the acronym **PPTCG**:

```
PPTCG — FIVE DIMENSIONS OF ARCHITECTURE CAPABILITY
=====================================================

  P — PEOPLE
  ─────────────────────────────────────────────────
  The architects and stakeholders who perform and
  consume architecture work.

  Includes:
  • Architecture roles (Chief Architect, Enterprise Architect,
    Domain Architect, Solution Architect, Architecture Analyst)
  • Architecture skills and competencies per role
  • Architecture training and certification programme
  • Recruitment and retention strategy for architects
  • Architecture community of practice

  P — PROCESS
  ─────────────────────────────────────────────────
  The methods, activities, and workflows through which
  architecture work is performed.

  Includes:
  • ADM tailoring for the organisation (which phases, which activities)
  • Architecture review and approval processes
  • Dispensation and change request processes
  • Architecture compliance review process
  • Stakeholder engagement processes
  • Architecture communication and reporting processes

  T — TECHNOLOGY
  ─────────────────────────────────────────────────
  The tools and technology that support architecture work.

  Includes:
  • Architecture modelling tools (ArchiMate tools: Archi, Sparx EA,
    BiZZdesign, Mega HOPEX, LeanIX, Avolution ABACUS)
  • Architecture Repository platform (SharePoint, Confluence,
    dedicated EA tool repository)
  • Collaboration tools (for distributed architecture teams)
  • Standards and template libraries
  • Governance and workflow tools (for Dispensation/Review tracking)

  C — CULTURE
  ─────────────────────────────────────────────────
  The values, attitudes, and behaviours that support
  architecture within the organisation.

  Includes:
  • Senior leadership commitment to architecture governance
  • Business stakeholder engagement and trust in architecture
  • "Architecture first" culture in project planning
  • Psychological safety for architects to raise concerns
  • Architecture as an enabling function (not a gatekeeping function)
  • Architecture community collaboration across domains

  G — GOVERNANCE
  ─────────────────────────────────────────────────
  The structures, policies, and mechanisms that ensure
  architecture is managed and controlled effectively.

  Includes:
  • Architecture Board constitution and terms of reference
  • Architecture Principles (approved and enforced)
  • Standards Information Base (SIB) maintained and applied
  • Architecture Contracts in place for major programmes
  • Architecture Compliance Reviews conducted systematically
  • Escalation paths and Dispensation processes defined
```

---

## 3. Architecture Capability — Core Components

```diagram
{
  "type": "layers",
  "title": "Architecture Capability Framework",
  "layers": [
    {
      "title": "Establishing an Architecture Capability",
      "text": "Done through the Preliminary Phase, run as its own ADM cycle",
      "tone": "accent"
    },
    {
      "title": "Supporting elements",
      "chips": [
        "Architecture Board",
        "Architecture Compliance",
        "Architecture Contracts",
        "Architecture Governance",
        "Architecture Maturity Models",
        "Architecture Skills Framework"
      ]
    }
  ],
  "arrows": [
    "supported by"
  ],
  "source": {
    "label": "TOGAF Standard — Architecture Capability Framework",
    "url": "https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap01.html"
  }
}
```


TOGAF specifies that a functioning Architecture Capability comprises eight core components:

```
EIGHT CORE COMPONENTS OF ARCHITECTURE CAPABILITY
===================================================

  Component 1: ARCHITECTURE BOARD
  ─────────────────────────────────
  The primary governance body. Approves Architecture Principles,
  maintains the SIB, issues Dispensations, ensures consistency.
  (See Chapter 25 — Architecture Governance for full specification)

  Component 2: ARCHITECTURE PRINCIPLES
  ──────────────────────────────────────
  Fundamental rules and guidelines governing all architecture decisions.
  Five mandatory components per principle: Name · Statement · Rationale
  · Implications · Metrics
  (See Chapter 19 — Architecture Principles for full specification)

  Component 3: ARCHITECTURE FRAMEWORK
  ──────────────────────────────────────
  The methods, processes, and tools the organisation uses for
  architecture work. TOGAF is the framework; the organisation
  tailors it to its specific context.

  Component 4: ARCHITECTURE REPOSITORY
  ──────────────────────────────────────
  The central store for all architecture artefacts. Six components:
  Architecture Metamodel · Architecture Landscape · Reference Library
  · Standards Information Base · Governance Log · Architecture Capability
  (See Chapter 05 — Architecture Repository for full specification)

  Component 5: ARCHITECTURE ORGANISATION AND ROLES
  ──────────────────────────────────────────────────
  The team structure, roles, and responsibilities for architecture.
  Who does what; how teams are organised; reporting lines.

  Component 6: ARCHITECTURE SKILLS AND TRAINING
  ────────────────────────────────────────────────
  The competency framework defining required skills per role.
  Training and development plan. Certification requirements.
  The Open Group TOGAF Skills Framework provides the standard.

  Component 7: ARCHITECTURE GOVERNANCE PROCESSES
  ─────────────────────────────────────────────────
  The processes through which architecture governance is exercised:
  Compliance Reviews, Dispensation Requests, Change Requests,
  Architecture Contract management, Architecture Board meetings.

  Component 8: ARCHITECTURE MATURITY ASSESSMENT
  ────────────────────────────────────────────────
  The periodic assessment of the organisation's architecture capability
  against a maturity model (ACMM or equivalent), identifying improvement
  opportunities and tracking progress over time.
```

---

## 4. Architecture Roles and Responsibilities

### 4.1 Architecture Role Hierarchy

```diagram
{
  "type": "layers",
  "title": "Architecture role hierarchy",
  "layers": [
    {
      "title": "Chief Architect / Head of Architecture",
      "text": "or: Group Chief Architect / VP of Architecture",
      "tone": "accent",
      "items": [
        "Sets architecture strategy and vision",
        "Chairs the Architecture Board",
        "Reports to CIO or CEO (in architecture-mature orgs)",
        "Accountable for Architecture Capability"
      ]
    },
    {
      "row": [
        {
          "title": "Enterprise Architect (Business)",
          "items": [
            "Business Architecture",
            "Value Streams"
          ]
        },
        {
          "title": "Enterprise Architect (Data)",
          "items": [
            "Data Architecture",
            "Data Governance"
          ]
        },
        {
          "title": "Enterprise Architect (Technology/Security)",
          "items": [
            "Technology Architecture",
            "SIB management",
            "Security Architecture"
          ]
        }
      ]
    },
    {
      "row": [
        {
          "title": "Domain Architect",
          "items": [
            "Segment-level architecture",
            "Domain governance",
            "Domain SIB management"
          ]
        },
        {
          "title": "Solution Architect",
          "items": [
            "Project-level architecture",
            "SBB selection",
            "Integration design"
          ]
        },
        {
          "title": "Architecture Analyst",
          "items": [
            "Research and analysis support",
            "Repository management",
            "Standards maintenance"
          ]
        }
      ]
    }
  ],
  "arrows": [
    null,
    null
  ]
}
```

### 4.2 Role Definitions and Responsibilities

| Role | Definition | Primary Responsibilities |
|------|-----------|-------------------------|
| **Chief Architect** | Senior leader accountable for the architecture function and Architecture Capability | Architecture strategy; Architecture Board chair; stakeholder engagement at executive level; Architecture Capability investment |
| **Enterprise Architect** | Professional who develops and maintains enterprise-wide architectures across one or more domains | ADM execution; architecture modelling; stakeholder engagement; Architecture Principles development; cross-domain consistency |
| **Domain Architect** | Specialist architect responsible for a specific architectural domain or business segment | Segment Architecture development; domain ABBs; domain-level governance; integration standards for the domain |
| **Solution Architect** | Architect who designs architectures for specific projects or systems | Solution Architecture; ABB→SBB mapping; project compliance; integration design; technology selection within SIB |
| **Architecture Analyst** | Junior architecture professional supporting the architecture function | Architecture Repository management; standards maintenance; research; model documentation; compliance tracking |
| **Business Architect** | Specialist in the Business Architecture domain | Business capability modelling; value stream mapping; business process architecture; stakeholder engagement with business leaders |
| **Data Architect** | Specialist in the Data Architecture domain | Conceptual and logical data modelling; data governance architecture; data integration; data platform design |
| **Security Architect** | Specialist in the Security Architecture domain | Security architecture across all domains; threat modelling; security standards; compliance with security regulations |

---

## 5. Establishing Architecture Capability — The Preliminary Phase Process

Architecture Capability is established through the **Preliminary Phase** of the ADM. The Preliminary Phase has seven key steps:

```
PRELIMINARY PHASE — ESTABLISHING ARCHITECTURE CAPABILITY
==========================================================

  STEP 1: DETERMINE THE ARCHITECTURE ORGANISATION SCOPE
  ───────────────────────────────────────────────────────
  • Identify which organisations, business units, and geographic
    regions are in scope for the Architecture Capability
  • Identify the relevant stakeholders and decision-makers
  • Understand the existing governance structures
  • Confirm mandate for architecture (who has authorised this?)

  STEP 2: CONFIRM GOVERNANCE AND SUPPORT FRAMEWORKS
  ────────────────────────────────────────────────────
  • Identify existing governance structures (corporate, IT, project)
  • Confirm how Architecture Governance integrates with:
    — Corporate governance (Board of Directors / Audit)
    — IT governance (COBIT, ISO 38500)
    — Project governance (PMO, PRINCE2, Agile)
  • Identify regulatory and compliance requirements
    (GDPR, SOX, FCA, Ofcom — sector-specific)

  STEP 3: DEFINE AND ESTABLISH THE ARCHITECTURE TEAM
  ────────────────────────────────────────────────────
  • Define architecture roles required
  • Assign or recruit architects to roles
  • Define skills required per role
  • Establish training and development plan
  • Define Architecture Community of Practice

  STEP 4: IDENTIFY AND ESTABLISH ARCHITECTURE PRINCIPLES
  ─────────────────────────────────────────────────────────
  • Review existing business principles, corporate policies, industry standards
  • Draft Architecture Principles for all relevant categories
  • Validate draft principles with key stakeholders
  • Submit to Architecture Board for approval
  (Architecture Principles are the foundation of all governance)

  STEP 5: SELECT AND TAILOR THE ARCHITECTURE FRAMEWORK
  ──────────────────────────────────────────────────────
  • Select TOGAF as the framework (or confirm existing choice)
  • Tailor the ADM: which phases apply? which are abbreviated?
  • Integrate TOGAF with other methods (Agile, SAFe, PRINCE2)
  • Define the organisation-specific ADM tailoring document

  STEP 6: IMPLEMENT ARCHITECTURE TOOLS AND INFRASTRUCTURE
  ─────────────────────────────────────────────────────────
  • Select and implement architecture modelling tools
  • Establish Architecture Repository (tool and content)
  • Define repository structure and naming conventions
  • Populate initial repository content (Reference Library, SIB)
  • Define Standards Information Base (SIB) initial content

  STEP 7: DEFINE THE ARCHITECTURE GOVERNANCE PROCESSES
  ──────────────────────────────────────────────────────
  • Constitute the Architecture Board (members, terms of reference)
  • Define Compliance Review process
  • Define Dispensation/Waiver process
  • Define Architecture Change Request process
  • Define Architecture Contract templates
  • Define governance reporting cadence
```

---

## 6. Architecture Capability Maturity — ACMM

### 6.1 TOGAF Maturity Levels

TOGAF describes six Architecture Maturity Levels (0–5), aligned to the Architecture Capability Maturity Model (ACMM) originally developed by the US Department of Defense:

```
ARCHITECTURE MATURITY LEVELS — FULL SPECIFICATION
====================================================

  Level 0: NONE
  ─────────────
  Architecture Capability: Non-existent
  Evidence: No architecture activities; no architecture roles; no
            architecture governance; IT decisions made ad hoc
  Typical organisation: Small start-up; traditional business with
                         no formal IT governance

  Level 1: INITIAL (Ad Hoc)
  ──────────────────────────
  Architecture Capability: Individual heroics
  Evidence: Some architecture work done; driven by talented individuals
            rather than process; results inconsistent; no formal governance
  Typical organisation: Growing SME; large organisation with one
                         "accidental architect"

  Level 2: DEFINED (Repeatable)
  ──────────────────────────────
  Architecture Capability: Formal but emerging
  Evidence: Architecture roles defined; ADM tailored and documented;
            Architecture Principles approved; Architecture Board in place;
            Architecture Repository established; some standards in SIB
  Typical organisation: Organisation that has invested in establishing
                         architecture after realising the cost of chaos

  Level 3: MANAGED (Proactive)
  ─────────────────────────────
  Architecture Capability: Actively managed and measured
  Evidence: Architecture governance actively enforced; Compliance Reviews
            routine; SIB maintained and used by projects; Architecture
            Contracts in place; maturity measured; skills actively developed
  Typical organisation: Architecture-mature enterprise; FTSE 100 / Fortune 500

  Level 4: MEASURED (Quantitative)
  ──────────────────────────────────
  Architecture Capability: Quantitatively controlled
  Evidence: Architecture value measured (ROI; cost avoidance; reduced
            duplication); architecture KPIs tracked; data-driven governance
            decisions; architecture directly linked to strategic investment
            portfolio management
  Typical organisation: Government department with mature digital programme;
                         large financial institution with mature EA function

  Level 5: OPTIMISING (Continuous Improvement)
  ──────────────────────────────────────────────
  Architecture Capability: Continuous improvement culture
  Evidence: Architecture practices continuously improved based on data;
            architecture innovation; proactive identification of improvement
            opportunities; architecture community knowledge-sharing at
            industry level; Architecture Capability exported to ecosystem partners
  Typical organisation: Benchmark organisations; leading digital enterprises
                         sharing EA practices publicly
```

### 6.2 ACMM — Nine Capability Areas

The **Architecture Capability Maturity Model (ACMM)** assesses nine capability areas, each rated independently from Level 0 to Level 5:

| Capability Area | What Is Assessed |
|----------------|-----------------|
| **Architecture Process** | How well-defined and followed the architecture development process is |
| **Architecture Development** | Quality and completeness of architecture artefacts produced |
| **Business Linkage** | How well architecture is linked to business strategy and investment |
| **Senior Management Involvement** | Level of executive engagement with and support for architecture |
| **Operating Unit Participation** | How well business units engage with and adopt architecture |
| **Architecture Communication** | How effectively architecture is communicated to stakeholders |
| **IT Security** | How well security is integrated into the architecture process |
| **Architecture Governance** | How robust and enforced the governance structures are |
| **IT Investment and Acquisition Strategy** | How well architecture guides technology investment decisions |

```
ACMM ASSESSMENT — SPIDER CHART FORMAT
========================================

  Architecture Process         ★★★★☆ (Level 4)
  Architecture Development     ★★★☆☆ (Level 3)
  Business Linkage             ★★★☆☆ (Level 3)
  Senior Management            ★★☆☆☆ (Level 2)
  Operating Unit Participation ★★☆☆☆ (Level 2)
  Architecture Communication   ★★★☆☆ (Level 3)
  IT Security                  ★★★☆☆ (Level 3)
  Architecture Governance      ★★★☆☆ (Level 3)
  IT Investment Strategy       ★★★★☆ (Level 4)

  INTERPRETATION:
  • Strengths: Process and IT Investment (Level 4)
  • Weaknesses: Senior Management and Operating Unit (Level 2)
  • Priority improvement: Senior Management engagement
  • Overall maturity band: Level 3 (most areas)
```

---

## 7. Architecture Capability Roadmap

A key deliverable of the Preliminary Phase is the **Architecture Capability Roadmap** — a time-phased plan showing how the organisation will grow its Architecture Capability from its current maturity level to its target level:

```
ARCHITECTURE CAPABILITY ROADMAP — 4-YEAR EXAMPLE
===================================================

  Current State: Level 1 (Initial)
  Target State:  Level 3 (Managed) by Year 4

  YEAR 1 — FOUNDATION (Level 1 → Level 2):
  ──────────────────────────────────────────
  Q1: Hire Chief Architect; define architecture mandate
  Q1: Establish Architecture Board (8 members; monthly meetings)
  Q2: Draft and approve Architecture Principles (12 initial)
  Q2: Select and implement EA tool (Sparx Enterprise Architect)
  Q3: Establish Architecture Repository; initial SIB (20 entries)
  Q3: Tailor TOGAF ADM for organisation; define 5 core processes
  Q4: Complete first Architecture Compliance Review (pilot project)
  Q4: Report to CIO: Architecture Capability established (Level 2)

  YEAR 2 — DEVELOPMENT (Level 2 → Level 2+):
  ─────────────────────────────────────────────
  Q1: Hire 2 Enterprise Architects (Business/Technology domains)
  Q1: Define architecture skills framework (5 role levels)
  Q2: Architecture training programme launched (TOGAF Foundation for 8)
  Q2: SIB expanded to 40 entries (cloud services added)
  Q3: Compliance Reviews routine for all major projects
  Q3: First Architecture Capability Maturity Assessment (ACMM)
  Q4: Architecture community of practice launched (25 members)

  YEAR 3 — CONSOLIDATION (Level 2+ → Level 3):
  ───────────────────────────────────────────────
  Q1: Domain Architecture Boards established (Business, Technology)
  Q1: Architecture value metrics defined (cost avoidance; reuse rate)
  Q2: Architecture Principles updated (22 principles; 3 new added)
  Q2: Architecture Roadmap integrated with IT investment process
  Q3: Architecture Contracts standard for all programmes >£1M
  Q4: ACMM re-assessment → target Level 3 confirmed

  YEAR 4 — MATURITY (sustaining Level 3):
  ────────────────────────────────────────
  Q1: Architecture value dashboard live (CIO monthly reporting)
  Q2: Architecture certification: 6 TOGAF Practitioners certified
  Q3: Architecture patterns library published (10 reference patterns)
  Q4: Architecture Capability self-sustaining; continuous improvement
```

---

## 8. The Open Group Architecture Skills Framework

> **⚠ STATUS CHANGE — the Architecture Skills Framework is SUPERSEDED.**
> In the current TOGAF Library, *Architecture Skills Framework* is listed as **[Superseded]**. Its successor is the TOGAF® Series Guide **"Architecture Roles and Skills"**, which sits alongside *Architecture Project Management* and *Architecture Maturity Models* under **Reference Models & Method**.
> **What this means for you:** the seven categories and four proficiency levels below remain useful and are still widely examined, but if a question or an interviewer asks for the *current* Open Group guidance on architect competency, the answer is **Architecture Roles and Skills**. Cite the superseded guide only as the historical source.

The Open Group's **Architecture Skills Framework** defines the skills and competencies required for architecture roles. It covers seven skill categories:

```
TOGAF SKILLS FRAMEWORK — SEVEN CATEGORIES
===========================================

  1. GENERIC SKILLS
  ──────────────────
  Leadership; teamwork; interpersonal skills; communication;
  negotiation; problem solving; decision making; time management;
  presentation skills; facilitation; influencing without authority.

  2. BUSINESS SKILLS AND METHODS
  ────────────────────────────────
  Strategy development; business analysis; project management;
  Agile/SCRUM; business case development; cost-benefit analysis;
  process modelling (BPMN); value chain analysis;
  enterprise resource planning (ERP) concepts.

  3. ENTERPRISE ARCHITECTURE SKILLS
  ────────────────────────────────────
  Architecture frameworks (TOGAF); architecture modelling (ArchiMate);
  Architecture Repository management; Architecture Principles development;
  stakeholder management; Architecture Governance; viewpoints;
  strategic planning; portfolio management.

  4. PROGRAMME AND PROJECT MANAGEMENT SKILLS
  ─────────────────────────────────────────────
  Governance frameworks; portfolio management; programme management;
  benefits management; risk management; change management;
  compliance management; business transformation.

  5. IT GENERAL KNOWLEDGE SKILLS
  ────────────────────────────────
  IT industry concepts; system architecture; software engineering;
  networking; cloud computing; cybersecurity fundamentals;
  data management; application integration; DevOps; SRE.

  6. TECHNICAL IT SKILLS
  ───────────────────────
  Domain-specific deep expertise: cloud platforms (AWS, Azure, GCP);
  data engineering; API design; microservices; security architecture;
  network architecture; infrastructure; application development;
  DevSecOps; observability.

  7. LEGAL ENVIRONMENT
  ─────────────────────
  Understanding of: Data Protection (GDPR; UK GDPR); sector regulations
  (FCA, PRA, NHS DSP Toolkit, Ofcom); contract law fundamentals;
  intellectual property; open source licensing; government standards
  (GDS Service Standard, NCSC Cyber Essentials).
```

### 8.1 Skills Proficiency Levels

The Skills Framework uses three proficiency levels for each skill:

| Level | Description | Typical Role |
|-------|------------|-------------|
| **Awareness** | Understands the concept; can recognise it and have an informed conversation | Architecture Analyst; Business Stakeholder |
| **Application** | Can apply the skill in a supervised context; understands how to use it | Domain Architect; Solution Architect |
| **Expert** | Can apply unsupervised; can teach and guide others; recognised authority | Enterprise Architect; Chief Architect |

---

## 9. Architecture Organisation Models

Organisations structure their Architecture Capability in different ways. TOGAF identifies several organisation models:

```
ARCHITECTURE ORGANISATION MODELS
====================================

  MODEL 1: CENTRALISED (Hub-and-Spoke)
  ──────────────────────────────────────
  Chief Architect
  └── Central Architecture Team
      (all architects report to Chief Architect)
      └── Serve all business domains

  Pros: Strong governance; consistent standards; clear authority
  Cons: Bottleneck at scale; architects not embedded in business
  Best for: Small/medium organisations; high governance priority

  MODEL 2: FEDERATED
  ──────────────────────────────────────
  Enterprise Architecture (central)
  ├── Domain/Segment Architects (per business domain)
  │   (report to both Chief Architect AND domain business leader)
  └── Cross-domain standards and governance at centre

  Pros: Architects embedded in business; faster decisions;
        domain knowledge; scales well
  Cons: Requires strong governance to prevent silos;
        tension between domain and enterprise authority
  Best for: Large organisations with distinct business domains;
            most common model for mature EA functions

  MODEL 3: DECENTRALISED (CoE with Communities of Practice)
  ──────────────────────────────────────────────────────────
  Architecture Centre of Excellence (small core team)
  └── Standards, frameworks, tools, governance
  Architecture Community of Practice (all architects)
  └── Self-organising; peer governance; shared learning

  Pros: Maximises business integration; agile; low overhead
  Cons: Weak governance; risk of inconsistency; requires mature culture
  Best for: Agile-native organisations; high architecture maturity;
            DevOps-aligned delivery models

  MODEL 4: VIRTUAL (Embedded with Enterprise Coordination)
  ─────────────────────────────────────────────────────────
  No dedicated central architecture team.
  Architects embedded 100% in delivery teams.
  Governance through Architecture Board only.
  Standards maintained by a rotating working group.

  Pros: Maximum business alignment; no architecture overhead
  Cons: Difficult to maintain strategic perspective; governance fragile
  Best for: Very small organisations; start-ups; experimental programmes
```

---

## 10. Measuring Architecture Capability Value

A mature Architecture Capability must demonstrate value. TOGAF supports value measurement through:

```
ARCHITECTURE VALUE MEASUREMENT FRAMEWORK
==========================================

  CATEGORY 1: COST AVOIDANCE
  ────────────────────────────
  Metric: Number of duplicate projects prevented by architecture review
  Metric: Number of technology products retired (SIB rationalisation savings)
  Metric: Legacy decommission cost avoided through architecture-guided migration
  Example: "Architecture review identified 3 duplicate CRM projects;
            consolidated to 1 → savings: £2.4M over 3 years"

  CATEGORY 2: TECHNOLOGY REUSE
  ──────────────────────────────
  Metric: Percentage of project technology selections from SIB (vs new procurement)
  Metric: Number of Architecture Building Blocks reused across projects
  Metric: Reduction in technology vendor count year-on-year
  Example: "92% of project SBB selections from SIB; 8% required dispensation;
            technology vendor count reduced from 340 to 180 (−47%)"

  CATEGORY 3: DELIVERY SPEED AND QUALITY
  ────────────────────────────────────────
  Metric: Reduction in integration failure rate (pre/post architecture governance)
  Metric: Reduction in rework rate (architecture changes after build)
  Metric: Reduction in time-to-approve technology selections
  Example: "Integration failure rate: 34% (pre-governance) → 8% (post-governance)
            Rework rate: 28% → 11%; Annual saving: £1.8M"

  CATEGORY 4: COMPLIANCE AND RISK
  ─────────────────────────────────
  Metric: Percentage of projects completing Architecture Compliance Review
  Metric: Dispensation approval rate and average time-to-decision
  Metric: Number of security/compliance issues prevented by architecture review
  Example: "Architecture review identified GDPR non-compliance in 2 projects
            pre-production; remediation prevented estimated £4M GDPR fine risk"

  CATEGORY 5: BUSINESS ALIGNMENT
  ────────────────────────────────
  Metric: Percentage of strategic capabilities with defined architecture
  Metric: Architecture Coverage: % of investment portfolio governed by architecture
  Metric: Time from business strategy to architecture to project approval
  Example: "95% of strategic business capabilities have architecture definition;
            time from strategy to architecture to investment approval: 8 weeks"
```

---

## 11. Architecture Capability and the Architecture Repository

The **Architecture Capability component** of the Architecture Repository documents the Architecture Capability itself — the meta-documentation of how the organisation does architecture:

```
ARCHITECTURE CAPABILITY — IN THE REPOSITORY
=============================================

  Architecture Repository
  └── Architecture Capability (one of six repository components)
      ├── Architecture Governance documentation
      │   ├── Architecture Board: Terms of Reference; membership; minutes
      │   ├── Architecture Processes: Compliance Review; Dispensation;
      │   │   Change Request; Contract templates
      │   └── Architecture Reporting: Dashboards; maturity reports
      │
      ├── Architecture Roles and Skills
      │   ├── Organisation chart (architecture function)
      │   ├── Role definitions and responsibility matrices
      │   └── Skills framework and training catalogue
      │
      ├── Architecture Methods and Tools
      │   ├── ADM tailoring document (organisation-specific ADM)
      │   ├── Architecture tool configuration and usage guides
      │   ├── Architecture modelling standards (ArchiMate guidelines)
      │   └── Template library (ADD template; Principle template; etc.)
      │
      └── Architecture Capability Maturity
          ├── ACMM assessment reports (current + historical)
          ├── Architecture Capability Roadmap
          └── Value measurement reports
```

---

## 12. Real-World Examples Across Four Industries

### 12.1 Financial Services (Global Investment Bank — Architecture Capability Rebuild)

**Context:** Following a major regulatory breach (FCA enforcement action citing inadequate technology governance), a global investment bank was required by the regulator to demonstrate a functioning Architecture Capability within 18 months.

**Architecture Capability Establishment Programme:**

```
BANK ARCHITECTURE CAPABILITY — REGULATORY-DRIVEN REBUILD
==========================================================

  MANDATE: FCA requirement to demonstrate Architecture Capability
  TIMELINE: 18 months to FCA review
  BUDGET: £8.2M (people + technology + process)

  MONTH 1-3: GOVERNANCE FOUNDATION
  • Architecture Board constituted (12 members including 3 regulators as observers)
  • Chief Architect appointed (external hire; ex-Barclays EA Director)
  • Architecture Principles drafted and approved (18 principles)
  • Architecture Governance processes defined

  MONTH 4-9: TEAM AND TOOLS
  • Hired: 6 Enterprise Architects (Business, Data ×2, Application, Technology, Security)
  • Hired: 4 Domain Architects (Investment Banking, Retail, Risk, Finance)
  • Implemented: Mega HOPEX as Architecture Repository and modelling tool
  • Standards Information Base: 65 initial entries (approved technology products)
  • Architecture training: 22 architects through TOGAF Foundation/Practitioner

  MONTH 10-15: OPERATING MODEL
  • Federated governance model: Enterprise EA team + Domain Architecture Boards
  • Architecture Compliance Review process: mandatory for all projects >£500K
  • First Architecture Compliance Reports issued: 34 projects assessed in 6 months
  • Dispensation process: 8 dispensations issued; 3 rejected

  MONTH 16-18: REGULATORY EVIDENCE PACKAGE
  • Architecture Capability Maturity: ACMM Level 2+ achieved (target Level 2)
  • FCA review: Architecture Capability demonstrated; enforcement action closed
  • Value measured: 12 duplicate technology projects identified and consolidated
    = estimated £22M cost avoidance over 3 years
```

### 12.2 Healthcare (NHS England — National Architecture Capability Programme)

**Context:** NHS England built a national Architecture Capability to support the NHS 10-year plan digital transformation.

**Architecture Capability Structure:**

| Capability Component | NHS Implementation |
|---------------------|-------------------|
| **Architecture Board** | NHS Digital Architecture Board (Chief Digital and Information Officer chairs; 20 members including NHS Trust representatives) |
| **Architecture Principles** | 24 NHS Architecture Principles including "Digital First", "Data-Driven Care", "Interoperability by Design" (FHIR R4 mandatory) |
| **Architecture Repository** | NHS Digital Architecture Portal (built on Confluence + LeanIX) |
| **Architecture Roles** | 45 architects across NHS England + federated Trust architects (210 Trusts with at least one architecture role) |
| **Architecture Framework** | TOGAF tailored with NHS-specific additions: Clinical Safety Case requirement; DCB0129 standard integration |
| **Architecture Maturity** | ACMM assessment: NHS England Level 3; average NHS Trust Level 1–2 |
| **Skills Framework** | NHS Digital Architecture Career Framework (aligned to TOGAF Skills Framework + NHS-specific clinical IT skills) |
| **Value Measurement** | NHS Technology Standards reduced from 1,400 to 340 approved products; estimated £340M procurement savings over 5 years |

### 12.3 Government (UK Home Office — Architecture Capability at Scale)

**Context:** UK Home Office (one of the largest government departments; 35,000+ staff; complex IT estate) building Architecture Capability to support major digital transformation and police technology modernisation.

**Organisation Model:** Federated with strong central governance

```
HOME OFFICE ARCHITECTURE CAPABILITY MODEL
==========================================

  Central Architecture Function (11 architects):
  ├── Chief Architect (SCS2; reports to CTO)
  ├── 4 Enterprise Architects (Business, Data, Application, Technology)
  ├── Enterprise Security Architect
  ├── 2 Architecture Analysts
  └── Architecture Programme Manager

  Domain Architecture (16 architects):
  ├── Immigration and Borders Domain (4 architects)
  ├── Police Technology Domain (4 architects)
  ├── Fraud and Economic Crime Domain (3 architects)
  └── Counter-Terrorism Domain (5 architects — enhanced security clearance)

  Architecture Governance:
  ├── Architecture Board: Monthly; chaired by Chief Architect
  ├── Domain Architecture Boards: Bi-weekly per domain
  └── Cross-Government Architecture Forum: Monthly (with GDS; CDDO; other depts)

  Architecture Maturity: Level 3 (Managed) — independently assessed by NAO
  Key Achievement: GDS Service Standard compliance rate for new services: 94%
  Value Measured: 28 legacy systems decommissioned in 2023 = £18M annual savings
```

### 12.4 Retail (ASOS — Architecture Capability in a Digital-Native Organisation)

**Context:** ASOS (global e-commerce; 26M active customers; 350+ engineering teams) building Architecture Capability in an Agile, high-velocity delivery environment.

**Challenge:** Traditional centralised architecture is too slow for 350 delivery teams deploying hundreds of times per day. Architecture Capability must enable speed, not slow it down.

**Solution — Decentralised Architecture Capability with Strong Standards:**

```
ASOS ARCHITECTURE CAPABILITY — AGILE-NATIVE MODEL
===================================================

  Architecture Centre of Excellence (5 people):
  ├── Chief Architect (reports to CTO)
  ├── 2 Principal Architects (Platform; Data)
  └── 2 Architecture Enablement leads

  CoE Focus: Standards only
  ├── Technology Standards (SIB): 85 approved services
  ├── Architecture Decision Record (ADR) process (self-service)
  ├── Architecture Community of Practice (450 engineers participate)
  └── Architecture Fitness Functions (automated compliance checks)

  Architecture in Teams (embedded model):
  ├── 350 delivery teams; each team includes a "Technical Lead" role
  ├── Technical Leads trained in Architecture Decision Records (ADRs)
  ├── ADRs: Self-service architecture decisions; logged in central repo
  └── Automated compliance: CI/CD pipeline checks SIB compliance

  Architecture Governance (light-touch, automated):
  ├── Pre-approved services list (SIB): teams self-serve; no approval needed
  ├── New service requests: automated review; Architecture CoE responds in 2 days
  ├── Architecture Board: Monthly; only strategic decisions and standards changes
  └── Architecture compliance: Automated scanning of service manifests vs SIB

  Architecture Maturity: ACMM Level 3 (Managed) — CoE processes; auto-governance
  Value: Technology vendor count held at 85 despite 40% engineering headcount growth
  Speed: Architecture decision time: 4 hours (automated) to 2 days (CoE review)
          vs. 4 weeks in traditional model
```

---

## 13. Common Mistakes and Examiner Traps

| # | Mistake | Correct Understanding |
|---|---------|----------------------|
| 1 | Confusing Architecture Capability with architecture artefacts | Architecture Capability = the organisational ability to DO architecture (People, Process, Technology, Culture, Governance); Architecture artefacts = the OUTPUTS of that capability (ADD, Architecture Views, Gap Matrices) |
| 2 | Believing Architecture Capability is established once and never changes | Architecture Capability requires continuous investment and improvement — it is assessed periodically using ACMM and a Capability Roadmap drives ongoing development |
| 3 | Thinking PPTCG means Technology is the most important dimension | All five PPTCG dimensions are equally important. The most commonly under-invested dimensions are Culture and Governance — not technology (which architects naturally over-focus on) |
| 4 | Confusing Architecture Capability with Architecture Maturity | Architecture Capability = WHAT you have (roles, tools, processes, governance); Architecture Maturity = HOW WELL you do it (Level 0–5 on ACMM). You can HAVE a capability at low maturity |
| 5 | Believing the Architecture Repository "Architecture Capability" component is the same as Architecture Capability | The Architecture Repository component called "Architecture Capability" is the DOCUMENTATION about the capability (roles, processes, tools documentation). Architecture Capability itself is the full PPTCG system |
| 6 | Thinking Architecture Capability is only an IT concern | Architecture Capability requires business leadership engagement (Culture dimension); business sponsor authority; business stakeholder participation. An IT-only Architecture Capability is weak and will be ignored |
| 7 | Confusing Architecture Roles with Architecture Board membership | Architecture Board = governance body (includes business leaders, CIO, Chief Architect); Architecture Roles = the people who DO architecture (Enterprise Architects, Domain Architects, Solution Architects) |
| 8 | Believing a large architecture team = high Architecture Capability | Architecture Capability is about effectiveness, not size. A 3-person team with excellent processes, good tools, and executive support can outperform a 30-person team with poor governance and no business engagement |
| 9 | Thinking ACMM is the only way to assess Architecture Maturity | TOGAF recognises multiple maturity models: ACMM (US Department of Commerce); Gartner Architecture Maturity Model; Forrester EA maturity model; and organisation-developed models. TOGAF does not mandate one specific model |
| 10 | Treating Architecture Capability establishment as a one-time Preliminary Phase activity | The Preliminary Phase establishes the INITIAL Architecture Capability. The Architecture Capability must continuously evolve and is re-assessed in every ADM cycle and when significant organisational changes occur |

---

## 14. Frequently Confused Concepts

| Concept A | Concept B | Key Distinction |
|-----------|-----------|-----------------|
| **Architecture Capability** | **Architecture Maturity** | Capability = what you HAVE (roles, tools, processes, governance); Maturity = HOW WELL you exercise the capability (Level 0–5 ACMM) |
| **Architecture Capability** (full concept) | **Architecture Capability** (Repository component) | Full concept = PPTCG framework (People, Process, Technology, Culture, Governance); Repository component = documentation ABOUT the capability stored in the Architecture Repository |
| **Architecture Board** | **Architecture Team** | Architecture Board = governance body (approves principles, issues dispensations); Architecture Team = the people who DO architecture work (enterprise architects, domain architects) |
| **PPTCG** | **ACMM 9 Capability Areas** | PPTCG = five dimensions for organising Architecture Capability; ACMM = nine areas for ASSESSING Architecture Capability maturity. Both relate to Architecture Capability but from different angles |
| **Architecture Framework** (TOGAF) | **Architecture Capability** | TOGAF = the METHOD for developing architecture (the ADM and supporting techniques); Architecture Capability = the ORGANISATIONAL ABILITY to use that method |
| **Preliminary Phase** | **Phase A** | Preliminary Phase = establishing Architecture Capability and governance BEFORE development starts; Phase A = developing the Architecture Vision for a specific programme or cycle |

---

## 15. Foundation Exam Questions and Model Answers

**Q1. What is Architecture Capability in TOGAF?**
A: Architecture Capability is the ability of an organisation to perform and govern enterprise architecture work. It encompasses the People, Processes, Technology, Culture, and Governance (PPTCG) needed to create, manage, and evolve enterprise architectures in a repeatable, scalable, and effective way. It is established in the Preliminary Phase of the ADM.

**Q2. What does PPTCG stand for, and what does each dimension represent?**
A: PPTCG stands for **People** (architects; roles; skills; training), **Process** (ADM tailoring; governance processes; compliance review; dispensation process), **Technology** (architecture modelling tools; Architecture Repository platform; standards libraries), **Culture** (executive engagement; business trust; "architecture first" values), and **Governance** (Architecture Board; Architecture Principles; SIB; compliance mechanisms).

**Q3. In which ADM phase is Architecture Capability established?**
A: Architecture Capability is established in the **Preliminary Phase** — the phase that precedes Phase A. The Preliminary Phase defines the architecture mandate, constitutes the Architecture Board, approves Architecture Principles, tailors the ADM, establishes the Architecture Repository, and defines governance processes. Architecture Capability must be in place before Phase A begins.

**Q4. What framework does TOGAF reference for assessing Architecture Maturity?**
A: TOGAF references the **Architecture Capability Maturity Model (ACMM)**, originally developed by the US Department of Defense. ACMM assesses nine capability areas, each rated from Level 0 (None) to Level 5 (Optimising). TOGAF also acknowledges other maturity models such as the Gartner Architecture Maturity Model.

**Q5. What are the six maturity levels in TOGAF Architecture Maturity?**
A: Level 0: **None** (no architecture activities); Level 1: **Initial** (ad hoc, individual heroics); Level 2: **Defined** (formal but emerging; roles and processes defined); Level 3: **Managed** (actively governed and measured); Level 4: **Measured** (quantitatively controlled; architecture value measured in financial terms); Level 5: **Optimising** (continuous improvement culture; industry benchmark).

**Q6. What are the eight core components of Architecture Capability?**
A: (1) Architecture Board; (2) Architecture Principles; (3) Architecture Framework (tailored TOGAF); (4) Architecture Repository; (5) Architecture Organisation and Roles; (6) Architecture Skills and Training; (7) Architecture Governance Processes; (8) Architecture Maturity Assessment programme.

**Q7. What is the Architecture Capability component of the Architecture Repository?**
A: The Architecture Capability component is one of the six components of the Architecture Repository. It stores documentation ABOUT the organisation's Architecture Capability: governance documentation (Board terms of reference; processes), architecture roles and skills (organisation chart; role definitions; skills framework), architecture methods and tools (ADM tailoring document; tool guides; templates), and architecture maturity documentation (ACMM assessments; Capability Roadmap; value reports).

**Q8. What is the Open Group TOGAF Skills Framework?**
A: The TOGAF Skills Framework is a competency framework published by The Open Group that defines the skills and proficiency levels required for architecture roles. It covers seven skill categories: Generic Skills, Business Skills and Methods, Enterprise Architecture Skills, Programme and Project Management Skills, IT General Knowledge Skills, Technical IT Skills, and Legal Environment. It defines three proficiency levels: Awareness, Application, and Expert.

**Q9. What is an Architecture Capability Roadmap?**
A: An Architecture Capability Roadmap is a time-phased plan produced in the Preliminary Phase that defines how the organisation will develop its Architecture Capability from its current maturity level (assessed using ACMM) to its target maturity level. It specifies the People (hiring, training), Process (processes to be defined), Technology (tools to be implemented), Culture (engagement programmes), and Governance (governance structures to be established) investments required over a defined timeframe (typically 3–5 years).

**Q10. What is the difference between a Centralised and Federated Architecture Organisation Model?**
A: A **Centralised** model has all architects reporting to the Chief Architect in a central team that serves all business domains — strong governance, but can be a bottleneck at scale. A **Federated** model has a central Enterprise Architecture function setting enterprise standards and governance, with Domain or Segment Architects embedded in business domains (reporting to both the Chief Architect and their domain business leader) — scales better, maintains business alignment, but requires stronger governance to prevent architectural silos.

---

## 16. Practitioner Scenarios

### Scenario 1: Designing Architecture Capability for a Merger Integration

**Background:** Two mid-sized UK financial services companies have merged. Company A (the acquirer; 4,500 staff) has a mature Architecture Capability at ACMM Level 3. Company B (the acquired; 2,100 staff) has no formal Architecture Capability (ACMM Level 1). The merged entity CTO has given you 24 months to establish a unified Architecture Capability for the combined organisation (6,600 staff; 280 applications; 15 business domains).

**Task:** Design the Architecture Capability plan for the merged entity, identifying key decisions and sequencing.

**Model Answer:**

**Key Decisions Required:**

**Decision 1 — Organisation Model.**
Recommendation: Federated model, based on Company A's mature model, extended to cover all 15 domains.

Rationale: 15 business domains is too many for a centralised model (bottleneck risk). Company A's model works — don't rebuild it. Company B's lack of capability means a period of central support is needed while Company B domains mature.

**Decision 2 — Governance Model.**
Recommendation: Unified Architecture Board (retain Company A's Board; expand to include Company B business representation). Company B architects to attend initially as observers, transitioning to full members as their capability matures.

**Decision 3 — Architecture Framework.**
Recommendation: Retain Company A's tailored TOGAF ADM (it works at Level 3). Extend to cover Company B domains. Company B architects trained on Company A's tailored ADM.

**24-Month Plan:**

| Period | Focus | Deliverables |
|--------|-------|-------------|
| Months 1–3 | Assess and Plan | ACMM assessment of both entities; unified Architecture Capability Plan; Architecture Board constitution confirmed |
| Months 4–6 | Governance Unification | Architecture Board operating for merged entity; Architecture Principles harmonised (Company A: 18; Company B: none → Merged: 20); SIB merged (Company A: 45; Company B: 12 products → Merged: 52 unique) |
| Months 7–12 | Team Development | 3 new Domain Architects hired for Company B domains; 8 Company B IT staff trained TOGAF Foundation; Architecture Repository extended to Company B content |
| Months 13–18 | Operational Integration | Compliance Reviews covering all 15 domains; Dispensation process active across merged entity; Architecture Contracts standard for all programmes >£500K |
| Months 19–24 | Maturity | ACMM re-assessment: target Level 3 across merged entity; Architecture Capability Roadmap to Level 4 agreed for Years 3–5 |

**Risk Management:**
- Highest risk: Company B architects feeling "acquired architecture" is imposed → mitigate by including Company B representatives in Architecture Principles harmonisation workshop
- Second risk: Company A architects overwhelmed with Company B work → mitigate by hiring 3 new Domain Architects funded from merger integration budget

---

### Scenario 2: Demonstrating Architecture Capability Value to a Sceptical CFO

**Background:** The CFO of a large retail organisation has reviewed the Architecture function's annual budget request (£2.1M for 12 architects, tooling, and training). She has challenged: "Can you show me the return on this investment? I have 12 architects who cost £2.1M per year, and I see a lot of diagrams but no clear business value." As Chief Architect, you must make the business case for Architecture Capability.

**Task:** Design the Architecture Capability value demonstration approach.

**Model Answer:**

**Step 1 — Understand what the CFO values.**
CFO primary concern: Financial return. She speaks in: £, %, ROI, cost avoidance, risk reduction. She does NOT care about: TOGAF compliance, architectural elegance, diagram quality. Frame every value point in financial terms.

**Step 2 — Gather evidence of Architecture Capability value (retrospective analysis).**

**Category 1: Cost Avoidance (duplicate projects prevented)**

Review Architecture Compliance Reviews from the past 12 months. Identify: how many projects were modified or consolidated based on architecture review?

Example findings from your review:
- Q1 2025: Architecture review identified duplicate customer analytics capability between Marketing (proposed Salesforce CRM analytics) and IT (proposed Snowflake analytics platform). Consolidated to single Snowflake platform → estimated £1.4M cost avoidance over 3 years.
- Q3 2025: Architecture review identified proposed AWS migration for 3 independent teams each procuring their own AWS accounts. Consolidated to single enterprise AWS account + centralised cloud governance → £340K saving in Year 1 alone.

**Category 2: Technology Rationalisation (SIB value)**

SIB maintained by architecture team currently has 72 approved products. Last year, architecture guidance resulted in:
- 8 new technology requests resolved by directing teams to SIB-existing products → estimated £280K saving in procurement costs and integration complexity
- 4 legacy products retired from SIB → decommission plan activated → estimated £450K annual maintenance cost eliminated

**Category 3: Integration Failure Prevention**

Before Architecture Capability (2022 benchmark): 31% of projects experienced significant integration failures during testing.
After Architecture Capability (2024): 9% integration failure rate.
Financial impact: Average integration failure costs £85K in rework + 6 weeks delay. 12 projects in 2024 → failure prevented in estimated 22 additional projects = 22 × £85K = £1.87M saved.

**Step 3 — Build the ROI Case:**

```
ARCHITECTURE CAPABILITY ROI — 2024 ANNUAL EVIDENCE
=====================================================

  Investment: £2.1M (12 architects; tools; training)

  Demonstrated Value:
  ─────────────────────────────────────────────────────
  Cost avoidance (duplicate projects):       £1,740,000
  Technology rationalisation savings:          £730,000
  Integration failure prevention:            £1,870,000
  Legacy decommission (architecture-led):      £450,000
  Security compliance issues prevented:        £800,000
  (2 architecture-identified issues; estimated
  regulatory fine avoidance)
  ─────────────────────────────────────────────────────
  TOTAL DEMONSTRATED VALUE:                 £5,590,000

  ROI = (£5,590,000 - £2,100,000) / £2,100,000 = 166%

  For every £1 invested in Architecture Capability:
  £2.66 of demonstrable value returned.
```

**Step 4 — Present Forward-Looking Value.**

Architecture Capability is accelerating: Year 2 of maturity delivers more value than Year 1 because:
- SIB covers more products → more self-service; less procurement time
- Compliance process faster → less friction → more projects reviewed
- Architecture patterns reused → faster architecture development

Year 3 projection (based on maturity trajectory): £7.2M value at same investment level.

**Step 5 — Address the CFO's "diagrams not value" concern directly.**
Architecture diagrams ARE the mechanism of value delivery — they are the evidence base for every cost avoidance and integration failure prevention decision above. The question is: are the diagrams connected to business decisions? Offer the CFO a seat on the Architecture Board for one quarter, so she can see directly where the architecture decisions are made and their business impact.

---

## 17. Revision Sheet

```
╔══════════════════════════════════════════════════════════════════════════════╗
║                ARCHITECTURE CAPABILITY — RAPID REVISION SHEET              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  DEFINITION: The ORGANISATIONAL ABILITY to perform and govern enterprise    ║
║  architecture work. Established in PRELIMINARY PHASE.                       ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  PPTCG — FIVE DIMENSIONS:                                                   ║
║  P = People (roles; skills; training; community)                            ║
║  P = Process (ADM tailoring; governance; compliance; dispensation)          ║
║  T = Technology (modelling tools; Architecture Repository platform)         ║
║  C = Culture (executive engagement; business trust; architecture-first)     ║
║  G = Governance (Architecture Board; Principles; SIB; compliance reviews)  ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  8 CORE COMPONENTS: Architecture Board · Architecture Principles ·          ║
║  Architecture Framework · Architecture Repository · Organisation/Roles ·   ║
║  Skills/Training · Governance Processes · Maturity Assessment               ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ARCHITECTURE MATURITY — 6 LEVELS (ACMM):                                  ║
║  0: None · 1: Initial · 2: Defined · 3: Managed · 4: Measured · 5: Optimising
║  ACMM has 9 CAPABILITY AREAS (not 5)                                        ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ORGANISATION MODELS: Centralised · Federated · Decentralised · Virtual    ║
║  Most common in mature EA: FEDERATED                                        ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  TOGAF SKILLS FRAMEWORK — 7 CATEGORIES:                                     ║
║  Generic · Business · Enterprise Architecture · Programme/Project ·         ║
║  IT General · Technical IT · Legal Environment                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  EXAM TRAPS:                                                                 ║
║  ✗ Architecture Capability = architecture artefacts → WRONG (it's the ORG  ║
║    ability — PPTCG — not the outputs)                                       ║
║  ✗ Established once in Preliminary Phase → WRONG (continuous evolution)    ║
║  ✗ Large team = high capability → WRONG (effectiveness, not size)          ║
║  ✗ PPTCG has 4 dimensions → WRONG (5: two P's — People AND Process)       ║
║  ✗ Architecture Capability established in Phase A → WRONG (Preliminary)    ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

---

> **Official TOGAF Reference:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap01.html
> **TOGAF Skills Framework:** https://www.opengroup.org/togaf/togaf-skills-framework
> **Architecture Maturity:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap06.html
> **TOGAF Standard Overview:** https://www.opengroup.org/togaf
> **Certification:** https://www.opengroup.org/certifications/togaf-certification-for-people
> *TOGAF® is a registered trademark of The Open Group.*

---

## 18. Key Terms — Definition vs What It Is NOT

> **Accuracy flag — "PPTCG".** *People · Process · Technology · Culture · Governance* is a **useful training mnemonic, not Open Group terminology**. The Standard's **Architecture Capability Framework** describes the capability through: the **Architecture Board**, **Architecture Compliance**, **Architecture Contracts**, **Architecture Governance**, **Architecture Maturity Models**, and the **Architecture Skills Framework**. Use PPTCG to structure your thinking; quote the six components above if a question asks what the Standard defines.

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Architecture Capability** | The organization's ability to perform and govern enterprise architecture work, established and matured through the Preliminary Phase | NOT a Business Capability (Phase B) — same word, different concept |
| **Architecture Capability Framework** | The part of TOGAF describing the organization, processes, skills, roles, and responsibilities needed to operate an architecture function | NOT the ADM — the ADM is the method the capability executes |
| **Organizational Model for Enterprise Architecture** | Defines scope, roles, responsibilities, budget, governance, and the boundary between architecture and delivery | NOT a business org chart |
| **Architecture Skills Framework** | TOGAF's model of the skills an architecture function needs, across **seven categories** and **four proficiency levels** | NOT a job-grading scheme |
| **Seven skill categories** | Generic Skills; Business Skills and Methods; Enterprise Architecture Skills; Programme or Project Management Skills; IT General Knowledge Skills; Technical IT Skills; Legal Environment | NOT the four architecture domains |
| **Four proficiency levels** | **1 Background · 2 Awareness · 3 Knowledge · 4 Expert** | NOT maturity levels — maturity measures the *practice*, proficiency measures a *person* |
| **Operating model options** | Centralised, Federated, Decentralised, or Virtual architecture functions | NOT prescribed — TOGAF does not mandate one; fit depends on the enterprise |
| **Value measurement** | Demonstrating architecture's contribution through agreed metrics and business outcomes | NOT counting deliverables produced |

---

## 19. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Architecture Capability |
|--------|------------------------------------------|
| **ADM** | The capability is **established in the Preliminary Phase** and is what makes running the ADM possible at all; revisited when the capability itself must change |
| **Architecture Content Framework** | The capability determines which deliverables can realistically be produced and maintained |
| **Content Metamodel** | Tailored to capability level — a low-maturity function should adopt a minimal metamodel |
| **Enterprise Continuum** | A stronger capability reuses further left; a weak one rebuilds organization-specific assets repeatedly |
| **Architecture Repository** | The Repository's **Architecture Capability** component holds the processes and parameters governing the Repository itself |
| **Architecture Governance** | The Architecture Board is the central institution of the capability |
| **Capability-Based Planning** | Applied **reflexively** — the EA function's own gaps are planned as capability increments, exactly like business capabilities |

---

## 20. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Where capability is established; skills framework structure; operating model names | How to build, size, or repair an architecture function for a described organization |
| **Typical stem** | "In which phase is the Architecture Capability established?" | "A group has architects in each division working to different standards with no shared repository. What should be done first?" |
| **Correct-answer signal** | **Preliminary Phase**; capability = ability to *do and govern* EA | Establish the shared capability foundations — governance, principles, repository — usually via a **federated** model preserving divisional autonomy |
| **Distractor style** | Confusing Architecture Capability with Business Capability | Options that impose full centralisation, or that start producing architecture before the capability exists |

**Flag:** Practitioner scenarios describing **inconsistency across divisions** are capability questions, not design questions. The best answer builds shared governance and a shared repository while leaving divisions room to operate — full centralisation is nearly always the second-best-at-most option.

---

## 21. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Architecture Capability vs Business Capability | Architecture = ability to **do EA**; Business = ability to **do business** |
| Where established | **Preliminary Phase** |
| Capability vs maturity | Capability = **can we do it**; maturity = **how repeatably we do it** |
| Proficiency vs maturity levels | Proficiency (**1–4**) applies to **people**; maturity (**0–5**) applies to the **practice** |
| Skills categories count | **Seven** |
| Operating model | TOGAF **does not mandate** one — federated is common, not required |
| Capability Framework vs ADM | Framework = **the function**; ADM = **the method it runs** |
| Measuring value | By **business outcomes**, not deliverable counts |

---

## 22. 30-Second Memory Aid

**Two numbers not to mix — "People 1–4, Practice 0–5":**
> Skills **proficiency** = 1 Background, 2 Awareness, 3 Knowledge, 4 Expert
> Architecture **maturity** = levels 0 to 5

**Operating models — "C-F-D-V": Centralised · Federated · Decentralised · Virtual.**

```
+======================================================================+
| ARCHITECTURE CAPABILITY - ONE BOX                                    |
+======================================================================+
| WHAT : the ability to PERFORM and GOVERN enterprise architecture     |
| WHERE: established in the PRELIMINARY PHASE                          |
+======================================================================+
| STANDARD'S CAPABILITY FRAMEWORK COMPONENTS:                          |
|   Architecture Board      | Architecture Governance                  |
|   Architecture Compliance | Architecture Maturity Models             |
|   Architecture Contracts  | Architecture Skills Framework            |
|   [PPTCG = People/Process/Technology/Culture/Governance is a         |
|    teaching mnemonic, not Open Group wording]                        |
+======================================================================+
| SKILLS FRAMEWORK : 7 categories x 4 proficiency levels               |
|   1 Background - 2 Awareness - 3 Knowledge - 4 Expert                |
| OPERATING MODELS : Centralised | Federated | Decentralised | Virtual |
+======================================================================+
| x Architecture Capability != Business Capability                     |
| x Proficiency 1-4 (people) != Maturity 0-5 (practice)                |
| x Full centralisation is rarely the best Practitioner answer         |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm-practitioners/
