# 17 — Stakeholder Management

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Source: https://pubs.opengroup.org/togaf-standard/adm/chap21.html
> Merged from: `Session_16_Stakeholder_Management.md`

---

## 1. Definition

**Stakeholder Management** is the discipline of identifying who is affected by the architecture, understanding their concerns, classifying them by their level of interest and influence, and engaging them appropriately throughout the ADM cycle. It ensures that the right people are involved at the right time in the right way — and that their concerns are addressed in the architecture.

**TOGAF 10 Definition:** Stakeholders are individuals, teams, or organisations (or classes thereof) with interests in, or concerns about, the outcome of the architecture. Stakeholder Management is the process of identifying stakeholders, understanding their concerns, and managing their engagement throughout the ADM cycle.

Key characteristics:
- **Begins in Preliminary Phase** — stakeholder identification starts before Phase A
- **Active throughout all phases** — not a one-time activity
- **Concern-driven** — the architecture must address stakeholder CONCERNS, not just requirements
- **Viewpoint-based** — different stakeholder groups receive different architecture views tailored to their concerns
- **Influence-based** — engagement strategy is calibrated to each stakeholder's power and interest

**Critical exam distinction:** A **stakeholder concern** is broader than a requirement — it encompasses fears, aspirations, assumptions, and interests that must be understood and addressed. Architecture Views are created specifically to address stakeholder concerns.

---

## Official Steps of Stakeholder Management (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Identify Stakeholders** | Find everyone affected by, or able to influence, the architecture work, and their concerns. |
| 2 | **Classify Stakeholder Positions** | Record each stakeholder's position: their ability to disrupt, current and required understanding, commitment and support. |
| 3 | **Determine Stakeholder Management Approach** | Use the power/interest grid to decide how to engage each group (key players, keep satisfied, keep informed, minimal effort). |
| 4 | **Tailor Engagement Deliverables** | Choose the viewpoints, views and deliverables that address each group's concerns. |

The Standard also provides a **template stakeholder map** listing typical stakeholders, their concerns and suitable artifacts.

---

## 2. Position in the ADM

```
┌─────────────────────────────────────────────────────────────┐
│                   PRELIMINARY PHASE                         │
│  Identify initial stakeholder universe                      │
│  Establish Architecture Board membership                    │
│  Define governance and communication structures             │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                     PHASE A                                 │
│  Confirm and expand stakeholder list                        │
│  Conduct stakeholder analysis (Power/Interest matrix)       │
│  Define stakeholder engagement plan                         │
│  Map stakeholders to concerns → Viewpoints → Views         │
└──────────────────────────┬──────────────────────────────────┘
                           │
         ┌─────────────────▼──────────────────────┐
         │         PHASES B, C, D                 │
         │  Engage domain-specific stakeholders   │
         │  Validate architecture outputs with    │
         │  relevant stakeholder groups           │
         │  Update stakeholder concerns as        │
         │  architecture evolves                  │
         └─────────────────┬──────────────────────┘
                           │
         ┌─────────────────▼──────────────────────┐
         │         PHASES E, F, G, H              │
         │  Manage implementation stakeholders    │
         │  Governance body engagement            │
         │  Change communication and management   │
         │  Ongoing Architecture Board oversight  │
         └────────────────────────────────────────┘

  KEY: Stakeholder Management is CONTINUOUS across ALL phases
```

---

## 3. Core Concepts

| Concept | Description | Exam Significance |
|---------|-------------|-------------------|
| **Stakeholder** | Individual, team, or organisation with interests in or concerns about the architecture | Broader than just "users" — includes sponsors, regulators, competitors |
| **Stakeholder Concern** | Any interest, aspiration, fear, or expectation related to the architecture | More than requirements; includes cultural, political, and emotional dimensions |
| **Stakeholder Map** | Visual representation of all stakeholders and their relationships to the architecture | First output of stakeholder analysis |
| **Power/Interest Grid** | 2x2 matrix classifying stakeholders by their power to influence and interest in the architecture | Primary tool for prioritising engagement strategy |
| **Stakeholder Engagement Plan** | Document describing how each stakeholder (or group) will be engaged throughout the ADM | Produced in Phase A; updated continuously |
| **Architecture View** | A representation of the system (architecture) from the perspective of a specific set of stakeholder concerns | Views are tailored to individual stakeholder groups |
| **Architecture Viewpoint** | A specification that establishes the conventions for constructing a View for a particular set of concerns | Template/pattern for a class of Views |
| **Concerns** | The key interests relevant to a stakeholder with respect to the system; shape which Views must be created | Foundation of the Views and Viewpoints mechanism |
| **RACI** | Responsible, Accountable, Consulted, Informed — governance assignment of roles per stakeholder | Used in Phase G Architecture Contracts |
| **Stakeholder Requirements** | The specific needs and expectations of a stakeholder — a subset of all stakeholder concerns | Formal input into Requirements Management |

---

## 4. Stakeholder Identification

### 4.1 Stakeholder Categories

TOGAF groups stakeholders into three broad categories:

**Category 1 — Enterprise Stakeholders (Internal)**

| Stakeholder | Typical Role | Primary Concerns |
|-------------|-------------|-----------------|
| **CEO / Executive Sponsor** | Ultimate authority; business strategy owner | Strategic alignment; ROI; competitive advantage; risk |
| **CFO** | Financial governance; budget approval | Cost; ROI; payback period; financial risk |
| **CIO / CTO** | Technology strategy; IT governance | Technology risk; capability; vendor strategy; technical debt |
| **CISO** | Security and risk | Security posture; compliance; data protection; cyber risk |
| **Business Unit Directors** | Business capability owners | Process efficiency; business outcomes; change impact on operations |
| **Programme/Project Managers** | Delivery execution | Scope; timeline; resources; dependencies; governance |
| **Enterprise Architects** | Architecture design and governance | Consistency; standards compliance; reuse; ADM adherence |
| **Solution Architects** | Solution-level design | Technical feasibility; integration; implementation approach |
| **Business Analysts** | Requirements elicitation | Business process; requirements completeness; traceability |
| **End Users** | System users | Usability; performance; reliability; training; support |

**Category 2 — Governance and Oversight Stakeholders**

| Stakeholder | Typical Role | Primary Concerns |
|-------------|-------------|-----------------|
| **Architecture Board** | Architecture governance body | Standards compliance; architecture integrity; dispensation decisions |
| **Investment Committee / Steering Group** | Financial and strategic governance | Business case; benefits realisation; portfolio alignment |
| **Risk Committee** | Risk governance | Risk appetite; risk register; mitigation |
| **Audit Committee** | Compliance and audit | Regulatory compliance; audit trail; controls |

**Category 3 — External Stakeholders**

