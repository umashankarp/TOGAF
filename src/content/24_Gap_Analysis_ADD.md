# 24 — Gap Analysis and the Architecture Definition Document

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Official Source:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap08.html
> **Supporting Reference:** https://www.opengroup.org/togaf · https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Purpose

Two demanding and tightly coupled deliverables produced primarily in Phases B–D of the ADM:

- **Gap Analysis** — a structured comparison of the **Baseline Architecture** (the "as-is" state: what exists today) with the **Target Architecture** (the "to-be" state: the desired future architecture) to identify WHAT must change — what must be created, eliminated, retained, or promoted. Gap Analysis is required in **every domain phase** (B, C, and D) and is the primary input to the Architecture Roadmap. It answers: **"What is the delta between where we are and where we need to be?"**

- **Architecture Definition Document (ADD)** — the primary formal deliverable of Phases B, C, and D. A comprehensive, structured description of the architecture across all four architectural domains (Business, Data, Application, Technology) in both Baseline and Target states. The ADD is **not** a project plan, implementation plan, or business case — it is an architecture description. It is a living document, initiated in Phase A, progressively elaborated through Phases B–D, and maintained through Phase H.

```
THE RELATIONSHIP BETWEEN GAP ANALYSIS AND THE ADD
===================================================

  Phase B (Business Architecture)
  ├── Develop Business Architecture (Baseline + Target)
  ├── Conduct Gap Analysis → Gap Matrix (Business)
  └── Update ADD → Business Architecture sections complete

  Phase C (Information Systems Architecture)
  ├── Data Architecture:
  │   ├── Develop Data Architecture (Baseline + Target)
  │   ├── Conduct Gap Analysis → Gap Matrix (Data)
  │   └── Update ADD → Data Architecture sections
  └── Application Architecture:
      ├── Develop Application Architecture (Baseline + Target)
      ├── Conduct Gap Analysis → Gap Matrix (Application)
      └── Update ADD → Application Architecture sections

  Phase D (Technology Architecture)
  ├── Develop Technology Architecture (Baseline + Target)
  ├── Conduct Gap Analysis → Gap Matrix (Technology)
  └── Update ADD → Technology Architecture sections complete

  Phase E (Opportunities and Solutions)
  ├── Consolidate all Gap Matrices
  ├── Define Work Packages from gaps
  └── Produce Architecture Roadmap (sequenced gap closure plan)
```

---

## 2. Gap Analysis — Full Specification

### 2.1 What Is the Baseline Architecture?

The **Baseline Architecture** (also called "As-Is Architecture") documents the current state of the enterprise architecture. It represents what ACTUALLY EXISTS today:
- Current business processes and organisational structures
- Current data entities, flows, and data stores
- Current applications and their capabilities
- Current technology components, infrastructure, and standards

**Important:** The Baseline must be DISCOVERED and DOCUMENTED — it is not assumed. Architects must conduct architecture discovery workshops, interviews, and technical surveys to establish an accurate Baseline.

### 2.2 What Is the Target Architecture?

The **Target Architecture** (also called "To-Be Architecture") documents the desired future state of the enterprise architecture. It represents what the architecture SHOULD LOOK LIKE when the Architecture Vision is achieved:
- Desired business processes and organisational capabilities
- Required data structures and information flows
- Required application capabilities and portfolio
- Required technology components and standards

**Important:** The Target is derived from the Architecture Vision (Phase A), Business Drivers, Architecture Principles, and stakeholder requirements — it is not invented arbitrarily.

### 2.3 The Gap Analysis Technique as the Standard Defines It (learn this for the exam)

> **Accuracy correction.** Earlier versions of this guide presented six categories (New, Retire, Retain, Replace, Migrate, Enhance) as TOGAF's own. They are not. They are a practical elaboration used by many teams and training courses. The **ADM Techniques** document defines gap analysis as a **matrix technique**, described below. Exam questions use the Standard's terms: **Included, Eliminated (deliberately or accidentally), and New**.

**The steps:**

1. List all the **Architecture Building Blocks (ABBs) of the Baseline** down the vertical axis.
2. List all the **ABBs of the Target** across the horizontal axis.
3. Add a **"New" row** at the bottom of the Baseline axis, and an **"Eliminated" column** at the end of the Target axis.
4. Where a building block appears in **both** Baseline and Target, mark the cell **"Included"**.
5. A Baseline building block with no Target counterpart goes in the **Eliminated** column. Check whether it was **eliminated deliberately** (fine, plan its retirement) or **accidentally omitted** (a gap in the Target: reinstate it).
6. A Target building block with no Baseline counterpart goes in the **New** row. It is a gap that must be filled by **developing or procuring** the building block.

```diagram
{
  "type": "table",
  "title": "TOGAF gap matrix (structure from the Standard)",
  "intro": "Rows: Baseline ABBs (plus a NEW row). Columns: Target ABBs (plus an ELIMINATED column).",
  "head": [
    "Baseline ↓ / Target →",
    "Target A",
    "Target B",
    "Target C",
    "Eliminated"
  ],
  "rows": [
    [
      "Baseline 1",
      "Included",
      "",
      "",
      ""
    ],
    [
      "Baseline 2",
      "",
      "Included",
      "",
      ""
    ],
    [
      "Baseline 3",
      "",
      "",
      "",
      "Eliminated: deliberate or omitted?"
    ],
    [
      "NEW",
      "",
      "",
      "Gap: to develop or buy",
      ""
    ]
  ],
  "cellTones": {
    "Included": "pass",
    "Eliminated": "fail",
    "Gap": "accent"
  }
}
```

**Typical places gaps are found** (the Standard lists these as examples):

| Domain | Kinds of gap |
|---|---|
| Business | People (skills, roles), process, tools, information, measurement, financial, facilities |
| Data | Data not current enough, not located where needed, not available when needed, not created, not consumed; missing data relationships |
| Applications | Applications impacted, eliminated or created |
| Technology | Technology impacted, eliminated or created |

**Where it is used:** gap analysis is performed in **Phases B, C and D** for each domain. Phase E **consolidates** the gaps from all domains (Consolidated Gaps, Solutions and Dependencies Matrix) and groups them into work packages. It is also used when assessing the Architecture Capability in the Preliminary Phase.

**Exam signal:** gap analysis also surfaces **services or functions accidentally left out, deliberately eliminated, or still to be developed or procured**. If an option mentions these three outcomes, it describes TOGAF's gap analysis.

### 2.3a A Practical Elaboration: Six Classification Labels (not from the Standard)

Many teams go further and label each gap with an action. This is useful in practice but is **not TOGAF terminology**, so don't choose it as "the TOGAF categories" in an exam:

