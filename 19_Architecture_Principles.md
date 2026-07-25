# 19 — Architecture Principles

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Official Source:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap02.html
> **Supporting Reference:** https://www.opengroup.org/togaf · https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Purpose of Architecture Principles

**Architecture Principles** are high-level, enduring, fundamental rules that govern the enterprise's approach to architecture development and decision-making. They are qualitative statements of the values, priorities, and universal constraints that apply across all architecture work throughout the enterprise.

Architecture Principles are NOT:
- Technology decisions or product choices
- Design patterns or coding standards
- Project-specific requirements
- Operational procedures

Architecture Principles ARE:
- Enduring statements valid across multiple years and technology cycles
- Value-based statements reflecting organisational culture and strategic intent
- Conflict-resolution tools when competing priorities arise
- A foundation for evaluating and justifying architecture decisions

> **Official TOGAF Definition:** "A qualitative statement of intent that should be met by the architecture. Has at least a supporting rationale and a measure of importance."

The primary purposes of Architecture Principles:

```
PURPOSE OF ARCHITECTURE PRINCIPLES
====================================

  Strategic Alignment        Governance Foundation
  ─────────────────         ─────────────────────
  Translate enterprise       Provide basis for
  goals into architecture    reviewing and approving
  directives                 architecture decisions

  Conflict Resolution        Consistency Engine
  ─────────────────         ─────────────────
  Resolve competing          Ensure all architects
  stakeholder demands        make coherent, aligned
  with authoritative         decisions across
  reference                  domains and projects
```

---

## 2. Where Architecture Principles Are Defined — The TOGAF ADM Context

Architecture Principles are primarily defined and refined in the **Preliminary Phase** of the ADM cycle, and used throughout all subsequent phases.

```
ADM PHASES AND PRINCIPLES INTERACTION
========================================

  ┌──────────────────────────────────────────────────────────────┐
  │  PRELIMINARY PHASE                                           │
  │  • Define Architecture Principles                            │
  │  • Establish Architecture Governance Framework               │
  │  • Principles stored in Architecture Repository              │
  └──────────────────────────┬───────────────────────────────────┘
                              │ Principles flow into all phases
                              ▼
  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐
  │Phase A  │  │Phase B  │  │Phase C  │  │Phase D  │  │Phase E-H│
  │ Vision  │  │Business │  │Data/App │  │Technology│  │Deploy & │
  │         │  │Arch     │  │Arch     │  │Arch     │  │Govern   │
  │Use to   │  │Use to   │  │Use to   │  │Use to   │  │Enforce  │
  │guide    │  │validate │  │validate │  │validate │  │during   │
  │scope    │  │decisions│  │decisions│  │decisions│  │change   │
  └─────────┘  └─────────┘  └─────────┘  └─────────┘  └─────────┘

  Requirements Management (continuous):
  • Principles used to assess and prioritise all requirements
  • Conflicts between requirements resolved against principles
```

**Key ADM interactions:**
- **Preliminary Phase** — Define initial set; agree with stakeholders
- **Phase A (Architecture Vision)** — Confirm principles apply to this iteration
- **Phase B, C, D** — Apply principles when making domain architecture decisions
- **Phase E–H** — Use principles to govern implementation and change
- **Requirements Management** — Principles arbitrate conflicting requirements

---

## 3. The Five-Component Principle Statement — Full Specification

TOGAF mandates that every Architecture Principle must contain five components to be actionable and unambiguous:

```
FIVE MANDATORY COMPONENTS OF AN ARCHITECTURE PRINCIPLE
=========================================================

  ┌───────────────────────────────────────────────────────────────┐
  │ 1. NAME (Statement of Intent)                                 │
  │    Short, memorable, positive statement                        │
  │    Example: "Technology Independence"                          │
  ├───────────────────────────────────────────────────────────────┤
  │ 2. STATEMENT                                                  │
  │    Unambiguous, singular sentence expressing the rule          │
  │    Example: "Applications shall not be dependent on specific   │
  │    hardware or operating system software."                     │
  ├───────────────────────────────────────────────────────────────┤
  │ 3. RATIONALE                                                  │
  │    Business justification — WHY this principle exists          │
  │    Links to enterprise strategy and business value             │
  │    Example: "Enables technology refresh without application    │
  │    rewrites; reduces vendor lock-in risk"                      │
  ├───────────────────────────────────────────────────────────────┤
  │ 4. IMPLICATIONS                                               │
  │    Specific impacts — what MUST happen for the principle       │
  │    to be upheld (costs, resources, organisational changes)     │
  │    Example: "Requires API abstraction layers; prohibits        │
  │    proprietary APIs in application code; mandates              │
  │    containerisation standards"                                 │
  ├───────────────────────────────────────────────────────────────┤
  │ 5. METRICS / MEASURES (Measure of Importance)                 │
  │    How compliance is assessed and monitored                    │
  │    Example: "Zero proprietary API dependencies in new          │
  │    applications; 100% containerised workloads by 2026"         │
  └───────────────────────────────────────────────────────────────┘
```