| Stakeholder | Typical Role | Primary Concerns |
|-------------|-------------|-----------------|
| **Regulators** | Regulatory oversight | Compliance; reporting; supervisory access; data protection |
| **Customers / Citizens** | End beneficiaries | Service quality; privacy; accessibility; reliability |
| **Suppliers / Vendors** | Technology and service providers | Contract terms; integration requirements; roadmap |
| **Partners** | Business ecosystem participants | Data sharing; API access; joint service delivery |
| **Auditors** | Independent assurance | Controls; evidence; audit trail; compliance |

---

## 5. Stakeholder Analysis — Power/Interest Grid

```diagram
{
  "type": "quadrant",
  "title": "Stakeholder power grid — as named in the TOGAF Standard",
  "x": {
    "label": "Level of interest",
    "low": "Low",
    "high": "High"
  },
  "y": {
    "label": "Level of power",
    "low": "Low",
    "high": "High"
  },
  "cells": [
    {
      "title": "Keep Satisfied",
      "text": "High power, low interest",
      "tone": "flag"
    },
    {
      "title": "Key Players",
      "text": "High power, high interest — focus efforts on this group",
      "tone": "accent"
    },
    {
      "title": "Minimal Effort",
      "text": "Low power, low interest"
    },
    {
      "title": "Keep Informed",
      "text": "Low power, high interest",
      "tone": "pass"
    }
  ],
  "source": {
    "label": "TOGAF Standard — ADM Techniques: Stakeholder Management",
    "url": "https://pubs.opengroup.org/togaf-standard/adm-techniques/"
  }
}
```


The **Power/Interest Grid** (also called the Stakeholder Map or Influence/Interest Matrix) is the primary TOGAF tool for classifying stakeholders and determining engagement strategy.

```diagram
{
  "type": "quadrant",
  "title": "Power/interest grid",
  "x": {
    "label": "Interest",
    "low": "Low",
    "high": "High"
  },
  "y": {
    "label": "Power",
    "low": "Low",
    "high": "High"
  },
  "cells": [
    {
      "title": "Manage closely",
      "text": "High power, low interest",
      "tone": "flag"
    },
    {
      "title": "Engage actively",
      "text": "High power, high interest",
      "tone": "accent"
    },
    {
      "title": "Monitor",
      "text": "Low power, low interest (minimal effort)"
    },
    {
      "title": "Keep informed",
      "text": "Low power, high interest",
      "tone": "pass"
    }
  ],
  "notes": [
    "Manage closely — keep satisfied; prevent surprises; involve at key milestones; risk of becoming blockers.",
    "Engage actively — core stakeholders; continuous engagement; key decision-makers; co-create the architecture.",
    "Keep informed — regular communications, newsletters, forums; may escalate concerns to high-power stakeholders.",
    "Monitor — routine communications; minimum effort; watch for status changes."
  ]
}
```

---

## 6. Stakeholder Concerns, Viewpoints, and Views

The relationship between concerns, viewpoints, and views is one of the most important (and examined) concepts in TOGAF.

```
STAKEHOLDER → has CONCERNS → addressed by VIEWS
                                    │
                                    │ constructed using
                                    ▼
                              VIEWPOINTS
                         (templates/conventions
                          for building Views)
```

### 6.1 Mapping Stakeholders to Concerns

| Stakeholder | Key Concerns | Relevant Architecture Views |
|-------------|-------------|----------------------------|
| **CEO** | Is the architecture aligned to business strategy? Will it create competitive advantage? | Architecture Vision; Business Architecture; Benefits Realisation |
| **CFO** | What will this cost? What is the ROI? What are the financial risks? | Cost model; Benefits Realisation; Risk View |
| **CIO/CTO** | Is the technology sound? Does it reduce technical debt? What is the vendor risk? | Technology Architecture; Standards Compliance; Technology Roadmap |
| **CISO** | Is data secure? Are we compliant with regulations? What are the cyber risks? | Security Architecture; Data Architecture; Compliance View |
| **Business Unit Director** | How will this affect my operations? What are the process changes? | Business Architecture; Process View; Change Impact View |
| **End Users** | Will the system be easy to use? Will it be reliable? Will I be trained? | User Interface View; Service View; Training/Support View |
| **Regulator** | Are the controls adequate? Is data managed in compliance with regulations? | Compliance View; Data Governance View; Audit Trail View |
| **Programme Manager** | What are the dependencies? What is the delivery timeline? | Implementation View; Roadmap; Work Package View |

### 6.2 Architecture Viewpoints (TOGAF Standard)

TOGAF defines standard viewpoints including:

| Viewpoint | Primary Stakeholders | Content |
|-----------|---------------------|---------|
| **Business** | Business Directors, Process Owners | Business capabilities, processes, organisation structure |
| **Data/Information** | CIO, Data Stewards, Regulators | Data entities, flows, quality, governance |
| **Application** | CIO, Solution Architects, Business Analysts | Application components, interfaces, integrations |
| **Technology** | CTO, Infrastructure Teams | Technology components, platforms, standards |
| **Security** | CISO, Risk Committee | Security controls, access management, compliance |
| **Implementation and Migration** | Programme Managers, Sponsors | Transition states, milestones, work packages, dependencies |

---

## 7. Stakeholder Engagement Plan

The **Stakeholder Engagement Plan** is produced in Phase A and updated throughout the ADM cycle. It documents how each stakeholder group will be engaged.

**Structure of a Stakeholder Engagement Plan:**

| Section | Content |
|---------|---------|
| **Stakeholder Register** | All identified stakeholders with role, organisation, contact |
| **Power/Interest Classification** | Quadrant assignment for each stakeholder |
| **Key Concerns** | Documented concerns for each stakeholder group |
| **Engagement Strategy** | How each group will be engaged (frequency, channel, format) |
| **Communication Plan** | What information is communicated, when, by whom, and in what format |
| **Escalation Routes** | How concerns that cannot be resolved at working level are escalated |
| **Review Schedule** | When the stakeholder register and plan will be reviewed and updated |

**Engagement channels:**
- Architecture Review Boards
- Steering Committee presentations
- Working group sessions
- One-to-one briefings (high power stakeholders)
- Town halls / all-hands briefings (broad communication)
- Newsletters / architecture bulletins
- Architecture Repository (self-service access to artefacts)

---

## 8. Stakeholder Management Through the ADM Phases

