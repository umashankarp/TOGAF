# 22 — Architecture Capability and Maturity

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Official Source:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap06.html
> **Supporting Reference:** https://www.opengroup.org/togaf · https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Purpose of Architecture Capability

**Architecture Capability** refers to the ensemble of people, processes, information, and technology that enables an enterprise to practice Enterprise Architecture effectively. It is the organisational infrastructure upon which all ADM work depends.

**Architecture Maturity** is the measure of how well-developed that capability is — how consistently, effectively, and efficiently the enterprise can apply architecture methods to deliver business value.

> **Key principle:** TOGAF cannot be applied effectively without first establishing the Architecture Capability. This is why the **Preliminary Phase** — which establishes Architecture Capability — must be completed before any ADM cycle begins.

Without Architecture Capability:
- Architects lack authority to make or enforce decisions
- No agreed methods, standards, or governance processes
- Architecture work is ad hoc and inconsistent
- Stakeholders do not understand or respect architecture outcomes

```
ARCHITECTURE CAPABILITY AS THE FOUNDATION FOR ADM
====================================================

  ┌─────────────────────────────────────────────────────────────────┐
  │  ARCHITECTURE CAPABILITY (established in Preliminary Phase)     │
  │                                                                 │
  │  People + Process + Information + Technology + Governance       │
  └─────────────────────────────────────────────────────────────────┘
                              │
                              │ enables
                              ▼
  ┌─────────────────────────────────────────────────────────────────┐
  │  ADM CYCLE (Phases A through H + Requirements Management)       │
  │                                                                 │
  │  Architecture work can only be effective when capability        │
  │  is established and maintained                                  │
  └─────────────────────────────────────────────────────────────────┘
```

---

## 2. Five Dimensions of Architecture Capability — PPTCG Framework

Architecture Capability is assessed and developed across five dimensions (PPTCG):

```
FIVE DIMENSIONS OF ARCHITECTURE CAPABILITY (PPTCG)
====================================================

  P — PEOPLE
  ──────────
  • Architects at all levels (Enterprise, Domain, Solution)
  • Roles clearly defined and staffed
  • Competency frameworks established
  • Training and development programmes
  • Architecture community of practice

  P — PROCESS
  ───────────
  • ADM methodology adopted and documented
  • Architecture review processes defined
  • Governance and compliance processes
  • Architecture lifecycle management
  • Change management processes

  T — TECHNOLOGY (Tools and Information)
  ──────────────────────────────────────
  • Architecture Repository tooling
  • Modelling tools (ArchiMate, BPMN)
  • Collaboration platforms
  • Document management

  C — CULTURE
  ───────────
  • Architecture respected and supported by leadership
  • Business stakeholders engage with architecture process
  • "Architecture-first" mindset across IT delivery
  • Trust between architecture function and delivery teams

  G — GOVERNANCE
  ──────────────
  • Architecture Board established and empowered
  • Governance frameworks defined
  • Architecture standards and principles agreed
  • Compliance and waiver processes operational
```

| Dimension | Key Questions | Capability Indicators |
|-----------|--------------|----------------------|
| **People** | Are the right roles filled? Are architects competent in TOGAF? | Certified architects; defined career paths; succession planning |
| **Process** | Is there a defined, repeatable architecture process? | ADM documented; architecture reviews scheduled; governance meetings regular |
| **Technology** | Are tools in place to support architecture work? | Architecture Repository operational; modelling tools licensed; repository populated |
| **Culture** | Do stakeholders value and engage with architecture? | CxO sponsorship; architecture deliverables referenced in projects; reviews attended |
| **Governance** | Is there authority to make and enforce decisions? | Architecture Board with terms of reference; waiver process; compliance tracking |

---

## 3. Architecture Maturity Models

TOGAF references several Architecture Maturity Models to assess current maturity and set target maturity levels:

### 3.1 The TOGAF Architecture Maturity Framework

TOGAF describes maturity using a five-level model aligned with industry-standard capability maturity concepts:

```
TOGAF ARCHITECTURE MATURITY LEVELS
=====================================

  LEVEL 5: OPTIMISING
  ────────────────────
  Architecture capability continuously improved.
  Metrics drive innovation in practice.
  Architecture adapts proactively to strategic change.
  Quantified performance benchmarked externally.

  LEVEL 4: MANAGED
  ─────────────────
  Architecture process measured and controlled.
  Quantitative targets for architecture outcomes.
  Governance metrics tracked; trends analysed.
  Architecture outcomes predictable and consistent.

  LEVEL 3: DEFINED
  ──────────────────
  Architecture process standardised enterprise-wide.
  All architects follow the same documented method.
  Architecture Repository fully operational.
  Governance processes consistently applied.

  LEVEL 2: REPEATABLE
  ────────────────────
  Architecture process exists but not fully documented.
  Individual architects apply similar methods informally.
  Some reuse of previous architectures.
  Limited governance; Architecture Board may exist.

  LEVEL 1: INITIAL
  ─────────────────
  Architecture work is ad hoc and unpredictable.
  No defined process; output depends on individual.
  No Architecture Repository; limited governance.
  Architecture is reactive, not proactive.

  LEVEL 0: NONE / ABSENT
  ───────────────────────
  No formal architecture practice exists.
  Architecture done informally as part of projects.
  No governance; no common vocabulary.
```

