# 16 — Requirements Management

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Source: https://pubs.opengroup.org/togaf-standard/adm/chap16.html
> Merged from: `15_Requirements_Management.md` + `Session_12_Requirements_Management.md`

---

## 1. Definition

**Requirements Management is NOT a sequential phase.** It is a **continuous process at the hub (centre) of the ADM wheel** that operates throughout all phases simultaneously. It stores, manages, prioritises, and monitors all architecture requirements raised by ADM phases — and ensures that requirements identified in one phase are properly addressed by subsequent phases.

**TOGAF 10 Definition:** The purpose of Requirements Management is to ensure that the Requirements Management process is sustained and managed from the initiation through to the completion of the ADM cycle, and that any changes to the requirements are handled through appropriate governance processes.

Key characteristics:
- **Not sequential** — runs in parallel with every ADM phase
- **Central hub** — sits at the centre of the ADM wheel diagram, connecting to all phases
- **Bidirectional** — each phase FEEDS requirements into Requirements Management AND DRAWS requirements from it
- **Living process** — requirements are continuously refined, reprioritised, added, and retired
- **Phase-agnostic** — requirements raised in Phase B (Business) may be resolved in Phase D (Technology) or Phase E (Opportunities and Solutions)

**Critical exam point:** Requirements Management is a **process**, not a phase. It does not have a defined start and end point within a single ADM cycle.

---

## 2. Position in the ADM

```
                    ┌─────────────────────┐
                    │  PRELIMINARY PHASE  │
                    └──────────┬──────────┘
                               │
              ┌────────────────▼───────────────────┐
              │           PHASE A                  │
              │      Architecture Vision           │
              └────────────────┬───────────────────┘
         ┌────┴────┐           │           ┌────┴────┐
         │ PHASE H │           │           │ PHASE B │
         │ Change  │◄──────────┤           │Business │
         │ Mgmt    │           │           │Arch     │
         └────┬────┘           │           └────┬────┘
              │        ┌───────▼───────┐         │
         ┌────┴────┐   │REQUIREMENTS  │   ┌────┴────┐
         │ PHASE G │   │ MANAGEMENT   │   │ PHASE C │
         │ Impl    │◄──│(CENTRAL HUB) │──►│IS/Data/ │
         │ Gov     │   │              │   │App Arch │
         └────┬────┘   └───────┬───────┘  └────┬────┘
              │                │               │
         ┌────┴────┐           │          ┌────┴────┐
         │ PHASE F │           │          │ PHASE D │
         │ Migration│          │          │Technology│
         │ Planning │◄─────────┤          │ Arch    │
         └────┬────┘           │          └────┬────┘
              │                │               │
         ┌────┴────┐           │          ┌────┴────┐
         │ PHASE E │◄──────────┘          │         │
         │ Opps &  │                      │         │
         │Solutions│                      │         │
         └─────────┘                      └─────────┘

  Every phase: RAISES requirements → Requirements Management
  Every phase: RECEIVES requirements ← Requirements Management
```

---

## 3. Core Concepts

| Concept | Description | Exam Significance |
|---------|-------------|-------------------|
| **Requirements Management Process** | Continuous central process; hub of ADM wheel | Not a phase; runs continuously |
| **Architecture Requirements Specification** | Formal document listing all quantified requirements per phase | Primary deliverable of Requirements Management in each phase |
| **Requirements Repository** | Part of Architecture Repository; stores all requirements with status, priority, source, phase raised | Maintained throughout ADM lifecycle |
| **Requirement** | A statement of need; what the architecture must achieve or enable | Must be testable, measurable, and traceable |
| **Functional Requirement** | Describes WHAT the system must do (capabilities, behaviours) | Business-facing; raised in Phases A/B |
| **Non-Functional Requirement (NFR)** | Describes HOW WELL (performance, security, availability, scalability) | Often cross-phase; technology-facing |
| **Constraint** | A restriction or boundary within which the architecture must operate | External (legal, budget, time) or internal (policy, standards) |
| **Assumption** | A condition taken as true for planning purposes; must be documented and validated | Risk if wrong; drives need for transition architectures |
| **Requirements Traceability** | Links requirements from business need through to implementing solution | Ensures nothing is lost; supports impact analysis |
| **Requirements Prioritisation** | MoSCoW, ranking, or business value scoring to order requirements | Informs Phase E work package prioritisation |
| **Architecture Requirements Catalogue** | Part of Architecture Repository; catalogue of all requirements across phases | Referenced by all phases |
| **Gap = Unmet Requirement** | A gap in Gap Analysis is, fundamentally, a requirement not addressed by baseline architecture | Connects Gap Analysis directly to Requirements Management |

---

## 4. Requirement Types in Detail

### 4.1 Functional Requirements
What the architecture must **do** — capabilities, processes, workflows, integrations.

**Examples:**
- "The system must process 10,000 concurrent customer transactions"
- "The payment platform must support BACS, CHAPS, and Faster Payments"
- "The API must provide a real-time stock pricing feed with latency < 500ms"

**Raised in:** Phase A (high-level business requirements), Phase B (detailed business capabilities), Phase C (application/data capabilities)

### 4.2 Non-Functional Requirements (NFRs)
How well the architecture must perform — quality attributes.

| NFR Category | Example Metrics | Phase Typically Resolved |
|--------------|-----------------|--------------------------|
| **Performance** | Response time < 200ms; throughput > 10k TPS | Phase D (Technology) |
| **Availability** | 99.99% uptime; RTO < 1hr; RPO < 15min | Phase D (Technology) |
| **Security** | MFA required; data encrypted at rest (AES-256) | Phase C (Data), Phase D |
| **Scalability** | Must auto-scale to 10x peak load | Phase D (Technology) |
| **Maintainability** | MTTR < 4 hours; automated deployment pipeline | Phase E/F |
| **Regulatory Compliance** | GDPR Article 17 (right to erasure); PCI-DSS Level 1 | Phase C (Data) |
| **Interoperability** | RESTful APIs; HL7 FHIR for healthcare | Phase C (Application) |