| Phase | Stakeholder Management Activities |
|-------|----------------------------------|
| **Preliminary** | Identify the initial stakeholder universe; establish Architecture Board; define governance structures; agree communication protocols |
| **Phase A** | Confirm and expand stakeholder list; conduct Power/Interest analysis; produce Stakeholder Engagement Plan; map stakeholders to concerns; identify which Views must be created |
| **Phase B** | Engage business stakeholders (Business Directors, Process Owners, HR); validate Business Architecture with business owners; update stakeholder concerns |
| **Phase C (Data)** | Engage data stakeholders (Data Trustees, Data Stewards, DPO, Regulators); validate Data Architecture; data governance sign-off |
| **Phase C (App)** | Engage application stakeholders (CIO, Business Analysts, Integration Teams, Vendors); validate Application Architecture |
| **Phase D** | Engage technology stakeholders (CTO, Infrastructure Teams, Security Team, Vendors); validate Technology Architecture |
| **Phase E** | Engage investment decision-makers (CFO, Investment Committee); business case sign-off; prioritisation decisions with Business Unit Directors |
| **Phase F** | Engage programme delivery stakeholders (PMO, Programme Managers, Resource Managers, Finance); sign off Implementation and Migration Plan |
| **Phase G** | Engage delivery teams (Project Managers, Solution Architects, Developers); Architecture Board for compliance reviews and dispensations |
| **Phase H** | Engage change trigger owners (Strategy team, Technology Watch function, Regulatory Affairs); Architecture Board for change classification decisions |

---

## 9. Handling Conflicting Stakeholder Concerns

Conflicting stakeholder concerns are common in enterprise architecture. TOGAF provides a structured approach:

```
STEP 1: IDENTIFY the conflict
   Document both concerns explicitly; do not minimise either concern
        │
STEP 2: UNDERSTAND the root cause
   Is it a resource conflict (budget, timeline)?
   Is it a values conflict (security vs usability)?
   Is it a political conflict (organisational power)?
        │
STEP 3: EXPLORE options
   Are there architectural options that satisfy both concerns?
   Can a Transition Architecture satisfy the lower-priority concern later?
   Can a trade-off be made explicit and accepted by both parties?
        │
STEP 4: ESCALATE if unresolvable at working level
   Architecture Board arbitrates architectural conflicts
   Steering Committee arbitrates strategic/political conflicts
   Document the decision and rationale
        │
STEP 5: RECORD the resolution
   Update the Architecture Requirements Specification
   Update the Stakeholder Engagement Plan
   Create an Architecture Decision Record (ADR) if significant
```

**Common conflict types and resolutions:**

| Conflict Type | Example | Resolution Approach |
|---------------|---------|---------------------|
| **Speed vs Security** | CEO wants 6-month delivery; CISO requires 12-month security review | Phased delivery: core capability in 6 months with security controls; full compliance by 12 months |
| **Standardisation vs Flexibility** | Enterprise standards mandate cloud; business unit requires on-premises | Architecture Principle exception process; document rationale; time-bound waiver |
| **Cost vs Quality** | CFO wants minimum spend; CTO wants full resilience investment | Risk-based trade-off: quantify the cost of downtime vs investment in resilience; Architecture Board decision |
| **Centralisation vs Autonomy** | Central IT mandates single platform; business unit has unique requirements | Federated model: central core + business-unit extensions within defined boundaries |

---

## 10. Real-World Examples Across Industries

### 10.1 Global Bank — Digital Transformation (Financial Services)

**Context:** Major UK retail bank replacing legacy systems with cloud-native digital banking platform.

**Stakeholder Map (selected):**

| Stakeholder | Power | Interest | Strategy | Key Concerns |
|-------------|-------|----------|----------|--------------|
| CEO | High | High | Engage Actively | Competitive position; return on investment; customer growth |
| CFO | High | High | Engage Actively | £450M budget; 3-year payback; NPV; regulatory capital impact |
| CRO (Chief Risk Officer) | High | High | Engage Actively | Operational risk; cyber risk; resilience; regulatory compliance |
| FCA (Regulator) | High | Low | Manage Closely | Consumer Duty compliance; operational resilience; systemic risk |
| Branch Staff | Low | High | Keep Informed | Job security; retraining; new system usability; change volume |
| Technology Vendors | Low | High | Keep Informed | Contract terms; integration requirements; support obligations |
| Retail Customers | Low | High | Keep Informed | Service continuity; app reliability; data privacy |

**Conflict resolved:** CEO demanded 9-month cloud migration; CISO required 18-month security assurance. Resolution: Transition Architecture — TA1 (month 9, cloud migration with existing security controls); TA2 (month 18, full cloud-native security posture). Both stakeholders satisfied via phased delivery.

---

### 10.2 NHS Integrated Care System (Healthcare)

**Context:** NHS ICS building integrated digital health record platform across 8 Trusts and 120 GP practices.

**Complex multi-stakeholder environment:**

| Stakeholder Group | Size | Key Concerns | Engagement Approach |
|-------------------|------|-------------|---------------------|
| ICB CEO and Executive | 5 | NHS mandate compliance; patient outcomes; political visibility | Monthly steering committee; personal briefings |
| Clinical Leads (Consultants, GPs) | 200+ | Clinical workflow impact; patient safety; system reliability; data accuracy | Clinical Advisory Group; workshops; prototype demos |
| NHS England (Regulator/Funder) | 1 body | FHIR standard compliance; DCB0160 clinical safety; value for money | Formal reporting; quarterly assurance reviews |
| ICT Teams (8 Trusts) | 120+ | Integration complexity; legacy system support; workload impact | Technical working group; weekly stand-ups |
| Patient Group Representatives | 12 | Data privacy; access to own records; digital inclusion | Patient Engagement Forum; accessibility testing |
| Information Governance (DPO) | 3 | GDPR compliance; data sharing agreements; consent management | IG Working Group; Data Protection Impact Assessment sign-off |

**Key conflict:** Clinical Leads (low power, high interest) raised concern about system reliability during clinical emergencies. Escalated by Clinical Safety Officer (high power) to Steering Committee — resolved by adding 99.99% availability requirement and offline degraded-mode capability to Architecture Requirements Specification.

---

### 10.3 National Retailer — Omnichannel Commerce (Retail)

**Context:** Major UK retailer building unified omnichannel platform.

**Stakeholder engagement challenge — organisational resistance:**

The Head of Stores Operations (high power, initially low interest) became a blocking stakeholder when they learned that the unified commerce platform would change store-level inventory management processes. The Architect's response:

1. **Reclassified** Stores Operations from "Monitor" to "Manage Closely" in the Power/Interest grid
2. **Conducted dedicated architecture workshop** with Stores Operations team to understand concerns
3. **Identified specific concerns:** Loss of store-level data autonomy; perceived complexity of new system; training burden during peak retail periods
4. **Designed a View** specifically for Stores Operations: Store Operations Architecture View showing local data caching, offline capability, and simplified store UI
5. **Agreed a phased approach:** Store operations process changes phased over 18 months with dedicated change management and training programme
6. **Changed stakeholder status** from "blocker" to "champion" — Stores Operations Director became an internal advocate

**Lesson:** A stakeholder who shifts quadrant (from Monitor to blocking) is a governance risk — proactive re-engagement prevents escalation to project-level conflict.