### 3.2 The US Department of Commerce Architecture Capability Maturity Model (ACMM)

```diagram
{
  "type": "layers",
  "title": "ACMM — six maturity levels",
  "layers": [
    {
      "title": "Level 5 — Measured",
      "text": "Architecture process is measured and continuously improved",
      "tone": "pass"
    },
    {
      "title": "Level 4 — Managed",
      "text": "Architecture process is managed and monitored",
      "tone": "pass"
    },
    {
      "title": "Level 3 — Defined",
      "text": "Defined architecture, including detailed written procedures",
      "tone": "accent"
    },
    {
      "title": "Level 2 — Under Development",
      "text": "Architecture process is being developed",
      "tone": "flag"
    },
    {
      "title": "Level 1 — Initial",
      "text": "Informal architecture process underway",
      "tone": "flag"
    },
    {
      "title": "Level 0 — None",
      "text": "No architecture",
      "tone": "fail"
    }
  ],
  "notes": [
    "Each of the nine architecture capability areas is scored on this 0–5 scale."
  ],
  "source": {
    "label": "TOGAF Standard — Architecture Maturity Models",
    "url": "https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap06.html"
  }
}
```


TOGAF practitioners also reference the **Architecture Capability Maturity Model (ACMM)** originally developed by the US Department of Commerce, which assesses maturity across nine architecture capability areas:

| # | Architecture Capability Area | Assessment Focus |
|---|------------------------------|-----------------|
| 1 | Architecture Process | Is there a defined, repeatable EA process? |
| 2 | Architecture Development | Are architectures actually being produced? |
| 3 | Business Linkage | Are architectures tied to business strategy? |
| 4 | Senior Management Involvement | Do executives engage with architecture? |
| 5 | Operating Unit Participation | Do business units participate in architecture? |
| 6 | Architecture Communication | Is architecture effectively communicated? |
| 7 | IT Security | Is security integrated into architecture? |
| 8 | Architecture Governance | Is there a governance structure? |
| 9 | Architecture Measurement | Are architecture outcomes measured? |

### 3.3 The Gartner EA Maturity Model (Reference)

| Level | Name | Characteristics |
|-------|------|----------------|
| 1 | Informal | Ad hoc; no formal EA practice |
| 2 | Intentional | EA process defined; limited adoption |
| 3 | Standard | EA processes standardised; consistent adoption |
| 4 | Integrated | EA integrated with business planning; metrics tracked |
| 5 | Adaptive | EA continuously improved; drives strategic agility |

---

## 4. Establishing Architecture Capability — The Preliminary Phase Process

The Preliminary Phase is where Architecture Capability is established and assessed:

```
PRELIMINARY PHASE — CAPABILITY ESTABLISHMENT STEPS
=====================================================

  Step 1: Define Scope
  ─────────────────────
  Determine which organisational units are in scope
  Identify geographic, business, and technology boundaries
  Agree architecture scope with sponsors

  Step 2: Identify Governance and Support Frameworks
  ───────────────────────────────────────────────────
  Select applicable TOGAF components
  Identify existing frameworks (ITIL, COBIT, PRINCE2, etc.)
  Plan integration with existing governance

  Step 3: Define Architecture Principles
  ────────────────────────────────────────
  Develop initial set of Architecture Principles
  Validate with senior stakeholders
  Store in Architecture Repository

  Step 4: Assess Architecture Maturity
  ──────────────────────────────────────
  Conduct maturity assessment (current state)
  Identify gaps against target maturity
  Develop Architecture Capability roadmap

  Step 5: Identify Architecture Roles
  ─────────────────────────────────────
  Define all required architecture roles
  Identify existing staff for roles
  Plan hiring, training, or contracting

  Step 6: Establish Architecture Repository
  ──────────────────────────────────────────
  Select and configure tooling
  Import TRM/III-RM as Foundation Architecture
  Establish initial repository content

  Step 7: Establish Architecture Governance
  ──────────────────────────────────────────
  Establish Architecture Board
  Define Terms of Reference
  Define governance processes
  Define compliance and waiver procedures
```

---

## 5. Architecture Roles and Responsibilities

A mature Architecture Capability requires clearly defined roles:

```
ARCHITECTURE ROLES HIERARCHY
==============================

  Chief Architect / Head of Architecture
  ────────────────────────────────────────
  • Overall accountability for architecture capability
  • Reports to CTO or CIO
  • Chairs Architecture Board
  • Sponsors architecture capability development

  Enterprise Architect
  ─────────────────────
  • Cross-domain architecture integration
  • Oversees full ADM cycle
  • Manages Architecture Vision and Strategy
  • Coordinates domain architects

  Domain Architects (Business / Data / Application / Technology)
  ───────────────────────────────────────────────────────────────
  • Lead architecture within their domain
  • Develop domain-specific architectures (Phases B, C, D)
  • Populate Architecture Repository for their domain
  • Participate in Architecture Board reviews

  Solution Architect
  ───────────────────
  • Bridge between architecture and delivery
  • Develop Solution Architecture for specific projects
  • Select SBBs from SIB; apply ABBs
  • Attend Architecture Review Board for project compliance

  Architecture Analyst
  ─────────────────────
  • Supports architects with research and documentation
  • Maintains Architecture Repository
  • Conducts stakeholder analysis
  • Prepares architecture deliverables
```