### 4.3 Constraints
Boundaries within which architecture solutions must be designed.

**Types:**
- **Business constraints:** Budget cap (£5M), delivery timeline (12 months), go-live date
- **Regulatory/legal constraints:** Data residency (UK only), GDPR, financial conduct rules
- **Technical constraints:** Existing technology stack (cannot replace SAP until 2027), legacy systems
- **Organisational constraints:** Headcount freeze, procurement rules, sourcing restrictions

**Critical point:** Constraints are NOT requirements to be eliminated — they are the bounded solution space within which the architecture must operate.

### 4.4 Assumptions
Conditions accepted as true without confirmed evidence.

**Examples:**
- "The migration budget will be approved by Q2"
- "The legacy mainframe can be retired within 18 months"
- "The vendor will deliver the new platform by agreed milestone dates"

**Risk:** If assumptions prove wrong, requirements and architectures must be revised. This is why assumptions MUST be explicitly documented and reviewed regularly.

---

## 5. How Each ADM Phase Interacts with Requirements Management

| ADM Phase | Requirements RAISED | Requirements RESOLVED | Key Outputs |
|-----------|--------------------|-----------------------|-------------|
| **Preliminary** | Organisational governance requirements; architecture principles | N/A | Architecture Principles inform requirement evaluation criteria |
| **Phase A — Vision** | High-level business requirements; Stakeholder concerns; Architecture Vision statement | Vision-level; sponsor sign-off | Statement of Architecture Work; Architecture Vision |
| **Phase B — Business** | Detailed business capability requirements; process requirements; information flows | Business-level requirements vs baseline | Business Architecture Requirements Specification |
| **Phase C (Data)** | Data requirements; data quality; master data; regulatory data constraints | Data architecture gaps | Data Architecture Requirements Specification |
| **Phase C (App)** | Application capability requirements; integration patterns | Application architecture gaps | Application Architecture Requirements Specification |
| **Phase D — Technology** | Infrastructure; performance; security; NFRs | Technology gaps | Technology Architecture Requirements Specification |
| **Phase E — Opps & Solutions** | Implementation constraints; transition requirements; Quick Win criteria | Work package scoping; Transition Architecture requirements | Architecture Roadmap; work packages |
| **Phase F — Migration** | Resource, cost, timeline constraints; programme requirements | Delivery sequencing | Implementation and Migration Plan |
| **Phase G — Impl Gov** | Conformance requirements; contract requirements | Compliance ratings; Dispensation approvals | Architecture Contracts; compliance reviews |
| **Phase H — Change Mgmt** | Change driver requirements (new business, technology, regulatory) | Change classification; new ADM sub-cycle | Updated Architecture; change requests |

---

## 6. Requirements Management Process Steps

```
STEP 1: IDENTIFY
┌─────────────────────────────────────────────────┐
│ Each phase identifies requirements from:         │
│  Stakeholder concerns and interviews             │
│  Business strategy and plans                     │
│  Existing documentation and systems              │
│  Regulatory and legal sources                    │
│  Technology roadmaps and standards               │
└─────────────────────┬───────────────────────────┘
                      │
STEP 2: DOCUMENT & CATEGORISE
┌─────────────────────▼───────────────────────────┐
│  Assign unique identifier (REQ-xxxx)             │
│  Categorise: Functional / NFR / Constraint /     │
│  Assumption                                      │
│  Record: Source, Priority, Status, Phase raised  │
│  Store in Requirements Repository                │
└─────────────────────┬───────────────────────────┘
                      │
STEP 3: PRIORITISE
┌─────────────────────▼───────────────────────────┐
│  Apply MoSCoW (Must/Should/Could/Won't)          │
│  Business value scoring                          │
│  Regulatory/compliance weighting                 │
│  Alignment to strategic objectives               │
└─────────────────────┬───────────────────────────┘
                      │
STEP 4: MONITOR & MANAGE CHANGES
┌─────────────────────▼───────────────────────────┐
│  Track status: Proposed → Agreed → Implemented   │
│  Manage changes through governance               │
│  Impact assess: What changes if REQ-xxxx         │
│  changes?                                        │
│  Raise Architecture Change Requests as needed    │
└─────────────────────┬───────────────────────────┘
                      │
STEP 5: TRACE & VERIFY
┌─────────────────────▼───────────────────────────┐
│  Trace requirement through: Business need →      │
│  Architecture Component → Delivered Solution     │
│  Verify: Is the requirement satisfied?           │
│  Close requirement when confirmed delivered      │
└─────────────────────────────────────────────────┘
```

---

## 7. Architecture Requirements Specification

The **Architecture Requirements Specification** is the formal deliverable produced by Requirements Management during each phase. It lists the set of quantified requirements that architecture must meet.

**Contents of an Architecture Requirements Specification:**

| Section | Content |
|---------|---------|
| **Introduction** | Scope, purpose, phase, version |
| **Functional Requirements** | Capabilities the architecture must provide |
| **Non-Functional Requirements** | Performance, availability, security, scalability metrics |
| **Constraints** | Business, regulatory, technical boundaries |
| **Assumptions** | Conditions assumed true; risk if violated |
| **Gap Analysis Summary** | Requirements not met by baseline architecture |
| **Prioritisation** | MoSCoW classification; priority scores |
| **Traceability Matrix** | Links each requirement to business objective and implementing solution |
| **Status** | Proposed / Agreed / Implemented / Retired |

---

## 8. Requirements Traceability

Requirements traceability ensures that every requirement can be traced from its origin through to delivery — and vice versa, that every architectural or implementation decision can be traced back to a requirement.

**Traceability Matrix (example):**

