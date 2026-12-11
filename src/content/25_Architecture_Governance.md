# 25 — Architecture Governance and the Architecture Board

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Official Source:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap04.html
> **Supporting Reference:** https://www.opengroup.org/togaf · https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Purpose

**Architecture Governance** is the practice and orientation by which enterprise architectures and other architectures are managed and controlled at an enterprise-wide level. It encompasses:
- The **practices** — processes, methods, and activities for governing architecture
- The **orientation** — the values, attitudes, and culture around architecture governance
- The **framework** — the structures, policies, roles, and tools that make governance work

Without governance, an architecture is merely a document — a set of aspirations with no enforcement mechanism. With effective governance, architecture becomes an **enforceable standard** that shapes how the enterprise operates, invests, and changes.

> **Governance = Authority + Accountability + Audit Trail.** Miss any one and you have governance in name only.

**Governance is established in the Preliminary Phase** and operates continuously across all ADM phases. It is not a one-time activity — it is the continuous process of maintaining architectural integrity throughout the enterprise.

```
WHY ARCHITECTURE GOVERNANCE IS CRITICAL
=========================================

  WITHOUT GOVERNANCE                    WITH GOVERNANCE
  ─────────────────────────────────     ─────────────────────────────────────
  Architecture ignored by projects      Architecture shapes every project
  Technology standards bypassed         Technology standards enforced via SIB
  Duplicate systems proliferate         New capabilities reuse existing
  Integration complexity grows          Integration standards maintained
  Technical debt accumulates rapidly    Technical debt managed proactively
  Architecture becomes irrelevant       Architecture remains current and trusted
  Investment wasted on redundant work   Investment guided by architecture
  Audit: "What standard does this       Audit: "Compliance Report issued;
  system comply with?" — unknown         Architecture Board approved"
```

---

## 2. The Architecture Board — Primary Governance Body

### 2.1 What Is the Architecture Board?

The **Architecture Board** is the primary governance body for enterprise architecture in TOGAF. It is the decision-making authority for architecture at the enterprise level. The Architecture Board:
- Is established in the **Preliminary Phase** alongside the Architecture Capability
- Operates continuously throughout all ADM phases
- Issues formal governance artefacts (Dispensations, Compliance Reports, Architecture Contracts)
- Is the body to which all architecture concerns escalate

```
ARCHITECTURE BOARD — POSITION IN GOVERNANCE HIERARCHY
=======================================================

  Corporate Governance                          Board of Directors
  (organisation-wide)                           Executive Management
           │
           │ sets strategic direction for
           ▼
  Architecture Governance                       ARCHITECTURE BOARD ◄───── primary focus
  (architecture-specific)                       Chief Architect
                                               Domain Architects
           │                                   Business Representatives
           │ governs                           IT Leadership
           ▼
  Project/Programme Governance                  Project Review Boards
  (implementation-specific)                     PMO
                                               Solution Architecture Reviews
```

### 2.2 The Five Core Responsibilities of the Architecture Board

TOGAF specifies five core responsibilities for the Architecture Board:

```
FIVE CORE RESPONSIBILITIES
============================

  1. APPROVE ARCHITECTURE PRINCIPLES
  ─────────────────────────────────────
  • Formally approve all Architecture Principles before they are published
  • Ensure principles are consistent with corporate strategy and policy
  • Review and update principles when business context changes
  • Arbitrate conflicts between principles
  NOTE: Principles are PROPOSED by the Architecture team (Preliminary Phase)
        but must be APPROVED by the Architecture Board before taking effect.

  2. MAINTAIN ARCHITECTURE STANDARDS
  ─────────────────────────────────────
  • Maintain the Standards Information Base (SIB)
  • Approve new technology standards for addition to SIB
  • Retire outdated standards from SIB
  • Issue guidance on standards interpretation
  • Monitor emerging standards for future SIB inclusion

  3. ISSUE DISPENSATIONS (WAIVERS)
  ──────────────────────────────────
  • Formally authorise projects to deviate from approved architecture standards
  • Assess dispensation requests against Architecture Principles and risk
  • Issue time-limited dispensations (not permanent exceptions)
  • Monitor compliance with dispensation conditions
  • Track dispensation patterns to identify systemic architecture issues
  NOTE: A dispensation is FORMAL PERMISSION to deviate — it is NOT approval
        of the deviation as a good practice or permanent standard.

  4. ENSURE ARCHITECTURE CONSISTENCY
  ─────────────────────────────────────
  • Review Architecture Compliance Reports from projects
  • Identify cross-domain architecture conflicts
  • Resolve architecture conflicts between partitions or programmes
  • Ensure cross-partition integration standards are maintained
  • Adjudicate on architecture disputes between teams

  5. IMPROVE ARCHITECTURE MATURITY
  ──────────────────────────────────
  • Monitor and improve the organisation's architecture capability
  • Assess architecture maturity using ACMM or equivalent
  • Support development of architecture skills and practices
  • Identify opportunities to improve architecture processes
  • Report architecture programme health to corporate governance
```

### 2.3 Architecture Board Composition

The Architecture Board's composition must balance architectural expertise with business representation:

| Role | Why They Are on the Board |
|------|--------------------------|
| **Chief Architect / Head of Architecture** | Chairs the board; provides architecture expertise and strategic direction |
| **Enterprise Architects (per domain)** | Provide domain-specific architecture expertise (Business, Data, Application, Technology) |
| **CIO / IT Director** | IT investment authority; technology strategy accountability |
| **Business Domain Representatives** | Business perspective; validate that architecture serves business needs |
| **Security Architect** | Security governance; compliance with security standards |
| **Chief Data Officer (CDO)** | Data governance; data architecture oversight |
| **Finance Representative** | Cost governance; architecture investment oversight |
| **External Advisor (optional)** | Independent perspective; industry benchmarking |

**Board Composition Principle:** The Architecture Board must not be dominated by IT — it is an enterprise governance body, not a technology committee. Business representation is essential.

---

## 3. Architecture Governance Framework — Complete Structure

TOGAF defines a comprehensive Architecture Governance Framework with four key components:

```
ARCHITECTURE GOVERNANCE FRAMEWORK — FOUR COMPONENTS
======================================================

  ┌─────────────────────────────────────────────────────────────────────────┐
  │                   ARCHITECTURE GOVERNANCE FRAMEWORK                     │
  │                                                                         │
  │  CONTENT                    CONTEXT                                     │
  │  ──────────────────────     ──────────────────────────                  │
  │  Artefacts governed:        Governance environment:                     │
  │  • Architecture Principles  • Corporate governance framework            │
  │  • Architecture Policies    • Regulatory environment                    │
  │  • Architecture Standards   • Organisational culture                    │
  │  • Architecture Contracts   • Business strategy                         │
  │  • Architecture Repository  • IT strategy                               │
  │                                                                         │
  │  PROCESS                    STRUCTURE                                   │
  │  ──────────────────────     ──────────────────────────                  │
  │  How governance works:      Who governs:                                │
  │  • Compliance Reviews       • Architecture Board                        │
  │  • Dispensation Process     • Domain Architecture Boards                │
  │  • Architecture Contracts   • Architecture Review Boards                │
  │  • Change Management        • Chief Architect                           │
  │  • Audit and Reporting      • Enterprise Architects                     │
  │  • Escalation paths         • Solution Architects                       │
  └─────────────────────────────────────────────────────────────────────────┘
```

### 3.1 Governance Process — The Architecture Governance Cycle

```
ARCHITECTURE GOVERNANCE OPERATING CYCLE
=========================================

  ┌─────────────────────────────────────────────────────────────────────────┐
  │  1. ESTABLISH GOVERNANCE (Preliminary Phase — one time):                │
  │     • Architecture Board constituted                                    │
  │     • Architecture Principles approved                                  │
  │     • Architecture policies and processes defined                       │
  │     • Architecture Repository established                               │
  └─────────────────────────────────────────┬───────────────────────────────┘
                                            │
                              ┌─────────────▼──────────────────────────────┐
                              │  2. ARCHITECTURE DEVELOPMENT (Phases A–D): │
                              │     • Architecture developed per ADM        │
                              │     • Architecture Contracts defined        │
                              │     • Compliance criteria established        │
                              └─────────────┬──────────────────────────────┘
                                            │
                              ┌─────────────▼──────────────────────────────┐
                              │  3. IMPLEMENTATION GOVERNANCE (Phase G):   │
                              │     • Projects request Architecture         │
                              │       Compliance Reviews                    │
                              │     • Architecture Compliance Reports       │
                              │       issued (Compliant/Partial/Non)        │
                              │     • Dispensations issued where needed     │
                              └─────────────┬──────────────────────────────┘
                                            │
                              ┌─────────────▼──────────────────────────────┐
                              │  4. CONTINUOUS MONITORING:                  │
                              │     • Architecture Repository updated       │
                              │     • Maturity assessments periodic         │
                              │     • Board meetings (monthly/quarterly)    │
                              │     • Governance reporting to corporate     │
                              └─────────────┬──────────────────────────────┘
                                            │
                                            └──► Back to step 2 (next ADM cycle)
```

---

## 4. Architecture Contracts

**Architecture Contracts** are joint agreements between development partners and sponsors on the deliverables, quality, and fitness-for-purpose of an architecture.

### 4.1 Types of Architecture Contracts

TOGAF defines two primary types of Architecture Contracts:

| Contract Type | Between Whom | When Issued | Primary Purpose |
|--------------|-------------|-------------|-----------------|
| **Architecture Design and Development Contract** | Sponsoring organisation AND architecture development partner | Phase A or B | Defines what the architecture team will deliver; quality criteria; review milestones |
| **Architecture Business and IT Interface Contract** | Architecture function AND IT function (systems development) | Phase F/G | Governs how the implemented systems will comply with the architecture; defines compliance criteria |

### 4.2 What Architecture Contracts Cover

A complete Architecture Contract specifies:

```
ARCHITECTURE CONTRACT — CONTENT SPECIFICATION
===============================================

  DELIVERABLES:
  • Architecture artefacts to be produced (ADD, Architecture Views, Gap Matrices)
  • Standards and guidelines to be applied
  • Compliance criteria (what makes an architecture "compliant")
  • Review milestones and approval gates

  QUALITY CRITERIA:
  • Architecture completeness measures
  • Fitness-for-purpose criteria (addresses stakeholder concerns)
  • Architecture Principle compliance criteria
  • Non-functional requirements to be met

  CHANGE MANAGEMENT:
  • Process for requesting changes to agreed architecture
  • Conditions under which dispensations can be requested
  • Escalation path for architecture conflicts
  • Architecture change request process

  GOVERNANCE PROVISIONS:
  • Architecture Review Board involvement at specified milestones
  • Compliance reporting frequency
  • Audit rights
  • Contract termination conditions
```

---

## 5. Architecture Compliance Review — Full Process

**Architecture Compliance Reviews** are formal assessments of whether a project or system implementation complies with the approved architecture. They occur primarily in **Phase G (Implementation Governance)**.

### 5.1 Compliance Status Levels

```diagram
{
  "type": "table",
  "title": "Levels of architecture conformance",
  "head": [
    "Level",
    "Meaning"
  ],
  "rows": [
    [
      "Irrelevant",
      "The implementation has no features in common with the architecture specification"
    ],
    [
      "Consistent",
      "Some features in common, implemented in accordance with the specification — but not all specification features are implemented"
    ],
    [
      "Compliant",
      "Some features are not implemented, but all features that ARE implemented follow the specification"
    ],
    [
      "Conformant",
      "All features in the specification are implemented, but some extra features are not in accordance with it"
    ],
    [
      "Fully Conformant",
      "Full correspondence between the specification and the implementation"
    ],
    [
      "Non-conformant",
      "Some implemented features are not in accordance with the specification"
    ]
  ],
  "cellTones": {},
  "source": {
    "label": "TOGAF Standard — Architecture Compliance",
    "url": "https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap04.html"
  }
}
```