**Why all five matter:**
- **Name** — enables citation in governance discussions
- **Statement** — removes ambiguity; prevents multiple interpretations
- **Rationale** — enables architects to apply the principle to new situations
- **Implications** — makes the principle actionable (resources, standards, changes)
- **Metrics** — enables governance and compliance verification

> **Examiner Trap:** Many candidates omit Metrics or confuse Rationale (WHY) with Implications (WHAT MUST HAPPEN). They are distinct and equally important.

---

## 4. The Three Sources of Architecture Principles

Architecture Principles do not appear in a vacuum. TOGAF identifies three primary sources:

```
THREE SOURCES OF ARCHITECTURE PRINCIPLES
==========================================

  ┌─────────────────────┐   ┌─────────────────────┐   ┌─────────────────────┐
  │   ENTERPRISE-WIDE   │   │   IT PRINCIPLES      │   │   ARCHITECTURE      │
  │   PRINCIPLES        │   │                      │   │   PRINCIPLES        │
  │                     │   │                      │   │                      │
  │  From business      │   │  IT strategy,        │   │  Derived from       │
  │  strategy, mission, │   │  IT governance,      │   │  enterprise and     │
  │  corporate values   │   │  IT operating model  │   │  IT principles      │
  │                     │   │                      │   │  Specific to        │
  │  Example:           │   │  Example:            │   │  architecture work  │
  │  "Customer First"   │   │  "IT as Utility"     │   │                     │
  │  "Responsible Data  │   │  "Cloud-First"       │   │  Example:           │
  │   Use"              │   │  "Shared Services"   │   │  "Technology        │
  │                     │   │                      │   │   Independence"     │
  └─────────────────────┘   └─────────────────────┘   └─────────────────────┘
            │                         │                          │
            └─────────────────────────┴──────────────────────────┘
                                      │
                              Architecture Principles
                              (most specific; govern
                               architecture work)
```

Architecture Principles sit at the bottom of this hierarchy and are constrained by (but must align with) all higher-level principles.

---

## 5. TOGAF's Sample Architecture Principles — Complete Set

TOGAF provides a comprehensive set of sample Architecture Principles grouped into five categories:

### 5.1 Business Principles

| # | Name | Statement Summary |
|---|------|------------------|
| BP1 | Primacy of Principles | Architecture Principles govern decisions above all other considerations |
| BP2 | Maximise Benefit to the Enterprise | Architecture decisions maximise benefit to the enterprise as a whole, not individual units |
| BP3 | Information Management is Everybody's Business | All stakeholders share responsibility for data quality and availability |
| BP4 | Business Continuity | Enterprise operations maintained despite system interruptions |
| BP5 | Common Use Applications | Application development favours shared, enterprise-wide solutions |
| BP6 | Service Orientation | Service-based design; loose coupling between components |
| BP7 | Compliance with Law | Enterprise architecture complies with all applicable regulations |
| BP8 | IT Responsibility | IT organisation responsible for technology ownership and lifecycle |

### 5.2 Data Principles

| # | Name | Statement Summary |
|---|------|------------------|
| DP1 | Data is an Asset | Data is a corporate asset with a defined owner and lifecycle |
| DP2 | Data is Shared | Data shared across enterprise; single source of truth |
| DP3 | Data is Accessible | Data accessible to authorised users when needed |
| DP4 | Data Trustee | Each data element has a designated trustee accountable for quality |
| DP5 | Common Vocabulary and Data Definitions | Enterprise-wide agreed definitions; eliminates ambiguity |
| DP6 | Data Security | Data protected from unauthorised use; classified by sensitivity |

### 5.3 Application Principles

| # | Name | Statement Summary |
|---|------|------------------|
| AP1 | Technology Independence | Applications independent of specific technology choices |
| AP2 | Ease of Use | Applications usable with minimal training; intuitive interfaces |
| AP3 | Common Use Applications | Prefer enterprise-wide applications over bespoke solutions |

### 5.4 Technology Principles

| # | Name | Statement Summary |
|---|------|------------------|
| TP1 | Requirements-Based Change | Only proven, justified technology requirements drive change |
| TP2 | Responsive Change Management | Change implemented in timely manner meeting business needs |
| TP3 | Control Technical Diversity | Limit technology diversity to reduce complexity and cost |
| TP4 | Interoperability | Software and hardware conform to open, published standards |

### 5.5 Security Principles (Extended in TOGAF 10)

| # | Name | Statement Summary |
|---|------|------------------|
| SP1 | Security by Design | Security integrated from the start; not bolted on |
| SP2 | Least Privilege | Access granted only to what is necessary |
| SP3 | Privacy by Design | Privacy protections built into architecture |
| SP4 | Defence in Depth | Multiple security layers; no single point of failure |