```
SIX GAP CATEGORIES — FULL SPECIFICATION
=========================================

  CATEGORY        DEFINITION                          ACTION REQUIRED
  ─────────────── ─────────────────────────────────── ──────────────────────────────────
  NEW             Component exists in Target but       Must be BUILT or ACQUIRED;
                  NOT in Baseline.                     highest effort and cost.
                  "Something we need but don't have"   Example: New cloud platform

  RETIRE          Component exists in Baseline but     Must be DECOMMISSIONED;
  (ELIMINATE)     NOT in Target.                       May be costly to retire if
                  "Something we have but don't need"   deeply embedded.
                                                       Example: Legacy COBOL system

  RETAIN          Component exists in BOTH Baseline    No change required;
                  AND Target; meets requirements.      Monitor for future changes.
                  "Something we have and still need"   Example: Active Directory (still
                                                       appropriate for the target)

  REPLACE         Component exists in Baseline;        Current component decommissioned;
                  Target requires DIFFERENT component  new component acquired/built.
                  to fulfil same role.                 Example: Replace Oracle DB
                  "Swap like-for-like, different tech" with PostgreSQL

  MIGRATE         Component exists in Baseline but     Needs to be adapted or migrated
                  needs to change to meet Target.      to meet new requirements.
                  "Adapt what we have"                 Example: On-prem app → SaaS

  ENHANCE         Component exists in Baseline;        Extend capabilities of existing
                  Target requires additional           component.
                  capabilities on same component.      Example: Add API layer to existing
                  "Extend what we have"                application
```

### 2.4 The Gap Matrix — The Primary Gap Analysis Tool

The **Gap Matrix** is the primary tool for capturing and communicating the results of Gap Analysis. It is a structured table comparing Baseline and Target components:

```diagram
{
  "type": "table",
  "title": "Gap matrix format — full structure",
  "intro": "Domain: Application Architecture · Analysis date: Q1 2025 · Architect: [Name]",
  "head": [
    "Baseline ↓ / Target →",
    "Customer Portal",
    "Order Mgmt",
    "Analytics",
    "New: Data Platform"
  ],
  "rows": [
    [
      "Legacy Customer Portal (v1)",
      "REPLACE",
      "—",
      "—",
      "—"
    ],
    [
      "Order Processing System",
      "—",
      "MIGRATE",
      "—",
      "—"
    ],
    [
      "Reporting System (Crystal)",
      "—",
      "—",
      "REPLACE",
      "—"
    ],
    [
      "ERP (SAP ECC)",
      "RETAIN",
      "ENHANCE",
      "RETAIN",
      "RETAIN"
    ],
    [
      "[No Baseline Component]",
      "—",
      "—",
      "—",
      "NEW"
    ]
  ],
  "cellTones": {
    "NEW": "accent",
    "RETIRE": "fail",
    "REPLACE": "flag",
    "MIGRATE": "flag",
    "ENHANCE": "pass",
    "RETAIN": "plain"
  },
  "notes": [
    "NEW = Target component has no Baseline equivalent (build/acquire)",
    "RETIRE = Baseline component has no Target equivalent (decommission)",
    "REPLACE = Different technology, same function",
    "MIGRATE = Same component, adapted to new requirements",
    "ENHANCE = Same component, additional capabilities added",
    "RETAIN = No change; meets Target requirements already",
    "— = No relationship between these components"
  ]
}
```

### 2.5 Gap Analysis Process — Step by Step

```
GAP ANALYSIS PROCESS
======================

  Step 1: Catalogue Baseline Components
  ──────────────────────────────────────
  List ALL current architecture components for the domain.
  Source: Enterprise Architecture Repository, IT asset inventory,
          discovery workshops, CMDBs, system documentation.

  Step 2: Catalogue Target Components
  ─────────────────────────────────────
  List ALL required target architecture components for the domain.
  Source: Architecture Vision, business requirements, stakeholder needs,
          Architecture Principles, industry standards (Reference Models).

  Step 3: Construct Gap Matrix
  ─────────────────────────────
  Map Baseline against Target components.
  Classify each gap as: NEW / RETIRE / RETAIN / REPLACE / MIGRATE / ENHANCE

  Step 4: Validate Gaps with Stakeholders
  ─────────────────────────────────────────
  Review Gap Matrix with business and IT stakeholders.
  Confirm classification and identify any missed components.
  Document stakeholder agreement (this is an Architecture Review checkpoint).

  Step 5: Assess Gap Complexity and Risk
  ────────────────────────────────────────
  For each gap, assess:
  - Complexity (Low / Medium / High)
  - Effort (person-days)
  - Risk (Low / Medium / High)
  - Dependencies (which gaps must close before others)
  - Cost estimate range

  Step 6: Prioritise Gaps
  ─────────────────────────
  Prioritise gaps based on:
  - Business value delivered
  - Dependencies (some gaps must close first)
  - Risk (high-risk gaps addressed early or late, depending on strategy)
  - Cost and effort

  Step 7: Input to Architecture Roadmap
  ──────────────────────────────────────
  Prioritised, sequenced gaps become WORK PACKAGES in the Architecture Roadmap.
  Work Packages are then sequenced into Transition Architectures (Phase E).
```

---

## 3. Architecture Definition Document (ADD) — Full Specification

### 3.1 Purpose and Nature

The **Architecture Definition Document** is the primary architecture deliverable of Phases B, C, and D. It provides:
- The formal description of the architecture across all four domains
- Both Baseline (current) and Target (future) states
- The rationale for architectural decisions
- The constraints and standards that apply
- The reference to Architecture Principles that govern the architecture

**Critical distinctions:**
- The ADD is an **ARCHITECTURE DOCUMENT** — not an implementation plan, project plan, or business case
- The ADD describes **WHAT** the architecture is — not **HOW** it will be implemented (that is in the Architecture Roadmap and migration plans)
- The ADD is **LIVING** — it is updated throughout the ADM lifecycle from Phase A through Phase H

### 3.2 ADD Structure — Complete Content Specification