| Req ID | Business Objective | Architecture Component | Implementing Project | Status |
|--------|-------------------|-----------------------|---------------------|--------|
| REQ-001 | Reduce fraud losses by 30% | Fraud Detection Engine (ML) | Project FD-001 | Implemented |
| REQ-002 | GDPR right to erasure within 72hrs | Data Lifecycle Management Service | Project DLM-002 | In Progress |
| REQ-003 | 99.99% payment platform availability | Active-Active Data Centres | Project DC-003 | Agreed |
| REQ-004 | Decommission legacy COBOL by 2026 | Core Banking Modernisation | Project CBM-001 | Proposed |

**Forward traceability:** Business need → Architecture → Solution → Test
**Backward traceability:** Solution → Architecture → Business need (impact analysis)

---

## 9. Requirements vs. Architecture Principles

This is a **frequently confused concept** in TOGAF exams.

| Dimension | Requirements | Architecture Principles |
|-----------|-------------|------------------------|
| **Nature** | What the architecture must DO or achieve | RULES governing HOW architecture decisions are made |
| **Source** | Stakeholders, business strategy, regulation | Architecture Board; senior leadership; organisation values |
| **Scope** | Specific to a project/cycle | Long-lived; apply across ALL architecture projects |
| **Examples** | "Response time < 200ms"; "MFA mandatory" | "Cloud-first"; "Data as a strategic asset"; "Open standards preferred" |
| **Stored in** | Requirements Repository | Architecture Principles Catalogue (in Architecture Repository) |
| **Governance** | Managed through Requirements Management | Governed by Architecture Board; reviewed periodically |
| **Change process** | Through ADM phase governance | Formal Architecture Principle Amendment process |

**Key rule:** Architecture Principles constrain HOW requirements may be addressed. A requirement that violates an Architecture Principle must be escalated for governance decision — NOT silently violated.

---

## 10. Requirements Management and Gap Analysis

Gap Analysis in each ADM phase (B, C-Data, C-App, D) is fundamentally a **requirements completeness check**:

```
GAP = TARGET REQUIREMENT - BASELINE CAPABILITY

For each requirement:
  Is there a baseline component that satisfies it?
    YES, fully  → No Gap; retain baseline component
    YES, partly → Gap; enhancement required
    NO          → Gap; new component required
  Is there a baseline component with no target requirement?
    YES         → Eliminate or decommission
```

**Gap resolution options:**
- Develop new capability (build)
- Procure solution (buy)
- Adopt SaaS/cloud service (subscribe)
- Retire/replace baseline component
- Accept gap with documented risk (deferral)

---

## 11. Real-World Examples Across Industries

### 11.1 Global Bank — Digital Transformation (Financial Services)

**Context:** Large UK retail bank migrating from legacy branch-centric model to digital-first banking.

| REQ ID | Phase Raised | Type | Requirement | Priority |
|--------|-------------|------|-------------|----------|
| REQ-001 | Phase A | Functional | Mobile banking app must support 5M concurrent users | Must |
| REQ-002 | Phase B | Functional | Real-time payments via Faster Payments within 10 seconds | Must |
| REQ-003 | Phase C-Data | NFR/Regulatory | Customer data must reside in UK data centres (GDPR + FCA) | Must |
| REQ-004 | Phase C-App | Functional | Open Banking APIs compliant with PSD2/PSD3 | Must |
| REQ-005 | Phase D | NFR | Platform availability 99.99% (52 min downtime/year) | Must |
| REQ-006 | Phase D | Constraint | Legacy COBOL system cannot be decommissioned before 2026 | Constraint |
| REQ-007 | Phase H | New | GenAI fraud detection with explainability (FCA Senior Managers) | Must (new) |

**Requirements Management outcome:** REQ-007 raised in Phase H triggered a targeted ADM sub-cycle through Phases B→C→D with requirements tracing back to REQ-001 and REQ-002.

---

### 11.2 NHS Integrated Care System (Healthcare)

**Context:** NHS ICS consolidating 12 disparate clinical systems into integrated digital health record platform.

| REQ ID | Type | Requirement | Complexity |
|--------|------|-------------|------------|
| REQ-H001 | Functional | Clinical data must interoperate using HL7 FHIR R4 | High — 12 legacy systems use proprietary formats |
| REQ-H002 | NFR/Regulatory | Patient identifiable data must not leave NHS England boundary | Data residency; technical constraint |
| REQ-H003 | NFR | System must support clinical workflow without added latency (< 3s) | Performance; 24x7 clinical environment |
| REQ-H004 | Functional | GPs must access patient records across all 12 boroughs via single login | Federated identity management; IAM |
| REQ-H005 | Constraint | NHS England Digital standards must be met (DCB0129, DCB0160) | Clinical safety regulatory constraint |
| REQ-H006 | Assumption | All 12 Trusts will migrate to single NHS login within 18 months | High risk assumption; validated in Phase F |

---

### 11.3 National Retailer — Omnichannel Commerce (Retail)

**Context:** Major UK retailer building unified omnichannel platform (stores, online, mobile, click-and-collect).

| Phase | Requirements Raised | Business Driver |
|-------|--------------------|-----------------| 
| Phase A | Unified 360 degree customer view across all channels | Customer experience; competitive pressure |
| Phase B | Real-time inventory visibility; 2-hour click-and-collect SLA | Operations; fulfillment |
| Phase C-Data | Single Customer Record (MDM); product catalogue harmonisation | Data quality; one truth |
| Phase C-App | Unified commerce platform evaluation (Salesforce Commerce Cloud) | Application rationalisation |
| Phase D | CDN for < 200ms global page load; microservices for independent scaling | Performance NFRs |
| Phase H | Sustainability reporting requirement (Scope 3 emissions tracking) | New regulatory driver (CSRD) |

**Requirements conflict resolved:** REQ-R003 (centralised Single Customer Record) conflicted with REQ-R010 (store-level data ownership preference). Escalated to Architecture Board — decision: centralised MDM with delegated read access to store systems.

---

### 11.4 UK Government — Benefits Modernisation (Public Sector)

**Context:** DWP transforming legacy benefits systems to digital Universal Credit platform.