---

## 6. Characteristics of Good Architecture Principles

TOGAF specifies that good Architecture Principles exhibit the following qualities:

```
CHARACTERISTICS OF GOOD ARCHITECTURE PRINCIPLES
==================================================

  ┌─────────────────────────────────────────────────────────────────────┐
  │  UNDERSTANDABLE                                                     │
  │  Expressed in non-technical language; understood by all stakeholders│
  └─────────────────────────────────────────────────────────────────────┘
  ┌─────────────────────────────────────────────────────────────────────┐
  │  ROBUST                                                             │
  │  Not subject to multiple interpretations; clear and unambiguous     │
  └─────────────────────────────────────────────────────────────────────┘
  ┌─────────────────────────────────────────────────────────────────────┐
  │  COMPLETE                                                           │
  │  All five components present: Name, Statement, Rationale,          │
  │  Implications, Metrics                                              │
  └─────────────────────────────────────────────────────────────────────┘
  ┌─────────────────────────────────────────────────────────────────────┐
  │  CONSISTENT                                                         │
  │  No conflicts with other enterprise principles; internally coherent  │
  └─────────────────────────────────────────────────────────────────────┘
  ┌─────────────────────────────────────────────────────────────────────┐
  │  STABLE                                                             │
  │  Enduring across technology generations; change-resistant           │
  └─────────────────────────────────────────────────────────────────────┘
  ┌─────────────────────────────────────────────────────────────────────┐
  │  ACTIONABLE                                                         │
  │  Can be directly applied to architecture decisions; not platitudes   │
  └─────────────────────────────────────────────────────────────────────┘
```

---

## 7. Architecture Principles in the Architecture Repository

Architecture Principles are stored in the **Architecture Repository** under the **Architecture Metamodel** and **Architecture Capability** sections:

```
ARCHITECTURE REPOSITORY — PRINCIPLES STORAGE
==============================================

  Architecture Repository
  │
  ├── Architecture Metamodel
  │   └── Principle Definitions (template, schema)
  │
  ├── Architecture Capability
  │   └── Current Active Principles Set
  │       ├── Business Principles (8)
  │       ├── Data Principles (6)
  │       ├── Application Principles (3)
  │       ├── Technology Principles (4)
  │       └── Security Principles (4)
  │
  ├── Architecture Landscape
  │   └── Principles applied in each domain
  │
  └── Standards Information Base (SIB)
      └── Technology standards derived from principles
          (e.g., Technology Independence → Open Standards requirement)
```

---

## 8. Principles Quality Assessment — The TOGAF Quality Tests

Before adopting an Architecture Principle, it should pass these quality tests:

| Quality Test | Question to Ask | Failure Indicator |
|-------------|-----------------|-------------------|
| Understandability | Can a non-technical executive understand it? | Uses jargon; requires IT knowledge |
| Robustness | Does it have one and only one interpretation? | Multiple people interpret it differently |
| Completeness | Does it have all 5 components? | Missing rationale, implications, or metrics |
| Consistency | Does it conflict with any other principle? | Contradicts "Data is Shared" vs "Data Security" |
| Stability | Will it survive the next technology generation? | References specific products ("Use SAP") |
| Actionability | Can it be applied to an architecture decision today? | Too vague ("Be agile") |

---

## 9. Handling Principle Conflicts

Conflicts between Architecture Principles are inevitable and expected. TOGAF provides guidance on resolution:

```
PRINCIPLE CONFLICT RESOLUTION PROCESS
=======================================

  Conflict Identified
         │
         ▼
  ┌─────────────────────────────────────────────────────┐
  │  Step 1: Document the conflict                      │
  │  Identify the two (or more) competing principles    │
  │  and the specific decision they conflict on         │
  └─────────────────────────────┬───────────────────────┘
                                 │
                                 ▼
  ┌─────────────────────────────────────────────────────┐
  │  Step 2: Assess business impact                     │
  │  Which principle's violation has greater business   │
  │  risk? Evaluate using Rationale of each             │
  └─────────────────────────────┬───────────────────────┘
                                 │
                                 ▼
  ┌─────────────────────────────────────────────────────┐
  │  Step 3: Escalate to Architecture Board             │
  │  Governance body reviews and makes binding decision │
  │  Decision documented as Principle exception/waiver  │
  └─────────────────────────────┬───────────────────────┘
                                 │
                                 ▼
  ┌─────────────────────────────────────────────────────┐
  │  Step 4: Document exception in Architecture         │
  │  Repository; update relevant ADRs                   │
  │  (Architecture Decision Records)                    │
  └─────────────────────────────────────────────────────┘

  EXAMPLE CONFLICT:
  "Data is Shared" vs "Data Security"
  → Resolution: Data shared with authorised users only;
    classification schema determines access levels
    → Reconciled principle documented
```