```
ARCHITECTURE DEFINITION DOCUMENT — COMPLETE STRUCTURE
=======================================================

  SECTION 1: EXECUTIVE SUMMARY
  ─────────────────────────────
  • Architecture purpose and scope
  • Key stakeholders and their concerns
  • High-level architecture description
  • Critical decisions made and rationale
  • Architecture status and version

  SECTION 2: SCOPE AND CONSTRAINTS
  ──────────────────────────────────
  • Architecture scope (what is included and excluded)
  • Time horizon (Baseline, Transition, Target periods)
  • Organisational scope (which business units)
  • Geographic scope
  • Architecture constraints (regulations, existing contracts, Board decisions)
  • Architecture Principles that apply

  SECTION 3: BUSINESS ARCHITECTURE (Phase B output)
  ───────────────────────────────────────────────────
  3.1 Baseline Business Architecture
      • Business capability map (current)
      • Current business processes and value streams
      • Current organisational structure (relevant to architecture)
      • Current business roles and actors
  3.2 Target Business Architecture
      • Business capability map (target)
      • Target business processes and value streams
      • Target organisational model
      • Target business roles and actors
  3.3 Business Architecture Gap Analysis Summary
      • Key gaps identified
      • Reference to detailed Gap Matrix (Appendix)

  SECTION 4: DATA ARCHITECTURE (Phase C - Data output)
  ──────────────────────────────────────────────────────
  4.1 Baseline Data Architecture
      • Current data entities and relationships (conceptual)
      • Current data flows
      • Current data stores and management
      • Current data quality and governance
  4.2 Target Data Architecture
      • Target data entities and relationships
      • Target data flows and integration points
      • Target data platform and management
      • Target data governance and quality standards
  4.3 Data Architecture Gap Analysis Summary

  SECTION 5: APPLICATION ARCHITECTURE (Phase C - Application output)
  ───────────────────────────────────────────────────────────────────
  5.1 Baseline Application Architecture
      • Current application portfolio (list, capabilities, age)
      • Current application interactions and dependencies
      • Current integration patterns
      • Current application lifecycle status
  5.2 Target Application Architecture
      • Target application portfolio
      • Target application capabilities and responsibilities
      • Target integration architecture (APIs, events, messaging)
      • Target application lifecycle plan (what stays, what goes)
  5.3 Application Architecture Gap Analysis Summary

  SECTION 6: TECHNOLOGY ARCHITECTURE (Phase D output)
  ─────────────────────────────────────────────────────
  6.1 Baseline Technology Architecture
      • Current technology components (infrastructure, platforms)
      • Current technology standards
      • Current technology lifecycle status
      • Current capacity and performance
  6.2 Target Technology Architecture
      • Target technology components
      • Target technology standards (from SIB)
      • Target platform strategy (cloud, on-prem, hybrid)
      • Target capacity and performance requirements
  6.3 Technology Architecture Gap Analysis Summary

  SECTION 7: ARCHITECTURE REQUIREMENTS
  ──────────────────────────────────────
  • Functional architecture requirements
  • Non-functional requirements (performance, security, availability)
  • Regulatory and compliance requirements
  • Integration requirements
  • Reference to Architecture Requirements Specification

  SECTION 8: ARCHITECTURE DECISIONS LOG
  ──────────────────────────────────────
  Table of key architectural decisions:
  | Decision ID | Decision | Rationale | Alternatives Considered | Date | Decision Maker |

  SECTION 9: ARCHITECTURE VIEWS
  ──────────────────────────────
  • Stakeholder-specific views of the architecture
  • Each view addresses specific stakeholder concerns
  • Views generated from underlying Architecture Models
  (See Chapter 18 — Views and Viewpoints for detailed specification)

  APPENDICES:
  ───────────
  • Gap Matrices (all four domains — detailed)
  • Architecture Models (ArchiMate diagrams, UML diagrams)
  • Architecture Principles reference
  • Standards and technology reference (from SIB)
  • Glossary
```

### 3.3 ADD Lifecycle — How It Evolves Through the ADM

```
ADD LIFECYCLE THROUGH THE ADM
================================

  Phase    ADD Status            Primary Content Added
  ─────    ──────────────────    ───────────────────────────────────────────────
  A        INITIATED             Scope, stakeholders, high-level architecture
                                 concept, Architecture Vision summary

  B        ELABORATED            Business Architecture (Baseline + Target)
                                 Business Gap Analysis summary added

  C        ELABORATED            Data Architecture (Baseline + Target)
                                 Application Architecture (Baseline + Target)
                                 Data and Application Gap Analysis summaries added

  D        ELABORATED            Technology Architecture (Baseline + Target)
                                 Technology Gap Analysis summary added
                                 ADD is NOW COMPLETE (full architecture description)

  E        REFERENCED            ADD referenced in Transition Architecture definitions
                                 Architecture Roadmap points to ADD sections

  F        MAINTAINED            ADD updated if migration planning reveals new gaps
                                 or if Transition Architectures require ADD changes

  G        MAINTAINED            ADD updated as implementation reveals discrepancies
                                 between architecture intent and implementation reality
                                 Architecture Compliance Reports reference ADD

  H        ARCHIVED/UPDATED      ADD archived at end of cycle; or updated if
                                 Change Management triggers new ADM cycle
```

---

## 4. Relationship Between Gap Analysis and Architecture Roadmap

```
FROM GAP ANALYSIS TO ARCHITECTURE ROADMAP
===========================================

  Gap Analysis Outputs (per domain):
  ├── Business Gap Matrix (NEW: 4, RETIRE: 2, MIGRATE: 5, RETAIN: 20)
  ├── Data Gap Matrix (NEW: 6, RETIRE: 1, MIGRATE: 3, RETAIN: 15)
  ├── Application Gap Matrix (NEW: 8, RETIRE: 5, REPLACE: 3, RETAIN: 25)
  └── Technology Gap Matrix (NEW: 10, RETIRE: 7, MIGRATE: 4, RETAIN: 30)

                          ↓ Phase E: Consolidation

  Gap Consolidation and Prioritisation:
  • Total 43 gaps identified across all domains
  • Prioritised by business value, dependency, risk
  • Clustered into logical Work Packages
  • Work Packages sequenced considering dependencies

                          ↓ Phase E: Work Packages

  Architecture Roadmap (Work Packages):
  ┌──────────────────────────────────────────────────────────┐
  │ Transition Architecture 1 (Year 1):                      │
  │ WP-01: Cloud Foundation (Technology: NEW cloud platform) │
  │ WP-02: Data Platform (Data: NEW data lake)               │
  │ WP-03: Legacy Audit (Technology: Catalogue all legacy)   │
  ├──────────────────────────────────────────────────────────┤
  │ Transition Architecture 2 (Year 2):                      │
  │ WP-04: Application Modernisation (App: MIGRATE 5 apps)   │
  │ WP-05: Integration Layer (App: NEW API gateway)          │
  │ WP-06: Legacy Decommission 1 (Technology: RETIRE 3 apps) │
  ├──────────────────────────────────────────────────────────┤
  │ Target Architecture (Year 3):                            │
  │ WP-07: Full Cloud Migration (Technology: complete)        │
  │ WP-08: Application Decommission (App: RETIRE 5 systems)  │
  │ WP-09: Data Governance Rollout (Data: enhanced)          │
  └──────────────────────────────────────────────────────────┘
```

---

## 5. Gap Analysis Across the Four Architectural Domains

### 5.1 Business Architecture Gap Analysis

**Primary Tool:** Business Capability Map comparison