```
COMPLIANCE STATUS DEFINITIONS
================================

  STATUS          DEFINITION                              ARCHITECTURE BOARD ACTION
  ─────────────── ─────────────────────────────────────── ────────────────────────────────────
  FULLY COMPLIANT Implementation matches Target           Approve; no further action
                  Architecture in all material aspects.   required.

  PARTIALLY        Implementation complies with some      Approve with conditions;
  COMPLIANT        architecture requirements but not       define remediation plan;
                   all. Known deviations are minor or      set review milestone to
                   have approved dispensations.            confirm remediation.

  NON-COMPLIANT    Implementation significantly deviates  Reject implementation;
                   from Target Architecture. Deviations    require remediation before
                   are material and unapproved.            acceptance; OR escalate to
                                                          Architecture Board for
                                                          formal decision.

  ARCHITECTURALLY  Implementation represents such a       Trigger new ADM cycle;
  DIVERGENT        significant departure that it cannot   architecture must be updated
                   be reconciled with current Target       to reflect new reality;
                   Architecture.                           OR implementation must be
                                                          fundamentally redesigned.
```

### 5.2 Architecture Compliance Review Process

```
ARCHITECTURE COMPLIANCE REVIEW PROCESS
=========================================

  TRIGGER:
  Project milestone (Design Review, Pre-Build, Pre-Release)
  Or: Annual compliance audit
  Or: Major architecture change request

            │
            ▼

  STEP 1 — PREPARATION (Project Team):
  • Compile Architecture Compliance Report (self-assessment)
  • Map implementation against Target Architecture
  • Identify all deviations from approved standards
  • For each deviation: classify as Approved Dispensation or New Request
  • Prepare Architecture Contract fulfilment report

            │
            ▼

  STEP 2 — REVIEW (Architecture Team + Domain Architects):
  • Review Architecture Compliance Report
  • Compare implementation against ADD Target Architecture
  • Identify gaps in compliance report (anything missed?)
  • Classify each deviation by risk and severity
  • Prepare Architecture Review findings

            │
            ▼

  STEP 3 — ARCHITECTURE BOARD REVIEW (if material issues):
  • Architecture Board reviews findings
  • Issues Compliance Status (Fully/Partially/Non)
  • Issues Dispensations for approved deviations
  • Issues remediation requirements for non-compliant items
  • Documents all decisions in Architecture Repository

            │
            ▼

  STEP 4 — UPDATE ARCHITECTURE REPOSITORY:
  • Compliance Report filed in Architecture Repository
  • Any approved Architecture Change Requests processed
  • Standards Information Base updated if new SBBs approved
  • Governance log updated
```

---

## 6. Dispensations (Waivers) — Full Specification

### 6.1 What Is a Dispensation?

A **Dispensation** (also called a **Waiver** in some TOGAF contexts) is a formal, time-limited permission issued by the Architecture Board that authorises a project or system to deviate from one or more approved architecture standards or Architecture Principles.

**Critical characteristics of dispensations:**

```
DISPENSATION CHARACTERISTICS
================================

  FORMAL:
  • Issued only by the Architecture Board (or delegated authority)
  • Documented in the Architecture Repository
  • Referenced in the Architecture Compliance Report

  TIME-LIMITED:
  • Dispensations ALWAYS have an expiry date or review date
  • They are not permanent exceptions
  • At expiry: either remediate (comply) or request renewal

  SPECIFIC:
  • Cover only the specific deviation specified
  • Do not grant general permission to deviate from standards
  • Each additional deviation requires its own dispensation

  CONDITIONAL:
  • May carry conditions (e.g., "Subject to migration plan submitted by Q3 2026")
  • Compliance with conditions monitored by Architecture Board

  NOT A PRECEDENT:
  • Dispensation for one project does NOT set a precedent for others
  • Each dispensation assessed on its own merits
```

### 6.2 Dispensation Request Process

```
DISPENSATION REQUEST PROCESS
================================

  PROJECT TEAM identifies deviation from architecture standards:
  "We need to use MongoDB (not in SIB) for our new recommendation engine"

            │
            ▼

  STEP 1 — DISPENSATION REQUEST DOCUMENT prepared by Project:
  • Specific standard(s) from which dispensation is requested
  • Reason the approved standard cannot be met
  • Risk assessment of the proposed deviation
  • Proposed alternatives considered and why rejected
  • Proposed time period for dispensation
  • Proposed migration plan (how and when will standard be restored)

            │
            ▼

  STEP 2 — ARCHITECTURE TEAM REVIEW:
  • Assess technical merits of the request
  • Identify risks to enterprise architecture
  • Check for precedent dispensations on the same standard
  • Prepare recommendation to Architecture Board

            │
            ▼

  STEP 3 — ARCHITECTURE BOARD DECISION:
  ┌──────────────────────────────────────────────────────────────┐
  │  Option A: APPROVE Dispensation                              │
  │  • Specify duration (e.g., "until Q1 2027" or "24 months")  │
  │  • Specify conditions ("migration plan must be approved")    │
  │  • Document in Architecture Repository                       │
  │  • Update Architecture Compliance Report                     │
  │                                                              │
  │  Option B: REJECT Dispensation                              │
  │  • State reasons for rejection                               │
  │  • Specify remediation required (use approved standard)      │
  │  • Set remediation timeline                                  │
  │                                                              │
  │  Option C: REFER for MORE INFORMATION                       │
  │  • Request additional risk assessment                        │
  │  • Request business case for the deviation                   │
  │  • Set timeline for resubmission                             │
  └──────────────────────────────────────────────────────────────┘

            │
            ▼

  STEP 4 — POST-DECISION:
  • Decision documented in Architecture Repository
  • Project notified
  • If approved: added to Architecture Compliance Report
  • Dispensation expiry date monitored
```

---

## 7. Architecture Governance Artefacts — Summary

All governance artefacts are stored in the **Architecture Repository** under the **Governance Log**:

```
ARCHITECTURE GOVERNANCE ARTEFACTS
====================================

  ARTEFACT                        PURPOSE                         WHERE STORED
  ─────────────────────────────── ─────────────────────────────── ────────────────────────────
  Architecture Principles         Define rules governing           Architecture Repository:
                                  all architecture decisions       Principles Catalogue

  Standards Information Base      List approved SBBs              Architecture Repository:
  (SIB)                           (technology standards)          Standards Library

  Architecture Contracts          Formal agreements on            Architecture Repository:
                                  deliverables and compliance     Governance Log

  Architecture Compliance Reports Assessment of project           Architecture Repository:
                                  compliance with Target          Governance Log
                                  Architecture

  Dispensations / Waivers         Formal deviations               Architecture Repository:
                                  from approved standards         Governance Log
                                  (time-limited)

  Architecture Change Requests    Formal requests to change       Architecture Repository:
                                  approved architecture           Governance Log

  Governance Meeting Minutes      Record of Architecture          Architecture Repository:
                                  Board decisions                 Governance Log

  Architecture Maturity Reports   Periodic assessment             Architecture Repository:
                                  of architecture capability      Governance Log
```