| Role | TOGAF ADM Primary Involvement | Key Output |
|------|------------------------------|-----------|
| Chief Architect | Preliminary Phase; Architecture Board | Architecture Capability Framework |
| Enterprise Architect | Phases A, E, F; oversight of B–D | Architecture Vision; Integration Architecture |
| Business Architect | Phase B | Business Architecture Definition |
| Data Architect | Phase C (Data) | Data Architecture Definition |
| Application Architect | Phase C (Application) | Application Architecture Definition |
| Technology Architect | Phase D | Technology Architecture Definition |
| Solution Architect | Phase E; project governance | Solution Architecture Document |

---

## 6. Architecture Governance as Part of Capability

Architecture Governance is a core component of Architecture Capability:

```
ARCHITECTURE GOVERNANCE COMPONENTS
=====================================

  Architecture Board
  ───────────────────
  • The primary governance body
  • Approves major architecture decisions
  • Reviews and approves Architecture Principles
  • Issues dispensations (waivers) for non-compliance
  • Reviews and accepts architecture deliverables
  • Typically 5–12 members; cross-functional

  Architecture Compliance Reviews
  ────────────────────────────────
  • Projects reviewed against approved architectures
  • Conducted at key project milestones
  • Outputs: Compliant / Non-Compliant / Conditional
  • Non-compliant projects escalated to Architecture Board

  Architecture Decision Records (ADRs)
  ──────────────────────────────────────
  • Formal record of significant architecture decisions
  • Includes: decision, rationale, alternatives considered, implications
  • Referenced in future architecture work
  • Stored in Architecture Repository

  Dispensations (Waivers)
  ────────────────────────
  • Formal permission to deviate from approved architecture
  • Issued by Architecture Board
  • Time-limited; conditions attached
  • Tracked and monitored for compliance
```

---

## 7. Architecture Capability Roadmap

Developing Architecture Capability requires a phased roadmap:

```
ARCHITECTURE CAPABILITY DEVELOPMENT ROADMAP
=============================================

  Year 1: Foundations (Level 1 → Level 2)
  ─────────────────────────────────────────
  Q1: Establish Architecture Board; appoint Chief Architect
  Q2: Define Architecture Principles; publish to Architecture Repository
  Q3: Train architecture team in TOGAF; adopt ADM methodology
  Q4: Complete first ADM cycle (limited scope pilot)
  Target Maturity: Level 2 (Repeatable)

  Year 2: Standardisation (Level 2 → Level 3)
  ─────────────────────────────────────────────
  Q1: Document ADM process; publish Architecture Method
  Q2: Full Architecture Repository operational; TRM/III-RM imported
  Q3: Architecture review process standardised; compliance checks operational
  Q4: Standards Information Base populated; first annual architecture review
  Target Maturity: Level 3 (Defined)

  Year 3: Measurement (Level 3 → Level 4)
  ─────────────────────────────────────────
  Q1: Define architecture metrics; baseline current performance
  Q2: Architecture dashboard operational; monthly reporting to CTO
  Q3: Architecture value case completed; ROI demonstrated
  Q4: Architecture integrated into project lifecycle; gate reviews mandatory
  Target Maturity: Level 4 (Managed)

  Year 4+: Optimisation (Level 4 → Level 5)
  ───────────────────────────────────────────
  • Continuous improvement process
  • External benchmarking
  • Innovation in architecture practice
  • Architecture drives strategic agility
  Target Maturity: Level 5 (Optimising)
```

---

## 8. Measuring Architecture Value — Architecture Business Value

Architecture Capability must demonstrate business value to secure sustained investment:

```
ARCHITECTURE VALUE MEASUREMENT FRAMEWORK
==========================================

  QUANTITATIVE METRICS:
  ─────────────────────
  • Cost avoidance: Projects reusing existing BBs vs. building from scratch
  • Time to delivery: Architecture-led projects vs. non-architecture
  • Defect rate: Production incidents in architecture-compliant systems
  • Technology diversity: Number of distinct products in technology stack
  • Compliance: % projects passing architecture compliance review

  QUALITATIVE METRICS:
  ─────────────────────
  • Stakeholder satisfaction: Business satisfaction with architecture service
  • Strategic alignment: % business initiatives with architecture support
  • Risk reduction: Architecture risks identified and mitigated
  • Agility: Speed of response to strategic change

  EXAMPLE VALUE CASE (Real-world pattern):
  ──────────────────────────────────────────
  Architecture investment: £2M/year (team + tools)
  
  Demonstrated savings:
  • Technology rationalisation: £4.5M saved (reduced from 180 to 95 products)
  • Project reuse: £3.2M saved (BBs reused across 12 projects)
  • Incident reduction: £1.8M saved (architecture compliance reduced prod incidents)
  • Vendor negotiation: £2.1M saved (consolidated purchasing leverage)
  
  Total benefit: £11.6M; Cost: £2M; ROI: 480%
```

---

## 9. Architecture Capability Assessment — Maturity Assessment Process

Conducting a formal maturity assessment:

```
MATURITY ASSESSMENT PROCESS
=============================

  Step 1: Define Assessment Scope
  ────────────────────────────────
  • Which organisational units are assessed?
  • Which PPTCG dimensions are in scope?
  • Who participates? (architects, IT leadership, business stakeholders)

  Step 2: Select Assessment Model
  ────────────────────────────────
  • TOGAF Architecture Maturity framework
  • ACMM (if government/defence context)
  • Custom maturity model aligned to enterprise context

  Step 3: Conduct Assessment
  ───────────────────────────
  • Structured interviews with key stakeholders
  • Document review (process docs, deliverables, governance records)
  • Survey of architecture team and consumers
  • Workshop with Architecture Board

  Step 4: Score Maturity
  ──────────────────────
  • Rate each PPTCG dimension on 0–5 scale
  • Produce maturity spider chart (radar diagram)
  • Identify lowest-scoring areas (priority improvement areas)

  Step 5: Define Target Maturity
  ────────────────────────────────
  • Agree target maturity level with executive sponsor
  • Typically aim for 1–2 levels above current state
  • Balance ambition with organisational change capacity

  Step 6: Develop Improvement Plan
  ─────────────────────────────────
  • Specific actions per PPTCG dimension
  • Resources, timelines, owners assigned
  • Progress reviewed quarterly by Architecture Board
```

**Maturity Assessment Output — Spider Chart:**

```diagram
{
  "type": "radar",
  "title": "Architecture maturity spider chart (example)",
  "max": 5,
  "axes": [
    "People",
    "Process",
    "Technology",
    "Culture",
    "Governance"
  ],
  "series": [
    {
      "name": "Current state (average level 2.4)",
      "values": [
        3,
        3,
        3,
        2,
        1
      ]
    },
    {
      "name": "Target state (average level 4.0)",
      "values": [
        4,
        4,
        4,
        4,
        4
      ]
    }
  ],
  "notes": [
    "Priority gaps: Governance (1 → 4); Culture (2 → 4). Values are illustrative."
  ]
}
```

---

## 10. Architecture Capability in Different Organisational Contexts

### 10.1 Small/Medium Enterprise (SME)

**Characteristics:** Limited resources; architecture often performed by IT manager or CTO.

**Pragmatic approach:**
- Architecture Board = CTO + IT manager + 1 business representative
- Architecture Repository = SharePoint folder with templates
- ADM = simplified 5-phase approach (Preliminary + Vision + Architecture + Migration + Governance)
- Principles = 5–8 core principles (not the full TOGAF sample set)
- Target maturity: Level 2–3 (Repeatable to Defined)

### 10.2 Large Enterprise

**Characteristics:** Dedicated architecture function; hundreds of IT projects; global operations.

**Full capability approach:**
- Architecture Board = Chief Architect + domain architects + senior IT leadership + business representatives
- Architecture Repository = enterprise tool (Sparx EA, Bizzdesign, iServer, Mega)
- ADM = full TOGAF 10 cycle with domain-specific extensions
- Principles = 20–30 principles across all five categories
- Target maturity: Level 4–5 (Managed to Optimising)

### 10.3 Government / Public Sector

**Characteristics:** Statutory compliance requirements; political accountability; multiple stakeholders.

**Specific considerations:**
- Architecture Governance must align with public procurement rules
- Principles include Open Standards, Accessibility, Value for Money
- Architecture Repository shared across agencies (e.g., UK GDS Architecture)
- Target maturity: Level 3–4 (Defined to Managed)
- Architecture Board includes independent review (NAO, parliamentary oversight)

---

## 11. Real-World Examples Across Four Industries

### 11.1 Financial Services (Major UK Bank — Architecture Capability Transformation)

**Starting point:** Maturity Level 1 — architecture done informally by senior developers with no formal process, no Architecture Repository, and no Architecture Board.

**3-year transformation:**
- Year 1: Hired Chief Architect; established Architecture Board; 12 architects trained and TOGAF-certified; Architecture Repository (Bizzdesign) implemented
- Year 2: ADM methodology documented; all major projects required architecture review; SIB populated with 80 approved technology standards; first principles set agreed (22 principles)
- Year 3: Architecture integrated into IT investment approval; architecture metrics tracked monthly; Technology Diversity reduced from 210 to 118 distinct products

**Maturity progression:** 1.0 → 3.5 in 3 years

**Business value demonstrated:** £18M savings from technology rationalisation; 34% reduction in production incidents year-on-year; time-to-market for new digital products reduced by 40%.

### 11.2 Healthcare (NHS Trust — Building Architecture Capability)

**Context:** 850-bed NHS Trust; CDIO (Chief Digital and Information Officer) mandate to build EA capability.

**Key challenge:** Clinical culture resistance to "IT governance" — clinicians don't want architects in clinical decisions.

**Approach:**
- Reframed architecture as "Digital Clinical Safety" — architecture reviews protect patient safety
- Clinical informatics lead appointed as business architect (clinical credibility)
- Architecture Board includes Medical Director (senior clinical sponsor)
- Architecture Principles co-developed with clinical leadership ("Patient Safety First")
- Year 1 maturity target: Level 2 only — not Level 3 (realistic given culture change pace)