```
BUSINESS ARCHITECTURE GAP ANALYSIS — CAPABILITY MAP
======================================================

  BASELINE CAPABILITIES:           TARGET CAPABILITIES:
  ──────────────────────           ───────────────────────────────────────────

  Customer Acquisition             Customer Acquisition (RETAIN)
  Customer Service (phone)         Omnichannel Customer Service (MIGRATE — add digital)
  Product Management               Product Management (RETAIN)
  [None]                           Digital Commerce (NEW)
  Manual Order Processing          Automated Order Fulfilment (MIGRATE)
  Finance and Reporting            Finance and Reporting (RETAIN)
  [None]                           AI-Driven Analytics (NEW)
  [None]                           Customer Data Platform (NEW)
  HR and Payroll                   HR and Payroll (RETAIN)
  IT Operations (manual)           Platform Engineering / DevOps (REPLACE)
```

### 5.2 Data Architecture Gap Analysis

**Primary Tool:** Conceptual Data Model comparison

Key gap categories in Data Architecture:
- **NEW:** New data entities required for target capabilities (e.g., "Customer Event" entity for CDP)
- **MIGRATE:** Existing data entities with new attributes or relationships (e.g., "Customer" entity extended with consent management fields)
- **RETIRE:** Legacy data stores no longer required in target (e.g., departmental Access databases replaced by enterprise data platform)
- **RETAIN:** Data entities and flows unchanged (e.g., financial transaction records)

### 5.3 Application Architecture Gap Analysis

**Primary Tool:** Application Portfolio comparison

```
APPLICATION PORTFOLIO GAP ANALYSIS TABLE
==========================================

  Application         Baseline    Target       Gap Category    Estimated Effort
  ─────────────────── ─────────── ─────────── ─────────────── ─────────────────
  SAP ECC             Present     Present     RETAIN          0
  Legacy CRM (v1)     Present     Remove      RETIRE          20 days
  Crystal Reports     Present     Remove      RETIRE          15 days
  New CRM (Salesforce) Not present Present    NEW             60 days
  PowerBI Platform    Not present Present     NEW             30 days
  Order System        Present     Present     MIGRATE         45 days
  API Gateway         Not present Present     NEW             20 days
  Legacy Portal       Present     Remove      RETIRE          25 days
  New Digital Portal  Not present Present     NEW             90 days
  Integration Middleware Present  Present     ENHANCE         30 days
  ─────────────────── ─────────── ─────────── ─────────────── ─────────────────
  TOTALS              10 apps     10 apps     4 NEW, 3 RETIRE, 335 person-days
                      (baseline)  (target)    1 MIGRATE,
                                              1 ENHANCE, 1 RETAIN
```

### 5.4 Technology Architecture Gap Analysis

**Primary Tool:** Technology Component catalogue comparison with SIB

Key patterns in Technology Gap Analysis:
- Gaps identified against the **Standards Information Base (SIB)** — current technology not on SIB must be retired; target technology must be from SIB
- **NEW:** New technology platforms (cloud services, containers, observability tools)
- **RETIRE:** Technology approaching end-of-life or no longer aligned with SIB
- **REPLACE:** Technology replacements driven by vendor end-of-life, cost, or capability gaps

---

## 6. Gap Analysis Risk Assessment

Every identified gap must be accompanied by a risk assessment:

| Gap Category | Typical Risk Areas | Risk Management |
|-------------|-------------------|-----------------|
| **NEW** | Vendor selection risk; integration complexity; skills gap | Proof of concept before commitment; skills development plan |
| **RETIRE** | Data loss; business disruption; contractual obligations | Data migration planning; contractual review; decommission sequencing |
| **REPLACE** | Data migration; user retraining; integration re-work | Phased migration; parallel running; comprehensive testing |
| **MIGRATE** | Technical debt accumulation; scope creep; regression risk | Clear migration scope; regression test suites |
| **ENHANCE** | Destabilising existing functionality; performance impact | Change management; performance testing |
| **RETAIN** | Technology drift over time (eventually requires attention) | Periodic review; technology lifecycle monitoring |

---

## 7. The ADD and Architecture Views

The ADD contains or references **Architecture Views** — representations of the architecture tailored to specific stakeholder concerns:

```
ADD ARCHITECTURE VIEWS — STAKEHOLDER MAPPING
==============================================

  Stakeholder          Concern                    View Type
  ─────────────────── ─────────────────────────── ──────────────────────────────────
  CEO / Board          Strategic transformation    Business Capability Heat Map;
                       progress; risk              Investment/Risk View

  Business Director    Business process change;    Business Process View (BPMN);
                       capability gaps             Capability Impact View

  CIO                  IT portfolio; technology    Application Portfolio View;
                       strategy; costs             Technology Strategy View

  Enterprise Architect Architecture coherence;     Full Architecture View (ArchiMate);
                       standards compliance        Architecture Principles Compliance View

  Solution Architect   System design;              Logical Application View;
                       integration interfaces      Integration Architecture View

  Infrastructure Lead  Technology components;      Infrastructure View;
                       capacity; security          Network Architecture View

  Security Architect   Security controls;          Security Architecture View;
                       compliance; threats         Threat Model

  Data Architect       Data flows; data model;     Conceptual Data Model;
                       data governance             Data Flow Diagram
```

---

## 8. Quality Criteria for Gap Analysis and ADD

### 8.1 Gap Analysis Quality Checks

A high-quality Gap Analysis must be:

| Quality Criterion | Test |
|------------------|------|
| **Complete** | Every Baseline component accounted for; every Target component has a Baseline mapping or NEW classification |
| **Consistent** | Gap classifications consistent across domains (application gap aligns with data gap) |
| **Stakeholder-validated** | Business stakeholders confirmed the Target is correct; IT confirmed the Baseline is accurate |
| **Actionable** | Every gap produces an identifiable Work Package in Phase E |
| **Prioritised** | Gaps are ranked by business value, dependency, and risk |
| **Costed** | Effort estimate available for each gap (even if rough order of magnitude) |

### 8.2 ADD Quality Checks

A high-quality ADD must be:

| Quality Criterion | Test |
|------------------|------|
| **Complete** | All four domains documented; Baseline and Target both present |
| **Consistent** | Business Architecture requirements reflected in all supporting domains |
| **Principle-compliant** | Architecture Principles explicitly referenced for key decisions |
| **Stakeholder-validated** | Key stakeholders have reviewed and accepted relevant sections |
| **Version-controlled** | Document version controlled; change history maintained |
| **Living** | Updated at each phase and when Change Management triggers updates |

---

## 9. Real-World Examples Across Four Industries

### 9.1 Financial Services (UK Retail Bank — Core Banking Modernisation)

**Context:** UK retail bank replacing 1980s core banking system (IBM mainframe) with modern cloud-native platform.

**Business Architecture Gap Analysis:**