---

## 8. Architecture Governance in ADM Phases — Phase-by-Phase

| ADM Phase | Governance Activities |
|-----------|----------------------|
| **Preliminary** | Architecture Board constituted; Architecture Principles approved; Governance Framework established; Architecture Repository created |
| **Phase A** | Architecture Vision submitted to Architecture Board for approval; Architecture Contract initiated; scope and constraints confirmed with governance |
| **Phase B** | Business Architecture reviewed at Architecture Board checkpoint; Gap Analysis results shared with governance; Architecture Principles compliance confirmed |
| **Phase C** | Information Systems Architecture reviewed; cross-domain consistency checked; Data and Application Principles compliance confirmed |
| **Phase D** | Technology Architecture reviewed; SIB compliance checked; Technology Principles compliance confirmed; ADD complete version submitted to Architecture Board |
| **Phase E** | Architecture Roadmap reviewed by Architecture Board; Work Packages approved for progression; Transition Architectures formally defined |
| **Phase F** | Migration Plan reviewed; project prioritisation approved; Architecture Contracts for implementation phases issued |
| **Phase G** | Architecture Compliance Reviews conducted for each project; Dispensations issued as needed; Compliance Reports filed; Architecture Repository updated with implementation reality |
| **Phase H** | Change Requests assessed; Architecture Board decides: minor change (update in current cycle) or major change (trigger new ADM cycle); Governance log maintained |
| **Requirements Management** | Requirements changes assessed for architecture impact; Architecture Board consulted on requirements that affect Architecture Principles or Target Architecture |

---

## 9. Architecture Governance Failure Modes

```
ARCHITECTURE GOVERNANCE FAILURE MODES AND REMEDIES
====================================================

  FAILURE MODE              SYMPTOM                        REMEDY
  ─────────────────────     ───────────────────────────    ───────────────────────────────────
  Architecture Board        Projects bypass architecture   Mandate Board approval for
  has no authority          without consequences           all new project funding above
                                                           defined threshold

  Too many dispensations    Architecture Standards         Treat dispensation volume as
  (governance captured)     become suggestions, not        maturity warning; review SIB
                            requirements                   for outdated standards

  Architecture Board        Architecture only reviewed     Establish Architecture Review
  too late in lifecycle     after implementation,          gates at design phase (not
                            too late to change             just pre-production)

  Compliance-theatre        Compliance Reports produced    Invest in Architecture tooling;
  (rubber-stamping)         but not genuinely assessed     architect training;
                                                           cross-team peer review

  Architecture              Architects not given           Architecture Board must report
  Team underresourced       time to govern                 to CIO with headcount authority;
                                                           governance SLAs defined

  No Architecture           Architecture decisions         Establish Architecture
  Repository                cannot be audited;             Repository in Preliminary Phase;
                            no institutional memory        enforce all decisions documented

  Siloed governance         Domain architectures           Cross-domain Architecture Board;
                            inconsistent with each         integration standards defined
                            other; integration fails       at enterprise level
```

---

## 10. Real-World Examples Across Four Industries

### 10.1 Financial Services (UK Investment Bank — Post-Merger Architecture Governance)

**Context:** Two banks merged. Each had independent Architecture Boards, separate SIBs, and different Architecture Principles. The CTO needed to establish unified governance within 18 months.

**Governance Establishment Approach:**

```
MERGED BANK GOVERNANCE STRUCTURE
====================================

  Pre-Merger:
  Bank A Architecture Board     Bank B Architecture Board
  (15 members; monthly)         (8 members; quarterly)
  SIB A: 45 approved products   SIB B: 38 approved products
  Principles A: 22 principles   Principles B: 15 principles
                │                              │
                └──────────────┬───────────────┘
                               │ Merger: 18-month governance unification
                               ▼
  MERGED BANK ENTERPRISE ARCHITECTURE BOARD:
  ─────────────────────────────────────────
  • Chief Architect (merged): Chair
  • 2 Enterprise Architects per domain (4 domains = 8 EAs)
  • Group CIO
  • Business representatives (Retail, Investment, Risk)
  • Group CISO (security architecture)
  • Group CDO (data architecture)
  • Monthly Board meeting; Quarterly executive report

  UNIFIED SIB (18-month programme):
  ─────────────────────────────────
  Month 1-6:   Merge SIB entries; identify conflicts
  Month 7-12:  Architecture Board resolves conflicts; SIB rationalised
  Month 13-18: Single SIB published; all projects governed by unified SIB

  UNIFIED PRINCIPLES (6-month programme):
  ────────────────────────────────────────
  Month 1-2:  Inventory all principles from both banks
  Month 3-4:  Architecture Board harmonisation workshops
  Month 5-6:  25 unified principles approved by merged Board
```

**Key governance challenge:** Bank A had 47 dispensations active at the time of merger. Bank B had 12. The Architecture Board had to assess all 59 dispensations — 32 were retired (deviations resolved in the merged architecture), 18 continued with new expiry dates, 9 were rejected (non-compliant with unified standards, remediation required).

### 10.2 Healthcare (NHS — National Architecture Governance for Digital Transformation)

**Context:** NHS England establishing national architecture governance covering 215 NHS Trusts for the NHS Digital Transformation programme.

**Governance Challenge:** 215 organisations with varying levels of architecture maturity (most at Level 1–2 on ACMM), each technically independent. National governance must be enabling, not coercive.

**Governance Model:**