---

### 10.4 UK Government — Universal Credit Transformation (Public Sector)

**Context:** DWP transforming legacy benefits systems; serving 5.7M claimants.

**Multi-tier stakeholder landscape:**

| Tier | Stakeholders | Concerns |
|------|-------------|----------|
| **Policy** | DWP Secretary of State; Ministers; HM Treasury | Political delivery; media narrative; budget; claimant outcomes |
| **Regulatory** | NAO (National Audit Office); PAC (Public Accounts Committee); ICO | Value for money; data protection; accountability |
| **Operational** | DWP Work Coaches; Operations Directors; Universal Credit Service Centre | System usability; operational efficiency; claimant journey |
| **Delivery** | GDS (Government Digital Service); CDDO; Cabinet Office | GDS Service Standard compliance; technology standards; security |
| **Claimants** | 5.7M Universal Credit claimants | Reliability; accessibility (digital inclusion); timeliness of payments; fairness |
| **Third Sector** | Citizens Advice; poverty charities | Claimant support; digital exclusion; vulnerability safeguards |

**Architecture response to stakeholder concerns:** The Architecture Vision explicitly addressed claimant digital inclusion concerns (raised by Citizens Advice — low power, high interest, but with media influence) by mandating telephone and paper channels to be maintained in parallel with digital channels, incorporated into Phase C-App as a non-negotiable requirement.

---

## 11. Common Mistakes and Examiner Traps

| Mistake | Correct Understanding | Why It Matters |
|---------|----------------------|----------------|
| Treating stakeholder management as a one-time Phase A activity | Stakeholder management is **continuous across ALL ADM phases** | Stakeholders change; concerns evolve; new stakeholders emerge during delivery |
| Confusing stakeholders with users | Stakeholders include sponsors, regulators, vendors, governance bodies — NOT just system users | Missing high-power stakeholders creates governance risk |
| Treating all stakeholders equally | Power/Interest grid directs different engagement intensity for different groups | Wasted effort on low-power/low-interest; under-investment in high-power |
| Confusing concerns with requirements | Concerns are broader (fears, aspirations, political interests); requirements are formal, testable statements | Architecture must address CONCERNS, not just formal requirements |
| Creating one architectural view for all stakeholders | Different stakeholder groups need different Views tailored to their specific concerns | A single view cannot address the concerns of a CEO AND a database administrator |
| Ignoring external stakeholders (regulators, customers) | External stakeholders often have the most power over architecture decisions (regulatory mandates) | Regulatory stakeholders can veto architectural choices |
| Documenting stakeholders once and not updating | Stakeholders change roles, concerns evolve, new stakeholders emerge | Stale stakeholder register leads to missed engagement and blind spots |
| Assuming conflict means one party is wrong | Conflicting concerns are normal; both may be legitimate; resolution requires trade-off management | Unresolved conflicts become project blockers or governance escalations |

---

## 12. Frequently Confused Concepts

| Concept Pair | Distinction | Memory Aid |
|--------------|-------------|------------|
| **Concern vs Requirement** | Concern = broad interest/aspiration/fear; Requirement = formal, testable need | Concerns include emotions and politics; requirements are engineered |
| **View vs Viewpoint** | View = actual representation for specific stakeholders; Viewpoint = template/convention for creating a View | Viewpoint is the mould; View is the cast |
| **Stakeholder Management vs Requirements Management** | Stakeholder Management identifies WHO cares and WHAT they care about; Requirements Management captures and governs the WHAT formally | Stakeholder Mgmt = discover; Requirements Mgmt = formalise and govern |
| **Power/Interest Grid vs RACI** | Power/Interest = engagement strategy tool; RACI = governance responsibility assignment | P/I = who to talk to and how often; RACI = who does what |
| **Stakeholder vs Architecture Board** | Individual stakeholders represent their own interests; Architecture Board represents the enterprise architecture interest | Architecture Board is a governance body, not just another stakeholder |
| **Engagement Plan vs Communication Plan** | Engagement Plan = overall strategy for stakeholder involvement throughout ADM; Communication Plan = specific messages, timing, channels | Engagement = relationship strategy; Communication = information flow |

---

## 13. TOGAF and Industry Stakeholder Management Methods

TOGAF Stakeholder Management is compatible with and informed by several industry methods:

| Method | Originator | Contribution to TOGAF Stakeholder Management |
|--------|-----------|---------------------------------------------|
| **Power/Interest Grid** | Mendelow (1991) | Primary stakeholder classification tool used in TOGAF |
| **RACI Matrix** | Various (project management) | Role assignment in Architecture Contracts (Phase G) |
| **PESTLE Analysis** | Various | Identifies external stakeholder context (Political, Economic, Social, Technological, Legal, Environmental) |
| **Stakeholder Onion Model** | Various | Layers of stakeholder proximity to the system (direct users → indirect → external) |
| **TOGAF Concerns/Views/Viewpoints** | The Open Group | TOGAF-specific mechanism for translating concerns into architecture representations |
| **Business Motivation Model (BMM)** | The Open Group | Links stakeholders' strategic motivations to architecture requirements |

---

## 14. Foundation Exam Questions (10 Questions)

**Question 1**
In TOGAF, who is a stakeholder?

A) Only the senior executives who fund and sponsor the architecture project
B) Only the end users who will directly use the systems being architected
C) Individuals, teams, or organisations with interests in or concerns about the outcome of the architecture
D) Members of the Architecture Board who govern the architecture process

**Answer: C**
TOGAF defines stakeholders as any individual, team, or organisation with an interest in or concern about the architecture. This includes executives, end users, regulators, vendors, governance bodies, and external parties. Option A is too narrow. Option B is too narrow. Option D is a subset of stakeholders.

---

**Question 2**
A stakeholder classified as "High Power / Low Interest" in a Power/Interest Grid should receive which engagement strategy?

A) Engage Actively — continuous involvement in all decisions
B) Keep Informed — regular one-way communications
C) Manage Closely — keep satisfied; prevent surprises; involve at key milestones
D) Monitor — minimal effort; routine updates only

**Answer: C**
High Power / Low Interest stakeholders must be Managed Closely. They have the power to block or derail the architecture if they become dissatisfied or surprised, even though they have low day-to-day interest. They must be kept satisfied and alerted to significant decisions. Option A applies to High Power / High Interest. Option B applies to Low Power / High Interest. Option D applies to Low Power / Low Interest.

---

**Question 3**
What is the primary purpose of an Architecture View in relation to stakeholder management?

A) To provide a complete technical specification of the architecture for implementation teams
B) To represent the architecture from the perspective of a specific set of stakeholder concerns
C) To document the governance decisions made by the Architecture Board
D) To record the requirements identified during stakeholder workshops