| Capability | Baseline | Target | Gap |
|-----------|---------|--------|-----|
| Account Opening | Manual, branch-based | Digital self-service | MIGRATE |
| Payment Processing | Batch overnight (BACS) | Real-time (Faster Payments, SWIFT) | REPLACE |
| Fraud Detection | Rule-based, manual | AI-driven, real-time | REPLACE |
| Customer Analytics | None | CDP + real-time analytics | NEW |
| Open Banking | None | PSD2-compliant Open API | NEW |

**Application Architecture Gap Matrix (summary):**
- NEW: 12 applications (cloud-native microservices)
- RETIRE: 34 mainframe modules
- MIGRATE: 8 applications (lift and shift to cloud)
- RETAIN: 4 applications (compliant ancillary systems)

**ADD Critical Decisions:**
1. **Strangler Fig Pattern** for mainframe migration — incremental replacement, never big-bang
2. **Event-Driven Architecture** as integration spine — Kafka for real-time payment events
3. **API-First** design principle — all new capabilities exposed via APIs (PSD2 compliance)

### 9.2 Healthcare (NHS Trust — EPR Implementation)

**Context:** 850-bed NHS Trust replacing paper-based and legacy clinical systems with Electronic Patient Record (EPR).

**Gap Analysis challenge:** Baseline is highly distributed — 340 separate clinical systems across 24 clinical departments, many paper-based.

**Application Architecture Gap Matrix (abbreviated):**

| System | Baseline | Target | Gap | Risk |
|--------|---------|--------|-----|------|
| Patient Administration (PAS) | Legacy (1995) | EPR PAS module | REPLACE | High — all patient data migration |
| A&E System | 5 different systems per site | Single EPR A&E | REPLACE | High — critical clinical system |
| Clinical Notes | Paper | EPR Clinical Documentation | NEW | Medium — change management |
| Pharmacy | Standalone system | EPR-integrated Pharmacy | MIGRATE | Medium — drug safety critical |
| Radiology (RIS) | Standalone | EPR-integrated RIS | ENHANCE | Low — existing HL7 integration |

**ADD unique element:** Clinical Safety Case — a formal document within the ADD certifying that the Target Application Architecture has been assessed for clinical safety risks (required under DCB0129 standard for NHS).

### 9.3 Government (HMRC — Tax System Transformation)

**Context:** HMRC's Making Tax Digital programme — transforming UK tax from annual paper returns to real-time digital reporting.

**Data Architecture Gap Analysis:**

| Data Entity | Baseline | Target | Gap |
|------------|---------|--------|-----|
| Taxpayer record | Disparate legacy files | Single Customer Record (SCR) | NEW |
| Income submission | Annual P60/SA return | Real-time digital submission | REPLACE |
| Tax liability calculation | Batch overnight process | Real-time calculation engine | REPLACE |
| Payment data | Separate payment system | Integrated digital payment | MIGRATE |
| Third-party data (banks) | None | Real-time data feeds (Open Banking) | NEW |
| Analytics | Business Objects reports | Cloud analytics platform | REPLACE |

**ADD challenge:** Compliance with GDPR, UK Data Protection Act 2018, and National Audit Office transparency requirements — all documented in ADD Section 7 (Architecture Requirements).

### 9.4 Retail (Global E-Commerce — Platform Re-architecture)

**Context:** Major e-commerce retailer re-architecting from monolith to microservices across 28 million customer accounts.

**Technology Architecture Gap Analysis — Cloud Migration:**

| Component | Baseline | Target | Gap | Effort (Days) |
|-----------|---------|--------|-----|--------------|
| Compute | On-prem servers (VMware) | AWS EC2/EKS | MIGRATE | 120 |
| Database | Oracle (on-prem) | Aurora PostgreSQL (RDS) | REPLACE | 90 |
| Search | Solr (on-prem) | Elasticsearch (AWS OpenSearch) | REPLACE | 45 |
| CDN | Akamai | CloudFront | REPLACE | 30 |
| Monitoring | Nagios (on-prem) | Datadog (SaaS) | REPLACE | 15 |
| CI/CD | Jenkins (on-prem) | GitLab CI (SaaS) | REPLACE | 20 |
| Storage | SAN (on-prem) | S3 | REPLACE | 60 |
| Security | On-prem WAF | AWS WAF + Shield | REPLACE | 20 |
| Network | Physical MPLS | AWS VPC + Direct Connect | MIGRATE | 40 |

**ADD key output:** Architecture Principles compliance assessment — demonstrating how every gap closure moves the architecture closer to Architecture Principle AP-07 ("Cloud-Native by Default").

---

## 10. Common Mistakes and Examiner Traps

| # | Mistake | Correct Understanding |
|---|---------|----------------------|
| 1 | Confusing the ADD with a Project Plan or Implementation Plan | ADD is an **architecture description** — it describes what the architecture IS, not how to implement it. The Architecture Roadmap and Migration Plan address implementation |
| 2 | Thinking Gap Analysis is only done once (in Phase E) | Gap Analysis is conducted in **each of Phases B, C, and D** — once per architectural domain; Phase E consolidates the results |
| 3 | Believing the Baseline must be perfect before Gap Analysis can start | Baseline discovery is always incomplete; architects use 80/20 and document known gaps in Baseline coverage; architecture is never perfect |
| 4 | Confusing RETIRE and REPLACE | RETIRE = component removed, not replaced; REPLACE = different technology component fulfils the same function |
| 5 | Treating the ADD as a static document created once | ADD is a **living document** — updated in every phase from B through H; must be version-controlled |
| 6 | Thinking Gap Analysis produces the Architecture Roadmap | Gap Analysis produces gap classifications and priorities; Phase E translates these into Work Packages and the Architecture Roadmap |
| 7 | Confusing Gap Analysis with Architecture Compliance Review | Gap Analysis = Baseline vs Target delta; Compliance Review = implemented solution vs Target Architecture conformance check (Phase G) |
| 8 | Believing the ADD must describe the implementation in detail | ADD describes architecture to the level needed to specify ABBs and guide SBB selection — detailed implementation specs are in project documentation |
| 9 | Thinking all six gap categories always apply | Some architectures will not have all six — a greenfield architecture has only NEW gaps; the number of categories used depends on the specific architecture context |
| 10 | Forgetting that Gap Analysis must consider non-functional requirements | Gaps are not just functional — a component may remain in the Target (RETAIN) but require ENHANCE to meet new performance, security, or availability requirements |

---

## 11. Frequently Confused Concepts