```
NHS ARCHITECTURE GOVERNANCE — FEDERATED MODEL
===============================================

  NATIONAL LEVEL (NHS England):
  • National Architecture Board (Chief Digital Officer + NHS England EA team)
  • Publishes: National Architecture Framework; NHS SIB; National Architecture Principles
  • Governs: Shared national infrastructure (NHS Spine, NHS Login)
  • Mandates: Security standards; interoperability standards (FHIR R4)

  ICB (Integrated Care Board) LEVEL:
  • Regional Architecture Forum (ICB CDIO + regional EAs)
  • Governs: Regional shared services; cross-Trust integration
  • Adopts national standards; localises where nationally permitted

  TRUST LEVEL:
  • Trust Architecture Review Group (Trust CDIO + Trust IT)
  • Governs: Trust-specific clinical systems
  • Must comply with national standards (FHIR R4; NHS login API standards)
  • Can adopt any SIB-approved technology for Trust-specific needs

  COMPLIANCE ASSURANCE:
  • Annual Architecture Compliance Self-Assessment (all Trusts)
  • NHS England Architecture Review for major programmes (>£5M)
  • Digital Health Technology Alliance (DHTA) standards certification required
    for all clinical software sold to NHS (third-party governance)
```

### 10.3 Government (HMRC — Architecture Governance for Tax Transformation)

**Context:** HMRC's Making Tax Digital programme — 5-year, £1.6B transformation. Architecture Board must govern 23 delivery teams simultaneously.

**Governance Process Innovation:**

HMRC implemented "Architecture Office Hours" — weekly 2-hour sessions where any delivery team could bring architecture questions, dispensation requests, or compliance issues directly to the Enterprise Architects. This reduced governance friction from:
- Average Dispensation response time: 6 weeks → 2 weeks
- Architecture Compliance Review cycle: 4 weeks → 1 week

**Dispensation statistics (Year 2 of programme):**
- Total dispensation requests: 34
- Approved: 19 (56%) — primarily Agile technology choices not yet in SIB
- Rejected: 8 (24%) — fundamental security or integration standard violations
- Withdrawn (project resolved without dispensation): 7 (20%)

**Governance insight:** The 34 dispensation requests identified 3 patterns of SIB gaps — the Architecture Board used this to update the SIB with 7 new pre-approved technologies (Node.js, React, Terraform, ArgoCD, Prometheus, Grafana, HashiCorp Vault), reducing future dispensation volume.

### 10.4 Retail (Global E-Commerce — Governance at Scale and Speed)

**Context:** 350-person engineering organisation; 12 architecture decisions per week on average; traditional Architecture Board model (monthly meetings) creating 4-week backlog.

**Governance Innovation — Architecture Decision Records (ADRs):**

The Architecture Board delegated routine architecture decisions using a **Delegated Authority Matrix**:

```
DELEGATED AUTHORITY MATRIX
============================

  Decision Type                          Authority Level    Board Involvement
  ─────────────────────────────────────  ─────────────────  ──────────────────────────────
  SIB-approved technology selection      Team (self-serve)  None — logged in ADR only
  New SaaS tool (<£10K/year)            Domain Architect   Notify Board — no approval
  New SaaS tool (£10K–£100K/year)       Domain Board       Post-facto Board ratification
  New SaaS tool (>£100K/year)           Architecture Board Full approval required
  New on-prem infrastructure            Architecture Board Full approval required
  Architecture Principle change          Architecture Board Full approval required
  Enterprise integration standard        Architecture Board Full approval required
  Domain architecture standard          Domain Architecture Board; Board notified
  Dispensation from SIB standard        Architecture Board Full approval; time-limited
```

**Result:** Architecture Board meeting reduced from weekly to bi-weekly; routine decisions handled in <24 hours (ADR model); Board focused on strategic decisions and dispensations only. Architecture Board effectiveness score (annual survey): 78% → 91%.

---

## 11. Common Mistakes and Examiner Traps

| # | Mistake | Correct Understanding |
|---|---------|----------------------|
| 1 | Thinking Architecture Governance is only about compliance checking | Governance encompasses the full framework: constituting the Board, approving Principles, maintaining the SIB, issuing dispensations, improving maturity — compliance checking (Phase G) is just one component |
| 2 | Confusing Architecture Governance with IT Governance | Architecture Governance focuses specifically on architecture artefacts, standards, and decisions. IT Governance is broader (encompassing IT service management, IT risk, IT investment) |
| 3 | Believing Architecture Board approval is needed for every architecture decision | The Architecture Board sets standards and governs major decisions; routine decisions are delegated (Delegated Authority Matrix). Board involvement is at key milestones, not every decision |
| 4 | Thinking dispensations are permanent | Dispensations are ALWAYS time-limited. They must be renewed or resolved (by achieving compliance) at expiry |
| 5 | Confusing Dispensation and Architecture Principle change | Dispensation = permission to deviate for ONE project, temporarily; Principle change = permanent modification of the enterprise rules (much harder; requires full Architecture Board process) |
| 6 | Believing Architecture Governance is established in Phase A | Architecture Governance is established in the **Preliminary Phase**, BEFORE Phase A. It must be in place for Phase A's Architecture Vision to have governance context |
| 7 | Thinking a Non-Compliant rating means the project is cancelled | Non-compliant means the implementation must be REMEDIATED. It triggers a remediation plan and Architecture Board oversight, not automatic project cancellation (though severe cases may result in project hold) |
| 8 | Confusing Architecture Compliance Review with Gap Analysis | Compliance Review = implemented solution vs Target Architecture (Phase G); Gap Analysis = Baseline Architecture vs Target Architecture (Phases B, C, D) |
| 9 | Thinking the Architecture Board is the same as the project governance board | Architecture Board = enterprise-level architectural decisions; Project governance board = project delivery decisions. They are separate bodies; the Architecture Board advises but does not replace project governance |
| 10 | Believing any architect can issue a dispensation | Dispensations are issued ONLY by the Architecture Board (or formally delegated sub-authority). Individual architects cannot grant dispensations unilaterally |

---

## 12. Frequently Confused Concepts

| Concept A | Concept B | Key Distinction |
|-----------|-----------|-----------------|
| **Architecture Governance** | **IT Governance** | Architecture Governance = managing and controlling enterprise architectures specifically; IT Governance = broader IT management framework (COBIT, ISO 38500) covering all IT activities |
| **Dispensation** | **Architecture Change Request** | Dispensation = permission for ONE project to deviate from approved standard temporarily; Change Request = formal request to change the approved standard for ALL future work |
| **Architecture Compliance Review** | **Gap Analysis** | Compliance Review = implemented system vs Target Architecture (Phase G); Gap Analysis = Baseline Architecture vs Target Architecture (Phases B–D) |
| **Architecture Board** | **Project Review Board** | Architecture Board = enterprise-level; approves architecture standards, Principles, dispensations; Project Review Board = project-level; approves project deliverables, budgets, milestones |
| **Dispensation** | **Exception** | Dispensation = FORMAL, documented, Architecture Board-issued, time-limited permission to deviate; Exception = informal, undocumented deviation (not acceptable under TOGAF governance) |
| **Architecture Principle** | **Architecture Standard (SIB entry)** | Principles = general rules that govern all architecture decisions (qualitative); Standards = specific approved products/technologies listed in SIB (specific, quantitative) |