| Requirement Type | Examples | Government Source |
|-----------------|----------|-------------------|
| **Policy requirements** | All citizens must be able to apply online without digital exclusion | DWP Policy; Digital Inclusion Strategy |
| **Technology Standard** | Services must meet GDS Service Standard (18 criteria) | CDDO/GDS mandate |
| **Security** | Cloud services must meet NCSC Cloud Security Principles | NCSC; Cabinet Office |
| **Accessibility** | WCAG 2.2 AA compliance mandatory | Government Accessibility Regulations 2018 |
| **Interoperability** | API-first; Government API standards (OpenAPI 3.0) | CDDO API Technical and Data Standards |
| **Performance** | Gov.uk pages must load in < 2 seconds on 3G | GDS Performance Budget |

---

## 12. Common Mistakes and Examiner Traps

| Mistake | Correct Understanding | Why It Matters |
|---------|----------------------|----------------|
| Treating Requirements Management as a sequential phase | It is a **continuous process at the hub** of ADM, operating in parallel with all phases | Most common Foundation exam error |
| Confusing requirements with Architecture Principles | Requirements = what must be done; Principles = rules for HOW decisions are made | Principles constrain how requirements may be addressed |
| Believing requirements only come from Phase A | Every phase raises requirements; Phase H regularly raises NEW requirements | Requirements lifecycle spans the entire ADM |
| Thinking requirements are static once agreed | Requirements are **living** — they evolve, are reprioritised, and retired through governance | Change is normal; governance manages it |
| Ignoring assumptions as "not real requirements" | Assumptions are explicitly managed; if wrong, they trigger requirement changes | Key risk management responsibility |
| Treating a Gap as just a technical problem | A gap is an **unmet requirement** — needs a resolution decision: build/buy/defer/accept | Gap Analysis IS Requirements Management in action |
| Confusing Architecture Requirements Specification with BRD | ARS is an architecture artefact — quantified, testable; BRD is pre-architecture business document | Architecture adds measurable specificity |
| Believing Requirements Management is TOGAF-proprietary | TOGAF is method-neutral — compatible with VOLERE, MoSCoW, EARS, IEEE 830, agile user stories | Integrates with existing enterprise practice |

---

## 13. Frequently Confused Concepts

| Concept Pair | Distinction | Memory Aid |
|--------------|-------------|------------|
| **Requirements Management vs Phase A** | Phase A raises first requirements; RM stores and manages them throughout ALL phases | Phase A = first customer; RM = post office |
| **Requirement vs Constraint** | Requirement = what must be achieved (can be engineered); Constraint = boundary that cannot be exceeded | Requirements are engineered; constraints are accepted |
| **Assumption vs Risk** | Assumption = treated as true; Risk = consequence if assumption is wrong | Every assumption has a corresponding risk |
| **Architecture Requirements Specification vs Statement of Architecture Work** | ARS = detailed quantified requirements; SoAW = scope, timeline, resources for the project | ARS = WHAT is needed; SoAW = WHO/WHEN/HOW much |
| **Requirements Traceability vs Gap Analysis** | Traceability = linking requirement through to implementation; Gap = identifying requirements NOT met by baseline | Traceability = forward path; Gap = missing path |
| **Functional vs Non-Functional Requirement** | Functional = what system does (capability); NFR = how well it does it (quality attribute) | Functional = verbs; NFR = adverbs (how fast, how secure) |

---

## 14. Integration with TOGAF Tools and Methods

### 14.1 Requirements Management and Architecture Repository

Requirements are stored in the **Architecture Repository** under:
- **Architecture Requirements Catalogue** — all requirements with status and priority
- **Architecture Principles Catalogue** — principles that constrain requirement solutions
- **Gap Analysis Results** — requirements not met by baseline architecture

### 14.2 Requirements Management and VOLERE

**VOLERE** (Robertson and Robertson) is a widely used requirements specification template compatible with TOGAF Requirements Management. It provides:
- Requirement "atomic fit criterion" — the measurable acceptance test
- Stakeholder classification and concern mapping
- Fit criterion templates for NFRs

TOGAF does not prescribe a requirements methodology — VOLERE, EARS (Easy Approach to Requirements Syntax), or IEEE 830 can all be used.

### 14.3 Requirements Management in Agile Environments

In agile-aligned ADM cycles:
- Requirements may be expressed as **User Stories** (As a [user], I want [capability], so that [business outcome])
- **Acceptance Criteria** in user stories serve as the measurable fit criterion
- **Epics** in SAFe map to higher-level business requirements
- **Architecture Runway** (SAFe) reflects requirements that must be architecturally enabled before feature teams can deliver
- Requirements Management maintains the architectural requirements that transcend sprint-level delivery

### 14.4 Requirements Prioritisation Techniques

| Technique | Description | TOGAF Context |
|-----------|-------------|---------------|
| **MoSCoW** | Must/Should/Could/Won't | Used in Phase E work package prioritisation |
| **Business Value Scoring** | Rate 1–5 on strategic alignment, financial benefit, risk reduction | Informs Architecture Roadmap sequencing |
| **Kano Model** | Threshold/Performance/Excitement attributes | Customer experience requirements |
| **Priority Matrix** | Impact vs. Effort/Risk quadrant | Quick Wins identification (Phase E) |
| **Weighted Scoring** | Multiple criteria with weights; requirements ranked by total score | Complex multi-stakeholder environments |

---

## 15. Foundation Exam Questions (10 Questions)

**Question 1**
In TOGAF, Requirements Management is best described as:

A) A sequential phase between Phase A and Phase B in the ADM cycle
B) A continuous process at the centre of the ADM wheel that operates throughout all phases
C) A process that runs only during Phase B and Phase C to capture business and IS requirements
D) An optional process used only when significant business change is involved

**Answer: B**
Requirements Management is the continuous central process of the ADM, operating throughout ALL phases simultaneously. It is not a sequential phase and does not have a defined start/end point. Option A is wrong — it is not between Phase A and Phase B. Option C is wrong — it operates across ALL phases. Option D is wrong — it is always active, never optional.

---