| Concept A | Concept B | Key Distinction |
|-----------|-----------|-----------------|
| **ADD (Architecture Definition Document)** | **Architecture Roadmap** | ADD = what the architecture IS (description); Roadmap = how and when to close the gaps (plan, work packages, transition states) |
| **Gap Analysis** | **Architecture Compliance Review** | Gap Analysis = Baseline vs Target delta (Phases B–D); Compliance Review = implemented solution vs Target Architecture (Phase G) |
| **Baseline Architecture** | **Foundation Architecture** | Baseline = organisation's current as-is architecture; Foundation = generic/universal reference architecture (TRM, III-RM) from Enterprise Continuum |
| **RETIRE** | **REPLACE** | RETIRE = remove component permanently; REPLACE = remove AND substitute with different technology fulfilling same role |
| **Gap Analysis** | **Risk Assessment** | Gap Analysis = classification of what must change; Risk Assessment = probability/impact of the gaps not being closed or closing incorrectly |
| **ADD** | **Architecture Views** | ADD = complete architecture document; Architecture Views = stakeholder-specific representations GENERATED FROM the ADD content |

---

## 12. Foundation Exam Questions and Model Answers

**Q1. What is the purpose of Gap Analysis in the ADM?**
A: Gap Analysis compares the Baseline Architecture (current/as-is state) with the Target Architecture (future/to-be state) to identify what architectural components must change. It classifies components as NEW, RETIRE, RETAIN, REPLACE, MIGRATE, or ENHANCE. Gap Analysis is required in Phases B, C, and D, and the consolidated results form the primary input to the Architecture Roadmap in Phase E.

**Q2. In which ADM phases is Gap Analysis performed?**
A: Gap Analysis is performed in **Phase B** (Business Architecture), **Phase C** (Information Systems Architecture — separately for Data and Application), and **Phase D** (Technology Architecture). Phase E consolidates all four domain Gap Analyses into Work Packages and the Architecture Roadmap.

**Q3. What is the difference between the ADD and the Architecture Roadmap?**
A: The **Architecture Definition Document (ADD)** describes what the architecture IS — the Baseline and Target architecture states across all four domains. It is an architecture description. The **Architecture Roadmap** describes HOW and WHEN the architecture will transition from Baseline to Target — it contains Work Packages, Transition Architectures, and implementation sequencing. The Roadmap is produced in Phase E using the Gap Analysis results from the ADD.

**Q4. How does the TOGAF gap analysis technique classify building blocks?**
A: Baseline ABBs are listed on one axis and Target ABBs on the other, with a **"New" row** and an **"Eliminated" column** added. A block in both is **Included**. A Baseline block missing from the Target is **Eliminated**, either deliberately or by accidental omission (to be reinstated). A Target block missing from the Baseline is **New**, a gap to be filled by developing or procuring it. Labels such as Retire, Replace or Enhance are practical extensions, not the Standard's terms.

**Q5. What is the Architecture Definition Document?**
A: The ADD is the primary formal deliverable of Phases B, C, and D of the ADM. It is a comprehensive, structured description of the enterprise architecture across all four domains (Business, Data, Application, Technology) in both Baseline and Target states. It is NOT a project plan or implementation guide — it is an architecture description. It is a living document, initiated in Phase A, elaborated through Phases B–D, and maintained through Phase H.

**Q6. What is a Gap Matrix?**
A: A Gap Matrix is the primary tool for presenting Gap Analysis results. It is a structured table with Baseline components on one axis and Target components on the other axis. A "New" row and an "Eliminated" column are added. Cells are marked **Included** where a block appears in both; Eliminated entries are checked for deliberate removal versus accidental omission, and New entries are gaps to develop or procure. It provides a clear, structured view of all changes required.

**Q7. How does Gap Analysis relate to the Architecture Roadmap?**
A: Gap Analysis identifies and classifies all changes required (the gaps). In Phase E, the consolidated gaps across all domains are grouped into logical **Work Packages** — clusters of related changes that should be addressed together. Work Packages are then sequenced considering dependencies, business value, and risk, producing the **Architecture Roadmap** — a time-phased plan showing which Work Packages are addressed in each Transition Architecture.

**Q8. What is meant by the ADD being a "living document"?**
A: The ADD is initiated in Phase A with high-level scope and vision content, progressively elaborated through Phases B, C, and D as each domain's architecture is defined, and then maintained through Phases F, G, and H as the architecture is implemented. When implementation reveals discrepancies between the architecture intent and the implemented solution, the ADD is updated. When Change Management triggers a new ADM cycle, the Target Architecture from the previous ADD becomes the Baseline Architecture for the next cycle.

**Q9. What is the difference between the RETAIN and ENHANCE gap categories?**
A: **RETAIN** means a component exists in both Baseline and Target and already meets all Target requirements — no change is needed. **ENHANCE** means a component exists in both, but additional capabilities must be added to the same component to meet Target requirements. RETAIN = no work required; ENHANCE = additional work required on an existing component.

**Q10. What architectural concerns does the ADD address that a project plan does not?**
A: The ADD addresses: (1) Architectural scope and constraints; (2) Architecture Principles compliance; (3) Baseline and Target architecture states across all four domains; (4) Architectural decisions and their rationale; (5) Architecture Views for different stakeholders; (6) Gap Analysis summaries by domain. A project plan addresses: timelines, budgets, resource allocation, work breakdown structure, and delivery milestones — all of which are OUTSIDE the scope of the ADD.

---

## 13. Practitioner Scenarios

### Scenario 1: Conducting Gap Analysis for a Data Modernisation Programme

**Background:** A logistics company (500,000 daily parcel deliveries) is modernising its data architecture. Current state: 15 disparate databases (Oracle, MySQL, MS SQL Server), 6 ETL pipelines (all bespoke), no enterprise data platform. Target state: cloud-native data platform (Azure Data Factory, Azure Data Lake, Databricks) with a unified data governance layer.

**Task:** Conduct the Data Architecture Gap Analysis and produce the Gap Matrix.

**Model Answer:**

**Step 1 — Catalogue Baseline Data Components:**

| Baseline Component | Type | Age | Status |
|------------------|------|-----|--------|
| Oracle CRM database | Transactional DB | 2009 | Supported |
| MySQL Parcel Tracking DB | Transactional DB | 2015 | Supported |
| MS SQL Operations DB | Transactional DB | 2011 | Supported |
| Access departmental DBs (x6) | Departmental | 2005–2018 | Legacy |
| Bespoke ETL pipeline #1–6 | Data integration | 2010–2020 | Maintained |
| MS SQL Reporting DB | Reporting | 2012 | Supported |
| No master data management | (gap in baseline) | — | None |
| No data governance | (gap in baseline) | — | None |
| No data catalogue | (gap in baseline) | — | None |

**Step 2 — Catalogue Target Data Components:**

| Target Component | Type | Platform |
|----------------|------|---------|
| Azure Data Lake Gen2 | Data Platform | Azure |
| Azure Data Factory | ETL/ELT | Azure |
| Databricks Analytics | Analytics | Azure |
| Power BI Premium | Reporting | Azure |
| Azure Purview | Data Catalogue + Governance | Azure |
| Master Data Management (MDM) | Master Data | Azure |
| Operational DBs (retained) | Transactional | Azure (migrated) |