**TOGAF Rule:** Architecture Principles take precedence in the order agreed during the Preliminary Phase. "Primacy of Principles" (BP1) is always the highest-order principle.

---

## 10. Developing Architecture Principles — The Process

```
ARCHITECTURE PRINCIPLES DEVELOPMENT PROCESS
=============================================

  Step 1: Gather Input
  ────────────────────
  • Review enterprise strategy documents
  • Interview senior stakeholders
  • Analyse existing IT policies
  • Review industry/regulatory requirements
  • Study TOGAF sample principles

  Step 2: Draft Principles
  ────────────────────────
  • Write all five components for each principle
  • Ensure alignment with business strategy
  • Test for conflicts within the set

  Step 3: Stakeholder Review
  ──────────────────────────
  • Present to Architecture Board
  • Business stakeholder sign-off
  • Resolve conflicts between drafts

  Step 4: Formal Approval
  ───────────────────────
  • Architecture Board approves final set
  • Executive sponsor endorsement
  • Published to Architecture Repository

  Step 5: Communicate and Embed
  ──────────────────────────────
  • Distribute to all architects
  • Integrate into architecture review checklists
  • Reference in all architecture deliverables

  Step 6: Periodic Review
  ───────────────────────
  • Annual review cycle
  • Update when business strategy changes
  • Retire outdated principles
```

---

## 11. Architecture Principles in Governance and Decision-Making

Architecture Principles serve as the primary reference in Architecture Governance:

```
PRINCIPLES IN ARCHITECTURE GOVERNANCE
=======================================

  Architecture Decision Needed
           │
           ▼
  ┌────────────────────────────────────────────┐
  │  Architect evaluates against principles    │
  │  Does this decision comply?                │
  │                                            │
  │  ✓ "Technology Independence" — use         │
  │    containerised, vendor-neutral platform  │
  │  ✓ "Data is an Asset" — implement data     │
  │    lineage tracking                        │
  │  ✗ "Control Technical Diversity" — cannot  │
  │    add fourth cloud provider               │
  └──────────────────┬─────────────────────────┘
                     │
        ┌────────────┴──────────────┐
        │                           │
   Compliant                   Non-Compliant
        │                           │
        ▼                           ▼
  Decision approved           Waiver request to
  → Document decision         Architecture Board
    in ADR                    → Approved with
                                conditions, or
                              → Rejected; decision
                                must change
```

**Architecture Decision Records (ADRs):**
Every significant architecture decision must reference the principles it applies, upholds, or requests waiver from. This creates an auditable trail of principled governance.

---

## 12. Real-World Examples Across Four Industries

### 12.1 Financial Services (Global Investment Bank)

**Context:** Major bank undergoing digital transformation across 47 countries.

**Architecture Principles Set (Abridged):**

| Principle | Statement | Implication |
|-----------|-----------|-------------|
| Regulatory Primacy | All architecture decisions comply with applicable financial regulations | Legal review mandatory for all architecture decisions; dedicated RegTech team |
| API Economy | All services exposed via published APIs; direct database access prohibited | API gateway mandatory; legacy system wrapping required |
| Data Sovereignty | Customer data stored in jurisdiction of residency | Multi-region cloud architecture; data residency controls per market |
| Zero Trust | No implicit trust; all access continuously verified | Identity-based segmentation; no network-perimeter-only security |

**Conflict Example:** "Data is Shared" vs "Data Sovereignty"
Resolution: Data shared within jurisdiction boundaries; cross-border only with explicit data transfer agreements.

### 12.2 Healthcare (National Health Service)

**Architecture Principles Set:**

| Principle | Statement | Rationale |
|-----------|-----------|-----------|
| Patient Safety First | No architecture change that increases patient risk may be deployed | Clinical incidents caused by technology failures are unacceptable |
| Interoperability by Design | All clinical systems exchange data using HL7 FHIR standards | Fragmented systems cause medication errors; standards prevent siloes |
| Clinician Efficiency | Systems designed around clinical workflow, not IT convenience | Physician burnout linked to poor system usability |
| Privacy by Design | Patient data protected at rest and in transit; de-identified for research | GDPR, NHS Data Security Standards compliance |

### 12.3 Government (Federal Agency)

**Architecture Principles Set:**

| Principle | Statement | Implication |
|-----------|-----------|-------------|
| Open Standards | Only internationally recognised open standards used | Vendor lock-in eliminated; long-term data accessibility |
| Accessibility | All public-facing services meet WCAG 2.1 AA | Design reviews include accessibility audit |
| Reuse Before Buy Before Build | Check architecture repository before procuring or building | Architecture Board reviews all procurement requests |
| Cloud Native | New systems cloud-native; legacy migrated per roadmap | On-premises new deployment prohibited without waiver |

### 12.4 Retail (Global E-Commerce Platform)