**Outcome:** Clinician engagement improved dramatically once architecture was linked to patient safety outcomes. Architecture compliance review integrated into Trust's clinical governance framework.

### 11.3 Government (Federal Agency — ACMM Assessment)

**Context:** US Federal agency required to conduct EA maturity assessment per OMB Circular A-130.

**ACMM Assessment Results:**

| ACMM Capability Area | Baseline Score | Target Score | Gap Priority |
|---------------------|---------------|-------------|-------------|
| Architecture Process | 2 | 4 | High |
| Architecture Development | 2 | 4 | High |
| Business Linkage | 1 | 3 | Critical |
| Senior Management Involvement | 1 | 3 | Critical |
| Operating Unit Participation | 2 | 3 | Medium |
| Architecture Communication | 2 | 3 | Medium |
| IT Security | 3 | 4 | Low |
| Architecture Governance | 1 | 4 | Critical |
| Architecture Measurement | 1 | 3 | High |

**Improvement focus (Year 1):** Business Linkage, Senior Management Involvement, Architecture Governance — the three "Critical" gaps.

### 11.4 Retail (E-Commerce Platform — Scaling Architecture Capability)

**Context:** Hyper-growth retailer scaling from £500M to £2B revenue in 3 years; architecture capability failing to keep pace.

**Problem:** Architecture team of 3 unable to review 150+ active projects; governance bottleneck.

**Solution — Distributed Architecture Model:**
- Enterprise Architecture team (3) → Strategic architecture + governance + standards
- Domain architects embedded in product teams (12 "embedded architects")
- Architecture Guilds for cross-team alignment (weekly 90-min meeting per domain)
- Architecture compliance: self-certification for low-risk changes; mandatory review for high-risk
- Architecture Repository: Backstage (open-source) — developers maintain their own service catalogue

**Maturity at scale:** Level 3 (Defined) maintained at scale by distributing architecture practice rather than centralising it.

---

## 12. Common Mistakes and Examiner Traps

| # | Mistake | Correct Understanding |
|---|---------|----------------------|
| 1 | Thinking Architecture Capability is established in Phase A | Architecture Capability is established in the **Preliminary Phase** — before any ADM cycle |
| 2 | Believing maturity is only about process documentation | Maturity assessment covers all five PPTCG dimensions: People, Process, Technology, Culture, Governance |
| 3 | Thinking Level 5 maturity is always the target | The appropriate target maturity depends on the organisation's strategic need; most organisations target Level 3–4 |
| 4 | Confusing Architecture Board with an IT steering committee | Architecture Board has specific mandate to review and approve architecture decisions; IT steering committees govern IT investment broadly |
| 5 | Believing Architecture Capability is the architecture function's responsibility alone | Architecture Capability requires executive sponsorship, business stakeholder engagement, and IT delivery team participation |
| 6 | Thinking maturity assessment is a one-time event | Maturity assessment should be repeated annually and after major organisational changes |
| 7 | Confusing Architecture Governance with IT Governance | Architecture Governance is a subset of IT Governance; IT Governance is broader (investment decisions, project approval, vendor management) |
| 8 | Believing TOGAF mandates a specific maturity model | TOGAF references maturity concepts but does not mandate a specific model; ACMM, Gartner, and other models are all compatible |
| 9 | Thinking Architecture Capability requires a large team | Architecture Capability can be established with 1–2 architects in a small enterprise; it's about having the right elements, not a large team |
| 10 | Confusing Dispensation with Architecture Waiver | Both terms mean the same thing in TOGAF — formal permission from the Architecture Board to deviate from approved architecture |

---

## 13. Frequently Confused Concepts

| Concept A | Concept B | Key Distinction |
|-----------|-----------|-----------------|
| **Architecture Capability** | **Architecture Maturity** | Capability = the set of assets (people, process, tools, governance) enabling EA; Maturity = how well-developed that capability is |
| **Architecture Board** | **IT Steering Committee** | Architecture Board = governance specifically for architecture decisions (technical/architectural scope); IT Steering = broader IT investment and programme governance |
| **Architecture Governance** | **IT Governance** | Architecture Governance = subset focused on architecture decisions; IT Governance = enterprise-wide IT oversight including investment, risk, and compliance |
| **Dispensation** | **Architecture Waiver** | Same concept, different terms; formal Architecture Board permission to deviate from approved architecture — TOGAF uses both terms |
| **Preliminary Phase** | **Phase A** | Preliminary = establishes EA Capability (before ADM cycle); Phase A = first phase of ADM cycle (produces Architecture Vision for a specific engagement) |
| **Architecture Capability** | **Enterprise Architecture** | Architecture Capability = the organisational infrastructure enabling EA practice; Enterprise Architecture = the actual architectural work (the ADM output) |

---

## 14. Foundation Exam Questions and Model Answers

**Q1. In which ADM phase is Architecture Capability established?**
A: The **Preliminary Phase** — before the first ADM cycle begins. The Preliminary Phase establishes the governance, processes, principles, tools, and people (Architecture Capability) that all subsequent ADM work depends upon.

**Q2. What are the five dimensions of Architecture Capability assessed in TOGAF?**
A: **PPTCG** — (1) **People** (roles, skills, competencies), (2) **Process** (ADM methodology, governance processes), (3) **Technology** (tools, Architecture Repository), (4) **Culture** (stakeholder engagement, leadership support), (5) **Governance** (Architecture Board, compliance processes, standards).