**Question 2**
Which of the following is NOT a type of requirement managed by TOGAF Requirements Management?

A) Functional requirements
B) Non-functional requirements
C) Architecture Principles
D) Constraints

**Answer: C**
Architecture Principles are NOT requirements — they are long-lived rules governing HOW architecture decisions are made. They are stored in the Architecture Principles Catalogue, not the Requirements Repository. Functional requirements (A), non-functional requirements (B), and constraints (D) are all managed by Requirements Management.

---

**Question 3**
A project team discovers mid-implementation that a business requirement has changed due to new regulatory legislation. What is the CORRECT TOGAF response?

A) Ignore the change and deliver to the original approved requirements
B) Update the requirements informally and continue delivery
C) Raise the change through the Requirements Management process and assess impact via Architecture Change Request
D) Pause the project and restart the ADM from Phase A

**Answer: C**
Changes to requirements during implementation MUST go through the Requirements Management governance process. An Architecture Change Request (ACR) is raised, the impact is assessed, and the appropriate response is determined. Option A is wrong — regulatory changes cannot be ignored. Option B is wrong — informal changes bypass governance. Option D is wrong — a full restart applies only to re-architecting changes.

---

**Question 4**
Where are architecture requirements stored within the TOGAF Architecture Repository?

A) Architecture Metamodel
B) Architecture Requirements Catalogue
C) Standards Information Base
D) Governance Log

**Answer: B**
The Architecture Requirements Catalogue, part of the Architecture Repository, is where requirements are stored with status, priority, source, and phase raised. The Architecture Metamodel (A) defines how concepts are organised. The Standards Information Base (C) stores standards. The Governance Log (D) records governance decisions.

---

**Question 5**
A requirement states: "All financial data must remain within UK data centres." This is an example of which type of requirement?

A) Functional requirement
B) Non-functional requirement
C) Constraint
D) Assumption

**Answer: C**
This is a constraint — a regulatory/legal boundary (GDPR + FCA rules) within which the architecture must operate. It cannot be engineered away; it is a given boundary. It is not functional (A) because it does not describe a capability. It is not an NFR (B) because it does not describe quality attributes. It is not an assumption (D) because it is a confirmed regulatory requirement, not an unverified condition.

---

**Question 6**
Requirements traceability in TOGAF serves which primary purpose?

A) To document who raised each requirement and when
B) To link requirements from business need through architecture to implementing solution, enabling impact analysis
C) To calculate the total number of requirements in each ADM phase
D) To classify requirements as functional or non-functional

**Answer: B**
Traceability's primary purpose is to establish a chain from business need to architecture component to implementing solution, enabling impact analysis when requirements change. Option A is partially true but not the primary purpose. Options C and D describe incidental activities, not the purpose.

---

**Question 7**
An Architecture Principle states "Cloud-First". A stakeholder raises a requirement that all systems must be hosted on-premises. What should the Architect do?

A) Implement the on-premises requirement as the stakeholder takes priority over principles
B) Reject the requirement without discussion as it violates Architecture Principles
C) Escalate the conflict to the Architecture Board for a governance decision
D) Raise the on-premises requirement as an assumption

**Answer: C**
When a requirement conflicts with an Architecture Principle, the conflict must be escalated to the Architecture Board for a governance decision. The Board may decide to grant an exception to the principle, update the principle, or reject the requirement with rationale. Option A is wrong — principles have architectural authority. Option B is wrong — rejection requires governance, not unilateral action. Option D is wrong — it is a genuine requirement, not an assumption.

---

**Question 8**
In TOGAF, a "gap" identified during Gap Analysis is fundamentally:

A) A technical deficiency in the baseline infrastructure
B) An architectural component that needs to be decommissioned
C) A requirement that is not met by the baseline architecture
D) A missing governance process

**Answer: C**
A gap IS an unmet requirement — the baseline architecture does not satisfy a requirement that the target architecture must meet. This directly connects Gap Analysis to Requirements Management. Option A is too narrow. Option B describes one type of gap resolution. Option D is a specific type of gap, not the general definition.

---

**Question 9**
Which document formally records the quantified architecture requirements that must be met in a given ADM phase?

A) Architecture Definition Document
B) Statement of Architecture Work
C) Architecture Requirements Specification
D) Architecture Vision

**Answer: C**
The Architecture Requirements Specification is the formal deliverable produced by Requirements Management that lists all quantified requirements for a specific phase. The ADD (A) describes the architecture itself. The SoAW (B) describes scope, schedule, and resources. The Architecture Vision (D) describes the high-level target state.

---

**Question 10**
An assumption documented in Phase E ("The legacy mainframe can be decommissioned within 18 months") proves to be incorrect. What is the most appropriate TOGAF response?

A) Accept the delay as an implementation risk and proceed unchanged
B) Update the assumption status, assess impact on requirements and Architecture Roadmap, and raise an Architecture Change Request
C) Raise a new Phase A to restart the full ADM cycle
D) Remove the assumption from the Requirements Repository as it is no longer valid

**Answer: B**
When an assumption is invalidated, it must be updated in the Requirements Repository, its impact assessed on all dependent requirements and architecture artefacts, and an ACR raised to manage the change through governance. Option A ignores governance. Option C overreacts — a full restart applies to re-architecting changes. Option D is wrong — the record must be retained for audit and lessons learned.

---

## 16. Practitioner Scenario Questions

---

### Practitioner Scenario 1 — Global Investment Bank: Requirements Management Under Regulatory Change

**Background:**
GlobalInvest Bank has completed Phase D of an ADM cycle to define the architecture for its Markets Trading Platform (MTP). The Architecture Requirements Specification has been approved and includes:

- REQ-001: Trading system must process equity orders within 50 microseconds (latency)
- REQ-002: All trade data must be retained for 7 years (MiFID II)
- REQ-003: FX trading system must support T+2 settlement (current regulation)
- REQ-004: Platform must run on on-premises co-location data centres (regulatory separation requirement)