**Answer: B**
An Architecture View is a representation of the system constructed to address the specific concerns of a particular stakeholder or group. Different stakeholders (CEO, CISO, end user) need different Views because they have different concerns. Option A describes a detailed design document. Option C describes a Governance Log. Option D describes the Architecture Requirements Specification.

---

**Question 4**
What is the distinction between an Architecture View and an Architecture Viewpoint?

A) A View is theoretical; a Viewpoint is a practical implementation
B) A Viewpoint is the specification (template) for constructing a View; a View is the actual representation for specific stakeholders
C) A View applies to a single stakeholder; a Viewpoint applies to multiple stakeholders
D) A Viewpoint is produced in Phase A; a View is produced in later phases

**Answer: B**
A Viewpoint is the template, convention, or specification for how to construct a View for a particular set of concerns. A View is the actual representation built using that Viewpoint. A Viewpoint is the mould; a View is the cast from that mould. Options A, C, and D misrepresent the relationship.

---

**Question 5**
When should stakeholder management activities first begin in the TOGAF ADM?

A) Phase A, when the Architecture Vision is being developed
B) Phase B, when business stakeholders are engaged for Business Architecture
C) The Preliminary Phase, before Phase A begins
D) Phase G, when architecture contracts are being signed with delivery teams

**Answer: C**
Stakeholder identification and initial engagement begin in the **Preliminary Phase**, before Phase A. The Architecture Board is established, communication protocols are agreed, and the initial stakeholder universe is identified. Phase A then confirms, expands, and formally analyses the stakeholder list. Option A is when formal stakeholder analysis is conducted — but initial identification begins earlier.

---

**Question 6**
A stakeholder raises a concern about the impact of a new system on their department's operational processes. This concern has not yet been formulated as a formal requirement. What should the Architect do?

A) Ignore the concern until the stakeholder can articulate it as a formal requirement
B) Document the concern in the Stakeholder Engagement Plan and ensure it is addressed in the relevant Architecture View
C) Raise it immediately as a formal requirement in the Architecture Requirements Specification
D) Escalate the concern to the Architecture Board for resolution

**Answer: B**
Concerns do not need to be formal requirements to be valid — they are broader stakeholder interests that the architecture must address. The Architect should document the concern, ensure it is captured in the Stakeholder Engagement Plan, and address it in the relevant Architecture View (in this case, a Business Architecture or Process View). The concern may subsequently be formalised as a requirement, but that is a separate step. Option A ignores a legitimate concern. Option C premature — concerns must be understood before formalised. Option D overkill for a working-level concern.

---

**Question 7**
During Phase B, the Head of Operations (High Power, High Interest) raises concerns that conflict with the concerns of the Chief Information Officer (also High Power, High Interest). What is the TOGAF-compliant approach?

A) The Architect decides which concern takes priority based on technical merit
B) The concern from the most senior stakeholder automatically takes precedence
C) The conflict is documented, options are explored, and if unresolvable at working level, it is escalated to the Architecture Board
D) The concern that is most aligned with the original Architecture Vision takes precedence

**Answer: C**
Conflicting concerns between high-power stakeholders cannot be resolved unilaterally by the Architect. The TOGAF process is: document the conflict, explore architectural options that might satisfy both concerns, and escalate to the Architecture Board (or Steering Committee) if it cannot be resolved at working level. The Architecture Board is the governance body for such decisions. Options A and B are incorrect — the Architect does not have the authority to make unilateral decisions on conflicts between senior stakeholders. Option D is a principle but not the process.

---

**Question 8**
Which of the following is NOT an element typically included in a Stakeholder Engagement Plan?

A) Power/Interest classification of each stakeholder
B) Architecture compliance ratings for each stakeholder's systems
C) Communication channels and frequency for each stakeholder group
D) Escalation routes for unresolved concerns

**Answer: B**
Architecture compliance ratings (Conformant, Compliant, Conditionally Compliant, etc.) are produced during Phase G Implementation Governance as part of Architecture Compliance Reviews — they are NOT part of the Stakeholder Engagement Plan. The Stakeholder Engagement Plan includes: stakeholder register, Power/Interest classification (A), communication channels/frequency (C), and escalation routes (D).

---

**Question 9**
A stakeholder who was originally classified as "Low Power / Low Interest" has been promoted to a senior leadership role. What should the Architect do?

A) Continue with the existing engagement approach as the stakeholder's concerns have not changed
B) Review and update the stakeholder's classification in the Power/Interest Grid and adjust the engagement strategy accordingly
C) Remove the stakeholder from the engagement plan as they were previously low priority
D) Wait until the end of the current ADM phase before updating the stakeholder register

**Answer: B**
Stakeholder management is a continuous activity. When a stakeholder's power or interest changes, the Power/Interest classification must be updated and the engagement strategy adjusted accordingly. A promotion to senior leadership likely moves the stakeholder from "Monitor" to "Manage Closely" or "Engage Actively," requiring a fundamentally different engagement approach. Option A ignores the power change. Option C is wrong — the stakeholder must be retained and re-engaged. Option D introduces unnecessary delay.

---

**Question 10**
In TOGAF, a "stakeholder concern" is best defined as:

A) A formal requirement raised by a stakeholder in writing
B) A complaint or objection raised by a stakeholder about the architecture
C) Any interest, aspiration, fear, or expectation that a stakeholder has in relation to the architecture
D) A risk identified by a stakeholder that may affect the architecture programme

**Answer: C**
A stakeholder concern in TOGAF is defined broadly as any interest, aspiration, fear, or expectation related to the architecture — not just formal requirements or complaints. Concerns encompass the full range of stakeholder interests, including political, cultural, and emotional dimensions, as well as technical and business interests. Option A is too narrow (requires formal written requirement). Option B is too negative (only complaints). Option D is a specific type of concern.

---

## 15. Practitioner Scenario Questions

---

### Practitioner Scenario 1 — FinanceCo: Stakeholder Conflict During Digital Banking Transformation

**Background:**
FinanceCo is a mid-tier UK bank undergoing a major digital transformation. The ADM cycle is in Phase A — Architecture Vision. The Chief Architect has conducted a Power/Interest analysis and identified the following stakeholder landscape:

| Stakeholder | Power | Interest | Quadrant |
|-------------|-------|----------|----------|
| CEO | High | High | Engage Actively |
| CFO | High | High | Engage Actively |
| Chief Risk Officer (CRO) | High | High | Engage Actively |
| FCA (Regulator) | High | Low | Manage Closely |
| Head of Retail Banking | High | Medium | Manage Closely |
| Head of IT Operations | Medium | High | Keep Informed |
| Retail Customers | Low | High | Keep Informed |
| IT Vendors (3 key vendors) | Low | High | Keep Informed |