**Architecture Principles Set:**

| Principle | Statement | Implication |
|-----------|-----------|-------------|
| Customer Experience First | Any technical degradation impacting customer experience requires immediate resolution | SLA: 99.99% uptime for checkout; automatic rollback on performance degradation |
| Event-Driven Architecture | All domain services communicate via events; no direct service-to-service calls | Kafka-based event bus mandatory; REST synchronous calls only at domain boundaries |
| Data Monetisation Ready | All data architecture supports potential future data product creation | Data catalogue, lineage, and quality standards required for all datasets |
| Twelve-Factor Apps | All applications follow twelve-factor methodology | Stateless services; configuration via environment variables |

---

## 13. Principle Hierarchy and Inheritance

Architecture Principles exist within a hierarchy, and lower-level principles must be consistent with higher-level ones:

```
PRINCIPLE HIERARCHY
====================

  Enterprise Mission / Values
          │
          ▼
  Enterprise-Wide Principles
  (e.g., "Customer First", "Responsible AI")
          │
          ▼
  Business Principles
  (e.g., "Maximise Enterprise Benefit")
          │
          ▼
  IT/Technology Principles
  (e.g., "Cloud-First", "Shared Services")
          │
          ▼
  Architecture Principles ◄─── TOGAF's primary focus
  (e.g., "Technology Independence",
   "Data is an Asset")
          │
          ▼
  Domain Architecture Principles
  (Business, Data, Application, Technology)
          │
          ▼
  Solution/Project Standards
  (specific product choices, coding standards)

  RULE: Lower-level principles CANNOT contradict
  higher-level principles. Conflicts escalate UP.
```

---

## 14. Measuring Principle Compliance — Governance Metrics

Architecture Principles require defined metrics for governance to function:

| Principle | Metric | Measurement Method | Target |
|-----------|---------|--------------------|--------|
| Technology Independence | % applications without proprietary API dependencies | Architecture review results | 100% new; 80% existing by 2026 |
| Data is an Asset | % data entities with defined owner and quality score | Data catalogue completeness | 100% tier-1 data; 80% tier-2 |
| Control Technical Diversity | Number of distinct technology products in stack | Technology register | <150 approved products |
| Interoperability | % integrations using approved standards | Integration register | 95% API-based; 100% by 2027 |
| Security by Design | % projects with security architecture review | Project register | 100% — no exceptions |

---

## 15. Common Mistakes and Examiner Traps

| # | Mistake | Correct Understanding |
|---|---------|----------------------|
| 1 | Saying principles are defined in Phase A | Principles are defined in the **Preliminary Phase**; used in Phase A |
| 2 | Treating rationale and implications as the same | Rationale = WHY (business justification); Implications = WHAT MUST HAPPEN (resource, process, standards impacts) |
| 3 | Writing principles as technology decisions | Principles are technology-agnostic; "Use AWS" is NOT a principle |
| 4 | Thinking principles only apply to IT | Business Principles apply enterprise-wide, including non-IT domains |
| 5 | Believing principles never conflict | Conflicts are expected; TOGAF provides conflict resolution guidance |
| 6 | Omitting the Metrics component | All five components are mandatory; metrics enable governance |
| 7 | Writing time-bound principles | Good principles are stable for years; time-bound items are goals, not principles |
| 8 | Confusing principles with policies | Principles = WHAT and WHY (strategic); Policies = HOW (operational procedures) |
| 9 | Thinking principles are static forever | Principles must be reviewed periodically and updated when strategy changes |
| 10 | Believing any stakeholder can change a principle | Principles are changed only through Architecture Governance process; Architecture Board approval required |

---

## 16. Frequently Confused Concepts

| Concept A | Concept B | Key Distinction |
|-----------|-----------|-----------------|
| **Architecture Principle** | **Architecture Policy** | Principle = high-level, enduring WHY/WHAT; Policy = operational HOW/PROCEDURE for implementing principle |
| **Architecture Principle** | **Architecture Requirement** | Principle = applies always, enterprise-wide; Requirement = specific to a project, time-limited |
| **Rationale** | **Implications** | Rationale = business justification for WHY the principle exists; Implications = specific changes, costs, standards that MUST result |
| **Architecture Principle** | **Architecture Decision** | Principle = standing rule; Decision = one-time resolution using principles as reference |
| **Business Principle** | **Architecture Principle** | Business Principles apply enterprise-wide (business AND IT); Architecture Principles specifically govern architecture work |
| **Principle** | **Standard** | Principle = qualitative, enduring statement of intent; Standard = specific technical specification (e.g., TLS 1.3, ISO 8601) |

---

## 17. Foundation Exam Questions and Model Answers

**Q1. In which ADM phase are Architecture Principles primarily defined?**
A: The **Preliminary Phase**. Principles are established before the first ADM cycle begins and are stored in the Architecture Repository for use throughout all subsequent phases.