**Q3. What is the role of the Architecture Board in Architecture Governance?**
A: The **Architecture Board** is the primary governance body for architecture. It approves Architecture Principles, reviews and accepts architecture deliverables, issues dispensations for non-compliance, and ensures architecture decisions align with business strategy. It typically comprises the Chief Architect plus domain architects and senior business/IT stakeholders.

**Q4. What is a Dispensation in TOGAF Architecture Governance?**
A: A **Dispensation** (also called a waiver) is formal permission granted by the Architecture Board for a project or system to deviate from the approved architecture. It is time-limited, has conditions attached, and is tracked and monitored. Dispensations require documented rationale and an approved remediation plan.

**Q5. What is an Architecture Compliance Review?**
A: An **Architecture Compliance Review** is a formal assessment of whether a project's design and implementation align with the approved architecture. Conducted at key project milestones, it results in one of three outcomes: Compliant (proceed), Conditionally Compliant (proceed with conditions), or Non-Compliant (stop; escalate to Architecture Board).

**Q6. What are the typical levels in an Architecture Maturity Model?**
A: Five levels: **Level 1 — Initial** (ad hoc, unpredictable); **Level 2 — Repeatable** (basic processes exist); **Level 3 — Defined** (standardised, documented processes); **Level 4 — Managed** (measured, quantitatively controlled); **Level 5 — Optimising** (continuous improvement, innovation). Level 0 (None/Absent) is sometimes added.

**Q7. What is the ACMM and how is it related to TOGAF?**
A: The **Architecture Capability Maturity Model (ACMM)** was developed by the US Department of Defense and assesses maturity across nine architecture capability areas. It is referenced in TOGAF as one of several maturity models that organisations can use to assess and develop their architecture capability. TOGAF does not mandate the ACMM but acknowledges it as a compatible and commonly used model.

**Q8. Why is Culture one of the five PPTCG dimensions?**
A: Culture is included because Architecture Capability cannot function without cultural support. Even with excellent people, processes, and tools, architecture fails if: business stakeholders don't engage with architecture processes; executive leadership doesn't sponsor and enforce architecture governance; delivery teams bypass architecture reviews. Cultural change is often the hardest and most important dimension to develop.

**Q9. What is the minimum viable Architecture Capability for a small enterprise?**
A: For a small enterprise, minimum viable Architecture Capability includes: (1) at least one architect with TOGAF competency; (2) a small set of Architecture Principles (5–10); (3) a basic Architecture Repository (even a SharePoint folder with templates); (4) a lightweight governance process (even a single reviewer sign-off); and (5) executive awareness and support. Level 2 maturity is a realistic initial target.

**Q10. How does Architecture Capability development relate to the Preliminary Phase outputs?**
A: The **Preliminary Phase outputs** directly establish Architecture Capability: the Architecture Principles, Architecture Governance Framework, Architecture Repository structure, and tailored ADM are all established in the Preliminary Phase. Together, these outputs constitute the starting Architecture Capability upon which all subsequent ADM cycles depend.

---

## 15. Practitioner Scenarios

### Scenario 1: Architecture Capability Gap Assessment at a Merger

**Background:** Two insurance companies have merged. InsureCo A has a mature EA capability (Level 3); InsureCo B has no formal EA practice (Level 1). The merged entity needs a single Architecture Capability within 18 months.

**Task:** Design an approach to establish a unified Architecture Capability.

**Model Answer:**

**Step 1 — Conduct Maturity Assessment of both organisations.**
Use PPTCG framework to assess both entities:

| Dimension | InsureCo A | InsureCo B | Merged Target (18m) |
|-----------|-----------|-----------|---------------------|
| People | Level 4 (10 architects, TOGAF certified) | Level 1 (2 developers calling themselves architects) | Level 3 |
| Process | Level 3 (ADM documented; reviews operational) | Level 1 (ad hoc) | Level 3 |
| Technology | Level 3 (Sparx EA repository) | Level 1 (SharePoint) | Level 3 |
| Culture | Level 3 (CTO sponsorship) | Level 1 (IT-driven, no business engagement) | Level 2 |
| Governance | Level 3 (Architecture Board operational) | Level 1 (no board) | Level 3 |

**Step 2 — Design unified Architecture Capability.**
- Adopt InsureCo A's ADM methodology as the baseline (not start from scratch)
- Extend InsureCo A's Architecture Board to include 2 InsureCo B representatives
- InsureCo B architects join InsureCo A's Architecture Repository (Sparx EA)
- Joint Architecture Principles workshop to agree merged set (taking best from both)
- InsureCo B architects enrolled in TOGAF Foundation training (immediate priority)

**Step 3 — 18-Month Roadmap:**
- Months 1–3: Unified Architecture Board; joint Architecture Principles; InsureCo B training
- Months 4–9: Unified Architecture Repository; single ADM process; first joint Architecture Review
- Months 10–15: Architecture compliance reviews for all major integration projects
- Months 16–18: First maturity re-assessment; target Level 3 across all dimensions

**Key risk:** Cultural integration is the hardest dimension. InsureCo B architects may resist InsureCo A's governance processes. Mitigation: joint workshop to co-create merged Principles; avoid "InsureCo A takes over" narrative.