**Situation:** The CEO (High Power / High Interest) wants the digital banking platform live within 9 months to respond to a fintech competitor threat. The CRO (High Power / High Interest) insists that the architecture cannot go live until a full Operational Resilience Assessment (ORA) is completed, which takes a minimum of 12 months under FCA SS1/21 requirements. The CFO (High Power / High Interest) is concerned about the budget for either timeline.

The Head of IT Operations (Medium Power / High Interest) has raised a concern that the proposed architecture's cloud migration scope is technically undeliverable in either 9 or 12 months without significant additional resources, but they have not been included in Phase A workshops.

**Questions:**

**(a)** Critique the current stakeholder engagement approach. What has been done correctly and what has been missed? (6 marks)

**(b)** How should the Architect manage the three-way conflict between CEO (speed), CRO (compliance), and CFO (budget)? (8 marks)

**(c)** How should the Head of IT Operations' concern be handled, and what does this situation reveal about the initial stakeholder analysis? (4 marks)

---

**Model Answer:**

**(a) Critique of current stakeholder engagement approach (6 marks):**

**Done correctly:**
- Power/Interest grid has been properly constructed — high-power stakeholders (CEO, CFO, CRO) correctly identified as "Engage Actively"
- FCA correctly placed as "Manage Closely" — High Power (regulatory authority to mandate changes or impose sanctions) despite Low Interest in day-to-day architecture
- External stakeholders (Retail Customers, IT Vendors) identified
- Stakeholder analysis conducted early in Phase A — correct timing

**Missed/Incorrect:**
- **Head of IT Operations misclassified.** Medium Power / High Interest should be "Keep Informed" — but someone with detailed technical knowledge that can identify a delivery-critical feasibility concern should arguably be "Engage Actively" or at minimum actively consulted. Their exclusion from Phase A workshops is a significant gap.
- **IT Vendors (Low Power / High Interest — Keep Informed) may be under-engaged.** If the vendors must deliver platform components within the proposed timeframe, they are delivery-critical and should be consulted on feasibility.
- **No mention of Architecture Board.** The Architecture Board should be identified as a governance stakeholder from Phase A.
- **Stakeholder Engagement Plan not yet produced.** Power/Interest grid is the analysis; the Plan (how/when/what to communicate) must be derived from it.

**(b) Managing the three-way conflict (8 marks):**

**Step 1: Document all three concerns formally**
- CEO: Competitive imperative — digital platform live within 9 months
- CRO: Regulatory requirement — FCA SS1/21 ORA mandatory before go-live (12 months minimum)
- CFO: Budget constraint — cost of either timeline must be justified; risk of over-run

**Step 2: Identify the non-negotiable**
The FCA SS1/21 Operational Resilience Assessment is a **regulatory constraint** — it is not negotiable at the architecture level. Non-compliance would expose FinanceCo to FCA enforcement action (fines, remediation orders). The CRO's concern is therefore the binding constraint.

**Step 3: Explore Transition Architecture options**
Design a two-stage Transition Architecture:
- **TA1 (9 months):** Launch a Minimum Viable Digital Banking product — mobile app, basic current account functionality, online onboarding — scoped specifically to NOT require full Operational Resilience scope (e.g., the ORA threshold for systemic impact may be triggered only at full platform scale). This satisfies the CEO's competitive response requirement.
- **TA2 (12 months):** Complete ORA; expand to full digital banking platform capability; onboard all retail customer segments. This satisfies the CRO's regulatory compliance requirement.

**Step 4: Present cost analysis to CFO**
- Cost of TA1 (9 months) for MVP launch
- Incremental cost of TA2 (months 10–12) for full compliance
- Cost of NOT launching at 9 months (competitor market share loss, brand risk)
- Cost of non-compliance with FCA ORA (regulatory penalty risk)
The CFO can then make an informed governance decision.

**Step 5: Escalate to Steering Committee**
All three stakeholders are High Power — this conflict cannot be resolved at architecture working level. The Architecture Vision document should present the Transition Architecture option and escalate for Steering Committee approval. The Architecture Board provides architectural input; the Steering Committee makes the strategic/financial decision.

**(c) Head of IT Operations' concern and lessons from initial analysis (4 marks):**

**Handling the concern:**
The Head of IT Operations has raised a concern that the architecture is technically undeliverable in either proposed timeline without additional resources. This is a Phase A feasibility concern that, if correct, invalidates the Architecture Vision.

The Architect must:
1. Immediately include the Head of IT Operations in the Phase A process — conduct a dedicated technical feasibility workshop
2. Formally document the concern in the Stakeholder Engagement Plan
3. Commission a Technical Feasibility Assessment to quantify the resource gap
4. If validated, raise a formal constraint in the Architecture Requirements Specification: "Additional [N] FTE technical resources required to deliver cloud migration within [timeline]"
5. Present to CFO and CEO as a constraint — resource cost is a budget implication; timeline may slip without additional investment

**Lessons from initial analysis:**
- **Power/Interest grids can misclassify based on organisational hierarchy rather than actual influence.** The Head of IT Operations has low formal power but HIGH influence over delivery feasibility — a feasibility veto is effectively a form of power.
- **Technical feasibility stakeholders must always be engaged in Phase A**, not just business and governance stakeholders. The architecture cannot be visioned without understanding delivery constraints.
- **"Interest" ≠ "Concern."** High Interest means the stakeholder cares about the outcome — high interest combined with critical technical knowledge makes someone a critical Phase A input, regardless of their formal power level.

---

### Practitioner Scenario 2 — NHS Trust: Managing Clinical and Corporate Stakeholder Tensions

**Background:**
A large NHS Foundation Trust is undertaking an ADM cycle to replace its 15-year-old Patient Administration System (PAS) with a modern Electronic Patient Record (EPR) system. The Trust has 6,500 staff including 800 clinicians. The programme has a budget of £22M over 3 years.

**Stakeholder landscape:**

| Stakeholder | Power | Interest | Key Concerns |
|-------------|-------|----------|--------------|
| CEO | High | High | Patient safety; financial; CQC rating; political visibility |
| Medical Director | High | High | Clinical workflow impact; patient safety; consultant engagement |
| CFO | High | High | £22M budget adherence; benefits realisation |
| CIO | High | High | Technical delivery; data migration; integration with 14 systems |
| Consultant Body (800 clinicians) | Medium | High | System usability; workflow disruption; training burden; data access during cutover |
| Nursing Leadership | Medium | High | Bedside documentation; mobile access; medication safety |
| ICO (Information Commissioner) | High | Low | GDPR compliance; patient data protection; consent management |
| EPR Vendor (EPIC) | Low | High | Contract terms; customisation scope; go-live support |
| Patients | Low | High | Data privacy; continuity of care; appointment management |