**Q2. What are the five mandatory components of a TOGAF Architecture Principle?**
A: (1) Name, (2) Statement, (3) Rationale, (4) Implications, (5) Metrics/Measure of Importance. All five are required for a principle to be complete and actionable.

**Q3. What is the difference between the Rationale and Implications components?**
A: **Rationale** explains the business justification — WHY the principle exists and what business value it protects. **Implications** describe WHAT MUST HAPPEN to uphold the principle — including required resources, process changes, technology standards, and organisational impacts.

**Q4. Which TOGAF sample principle states that architecture principles themselves govern all other considerations?**
A: **Primacy of Principles** (Business Principle BP1). It establishes that when conflicts arise between individual stakeholder needs and architecture principles, the principles take precedence.

**Q5. What is a key characteristic that distinguishes a good Architecture Principle from a poor one?**
A: Good principles are **Stable** (enduring across technology generations), **Understandable** (expressed in non-technical language), **Robust** (only one interpretation), **Complete** (all 5 components), **Consistent** (no conflicts), and **Actionable** (can be directly applied).

**Q6. Where are Architecture Principles stored within the TOGAF framework?**
A: In the **Architecture Repository**, specifically under the Architecture Capability section. They are accessible to all architects throughout the ADM cycle.

**Q7. What must happen when two Architecture Principles conflict with each other?**
A: The conflict must be escalated to the **Architecture Board** (governance body). The board reviews the business impact of each principle's violation and makes a binding, documented decision. The outcome is recorded as an exception or reconciled principle in the Architecture Repository.

**Q8. What is the difference between an Architecture Principle and an Architecture Policy?**
A: An **Architecture Principle** is a high-level, qualitative, enduring statement of intent (the WHY and WHAT). An **Architecture Policy** is an operational document specifying HOW the principle is implemented in practice — the procedures, standards, and controls that enforce the principle.

**Q9. Which TOGAF data principle establishes that each data element has a named individual responsible for its quality?**
A: **Data Trustee** (DP4). It establishes that each data element has a designated trustee who is accountable for its quality, consistency, and lifecycle management.

**Q10. Can Architecture Principles be changed once approved?**
A: Yes, but only through the **Architecture Governance** process. Principles must be reviewed periodically (typically annually), and changes require Architecture Board approval. Individual stakeholders cannot unilaterally modify principles.

---

## 18. Practitioner Scenarios

### Scenario 1: Principle Conflict at a Global Financial Institution

**Background:** A large investment bank operates across 35 jurisdictions. The Architecture team has approved two principles:
- **"Data is Shared"** — all data accessible to authorised users across the enterprise
- **"Data Sovereignty"** — customer data stored and processed only within the jurisdiction of the customer's residency

A new wealth management system requires accessing European client portfolio data from the bank's Asian risk management platform for real-time risk aggregation.

**Task:** As the Enterprise Architect, how do you address this conflict?

**Model Answer:**

Step 1 — **Document the conflict formally.** Create a Principle Conflict Record: "Data is Shared" requires cross-border data access; "Data Sovereignty" prohibits storing/processing EU data outside the EU. The real-time risk requirement creates a genuine conflict.

Step 2 — **Assess business risk on both sides.** Violating "Data Sovereignty" risks €20M+ GDPR fines and regulatory sanctions. Violating "Data is Shared" creates risk aggregation gaps that could violate Basel III capital requirements.

Step 3 — **Escalate to Architecture Board** with a proposed reconciliation. The proposed resolution: European client data is not replicated to Asia; instead, a real-time aggregated risk view (non-PII, anonymised) is computed in the EU and exposed via API to the Asian risk platform. This upholds both principles.

Step 4 — **Document the reconciled principle:** "Data is shared in the form of aggregated, jurisdiction-compliant views; raw personal data remains in the jurisdiction of origin." This becomes a documented decision in the Architecture Repository.

Step 5 — **Update the Implications of both principles** to include the cross-border data access guidance and the API aggregation requirement.

**Lesson:** Principle conflicts are resolved through governance, not by arbitrarily abandoning one principle. The resolution creates a more nuanced, reconciled position.

---

### Scenario 2: Evaluating a Vendor Proposal Against Architecture Principles

**Background:** A government agency receives a proposal from a major cloud vendor offering an end-to-end digital case management solution. The solution uses proprietary data storage formats, requires direct database access from external partner systems, and stores all data in a single cloud region.

The agency has the following Architecture Principles:
- **Technology Independence** — Applications shall not depend on specific technology choices
- **Interoperability** — Software conforms to open, published standards
- **Data Sovereignty** — All citizen data processed within national borders
- **Open Standards** — Only internationally recognised open standards used

**Task:** Evaluate the proposal against the Architecture Principles and recommend a course of action.

**Model Answer:**

**Principle Assessment Table:**