---

## 13. Foundation Exam Questions and Model Answers

**Q1. What is Architecture Governance?**
A: Architecture Governance is the practice and orientation by which enterprise architectures and other architectures are managed and controlled at an enterprise-wide level. It encompasses the practices (processes, methods), orientation (values and culture), and framework (structures, policies, roles, tools) for governing architecture. It is established in the Preliminary Phase and operates continuously across all ADM phases.

**Q2. What are the five core responsibilities of the Architecture Board?**
A: (1) **Approve Architecture Principles** — formally approve principles before they are published and enforced; (2) **Maintain Architecture Standards** — maintain the SIB; approve new standards; retire outdated ones; (3) **Issue Dispensations** — formally authorise time-limited deviations from approved standards; (4) **Ensure Architecture Consistency** — review Compliance Reports; resolve cross-domain conflicts; (5) **Improve Architecture Maturity** — monitor and improve the organisation's architecture capability.

**Q3. What is a Dispensation and what are its key characteristics?**
A: A Dispensation (waiver) is a formal, time-limited permission issued by the Architecture Board that authorises a project to deviate from one or more approved architecture standards or Architecture Principles. Key characteristics: (1) Formal — issued only by Architecture Board; (2) Time-limited — always has an expiry date; (3) Specific — covers only the stated deviation; (4) Conditional — may carry conditions; (5) Not a precedent — does not apply to other projects.

**Q4. In which ADM phase is Architecture Governance established?**
A: Architecture Governance is established in the **Preliminary Phase** — before Phase A begins. The Preliminary Phase constitutes the Architecture Board, approves the initial Architecture Principles, establishes the Architecture Repository, and defines the governance processes. Phase A's Architecture Vision has governance context because the Preliminary Phase established it.

**Q5. What are the four compliance status levels for Architecture Compliance Reviews?**
A: TOGAF defines **six** compliance levels, based on how the implementation relates to the architecture specification: (1) **Irrelevant** — the implementation has no features in common with the specification; (2) **Consistent** — some features are implemented in accordance with the specification, but not all of it; (3) **Compliant** — all implemented features are covered by the specification (nothing extra), though not all specified features are present; (4) **Conformant** — all specified features are implemented, plus some additional features; (5) **Fully Conformant** — full correspondence between specification and implementation; (6) **Non-Conformant** — some features are implemented **not** in accordance with the specification.

> ⚠️ **Correction:** earlier revisions of this guide listed "Fully Compliant / Partially Compliant / Non-Compliant / Architecturally Divergent". **Those are not TOGAF terms** — use the six above. The distinction that most often decides a question is **Compliant** (nothing beyond the spec, but incomplete) vs **Conformant** (spec fully met, plus extras).

**Q6. What is the difference between a Dispensation and an Architecture Change Request?**
A: A **Dispensation** is a time-limited permission for one project to deviate from an approved standard — the standard itself does not change. An **Architecture Change Request** is a formal request to change the approved standard for all future work — if approved by the Architecture Board, it updates the Architecture Repository, the SIB, or Architecture Principles permanently (or until changed again).

**Q7. What are Architecture Contracts and what do they cover?**
A: Architecture Contracts are joint agreements between development partners and sponsors on the deliverables, quality, and fitness-for-purpose of an architecture. They cover: deliverables (architecture artefacts to be produced), quality criteria (completeness and compliance measures), change management (process for requesting architecture changes), and governance provisions (review milestones, compliance reporting, audit rights). There are two types: Design and Development Contracts (Phase A/B) and Business and IT Interface Contracts (Phase F/G).

**Q8. What is the relationship between Architecture Governance and the Architecture Repository?**
A: The Architecture Repository is the storage mechanism for all architecture governance artefacts. The **Governance Log** component of the Architecture Repository stores: Architecture Contracts, Architecture Compliance Reports, Dispensations, Architecture Change Requests, and Board meeting minutes. The Architecture Repository provides the audit trail that makes governance credible — it is where all governance decisions and outcomes are formally recorded.

**Q9. How does Architecture Governance relate to ADM Phase G (Implementation Governance)?**
A: Phase G (Implementation Governance) is where architecture governance is most intensively applied during implementation. In Phase G: Architecture Compliance Reviews are conducted for each project at defined milestones; Architecture Compliance Reports are issued (Compliant/Partial/Non-Compliant); Dispensations are issued where needed; Architecture Contracts are monitored for fulfilment; and the Architecture Repository is updated with implementation reality. Phase G is where governance moves from theoretical standard-setting to practical enforcement.

**Q10. Why should Architecture Governance not be dominated by IT representatives?**
A: Architecture Governance is an enterprise function, not an IT function. The Architecture Board governs decisions that affect business strategy, organisational capability, data governance, and technology investment — all of which require business perspective. If the Board is IT-dominated, it risks: approving technically sound but business-irrelevant architectures; losing business stakeholder trust; making decisions without adequate authority over business processes and investments; and failing to get business compliance with architectural standards. Business representation ensures governance decisions are grounded in business reality and have the authority to be enforced across business and IT alike.

---

## 14. Practitioner Scenarios

### Scenario 1: Establishing Architecture Governance in a New Organisation

**Background:** A mid-size financial services company (1,200 employees; £300M revenue; first Enterprise Architect hired 6 months ago) has never had formal Architecture Governance. The new Chief Architect must establish governance from scratch. The CIO has given 3 months and a budget of £50K.

**Task:** Design the Architecture Governance establishment plan.

**Model Answer:**

**Month 1 — Foundation:**

**Week 1-2: Assess current state**
- Conduct Architecture Maturity Assessment (ACMM) → likely Level 0–1
- Interview key stakeholders: CIO, Business Directors, IT Managers
- Catalogue existing "architecture" artefacts (likely scattered Word docs, Visio diagrams)
- Identify the 10 most critical architecture decisions made in the past 12 months → assess if any should have had governance