**Change event:** The Bank receives formal notification that new FX regulations (T+1 Settlement Directive, effective Q3 next year) will change settlement cycles for FX from T+2 to T+1. Additionally, the UK FCA has issued guidance that cloud-hosted trading systems may now be approved with appropriate controls, removing the absolute on-premises requirement.

**Questions:**

**(a)** Using TOGAF Requirements Management, how should the Architect handle the changes to REQ-003 and REQ-004? What steps should be taken? (8 marks)

**(b)** The Project Manager argues that since T+1 is not effective until Q3 next year, the project should complete to the current requirements and the change managed as Phase H post-implementation change. The Architect disagrees. Who is right and why? (6 marks)

**(c)** What type of change does the T+1 Settlement Directive represent, and what ADM response does it require? (4 marks)

---

**Model Answer:**

**(a) Requirements Management Steps (8 marks):**

1. **Update REQ-003 status** in the Requirements Repository from "Agreed" to "Superseded/Changed" — record the new regulatory source, effective date, and impact.

2. **Raise a new requirement** REQ-003a: "FX trading system must support T+1 settlement effective [Q3 date]" — document it in the Architecture Requirements Specification with Must priority and mandatory compliance date.

3. **Impact assess REQ-003a** across ALL architecture domains: Phase B (business process changes — settlement team workflows), Phase C-App (settlement engine, reconciliation applications), Phase C-Data (trade data models, settlement status fields), Phase D (network latency requirements between trading and settlement systems).

4. **Update REQ-004 status** — the FCA guidance removes the absolute on-premises constraint. REQ-004 reclassified from "Constraint" to "Guidance with options", expanding the solution space. New requirement REQ-004a: "Cloud-hosted trading systems permissible if FCA cloud controls framework satisfied."

5. **Raise Architecture Change Requests (ACRs)** for both changes — documenting impact, affected architecture components, options analysis, recommended action.

6. **Submit ACRs to Architecture Board** for review and authorisation of appropriate ADM response.

7. **Update the Architecture Requirements Specification** with approved changes and distribute to all phase owners.

**(b) Project Manager vs. Architect — who is right? (6 marks):**

**The Architect is correct.** When a significant regulatory requirement is known, the Architecture Requirements Specification must be updated NOW — not deferred.

- **Architecture lead time:** T+1 changes affect settlement engine architecture, data models, application integrations, and business processes — requiring significant design and build time before Q3.
- **Cost of late change:** Building to T+2 then modifying post-go-live multiplies rework cost by 10–100x versus addressing it now in the current ADM cycle.
- **Architecture Contract:** The delivery team is bound to the approved ARS. If the ARS still states T+2, they will deliver T+2 in good faith — creating a compliance gap.
- **TOGAF principle:** Phase H is for UNFORESEEN change drivers. A known, mandated, dated regulatory change is NOT unforeseen — it should be incorporated through Requirements Management and ACRs NOW.

**(c) Change type and ADM response (4 marks):**

**Change type:** Regulatory change driver — T+1 Settlement Directive is mandatory with a fixed compliance deadline.

**Change classification:** INCREMENTAL — the FX settlement architecture must be modified, but the fundamental trading platform vision is unchanged. A targeted ADM sub-cycle through Phases B, C, and D is warranted.

**ADM response:** Raise ACR → Architecture Board → Authorise targeted sub-cycle (Phase B process redesign → Phase C-App settlement engine → Phase C-Data data model → Phase D network/infrastructure → Phase E updated Transition Architecture if phased rollout needed). NOT a full re-architecting restart.

---

### Practitioner Scenario 2 — NHS Integrated Care Board: Requirements Conflict and Prioritisation

**Background:**
A large NHS Integrated Care Board (ICB) is undertaking an ADM cycle to design a Shared Care Record (ShCR) platform enabling all 8 NHS Trusts and 120 GP practices in the ICB to share patient records in real-time.

The Requirements Management process has gathered the following requirements:

| REQ ID | Raised By | Requirement | Priority (Proposed) |
|--------|-----------|-------------|---------------------|
| REQ-S001 | ICB CEO | All patient records accessible across all sites within 12 months | Must |
| REQ-S002 | Clinical Safety Officer | System must receive DCB0160 clinical safety approval before go-live | Must |
| REQ-S003 | Radiology Trust Lead | Radiology images (DICOM files, avg 500MB each) must be accessible as part of ShCR | Should |
| REQ-S004 | NHS England | Platform must use HL7 FHIR R4 standard | Must |
| REQ-S005 | ICT Security | All data encrypted in transit and at rest; NHS DSP Toolkit Level 2 mandatory | Must |
| REQ-S006 | GP Federation | GPs must not be required to complete additional identity verification beyond NHS Smartcard | Should |
| REQ-S007 | ICB Finance | Project budget is capped at £8.5M over 3 years | Constraint |
| REQ-S008 | Patient Group | Patients must be able to view their own ShCR record (patient-facing portal) | Could |

**Questions:**

**(a)** REQ-S001 (12-month timeline) and REQ-S002 (clinical safety approval before go-live) are both marked "Must". If the DCB0160 process is estimated to take 14–16 months, what is the TOGAF-compliant approach? (6 marks)

**(b)** REQ-S003 (radiology DICOM images) has been assessed as technically complex, requiring significant additional budget beyond the £8.5M cap (REQ-S007). How should Requirements Management handle this conflict? (8 marks)

**(c)** REQ-S006 (no additional GP identity verification) conflicts with REQ-S005 (NHS DSP Toolkit Level 2 requiring MFA for clinical system access). What is the TOGAF-compliant resolution approach? (4 marks)

---

**Model Answer:**

**(a) REQ-S001 vs REQ-S002 conflict (6 marks):**

Both are Must requirements — a genuine conflict that cannot be resolved by reprioritisation alone.

**TOGAF-compliant approach:**

1. **Document the conflict** formally in the Requirements Repository — both requirements are Must; they cannot both be satisfied simultaneously under current assumptions.