| Principle | Requirement | Proposal Status | Risk |
|-----------|-------------|-----------------|------|
| Technology Independence | No proprietary format dependencies | FAIL — proprietary storage format creates vendor lock-in | HIGH |
| Interoperability | Open standards for integration | FAIL — direct database access bypasses API standards | HIGH |
| Data Sovereignty | National border processing | CONDITIONAL — single region could be within borders; needs confirmation | MEDIUM |
| Open Standards | Internationally recognised standards | FAIL — proprietary formats violate this principle | HIGH |

**Recommendation:** The proposal fails 3 of 4 applicable Architecture Principles. The Architecture Board should **reject the proposal as submitted** and issue a **Request for Architecture Compliance** requiring the vendor to:

1. Adopt open data formats (e.g., JSON, XML, Parquet) for all data storage
2. Replace direct database access with a documented, versioned REST API following OpenAPI specification
3. Confirm data residency within national jurisdiction
4. Provide an exit plan enabling data migration to alternative platforms

**If vendor cannot comply:** Initiate a competitive procurement process specifying Architecture Principles compliance as a mandatory evaluation criterion. The Architecture Principles are not negotiable; the vendor must adapt, not the architecture.

**Governance Outcome:** Decision documented as Architecture Board Resolution ARB-2025-047. All future procurement processes updated to include Architecture Principles compliance checklist.

---

## 19. Revision Sheet