**Step 3 — Gap Matrix (Data Architecture):**

```diagram
{
  "type": "table",
  "title": "Data architecture gap matrix",
  "head": [
    "Baseline component",
    "Data Lake",
    "Data Factory",
    "Databricks",
    "Power BI",
    "Purview MDM",
    "Ops DBs"
  ],
  "rows": [
    [
      "Oracle CRM DB",
      "MIGRATE",
      "MIGRATE",
      "—",
      "—",
      "RETAIN",
      "RETAIN"
    ],
    [
      "MySQL Parcel Tracking DB",
      "MIGRATE",
      "MIGRATE",
      "—",
      "—",
      "—",
      "RETAIN"
    ],
    [
      "MS SQL Operations DB",
      "MIGRATE",
      "MIGRATE",
      "—",
      "—",
      "—",
      "RETAIN"
    ],
    [
      "Access DBs (x6)",
      "RETIRE",
      "—",
      "—",
      "—",
      "—",
      "—"
    ],
    [
      "Bespoke ETL pipelines (#1–6)",
      "—",
      "REPLACE",
      "—",
      "—",
      "—",
      "—"
    ],
    [
      "MS SQL Reporting DB",
      "—",
      "—",
      "—",
      "REPLACE",
      "—",
      "—"
    ],
    [
      "[No Baseline — NEW]",
      "NEW",
      "—",
      "NEW",
      "—",
      "NEW",
      "—"
    ]
  ],
  "cellTones": {
    "NEW": "accent",
    "RETIRE": "fail",
    "REPLACE": "flag",
    "MIGRATE": "flag",
    "ENHANCE": "pass",
    "RETAIN": "plain"
  }
}
```

**Gap Summary:**
- NEW: 3 (Data Lake, Databricks, Purview MDM)
- RETIRE: 6 (Access departmental databases)
- REPLACE: 2 (ETL pipelines, Reporting DB)
- MIGRATE: 3 operational databases (CRM, Parcel, Operations)
- RETAIN: Operational databases (as sources; not replaced)

**Total estimated effort:** 340 person-days across the programme.

**Risk assessment:**
- Highest risk: Oracle CRM migration (2009 data; undocumented data quality issues; 15 years of accumulated schema drift) — Effort: 90 days; Risk: HIGH
- Second highest: Access DB retirement (no formal data owner for 3 of the 6 databases; potential data loss) — Effort: 15 days; Risk: HIGH

---

### Scenario 2: ADD Quality Review

**Background:** You are the Enterprise Architect reviewing an ADD submitted by a Domain Architect at the end of Phase D (Technology Architecture complete). The ADD runs to 45 pages. You have 30 minutes to assess its quality before the Phase D Architecture Review Board session.

**Task:** Describe your ADD quality review checklist and identify common deficiencies that would cause you to request the ADD be revised before the Architecture Review Board.

**Model Answer:**

**ADD Quality Review Checklist (30-minute review):**

**Check 1 — Completeness (10 minutes):**
- [ ] All four domains documented (Business, Data, Application, Technology)
- [ ] Both Baseline AND Target described for each domain
- [ ] All four Gap Matrices present (one per domain) with correct categories used
- [ ] Architecture Decisions Log populated with key decisions (not empty)
- [ ] Architecture Requirements section present
- [ ] Scope section explicitly states what is EXCLUDED (common omission)

**Check 2 — Consistency (10 minutes):**
- [ ] Business capabilities in Business Architecture match capabilities referenced in Data/Application architectures
- [ ] Applications in Application Architecture all have corresponding Technology components in Technology Architecture
- [ ] Data flows in Data Architecture are consistent with application interactions in Application Architecture
- [ ] Architecture Principles are explicitly referenced for key decisions (not just mentioned in scope)

**Check 3 — Stakeholder validation evidence (5 minutes):**
- [ ] Baseline Architecture sign-off documented (CIO or equivalent has confirmed Baseline is accurate)
- [ ] Target Architecture review evidence documented (key business stakeholders have accepted Target)
- [ ] Gap Analysis has been reviewed with relevant business and IT owners

**Check 4 — Format and version control (5 minutes):**
- [ ] Document version and date present
- [ ] Change history shows evolution (not just "Version 1.0" if this is a Phase D ADD)
- [ ] Consistent use of TOGAF terminology (not mixing project management and architecture terms)

**Common deficiencies that require ADD revision:**

| Deficiency | Frequency | Impact |
|-----------|-----------|--------|
| Target Architecture not validated by business stakeholders | Very Common | Architecture Board cannot accept undefined/unvalidated target |
| Baseline described too high-level to enable meaningful gap analysis | Common | Gap Matrix is superficial; Phase E Work Packages will miss critical gaps |
| Gap Matrix missing RETIRE category entries (wishful thinking) | Common | Decommissioning effort underestimated; migration plans will be incomplete |
| No Architecture Decisions Log | Common | Cannot assess architectural reasoning; future architects cannot understand why decisions were made |
| Technology Architecture with no SIB reference | Common | Cannot verify standards compliance; SBB selections may contradict Technology Standards |
| Scope section missing exclusions | Common | Ambiguity leads to scope creep in Phase E/F; stakeholders assume ADD covers what it doesn't |
| ADD contains implementation details (project plan merged with ADD) | Occasional | Confuses architecture governance with project governance; Architecture Board not the right forum to approve implementation details |

---

## 14. Revision Sheet