2. **Raise the conflict to the Architecture Board** — Requirements Management does not resolve conflicts unilaterally.

3. **Transition Architecture solution (Phase E):** Design a Transition Architecture:
   - **TA1 (months 1–12):** Deploy ShCR in a limited, clinically supervised pilot environment (2 Trusts, GP Federation read-only) that qualifies for a lower clinical risk classification below the DCB0160 threshold.
   - **TA2 (months 14–16):** Complete DCB0160 for full clinical deployment; then expand to all 8 Trusts and 120 GP practices.
   - REQ-S001 is partially met (platform live in pilot) while REQ-S002 is fully met before full clinical go-live.

4. **Update REQ-S001** with a clarified definition: "ShCR platform in production pilot environment by month 12" rather than "all sites live by month 12."

5. **Document risk:** If DCB0160 takes longer than 16 months, TA2 is delayed — logged in risk register with mitigation (resource the clinical safety team to accelerate assessment).

**(b) REQ-S003 vs REQ-S007 conflict — DICOM imaging vs budget cap (8 marks):**

**Step 1:** REQ-S003 (Should) conflicts with REQ-S007 (Constraint). The Constraint takes precedence by MoSCoW rules.

**Step 2: Options analysis** (documented in Requirements Specification):

| Option | Cost | Impact | Recommendation |
|--------|------|--------|----------------|
| Include DICOM in Phase 1 | +£2.1M (exceeds cap) | On timeline | Not recommended — violates Constraint |
| Defer DICOM to Phase 2 (next ADM cycle) | Within £8.5M | DICOM not available years 1–3 | Recommended as baseline |
| Integrate with existing PACS (read link, not copy) | +£0.4M (within cap with value engineering) | DICOM viewable via link, not embedded | Recommended if affordable |
| Descope DICOM entirely | Within cap | Radiology workflow unchanged | Risk of clinical gap |

**Step 3:** Consult Clinical Safety Officer and Radiology Lead — if DICOM access is clinically essential (patient safety driver), REQ-S003 may need reclassification to Must, which would require either a budget increase (change to Constraint REQ-S007 — requires ICB Finance Director sign-off) or scope reduction elsewhere.

**Step 4:** Architecture Board governance decision — present conflict, options, and stakeholder input. Board decides and records the decision.

**Step 5:** Update Requirements Repository with Board decision; update Architecture Roadmap to reflect Phase 2 DICOM scope if deferred.

**(c) REQ-S006 vs REQ-S005 conflict — GP identity vs MFA (4 marks):**

The NHS Smartcard IS a form of two-factor authentication (physical card + PIN) — it may satisfy the DSP Toolkit MFA requirement.

**Resolution approach:**
1. Refer to DSP Toolkit Level 2 controls — formally assess whether NHS Smartcard + PIN satisfies the MFA criterion.
2. If YES: No conflict; REQ-S006 and REQ-S005 are compatible. Document the assessment and close the conflict.
3. If NO: REQ-S005 (regulatory compliance/Must) takes precedence over REQ-S006 (Should). REQ-S006 is revised: "GPs may be required to complete one additional step (biometric or TOTP) where NHS Smartcard alone does not satisfy DSP Toolkit Level 2 MFA." Document with DSP Toolkit assessor confirmation.

In practice, NHS Login + NHS Smartcard (physical + PIN + role-based access) typically satisfies MFA — the architect should confirm with the DSP Toolkit assessor and document the interpretation.

---

## 17. Revision Sheet — Requirements Management

```
╔══════════════════════════════════════════════════════════════════════════╗
║         REQUIREMENTS MANAGEMENT — TOGAF 10 REVISION SHEET               ║
╠══════════════════════════════════════════════════════════════════════════╣
║ SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap16.html        ║
╠══════════════════════════════════════════════════════════════════════════╣
║ DEFINITION                                                               ║
║  Continuous process at HUB (centre) of ADM wheel                         ║
║  NOT a sequential phase — runs in parallel with ALL phases               ║
║  Bidirectional: each phase RAISES and RECEIVES requirements              ║
╠══════════════════════════════════════════════════════════════════════════╣
║ 4 REQUIREMENT TYPES                                                      ║
║ 1. Functional        — WHAT the system must do (capabilities)            ║
║ 2. Non-Functional    — HOW WELL (performance, security, availability)    ║
║ 3. Constraint        — Boundary that cannot be exceeded (given)          ║
║ 4. Assumption        — Treated as true; risk if wrong                    ║
╠══════════════════════════════════════════════════════════════════════════╣
║ KEY ARTIFACT                                                             ║
║ Architecture Requirements Specification — formal quantified              ║
║ requirements document produced per phase                                 ║
╠══════════════════════════════════════════════════════════════════════════╣
║ REQUIREMENTS vs ARCHITECTURE PRINCIPLES                                  ║
║ Requirements = WHAT must be achieved (project-specific)                  ║
║ Principles   = RULES for HOW decisions are made (long-lived)             ║
║ Principles CONSTRAIN how requirements may be addressed                   ║
╠══════════════════════════════════════════════════════════════════════════╣
║ GAP = UNMET REQUIREMENT                                                  ║
║ Target requirement minus Baseline capability = Gap                       ║
║ Resolution: Build / Buy / Subscribe / Retire / Defer                     ║
╠══════════════════════════════════════════════════════════════════════════╣
║ TRACEABILITY                                                             ║
║ Forward: Business need → Architecture → Solution → Test                  ║
║ Backward: Solution → Architecture → Business need (impact analysis)     ║
╠══════════════════════════════════════════════════════════════════════════╣
║ CHANGE MANAGEMENT                                                        ║
║ Requirements change → Update Repository → Impact assess →                ║
║ Architecture Change Request → Architecture Board → ACR approved          ║
╠══════════════════════════════════════════════════════════════════════════╣
║ CRITICAL EXAM POINTS                                                     ║
║  Requirements Management = PROCESS not a phase                           ║
║  Operates at ALL times through ALL phases                                ║
║  Assumptions must be explicitly documented                               ║
║  Requirements can be CHANGED through governance — not static             ║
║  Requirement conflict → Architecture Board — not unilateral decision     ║
║  Compatible with VOLERE, EARS, IEEE 830, agile user stories              ║
╠══════════════════════════════════════════════════════════════════════════╣
║ COMMON TRAPS                                                             ║
║  "Requirements only come from Phase A/B" — EVERY phase raises them      ║
║  "Architecture Principles are requirements" — they are RULES not reqs   ║
║  "Requirements are fixed once agreed" — they are LIVING; gov manages    ║
║  "Gaps are technical deficiencies" — Gaps = UNMET REQUIREMENTS          ║
╚══════════════════════════════════════════════════════════════════════════╝
```