---

### Scenario 2: Demonstrating Architecture Value to a Sceptical CFO

**Background:** The CFO of a global manufacturing company has questioned the £3M annual investment in the Architecture Function. She has asked for a business case demonstrating ROI within 90 days.

**Task:** Develop an architecture value case.

**Model Answer:**

**Step 1 — Identify value measurement categories.**
Four categories of architecture value:
1. **Cost avoidance** — costs prevented by architecture decisions
2. **Cost reduction** — existing costs reduced by architecture rationalisation
3. **Revenue enablement** — business outcomes delivered faster due to architecture
4. **Risk reduction** — incidents, compliance failures, or security breaches prevented

**Step 2 — Gather evidence (last 12 months).**

| Value Category | Evidence | Estimated Value |
|---------------|---------|----------------|
| Cost Avoidance | 8 projects reused existing BBs instead of building new (£180K avg. build avoided) | £1.44M |
| Cost Reduction | Technology rationalisation: 45 tools → 28; licence and support savings | £2.1M |
| Revenue Enablement | Architecture blueprint accelerated 3 digital products: estimated 6 months faster to market | £4.2M (revenue) |
| Risk Reduction | Architecture compliance review caught 2 security vulnerabilities before production | £1.8M (avoided breach cost, industry average) |

**Total estimated value: £9.54M**
**Total architecture investment: £3M**
**ROI: 218%**

**Step 3 — Address CFO's concerns.**
CFO concern: "How do I know architecture is causing these benefits?"
Response strategy:
- Show "with architecture" vs "without architecture" project comparison data
- Reference 3 projects that bypassed architecture review — 2 had major production incidents
- Show technology diversity trend: 180 products (2021) → 95 products (2024) — architecture-driven rationalisation
- Benchmark against industry: companies at Level 4 maturity have 35% lower IT operational costs (Gartner reference)

**Step 4 — Forward-looking value case.**
Investment of £3M next year projected to deliver:
- Technology rationalisation Phase 2: additional £1.5M savings
- Digital programme acceleration: 4 products in pipeline with architecture blueprints ready
- Security architecture programme: zero-trust implementation (avoiding £10M+ breach cost probability)

**Outcome:** CFO approves architecture budget; adds requirement for quarterly architecture value reporting to IT leadership team. This demonstrates the importance of tracking architecture metrics from the start.

---

## 16. Revision Sheet