**Week 3-4: Design Governance Framework**
- Design Architecture Board composition (recommend 8 members for this size):
  - Chief Architect (Chair)
  - CIO
  - 2 Enterprise Architects (Business/Data; Application/Technology)
  - 2 Business Directors (rotating)
  - CISO
  - Head of IT Operations
- Design governance processes: Compliance Review (light-touch for first year); Dispensation process; SIB management
- Design Architecture Repository structure (SharePoint initially — budget constraint)

**Month 2 — Implementation:**

**Week 5-6: Architecture Principles**
- Draft initial Architecture Principles (recommend 8–12 for first year; manageable)
- Workshop with senior stakeholders to validate
- Present to Architecture Board for approval (first Board meeting)

**Week 7-8: Standards Information Base**
- Catalogue current technology products in use (from CMDB / IT asset register)
- Apply Architecture Principles to classify: which products should be retained as standards?
- Publish initial SIB v1.0 (probably 25–40 entries)
- Brief IT and project teams on SIB and how to use it

**Month 3 — Operationalisation:**

**Week 9-10: First Architecture Compliance Review**
- Identify highest-priority active project for first compliance review
- Conduct review using new process
- Issue first Architecture Compliance Report (even if partially compliant — the point is to establish the process, not achieve perfection)

**Week 11-12: Governance Communications and Training**
- Brief all project managers: Architecture Governance process, how to request compliance reviews, how to request dispensations
- Architecture Board charter published and distributed
- Governance process documented in Architecture Repository

**Success Metrics (Month 3):**
- Architecture Board constituted and met twice
- 8–12 Architecture Principles approved
- SIB v1.0 published
- 1 Architecture Compliance Review completed
- Governance process documented

**Year 1 Target:** Architecture Maturity Level 2 (Defined) on ACMM.

---

### Scenario 2: Managing a Wave of Dispensation Requests

**Background:** During a major cloud migration programme (18 months; 40 delivery teams), the Architecture Board is receiving 6–8 dispensation requests per month. 70% relate to cloud technologies not yet in the SIB (DevOps tools, cloud-native services). The Board is overwhelmed. The Chief Architect must redesign the dispensation process.

**Task:** Redesign the dispensation process to handle volume without losing governance integrity.

**Model Answer:**

**Root Cause Analysis:**

| Root Cause | Evidence |
|-----------|---------|
| SIB not updated for cloud era | 70% of requests are for standard cloud tools |
| No pre-approved cloud service catalogue | Teams inventing approvals for identical tools |
| Board approving too granularly | 8 requests/month = Board spending 4h/month on dispensations |
| No delegated authority | Everything goes to the Board regardless of risk |

**Remediation Actions:**

**Action 1 — Emergency SIB Update (Month 1):**
Convene SIB Working Group (Chief Architect + 3 Domain Architects + CISO + Cloud Lead). Fast-track review of top 20 cloud technologies requested in dispensations over past 6 months. Board approves new cloud SIB entries at emergency session. Expected outcome: 70% of future dispensation requests resolved by pre-approval.

**Action 2 — Cloud Technology Pre-Approval Framework (Month 1-2):**
Create a "Cloud Technology Assessment" process: Domain Architects can assess and pre-approve new AWS/Azure/GCP native services in <2 weeks without Board approval, if:
- No new vendor relationship required
- No new security classification required
- Cost <£20K/year
- No enterprise integration impact
Board ratifies pre-approvals quarterly in batch.

**Action 3 — Delegated Authority Matrix (Month 2):**

| Request Type | Authority | SLA |
|-------------|-----------|-----|
| SIB-listed technology | Self-service | No approval needed |
| Pre-approved cloud service | Domain Architect | 2 days |
| New SaaS tool <£10K | Domain Architect + CISO | 1 week |
| New SaaS tool £10K–£100K | Chief Architect | 2 weeks |
| New SaaS tool >£100K | Architecture Board | 4 weeks |
| Security-sensitive technology | Architecture Board + CISO | 4 weeks |
| Architecture Principle exception | Architecture Board | Board cycle |

**Action 4 — Architecture Board Focus Shift (Month 2+):**
Architecture Board moves from processing individual dispensations to:
- Monthly: Review batch of delegated dispensations (ratification vs. full approval)
- Quarterly: SIB review (adding/retiring standards)
- Annually: Architecture Principles review

**Expected Outcome:**
- Dispensation requests to Architecture Board: 8/month → 2/month (75% reduction)
- Time-to-decision for routine requests: 4 weeks → 2 days (routine tools)
- Governance integrity maintained: CISO and Chief Architect act as gatekeepers for delegated decisions
- Architecture Board freed for strategic decisions

---

## 15. Revision Sheet