---

*Last updated: 2025 | TOGAF 10 | Source: https://pubs.opengroup.org/togaf-standard/adm/chap16.html*

---

## 18. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Requirements Management** | The **continuous process** at the centre of the ADM that manages architecture requirements flowing **into and out of** every phase | NOT a phase — it has no position in the sequence, no entry gate, and no completion |
| **Architecture Requirements Specification** | The deliverable giving the quantitative requirements that the architecture must meet, used to govern implementation | NOT the Architecture Definition Document — the ADD describes the **architecture**, the Requirements Specification states what it **must satisfy** |
| **Requirements Repository** | The store holding architecture requirements and their status through the lifecycle | NOT the Architecture Repository, though it may be held within it |
| **Requirements Impact Assessment** | Assessment of how a new or changed requirement affects the existing architecture and which phases must be revisited | NOT gap analysis — impact assessment concerns **change**, gap analysis concerns **baseline vs target** |
| **Architecture Requirement** | A quantitative statement of business need that must be met by the architecture | NOT a solution requirement or a functional spec — architecture requirements constrain the architecture, not the build |
| **Requirement traceability** | The ability to follow a requirement from business driver through architecture to implementation and back | NOT documentation for its own sake — it is what makes governance and impact assessment possible |
| **Business Scenario** *(as a requirements technique)* | The technique used to discover and document business requirements with full business context | NOT a requirements list — it captures actors, process, environment, and desired outcome |
| **Requirements "flow"** | Requirements are **generated by** phases and **fed back into** phases; Requirements Management does not resolve them itself | NOT a decision-making body — resolution happens in the phases and through governance |

---

## 19. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Requirements Management |
|--------|------------------------------------------|
| **ADM** | The **centre of the cycle** — every phase both produces and consumes requirements through this process |
| **Architecture Content Framework** | Produces the Architecture Requirements Specification, one of the core deliverables carried across phases |
| **Content Metamodel** | Requirements are first-class metamodel entities, traceable to drivers, goals, objectives, and the building blocks that satisfy them |
| **Enterprise Continuum** | Requirements determine how far down the Continuum you can reuse — a generic asset is only reusable if it meets the requirement |
| **Architecture Repository** | The Requirements Repository holds requirements and their status; changes are auditable |
| **Architecture Governance** | Requirements are the yardstick for compliance reviews — conformance is measured against the Requirements Specification |
| **Capability-Based Planning** | Requirements are grouped and prioritised by the capability increment they enable |

---

## 20. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | That it is continuous and central, not a phase | What to do with a new requirement arriving mid-cycle |
| **Typical stem** | "What is the main purpose of Requirements Management in the ADM?" | "During Phase D a new regulatory requirement emerges. What should the architect do?" |
| **Correct-answer signal** | Requirements are identified, stored, and **fed into and out of** relevant phases | Perform a **Requirements Impact Assessment**, then re-enter the affected phase(s) — do not absorb it informally |
| **Distractor style** | Calling it a phase, or giving it budget/approval authority | Options that defer the requirement to the next cycle without assessment, or that change the design without traceability |

**Flag:** Foundation tests the **position** of Requirements Management (centre, continuous). Practitioner tests the **procedure** when requirements change: assess impact → identify affected phases → re-enter → update the Requirements Specification → re-approve through governance.

---

## 21. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Requirements Management as a phase | It is the **centre**, continuous — never a numbered or lettered phase |
| Requirements Specification vs ADD | Specification = **what must be met**; ADD = **what the architecture is** |
| Requirements Repository vs Architecture Repository | Requirements Repository holds **requirements**; Architecture Repository holds **all architecture output** |
| Impact assessment vs gap analysis | Impact assessment = effect of a **change**; gap analysis = distance **baseline → target** |
| Who resolves requirements | The **phases** resolve them; Requirements Management **manages the flow** |
| Architecture vs solution requirements | Architecture requirements constrain the **architecture**; solution requirements constrain the **build** |
| New requirement mid-cycle | Always **assess impact first** — never silently absorb or silently defer |
| Traceability | Required both ways: driver → requirement → building block, and back |

---

## 22. 30-Second Memory Aid

**Position — "The hub, not a spoke."** Every phase touches it; it is never one of them.

**Procedure on change — "A-I-R-U": Assess impact · Identify affected phases · Re-enter · Update the specification.**

```
+======================================================================+
| REQUIREMENTS MANAGEMENT - ONE BOX                                    |
+======================================================================+
|                          PRELIM                                      |
|                            |                                         |
|                 H  <---    A    --->  B                              |
|                  \                     \                             |
|             G     \     [ REQUIREMENTS ] \    C                      |
|                    \    [ MANAGEMENT   ]  \                          |
|                 F   ---- (CONTINUOUS) ----   D                       |
|                            E                                         |
+======================================================================+
| IT DOES     : identify, store, manage, trace requirements            |
|               feed them INTO and OUT OF every phase                  |
| IT DOES NOT : resolve them, approve budgets, replace stakeholders    |
+======================================================================+
| KEY DELIVERABLE: Architecture Requirements Specification             |
| KEY TECHNIQUE  : Requirements Impact Assessment                      |
+======================================================================+
| x Never call it a phase   x Impact assessment != gap analysis        |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap13.html