**Situation:** The Medical Director (High Power / High Interest) has strong concerns about clinical workflow disruption during system cutover. The Consultant Body has threatened to raise a formal concern with the CQC (Care Quality Commission) if the go-live plan does not include an adequate "clinical parallel run" period. However, a clinical parallel run (running old and new systems simultaneously) would cost an additional £1.8M and extend the programme by 4 months, threatening the CFO's budget and timeline targets.

**Questions:**

**(a)** The Consultant Body is classified as "Medium Power / High Interest" but has threatened to escalate to the CQC. How should this change the stakeholder engagement approach? (6 marks)

**(b)** How should the Architect resolve the conflict between the Medical Director's clinical safety requirements and the CFO's budget/timeline constraints? (8 marks)

**(c)** What Architecture Views should be designed specifically for: (i) the Medical Director, and (ii) the CFO? (4 marks)

---

**Model Answer:**

**(a) Consultant Body CQC escalation threat — revised engagement approach (6 marks):**

**Immediate reclassification required.** The Consultant Body's ability to escalate to the CQC (Care Quality Commission — the NHS regulator with the power to suspend services, impose improvement notices, or trigger special measures) transforms their effective power from Medium to HIGH. This is an example of "coalition power" — low-power stakeholders with access to high-power external entities acquire proxy power.

**Revised classification:** Consultant Body → High Power / High Interest → **Engage Actively**

**Revised engagement strategy:**
1. **Immediate direct engagement:** The Chief Architect and Medical Director jointly convene a Clinical Advisory Group comprising senior consultants, ward leads, and nursing leadership within the next two weeks.
2. **Understand the specific concerns:** The threat to escalate suggests the Consultants feel unheard. Document their specific clinical safety concerns about cutover — what exactly do they fear? (data loss during migration? lack of training? system downtime during emergencies?)
3. **Involve them in solution design:** Invite Clinical Leads to co-design the go-live and cutover approach — they become part of the solution rather than opponents.
4. **Create a Clinical Architecture View:** Develop a view specifically showing the EPR workflow, clinical data migration approach, training plan, and emergency downtime procedures. This directly addresses their data access concern.
5. **Establish a Clinical Safety Board sub-group:** A formal governance forum (Medical Director chairs; Clinical Leads participate) that reviews and approves the clinical cutover plan — this gives them formal power over go-live decision, preventing the need to escalate externally.

The CQC escalation threat is a signal of stakeholder mismanagement. The corrective action is engagement, not avoidance.

**(b) Resolving Medical Director vs CFO conflict (8 marks):**

**Step 1: Understand both concerns precisely**
- Medical Director: Clinical parallel run required for patient safety — both PAS and EPR running simultaneously during cutover to allow rollback if EPR fails in a clinical emergency
- CFO: £22M budget cap; 3-year timeline; £1.8M additional cost and 4-month extension are not approved

**Step 2: Assess the patient safety risk**
Patient safety in an NHS context is a legal and regulatory obligation — the Trust Board has a legal duty of care to patients. A clinical system failure during EPR go-live that results in patient harm would expose the Trust to: CQC enforcement; NHS Resolution claims; judicial review; reputational damage worth far more than £1.8M. The Medical Director's concern is NOT optional.

**Step 3: Explore alternative approaches to clinical parallel run**
Rather than a full parallel run (full cost £1.8M), explore:

| Option | Cost | Risk | Description |
|--------|------|------|-------------|
| **Full parallel run (4 months)** | +£1.8M | Low | Both systems run simultaneously; full rollback capability |
| **Shadow running (2 months)** | +£0.6M | Medium | EPR used for documentation; PAS retained as read-only reference |
| **Phased ward-by-ward go-live** | +£0.3M | Low-Medium | EPR deployed one ward at a time; rollback per ward is manageable |
| **Hot standby with rapid rollback** | +£0.2M | Medium | EPR live; PAS maintained in standby with 2-hour rollback SLA |
| **No parallel run (big bang)** | £0 | Very High | Full cutover weekend; PAS decommissioned |

**Step 4: Architecture Board and Steering Committee escalation**
Present options with risk-adjusted cost analysis to:
- Medical Director and Clinical Safety Board: Which options adequately address patient safety?
- CFO and Programme Board: Which options are within budget tolerance?

If phased ward-by-ward go-live (£0.3M additional) is accepted by Medical Director as clinically safe, it represents a £1.5M saving versus the full parallel run — within potential budget contingency.

**Step 5: Document as an Architecture Decision**
Record the decision (including who approved it, what alternatives were considered, and what patient safety risks were accepted) as an Architecture Decision Record.

**(c) Architecture Views for Medical Director and CFO (4 marks):**

**Medical Director's Architecture View (clinical stakeholder):**
The Medical Director's concerns are clinical workflow, patient safety, and data integrity during cutover. The view should include:
- EPR clinical workflow diagrams (how clinical documentation changes)
- Clinical data migration plan (what patient data migrates, how, with what validation)
- Go-live and cutover approach (timeline, stages, rollback triggers)
- Emergency downtime procedures (what happens if EPR is unavailable during a clinical emergency)
- Training plan (who is trained, when, how, with what support)
- Clinical reporting and audit trail capabilities

**CFO's Architecture View (financial stakeholder):**
The CFO's concerns are cost, timeline, and benefits realisation. The view should include:
- Programme cost breakdown (capital vs. operational; implementation vs. licence)
- Timeline and milestone plan with key decision gates
- Benefits realisation plan (measurable benefits, measurement approach, benefit timing)
- Budget risk register (cost risks, probability, contingency)
- Return on investment analysis (NPV, IRR, payback period)
- Cost of NOT proceeding (ongoing maintenance of legacy PAS; operational inefficiency)

---

## 16. Revision Sheet — Stakeholder Management