```
╔══════════════════════════════════════════════════════════════════════════════╗
║           ARCHITECTURE PRINCIPLES — RAPID REVISION SHEET                   ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  DEFINITION: High-level, enduring rules governing all architecture work.    ║
║  NOT technology decisions; NOT project requirements; NOT policies.           ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  WHERE DEFINED: Preliminary Phase (stored in Architecture Repository)        ║
║  WHERE USED: All ADM phases; Requirements Management; Governance             ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  5 MANDATORY COMPONENTS:                                                    ║
║  1. Name (Statement of Intent)                                               ║
║  2. Statement (unambiguous single sentence)                                  ║
║  3. Rationale (WHY — business justification)                                ║
║  4. Implications (WHAT MUST HAPPEN — costs, resources, standards)           ║
║  5. Metrics / Measure of Importance (governance compliance)                  ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  3 SOURCES: Enterprise-Wide → IT Principles → Architecture Principles        ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  5 CATEGORIES (TOGAF samples):                                               ║
║  • Business (8): Primacy of Principles, Maximise Enterprise Benefit...      ║
║  • Data (6): Data is Asset, Data is Shared, Data Trustee...                 ║
║  • Application (3): Technology Independence, Ease of Use...                  ║
║  • Technology (4): Requirements-Based Change, Interoperability...            ║
║  • Security (4 — TOGAF 10): Security by Design, Zero Trust...               ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  6 QUALITY CHARACTERISTICS: Understandable, Robust, Complete,               ║
║  Consistent, Stable, Actionable                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  CONFLICT RESOLUTION: Architecture Board → documented exception/waiver       ║
║  HIGHEST PRINCIPLE: Primacy of Principles (BP1)                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  KEY DISTINCTIONS:                                                           ║
║  Principle vs Policy: WHY/WHAT (enduring) vs HOW (operational procedure)    ║
║  Principle vs Requirement: Enterprise-wide/always vs project-specific/timed  ║
║  Rationale vs Implications: WHY it exists vs WHAT must happen               ║
║  Principle vs Standard: Qualitative intent vs specific technical spec        ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  EXAM TRAPS:                                                                 ║
║  ✗ Principles defined in Phase A → WRONG (Preliminary Phase)                ║
║  ✗ Rationale = Implications → WRONG (distinct components)                   ║
║  ✗ Principles never conflict → WRONG (conflicts expected and resolved)       ║
║  ✗ Principles are technology decisions → WRONG (technology-agnostic)        ║
║  ✗ Any stakeholder can change principles → WRONG (Architecture Board only)  ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

---

> **Official TOGAF Reference:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap02.html
> **TOGAF Standard Overview:** https://www.opengroup.org/togaf
> **Architecture Content Framework:** https://pubs.opengroup.org/togaf-standard/arch-content/
> *TOGAF® is a registered trademark of The Open Group.*

---

## 20. Key Terms — Definition vs What It Is NOT

> **Accuracy flag — four components, not five.** The TOGAF Standard's recommended template for documenting a principle has **four** components: **Name, Statement, Rationale, Implications**. Some third-party training material (and earlier sections of this guide) adds *Metrics* as a fifth. Metrics are good practice and appear in principle-quality discussions, but **the Open Group template is the four above** — answer four unless a question explicitly presents a five-part variant.

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Architecture Principle** | A general rule or guideline, intended to be enduring and seldom amended, that informs and supports the way an organization sets about fulfilling its mission | NOT a requirement (project-specific, testable) and NOT a policy (compliance obligation) |
| **Name** | Represents the essence of the rule; memorable and easy to quote | NOT a slogan — it must be unambiguous |
| **Statement** | Communicates the fundamental rule succinctly and unambiguously | NOT the rationale — the statement says *what*, not *why* |
| **Rationale** | Highlights the business benefits of adhering to the principle, and the reasoning behind it | NOT the implications — rationale is *why we hold it*, implications are *what it costs us* |
| **Implications** | Highlights the requirements — business and IT — for carrying out the principle, including resource, cost, and activity impacts | NOT a risk register — implications are consequences of *adopting* the principle |
| **Principle quality criteria** | Good principles are **Understandable, Robust, Complete, Consistent, and Stable** | NOT "measurable" as a formal criterion in this list — the five above are the TOGAF set |
| **Enterprise Principles** | Principles governing the enterprise as a whole, providing the basis for decision-making | NOT the same as Architecture Principles, which govern the architecture process and implementation |
| **Principle conflict** | Where two principles pull in different directions, resolution is by **prioritisation through governance** | NOT resolved by the architect's preference — the Architecture Board arbitrates |

---

## 21. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Architecture Principles |
|--------|------------------------------------------|
| **ADM** | **Defined in the Preliminary Phase**; validated and applied in Phase A; used as decision criteria in every subsequent phase |
| **Architecture Content Framework** | Principles are a formal deliverable (the set of Architecture Principles) carried through the engagement |
| **Content Metamodel** | Principles are motivation-extension entities, traceable to drivers and goals |
| **Enterprise Continuum** | Principles such as "reuse before reinvent" drive how far down the Continuum an architect must look before designing |
| **Architecture Repository** | The approved principle set is held in the Repository and applies across engagements |
| **Architecture Governance** | Principles are the **criteria against which compliance is judged**; the board arbitrates conflicts and grants dispensations against them |
| **Capability-Based Planning** | Principles constrain which capability investments are acceptable, independent of individual project preference |

---

## 22. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | The components of a principle; where principles are defined; principle vs requirement vs policy | How to apply and reconcile principles in a live decision |
| **Typical stem** | "Which of the following are the components used to document an architecture principle?" | "Two principles conflict: 'buy before build' and 'data sovereignty'. A SaaS product breaches sovereignty. What should the architect do?" |
| **Correct-answer signal** | Name, Statement, Rationale, Implications; defined in the **Preliminary Phase** | Escalate the conflict to **governance for prioritisation**, presenting the trade-off and implications — not unilateral choice |
| **Distractor style** | Adding invented components; attributing principles to Phase A | Options where the architect silently picks a winner or ignores one principle |

**Flag:** Principle **conflict** is a Practitioner-only construct. Foundation treats principles as static facts to recall; Practitioner treats them as competing constraints requiring governed trade-off. If two principles clash in a scenario, the best answer almost always routes the decision to the Architecture Board with the implications spelled out.

---

## 23. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Principle vs requirement | Principle = **enduring rule**; requirement = **specific, testable need** |
| Principle vs policy | Principle **guides decisions**; policy **mandates compliance** |
| Statement vs Rationale | Statement = **what the rule is**; Rationale = **why we hold it** |
| Rationale vs Implications | Rationale = **benefits of adhering**; Implications = **cost and consequences of adhering** |
| Where defined | **Preliminary Phase** — Phase A validates and applies them |
| Number of components | **Four** in the Open Group template — Name, Statement, Rationale, Implications |
| Quality criteria | Understandable, Robust, Complete, Consistent, Stable |
| Conflict resolution | **Governance arbitrates** — never the architect alone |

---

## 24. 30-Second Memory Aid

**Components — "N-S-R-I" = "Name it, State it, Reason it, Reckon the cost":**
> **N**ame · **S**tatement · **R**ationale · **I**mplications

**Quality criteria — "URCCS": Understandable · Robust · Complete · Consistent · Stable**

```
+======================================================================+
| ARCHITECTURE PRINCIPLES - ONE BOX                                    |
+======================================================================+
| TEMPLATE (Open Group - FOUR components):                             |
|   NAME        : the essence, quotable                                |
|   STATEMENT   : the rule, said unambiguously        (WHAT)           |
|   RATIONALE   : the business benefit of adhering    (WHY)            |
|   IMPLICATIONS: what it will cost us to adhere      (SO WHAT)        |
|   [Metrics appear in some third-party material as a 5th - the        |
|    Open Group template is the four above]                            |
+======================================================================+
| QUALITY: Understandable - Robust - Complete - Consistent - Stable    |
| DEFINED: PRELIMINARY PHASE   (applied and validated in Phase A)      |
+======================================================================+
| PRINCIPLE  guides   |  REQUIREMENT specifies  |  POLICY mandates     |
+======================================================================+
| x Conflicts go to the ARCHITECTURE BOARD, never resolved privately   |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm-techniques/