```
╔══════════════════════════════════════════════════════════════════════════════╗
║         GAP ANALYSIS AND ARCHITECTURE DEFINITION DOCUMENT                  ║
║                        RAPID REVISION SHEET                                 ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  GAP ANALYSIS: Structured comparison of BASELINE vs TARGET architecture     ║
║  Required in: Phase B, Phase C (Data + Application), Phase D                ║
║  Consolidated in: Phase E → Work Packages → Architecture Roadmap            ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  6 GAP CATEGORIES:                                                           ║
║  NEW     = In Target, not Baseline (build/acquire)                          ║
║  RETIRE  = In Baseline, not Target (decommission)                           ║
║  RETAIN  = In both, meets requirements (no change)                          ║
║  REPLACE = In Baseline; Target requires DIFFERENT technology (same function)║
║  MIGRATE = In Baseline; same component adapted to meet Target requirements  ║
║  ENHANCE = In Baseline; additional capabilities needed on same component    ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ADD (Architecture Definition Document):                                     ║
║  PRIMARY deliverable of Phases B, C, D                                      ║
║  = Architecture DESCRIPTION (NOT a project plan)                            ║
║  = Baseline + Target for ALL FOUR domains                                   ║
║  = LIVING document — updated Phase A through Phase H                        ║
║                                                                              ║
║  ADD Structure: Scope → Business → Data → Application → Technology          ║
║               → Requirements → Decisions → Views → Gap Matrices             ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  EXAM TRAPS:                                                                 ║
║  ✗ Gap Analysis done once in Phase E → WRONG (B, C, D each do it)          ║
║  ✗ ADD = Project Plan → WRONG (ADD = architecture description)              ║
║  ✗ RETIRE = REPLACE → WRONG (Retire = remove; Replace = swap technology)   ║
║  ✗ Gap Analysis → Architecture Roadmap (direct) → WRONG (Phase E creates   ║
║    Work Packages from gaps; Work Packages → Roadmap)                        ║
║  ✗ ADD is static (created once) → WRONG (living document through Phase H)  ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

---

> **Official TOGAF Reference:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap08.html
> **TOGAF Architecture Content Framework:** https://pubs.opengroup.org/togaf-standard/arch-content/
> **TOGAF Standard Overview:** https://www.opengroup.org/togaf
> **ADM Practitioners Guide:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/
> *TOGAF® is a registered trademark of The Open Group.*

---

## 15. Key Terms — Definition vs What It Is NOT

> **Accuracy flag — gap categories.** The TOGAF Standard's gap analysis technique is a **matrix**: baseline building blocks down the rows, target building blocks across the columns, plus a **"New" row** and an **"Eliminated" column**. Gaps are what lands in those two — items to be **developed (new)** and items to be **removed (eliminated)**; matching cells are marked "Included". Richer category sets (retain / replace / enhance / migrate, "REAP", and similar) are **useful training elaborations, not Open Group terminology**. For Foundation, answer with the matrix mechanics above.

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Gap Analysis** | The technique for validating an architecture by identifying the difference between the Baseline and Target Architectures — what must be **added** and what must be **removed** | NOT a problem list, and NOT performed in Phase E — Phase E *consolidates* what B/C/D found |
| **Gap Matrix** | The grid with baseline building blocks as rows, target as columns, a "New" row, and an "Eliminated" column | NOT a risk matrix and NOT a RACI |
| **"New" row** | Target building blocks with no baseline equivalent — capability that must be **created** | NOT automatically a project — gaps become work packages only in Phase E |
| **"Eliminated" column** | Baseline building blocks absent from the target — capability to be **retired or replaced** | NOT necessarily decommissioning; it may be absorbed elsewhere |
| **Architecture Definition Document (ADD)** | The deliverable containing the core architectural artifacts and describing Baseline and Target Architectures across all domains | NOT the Architecture Requirements Specification — the ADD *describes*, the Specification *constrains* |
| **ADD lifecycle** | Started in Phase A (outline), built through **Phases B, C, D**, and **complete at the end of Phase D** | NOT produced in one phase, and NOT finalised in Phase E |
| **Baseline Architecture** | The existing architecture at the start of the cycle | NOT necessarily documented — it may need discovery before comparison is possible |
| **Target Architecture** | The intended future-state architecture | NOT the same as a Transition Architecture, which is an intermediate agreed state |

---

## 16. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Gap Analysis and the ADD |
|--------|-------------------------------------------|
| **ADM** | Gap analysis is performed in **Phases B, C, and D**; the ADD is built across the same phases and completed at the end of D |
| **Architecture Content Framework** | The ADD is a core deliverable; the gap matrix is an artifact within it |
| **Content Metamodel** | Gaps are expressed against metamodel entities and the building blocks that realise them |
| **Enterprise Continuum** | Reusable assets are checked before declaring a "new" gap — the gap may already be filled by an existing asset |
| **Architecture Repository** | Baseline models come from the Architecture Landscape; the completed ADD is stored back |
| **Architecture Governance** | The ADD is a formal approval object; unresolved gaps must be visible to the board, not quietly dropped |
| **Capability-Based Planning** | Gaps are grouped into capability increments in Phase E, forming the basis of the roadmap |

---

## 17. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Which phases perform gap analysis; what the ADD contains and when it completes | How to handle gaps that cannot all be closed, or a missing baseline |
| **Typical stem** | "In which phases is gap analysis performed?" | "There is no documented baseline for the application estate and the deadline is fixed. What should the architect do?" |
| **Correct-answer signal** | **B, C, and D** — Phase E consolidates | Establish **enough** baseline to make the gap meaningful — scoped discovery, not full documentation, and not skipping it |
| **Distractor style** | Answering "Phase E" for where gap analysis happens | Options that skip the baseline entirely, or that demand exhaustive documentation regardless of time |

**Flag:** "Which phase does gap analysis?" is a Foundation staple with **B/C/D** as the answer and **E** as the designed trap. Practitioner instead tests **proportionate baselining** — enough baseline to identify real gaps, no more.

---

## 18. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Which phases perform gap analysis | **B, C, D** — Phase E only **consolidates** |
| Gap analysis vs impact assessment | Gap = **baseline vs target distance**; impact = **effect of a change** |
| ADD vs Architecture Requirements Specification | ADD **describes the architecture**; the Specification **states what it must meet** |
| When the ADD is complete | End of **Phase D** |
| Gap matrix direction | Baseline = **rows**; Target = **columns**; plus "New" row and "Eliminated" column |
| Gap vs work package | A gap is a **finding**; a work package is a **grouped response** (Phase E) |
| No baseline available | Do **scoped discovery** — never skip the baseline, never gold-plate it |
| Target vs Transition Architecture | Target = **the end state**; Transition = **an agreed intermediate state** |

---

## 19. 30-Second Memory Aid

**Gap matrix in one line — "Rows are what you have, columns are what you want; the leftovers are the gaps."**

**Phase rule — "Find in B, C, D. Fix the plan in E."**

```
+======================================================================+
| GAP ANALYSIS AND THE ADD - ONE BOX                                   |
+======================================================================+
| GAP MATRIX:                                                          |
|                    TARGET ->                                         |
|                 | BB-1 | BB-2 | BB-3 | ELIMINATED                    |
|   BASELINE  BB-A | incl |      |      |    X        <- to be REMOVED |
|      |      BB-B |      | incl |      |                              |
|      v      BB-C |      |      |      |    X        <- to be REMOVED |
|             NEW  |      |      |  X   |             <- to be BUILT   |
|                                                                      |
|   GAPS = the "NEW" row + the "ELIMINATED" column                     |
+======================================================================+
| PERFORMED IN : PHASE B (business), C (data+apps), D (technology)     |
| CONSOLIDATED : PHASE E  -> grouped into WORK PACKAGES                |
| ADD          : outlined in A, built in B/C/D, COMPLETE END OF D      |
+======================================================================+
| x Gap analysis is NOT performed in Phase E                           |
| x ADD (describes) != Requirements Specification (constrains)         |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm-techniques/