```
╔══════════════════════════════════════════════════════════════════════════════╗
║       ARCHITECTURE CAPABILITY AND MATURITY — RAPID REVISION SHEET          ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  DEFINITION: Architecture Capability = people, process, technology,         ║
║  culture, and governance enabling effective EA practice.                     ║
║  Maturity = how well-developed that capability is (5-level scale).          ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  WHERE ESTABLISHED: Preliminary Phase (before any ADM cycle begins)         ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  5 DIMENSIONS — PPTCG:                                                       ║
║  P = People (roles, skills, competencies)                                    ║
║  P = Process (ADM, governance procedures)                                    ║
║  T = Technology (tools, Architecture Repository)                             ║
║  C = Culture (stakeholder engagement, leadership support)                    ║
║  G = Governance (Architecture Board, compliance, standards)                  ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  5 MATURITY LEVELS:                                                          ║
║  5 = Optimising (continuous improvement)                                     ║
║  4 = Managed (measured, quantitative control)                                ║
║  3 = Defined (standardised, documented enterprise-wide)                      ║
║  2 = Repeatable (basic process; limited governance)                          ║
║  1 = Initial (ad hoc, unpredictable)                                         ║
║  0 = None/Absent                                                             ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ARCHITECTURE BOARD:                                                         ║
║  • Primary governance body for architecture decisions                        ║
║  • Approves principles; accepts deliverables; issues dispensations           ║
║  • Dispensation = formal waiver for non-compliance (time-limited)           ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  VALUE MEASUREMENT CATEGORIES:                                               ║
║  Cost Avoidance · Cost Reduction · Revenue Enablement · Risk Reduction      ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  EXAM TRAPS:                                                                 ║
║  ✗ Capability established in Phase A → WRONG (Preliminary Phase)            ║
║  ✗ Maturity is only about process → WRONG (all 5 PPTCG dimensions)          ║
║  ✗ Level 5 always the target → WRONG (target matched to organisational need)║
║  ✗ Architecture Board = IT Steering Committee → WRONG (different scope)     ║
║  ✗ Dispensation = project failure → WRONG (legitimate governance tool)      ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

---

> **Official TOGAF Reference:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/chap06.html
> **TOGAF Standard Overview:** https://www.opengroup.org/togaf
> **Open Group Architecture Governance:** https://pubs.opengroup.org/togaf-standard/adm-practitioners/
> *TOGAF® is a registered trademark of The Open Group.*

---

## 17. Key Terms — Definition vs What It Is NOT

> **Accuracy flag — ACMM level names.** The maturity model TOGAF references is the US Department of Commerce **ACMM**, whose six levels are **0 None · 1 Initial · 2 Under Development · 3 Defined · 4 Managed · 5 Measured**. Some third-party material (and earlier sections of this guide) substitutes CMMI-style naming ending in "Optimising". Both are six levels 0–5; if a question lists "Under Development" at level 2 it is using the ACMM naming, which is the one TOGAF cites.

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Architecture Maturity Model** | A framework for assessing how capable and consistent an organization's architecture practice is, and for planning its improvement | NOT a measure of architecture *quality* — it measures the **practice**, not the designs |
| **ACMM** | Architecture Capability Maturity Model — the US DoC model TOGAF references, with **nine capability areas** assessed across **six levels (0–5)** | NOT CMMI, though it is CMMI-derived and often confused with it |
| **Maturity assessment** | The activity of scoring current capability, agreeing a target level, and identifying the gap | NOT an audit — its purpose is improvement planning, not blame |
| **Capability area** *(ACMM)* | One of the nine dimensions scored — including architecture process, architecture development, business linkage, senior management involvement, operating unit participation, architecture communication, IT security, architecture governance, and IT investment/acquisition strategy | NOT the four architecture domains — different axis entirely |
| **Target maturity** | The level the organization decides is appropriate for its context and ambition | NOT automatically level 5 — over-maturity is waste for many organizations |
| **CMMI** | Capability Maturity Model Integration — the general process maturity model from which architecture maturity models derive | NOT TOGAF-specific |
| **Maturity vs capability** | Maturity = **how consistently and repeatably** you do it; Capability = **whether you can do it at all** | NOT interchangeable, though the words often are in casual use |
| **When assessed** | Baseline maturity is assessed in the **Preliminary Phase**; re-assessed as the capability evolves | NOT a Phase G or Phase H activity, though results inform them |

---

## 18. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Architecture Maturity |
|--------|----------------------------------------|
| **ADM** | Assessed in the **Preliminary Phase** to size the architecture capability; informs how much of the ADM to adopt and how heavily to tailor |
| **Architecture Content Framework** | Maturity determines which deliverables the organization can realistically produce and sustain |
| **Content Metamodel** | Low maturity argues for a minimal metamodel; high maturity supports the full extensions |
| **Enterprise Continuum** | Mature organizations reuse further left (generic assets); immature ones rebuild organization-specific assets repeatedly |
| **Architecture Repository** | Repository completeness and currency are themselves maturity indicators |
| **Architecture Governance** | Governance effectiveness is one of the assessed capability areas; maturity and governance rise together |
| **Capability-Based Planning** | The maturity gap is expressed as **architecture capability increments** — the same planning technique applied to the EA function itself |

---

## 19. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | What maturity models are for; the levels; where assessment happens | What to do with an organization whose maturity does not support its ambition |
| **Typical stem** | "In which phase is architecture maturity assessed?" | "A firm at maturity level 1 wants full enterprise-wide governed architecture within six months. What should the architect advise?" |
| **Correct-answer signal** | Preliminary Phase; maturity measures the **practice** | Set a **realistic target maturity** and improve incrementally — do not attempt to jump multiple levels at once |
| **Distractor style** | Confusing maturity with architecture quality | Options that promise full maturity immediately, or that dismiss maturity work as unnecessary |

**Flag:** Practitioner scenarios reward **proportionality**. Recommending level 5 for a small organization, or full governance apparatus for a first architecture engagement, is the classic wrong answer — the assessor expects target maturity matched to business need.

---

## 20. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Maturity vs architecture quality | Maturity assesses **the practice**, not the designs it produces |
| ACMM vs CMMI | ACMM = **architecture-specific** (nine capability areas); CMMI = **general process maturity** |
| Number of levels | **Six** — levels **0 to 5**, because level 0 (None) exists |
| Where assessed | **Preliminary Phase** |
| Target level | Chosen to fit context — **level 5 is not automatically the goal** |
| Maturity vs capability | Maturity = **how repeatably**; capability = **whether at all** |
| Capability areas vs domains | ACMM capability areas are **not** the BDAT domains |
| Speed of improvement | Maturity rises **one level at a time** — multi-level jumps are not credible |

---

## 21. 30-Second Memory Aid

**Six levels — count from zero: "None, Initial, Under Development, Defined, Managed, Measured."**
> The trap is forgetting **level 0** exists — six levels, numbered 0–5.

**One-line framing — "Maturity is about the factory, not the product."**

```
+======================================================================+
| ARCHITECTURE MATURITY - ONE BOX                                      |
+======================================================================+
| MODEL : ACMM (US DoC) - referenced by TOGAF                          |
|         9 CAPABILITY AREAS  x  6 LEVELS (0-5)                        |
+======================================================================+
| LEVELS:  0 NONE                                                      |
|          1 INITIAL            ad hoc, hero-driven                    |
|          2 UNDER DEVELOPMENT  process emerging                       |
|          3 DEFINED            documented and understood              |
|          4 MANAGED            measured and enforced                  |
|          5 MEASURED           continuously improved                  |
|  [some material uses CMMI naming ending "Optimising" - same 0-5]     |
+======================================================================+
| ASSESSED IN: PRELIMINARY PHASE                                       |
| USED FOR   : sizing the architecture capability + tailoring the ADM  |
+======================================================================+
| x Maturity != architecture quality                                   |
| x Level 5 is NOT automatically the right target                      |
| x Do not skip levels - improve incrementally                         |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm-practitioners/