```
╔══════════════════════════════════════════════════════════════════════════╗
║            STAKEHOLDER MANAGEMENT — TOGAF 10 REVISION SHEET             ║
╠══════════════════════════════════════════════════════════════════════════╣
║ SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap21.html        ║
╠══════════════════════════════════════════════════════════════════════════╣
║ DEFINITION                                                               ║
║  Stakeholder = Individual, team, or org with interest in/concern        ║
║  about the architecture                                                  ║
║  Concern = broader than requirement; includes fears, aspirations,        ║
║  political interests                                                     ║
╠══════════════════════════════════════════════════════════════════════════╣
║ POWER/INTEREST GRID                                                      ║
║  High Power / High Interest   → ENGAGE ACTIVELY (core stakeholders)     ║
║  High Power / Low Interest    → MANAGE CLOSELY  (prevent surprises)     ║
║  Low Power / High Interest    → KEEP INFORMED   (regular comms)         ║
║  Low Power / Low Interest     → MONITOR         (minimal effort)        ║
╠══════════════════════════════════════════════════════════════════════════╣
║ VIEW vs VIEWPOINT                                                        ║
║  Viewpoint = template/convention for constructing a View (the mould)    ║
║  View = actual representation for specific stakeholder concerns (cast)  ║
╠══════════════════════════════════════════════════════════════════════════╣
║ ADM TIMING                                                               ║
║  Preliminary Phase = Initial stakeholder identification                  ║
║  Phase A = Formal stakeholder analysis; Engagement Plan produced        ║
║  ALL Phases = Continuous engagement; plan updated                        ║
╠══════════════════════════════════════════════════════════════════════════╣
║ CONFLICT RESOLUTION                                                      ║
║  Document → Understand root cause → Explore options →                   ║
║  Escalate to Architecture Board → Record decision                        ║
╠══════════════════════════════════════════════════════════════════════════╣
║ CRITICAL EXAM POINTS                                                     ║
║  Stakeholder management is CONTINUOUS — not one-time Phase A activity   ║
║  Concerns are BROADER than requirements — include politics and culture   ║
║  Regulators = typically High Power / Low Interest → Manage Closely      ║
║  Different stakeholder groups MUST have different tailored Views         ║
║  Stakeholder power can change — P/I grid must be updated                ║
╠══════════════════════════════════════════════════════════════════════════╣
║ COMMON TRAPS                                                             ║
║  "Stakeholders = users" — regulators, vendors, sponsors are stakeholders║
║  "One view fits all" — EACH group needs a View for THEIR concerns       ║
║  "Stakeholder analysis is done once" — it is CONTINUOUS                 ║
║  "Low power stakeholders can be ignored" — coalition power; media risk  ║
╚══════════════════════════════════════════════════════════════════════════╝
```

---

*Last updated: 2025 | TOGAF 10 | Source: https://pubs.opengroup.org/togaf-standard/adm/chap21.html*

---

## 17. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Stakeholder** | An individual, team, organization, or class thereof having an **interest in, or concerns relative to**, the outcome of the architecture | NOT only the sponsor or the paying customer — anyone materially affected is a stakeholder |
| **Concern** | An interest in a system relevant to one or more of its stakeholders | NOT a requirement — a concern is an *area of interest*; a requirement is a *stated need* |
| **Stakeholder Map** | The artifact identifying stakeholders, their concerns, their influence, and the views that will address them | NOT an org chart and NOT a RACI — it maps **concerns to views** |
| **Power/Interest classification** | Positioning stakeholders by **level of power** and **level of interest** to decide engagement effort | NOT a judgement of importance as people — it is an engagement-planning device |
| **Key Players** | High power, high interest — engage closely and continuously | NOT simply "senior people" — a mid-level regulator contact can be a Key Player |
| **Keep Satisfied** | High power, low interest — keep content, do not overload with detail | NOT to be ignored — their power means unmanaged dissatisfaction is fatal |
| **Keep Informed** | Low power, high interest — provide information, use as advocates | NOT decision-makers, but frequently the best source of detail |
| **Minimal Effort / Monitor** | Low power, low interest — monitor without heavy engagement | NOT "irrelevant" — position can change as the engagement evolves |

---

## 18. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Stakeholder Management |
|--------|-----------------------------------------|
| **ADM** | Formally performed in **Phase A**, then maintained throughout every phase; the Communications Plan operationalises it |
| **Architecture Content Framework** | Produces the Stakeholder Map matrix and the Communications Plan; drives which **views** must be created |
| **Content Metamodel** | Stakeholders, concerns, drivers, goals, and objectives are motivation-extension entities |
| **Enterprise Continuum** | Influences reuse decisions — stakeholder concerns determine whether a generic asset is acceptable |
| **Architecture Repository** | Stakeholder maps and communications material are retained for reuse across engagements |
| **Architecture Governance** | Stakeholders staff the Architecture Board; governance decisions require the right stakeholders at the table |
| **Views and Viewpoints** | **The direct consumer** — every view exists to address the concerns of identified stakeholders |

---

## 19. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Definitions of stakeholder and concern; the classification categories | How to engage a specific difficult stakeholder configuration |
| **Typical stem** | "What is a stakeholder concern?" | "A powerful divisional director has disengaged and is briefing against the programme. What should the architect do?" |
| **Correct-answer signal** | Stakeholder = interest/concern in the outcome; concern ≠ requirement | Re-classify and engage **proportionately to power and interest**, addressing their specific concerns with targeted views |
| **Distractor style** | Restricting stakeholders to sponsors or users | Options that escalate immediately, ignore the stakeholder, or produce one generic pack for everyone |

**Flag:** Practitioner scenarios test **differentiated engagement**. A single "communicate more" or "send the full architecture pack to everyone" option is always available and is never the best answer — the assessor wants engagement tailored to each stakeholder's power, interest, and concerns.

---

## 20. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Stakeholder vs sponsor | The sponsor is **one** stakeholder; stakeholders include anyone with an interest or concern |
| Concern vs requirement | Concern = **area of interest**; requirement = **stated, testable need** |
| Stakeholder Map vs org chart | The map records **concerns and influence**, not reporting lines |
| Stakeholder Map vs Communications Plan | Map = **who and what they care about**; Plan = **how and when you engage** |
| Which phase | Stakeholder management is performed in **Phase A** and sustained throughout |
| Views for everyone | Each **view** targets specific stakeholders' **concerns** — one universal document is an anti-pattern |
| Power vs seniority | Power is **influence over the outcome**, not job title |
| Keep Satisfied vs Minimal Effort | Both have low interest — the difference is **power**, and it changes everything |

---

## 21. 30-Second Memory Aid

**The grid — "Power up, Interest across":**

```
              HIGH POWER
                  |
   KEEP SATISFIED | KEY PLAYERS
   (low interest) | (high interest)
  ----------------+------------------  
   MINIMAL EFFORT | KEEP INFORMED
   (monitor)      | (advocates)
                  |
              LOW POWER
        LOW INTEREST -> HIGH INTEREST
```

**One-line rule — "Match the effort to the power; match the content to the concern."**

```
+======================================================================+
| STAKEHOLDER MANAGEMENT - ONE BOX                                     |
+======================================================================+
| WHEN  : formally in PHASE A, sustained through every phase           |
| STEPS : 1 IDENTIFY stakeholders                                      |
|         2 CLASSIFY by power and interest                             |
|         3 CAPTURE their concerns                                     |
|         4 SELECT viewpoints -> produce VIEWS that address concerns   |
|         5 ENGAGE via the Communications Plan                         |
+======================================================================+
| OUTPUTS: Stakeholder Map matrix - Communications Plan                |
|          input to the required set of Architecture Views             |
+======================================================================+
| x Concern != requirement                                             |
| x One generic pack for all stakeholders is never the best answer     |
| x Power = influence over outcome, NOT seniority                      |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm-techniques/