```
╔══════════════════════════════════════════════════════════════════════════════╗
║       ARCHITECTURE GOVERNANCE AND THE ARCHITECTURE BOARD                   ║
║                        RAPID REVISION SHEET                                 ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  ARCHITECTURE GOVERNANCE:                                                    ║
║  Practice/orientation for managing and controlling enterprise architecture  ║
║  Established in: PRELIMINARY PHASE                                          ║
║  Governance = Authority + Accountability + Audit Trail                      ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ARCHITECTURE BOARD — PRIMARY GOVERNANCE BODY                               ║
║  5 Core Responsibilities:                                                    ║
║  1. Approve Architecture Principles                                          ║
║  2. Maintain Architecture Standards (SIB)                                   ║
║  3. Issue Dispensations (time-limited waivers)                              ║
║  4. Ensure Architecture Consistency (Compliance Reviews)                    ║
║  5. Improve Architecture Maturity                                            ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  DISPENSATIONS:                                                              ║
║  FORMAL + TIME-LIMITED + SPECIFIC + CONDITIONAL + NOT A PRECEDENT          ║
║  Issued only by Architecture Board                                           ║
║  ≠ Architecture Change Request (Dispensation = one project temporary;       ║
║    Change Request = permanent change for all future work)                   ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  COMPLIANCE STATUS LEVELS — SIX OFFICIAL TOGAF TERMS:                       ║
║  1. Irrelevant       → no features in common with the specification         ║
║  2. Consistent       → some features per spec, but not all of the spec      ║
║  3. Compliant        → all implemented features are covered by the spec     ║
║  4. Conformant       → all spec features implemented, PLUS extra features   ║
║  5. Fully Conformant → full correspondence spec <-> implementation          ║
║  6. Non-Conformant   → some features implemented NOT per the specification  ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  EXAM TRAPS:                                                                 ║
║  ✗ "Fully Compliant / Partially Compliant / Architecturally Divergent"      ║
║      → WRONG: not TOGAF terms. Use the six levels above.                    ║
║  ✗ Governance established in Phase A → WRONG (Preliminary Phase)           ║
║  ✗ Dispensations are permanent → WRONG (always time-limited)               ║
║  ✗ Any architect can issue dispensations → WRONG (Architecture Board only) ║
║  ✗ Architecture Governance = IT Governance → WRONG (architecture-specific) ║
║  ✗ Non-Compliant = project cancelled → WRONG (remediation plan issued)     ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

---

> **Official TOGAF Reference:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap04.html
> **TOGAF Architecture Governance:** https://pubs.opengroup.org/togaf-standard/arch-content/chap08.html
> **TOGAF Standard Overview:** https://www.opengroup.org/togaf
> **ADM Practitioners Guide:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/
> *TOGAF® is a registered trademark of The Open Group.*

---

## 16. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Architecture Governance** | The practice by which enterprise architectures are managed and controlled at an enterprise-wide level | NOT corporate or IT governance — architecture governance **nests inside** them |
| **Architecture Board** | The cross-organizational body responsible for governing the architecture, with representation from all key stakeholders | NOT a design authority for solutions, and NOT the architect's line management |
| **Governance framework — three elements** | **Process, Content, and Context** — the conceptual structure of architecture governance | NOT the same as the governance *processes* listed below |
| **Governance processes** | Policy Management, Compliance, Dispensation, Monitoring and Reporting, Business Control, and Environment Management | NOT project management processes |
| **Architecture Contract** | The joint agreement between development partners and sponsors on deliverables, quality, and fitness-for-purpose | NOT a commercial contract — its subject is architectural conformance |
| **Dispensation** | A **time-limited, conditional** waiver allowing a deviation from the mandated architecture or standards | NOT permanent, NOT unconditional, and NOT grantable by an individual architect |
| **Compliance assessment** | The formal judgement of a project's conformance, expressed on the TOGAF gradations | NOT binary pass/fail |
| **Governance Log** | The Repository component recording all governance decisions, assessments, contracts, and dispensations | NOT a project issue log |

---

## 17. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Architecture Governance |
|--------|------------------------------------------|
| **ADM** | **Established in the Preliminary Phase**; gates every phase exit; becomes the primary activity in **Phase G**; classifies change in **Phase H** |
| **Architecture Content Framework** | Deliverables are the objects of review; Architecture Contracts and compliance assessments are themselves deliverables |
| **Content Metamodel** | Governance extensions model the decisions, contracts, and responsible parties |
| **Enterprise Continuum** | The board decides which assets are promoted to more re-usable levels and become mandated |
| **Architecture Repository** | Holds the **Governance Log** and the **SIB** — the two instruments governance depends on |
| **Architecture Capability** | Governance is one of the core components of the architecture capability established in the Preliminary Phase |
| **Capability-Based Planning** | Governance gates funding of successive capability increments — each must be delivered as agreed before the next proceeds |

---

## 18. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Who approves architecture; what dispensations and contracts are; where governance is established | How to govern a specific breach, conflict, or overload of exceptions |
| **Typical stem** | "Who typically has final authority to approve an architecture at completion of a phase?" | "Dispensation requests have risen sharply and teams treat them as routine. What should the architect do?" |
| **Correct-answer signal** | The **Architecture Board**; governance established in the **Preliminary Phase** | Treat the volume as a **signal that the standards are wrong** — review the baseline standards, not just the individual requests |
| **Distractor style** | Naming the CTO, sponsor, or lead architect as default approver | Options that grant all requests, refuse all requests, or tighten enforcement without asking why exceptions are rising |

**Flag:** Foundation asks **who decides**; Practitioner asks **what the pattern of decisions is telling you**. A high dispensation rate is the classic Practitioner signal that the **architecture or standards need revision** — answers that only process the requests faster score poorly.

---

## 19. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Where governance is established | **Preliminary Phase** — Phase G **exercises** it |
| Architecture Board vs project board | The Architecture Board governs **architecture**, across projects |
| Dispensation vs exemption | Dispensation = **time-limited and conditional**; permanent waiver is always wrong |
| Architecture Contract vs commercial contract | Architectural fitness vs commercial terms |
| Governance framework elements | **Process, Content, Context** |
| Compliance outcome | A **gradation**, not pass/fail |
| Who grants dispensations | The **Architecture Board** — never an individual architect |
| Rising exception volume | A signal to **review the standards**, not merely to enforce harder |

---

## 20. 30-Second Memory Aid

**Governance framework — "P-C-C": Process · Content · Context.**

**The board's instruments — "C-C-D-L": Contract · Compliance review · Dispensation · Log.**

**Dispensation rule — "Time-boxed, conditional, logged — never permanent."**

```
+======================================================================+
| ARCHITECTURE GOVERNANCE - ONE BOX                                    |
+======================================================================+
| ESTABLISHED IN : PRELIMINARY PHASE                                   |
| EXERCISED IN   : every phase gate - intensively in PHASE G           |
| DECIDED BY     : THE ARCHITECTURE BOARD (cross-organizational)       |
+======================================================================+
| FRAMEWORK  : Process | Content | Context                             |
| PROCESSES  : Policy Mgmt - Compliance - Dispensation                 |
|              Monitoring & Reporting - Business Control - Environment |
| INSTRUMENTS: Architecture CONTRACT   -> binds delivery               |
|              COMPLIANCE REVIEW       -> tests conformance            |
|              DISPENSATION            -> time-limited deviation       |
|              GOVERNANCE LOG          -> records every decision       |
+======================================================================+
| SIGNAL TO READ: many dispensations = the STANDARDS are wrong,        |
|                 not just the projects                                |
+======================================================================+
| x Board != project board   x Dispensation is NEVER permanent         |
| x Governance is established in PRELIM, not in Phase G                |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm-practitioners/
