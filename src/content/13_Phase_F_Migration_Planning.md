# 13 — Phase F: Migration Planning

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Source: https://pubs.opengroup.org/togaf-standard/adm/chap12.html
> Also: https://www.opengroup.org/togaf | https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Purpose

**Phase F (Migration Planning)** takes the Architecture Roadmap produced in Phase E and turns it into a detailed, actionable **Implementation and Migration Plan** — with costs, resources, timelines, risks, and formal project structures.

**The essential distinction:**
- Phase E answers: "WHAT needs to be done, and in what order?"
- Phase F answers: "HOW will it be resourced, funded, scheduled, and managed in detail?"

**Phase F is a planning phase, not an architecture phase.** It works with the Architecture Roadmap as input and produces the Implementation and Migration Plan as the primary output. Phase F does not redesign the architecture — it plans how to implement it.

**Phase F Objectives:**
1. Finalise the detailed Implementation and Migration Plan with confirmed resource allocations, budgets, and timelines
2. Confirm the transition architectures (from Phase E) are achievable within the confirmed constraints
3. Establish formal project structures to deliver the work packages
4. Create the Business Case for the programme (or update the existing one with confirmed costs)
5. Obtain approval from the relevant governance authorities to proceed to implementation
6. Update the Architecture Repository and Architecture Roadmap with Phase F outputs
7. Achieve sign-off by the Architecture Board and business stakeholders

---

## Official Steps of Phase F (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Confirm Management Framework Interactions for the Implementation and Migration Plan** | Align the plan with the enterprise's portfolio, project, operations and business planning frameworks. |
| 2 | **Assign a Business Value to Each Work Package** | Use the Business Value Assessment to rate each work package. |
| 3 | **Estimate Resource Requirements, Project Timings, and Availability/Delivery Vehicle** | Estimate what each work package needs and how it will be delivered. |
| 4 | **Prioritize the Migration Projects through the Conduct of a Cost/Benefit Assessment and Risk Validation** | Rank projects by cost, benefit and risk. |
| 5 | **Confirm Architecture Roadmap and Update Architecture Definition Document** | Finalize the roadmap and update the architecture documentation. |
| 6 | **Complete the Implementation and Migration Plan** | Finish the detailed plan. |
| 7 | **Complete the Architecture Development Cycle and Document Lessons Learned** | Close the cycle and record what was learned for the next one. |

---

## 2. Where Phase F Fits in the ADM Flow

```
Phase E: Architecture Roadmap (work packages, transition architectures)
        |
        v
Phase F: MIGRATION PLANNING       <== YOU ARE HERE
  (Implementation and Migration Plan; Business Case; Project Structures)
        |
        v
Phase G: Implementation Governance
  (Monitor conformance; Architecture Contracts; manage delivery)
        |
Phase H: Architecture Change Management
  (Manage architecture change after implementation)
```

**Phase F is the gateway to implementation.** After Phase F approval, the work packages move into Phase G (active implementation governed by the Architecture Board). Phase F is where the organisation formally commits resources and budget to delivering the architecture.

---

## 3. Core Concepts in Phase F

| Concept | Definition | Exam Significance |
|---|---|---|
| **Implementation and Migration Plan** | The detailed plan for implementing the target architecture: costs, resources, timelines, project structures, risks | Primary Phase F deliverable |
| **Business Case** | The financial and strategic justification for the implementation programme; includes costs, benefits, risks, ROI | Phase F produces or updates the Business Case |
| **Programme** | A collection of related projects managed in a coordinated way to deliver a strategic outcome | Phase F structures work packages into programmes and projects |
| **Project** | A temporary endeavour to deliver a specific output; delivers one or more work packages | Work packages (Phase E) become projects (Phase F) |
| **Portfolio** | All projects and programmes in an organisation; Phase F must align to the portfolio management function | Portfolio alignment prevents resource conflicts |
| **Business Value Assessment** | Scoring of work packages / projects by business value to support prioritisation | Phase F ranks projects by value to business |
| **Risk Assessment** | Identifying, scoring, and mitigating risks for each work package / project | Phase F adds detailed risk assessment to Phase E risk ratings |
| **Resource Plan** | Who is doing what, when, at what cost | Phase F produces detailed resource plans |
| **Benefit Realisation Plan** | A plan for measuring and realising the benefits promised in the Business Case | Phase F aligns benefit milestones to project deliverables |
| **Governance Framework** | The mechanisms for overseeing the implementation; links to Phase G | Phase F establishes how implementation will be governed |

---

## 4. Key Activities in Phase F

### 4.1 Confirm Management Framework Interactions for Phase F

Before doing detailed planning, Phase F confirms how the architecture programme will interact with:
- **Corporate Programme Management / PMO** — Which project management methodology? (PRINCE2, MSP, SAFe, Agile)
- **Portfolio Management** — How do the implementation projects fit into the broader portfolio? What competing priorities exist?
- **Benefits Management** — Who is accountable for realising benefits? When are benefits expected?
- **Risk Management** — What is the corporate risk management framework? How are programme risks escalated?
- **Financial Management** — How is budget allocated? What is the approval threshold for change requests?

### 4.2 Assign Business Value to Each Work Package / Project

Phase F performs a formal **Business Value Assessment** for each work package or project:

| Assessment Dimension | Description |
|---|---|
| **Financial value** | Revenue growth, cost reduction, cost avoidance; quantified in £/$ |
| **Strategic alignment** | Degree to which the project advances stated strategic objectives |
| **Regulatory compliance value** | Risk reduction from meeting regulatory requirements (fine avoidance, licence protection) |
| **Risk reduction value** | Reduction in operational, security, or business continuity risk |
| **Customer experience value** | Improvement in customer satisfaction, NPS, or customer retention |
| **Time to value** | How quickly benefits are realised after go-live |

This assessment is used to confirm and refine the prioritisation from Phase E (Architecture Roadmap).

### 4.3 Estimate Resource Requirements, Project Timings, and Availability

Phase F produces detailed resource plans:
- **Human resources:** Named individuals or roles by work package; skill requirements; availability windows
- **Technology resources:** Infrastructure, licences, cloud capacity, development tools
- **Financial resources:** Budget by project, by quarter, by year; confirmed with Finance
- **External resources:** Vendor contracts, SI partner engagements, specialist consultants

Phase F must account for **resource contention** — where the same people or budget are needed for multiple projects simultaneously. This is resolved by adjusting the Architecture Roadmap schedule.

### 4.4 Confirm and Update the Architecture Roadmap

Phase F may revise the Architecture Roadmap (from Phase E) based on:
- Confirmed resource availability (some work packages may need to be delayed due to resource constraints)
- Confirmed budget (some work packages may be deferred due to insufficient budget in a given year)
- Risk assessment (some work packages may be re-sequenced to reduce risk concentration)
- Stakeholder priorities (some business owners may accelerate or defer specific work packages)

**Important:** Any changes to the Architecture Roadmap at Phase F must be re-approved by the Architecture Board before being reflected in the Implementation and Migration Plan.

### 4.5 Generate the Implementation and Migration Plan

The **Implementation and Migration Plan** is the primary Phase F output. It contains:
- Programme structure (projects grouped into programmes, aligned to Transition Architectures)
- Detailed project schedules (Gantt charts; milestones; critical path)
- Resource allocations (who, what, when)
- Budget allocation (by project, by quarter)
- Risk register with mitigation plans
- Dependency map (cross-project dependencies)
- Benefit realisation plan (milestones for benefit measurement)
- Governance structure (reporting lines; decision-making authorities)

### 4.6 Complete Stakeholder Management Activities

Phase F requires extensive stakeholder engagement:
- Present the Implementation and Migration Plan to programme sponsors for approval
- Update the RACI (Responsible, Accountable, Consulted, Informed) for the implementation phase
- Agree benefit ownership (who is accountable for realising which benefits?)
- Obtain formal approval from the Architecture Board to proceed to Phase G

### 4.7 Review and Approve the Implementation and Migration Plan

Phase F concludes with formal approval:
- Architecture Board: confirms the plan maintains architectural integrity and the Transition Architectures are coherent
- Programme Board / Investment Board: confirms the business case and approves budget release
- Risk Committee (where applicable): confirms risks are acceptable and mitigated
- Executive Sponsor: final approval authority

---

## 5. Inputs and Outputs

### 5.1 Key Inputs to Phase F

| Input | Source |
|---|---|
| Architecture Roadmap (version 0.1) | Phase E |
| Work Package definitions | Phase E |
| Transition Architecture descriptions | Phase E |
| Consolidated Gaps, Solutions, Dependencies Matrix | Phase E |
| Architecture Definition Document (all domains) | Phases B, C, D |
| Architecture Requirements Specification | Accumulated from all phases |
| Business Transformation Readiness Assessment | Phase A |
| Architecture Principles | Preliminary Phase |
| Corporate programme management framework | Enterprise management |
| Portfolio management information | Portfolio function |

### 5.2 Key Outputs from Phase F

| Output | Description |
|---|---|
| **Implementation and Migration Plan** | Detailed plan: schedules, resources, budgets, risks, governance |
| **Finalized Architecture Roadmap** | Updated with confirmed project schedules and resource allocations |
| **Architecture Building Blocks (ABBs) updated** | Architecture Repository updated |
| **Architecture Contract (updated)** | Contracts refined based on confirmed project structures |
| **Business Case** | Full financial and strategic justification; costs, benefits, ROI |
| **Requests for Architecture Work** | For Phase G work packages; initiates Implementation Governance |

---

## 6. Implementation and Migration Plan — Structure

The Implementation and Migration Plan (primary Phase F deliverable) is structured around the Transition Architectures from Phase E:

```
IMPLEMENTATION AND MIGRATION PLAN
|
+-- Programme 1: Foundation Infrastructure (Transition Architecture 1)
|   |-- Project 1.1: Cloud Landing Zone (Q1–Q3 Year 1)
|   |-- Project 1.2: Identity and Access Management (Q1–Q2 Year 1)
|   |-- Project 1.3: API Gateway and Developer Portal (Q2–Q4 Year 1)
|
+-- Programme 2: Data Platform (Transition Architecture 1–2)
|   |-- Project 2.1: Data Lake Architecture (Q2 Year 1 – Q2 Year 2)
|   |-- Project 2.2: Master Data Management (Q3 Year 1 – Q1 Year 2)
|   |-- Project 2.3: Real-time Streaming Platform (Q1–Q3 Year 2)
|
+-- Programme 3: Application Modernisation (Transition Architecture 2–3)
|   |-- Project 3.1: CRM Replacement (Q1–Q4 Year 2)
|   |-- Project 3.2: ERP Modernisation (Q2 Year 2 – Q2 Year 3)
|   |-- Project 3.3: Legacy Decommission (Q3–Q4 Year 3)
|
+-- Programme 4: Customer Experience (Transition Architecture 3 / Target)
    |-- Project 4.1: Digital Channel Unification (Q1–Q3 Year 3)
    |-- Project 4.2: AI Personalisation Engine (Q2–Q4 Year 3)
```

---

## 7. The Business Case in Phase F

Phase F produces or updates the **Business Case** — the formal financial and strategic justification for the programme:

### 7.1 Business Case Components

| Section | Content |
|---|---|
| **Executive Summary** | Strategic rationale; total investment; expected returns; key risks |
| **Strategic Alignment** | How the programme advances corporate strategy; link to Architecture Vision |
| **Investment Required** | Total programme cost by year (CapEx, OpEx); resource costs; vendor costs |
| **Benefits** | Quantified financial benefits (revenue, cost savings, cost avoidance); non-financial benefits (risk reduction, compliance, customer satisfaction) |
| **Return on Investment (ROI)** | NPV, IRR, Payback Period; comparison to do-nothing scenario |
| **Risk Summary** | Top programme risks with mitigations; residual risk rating |
| **Dependencies and Assumptions** | Critical assumptions and their impact if violated |
| **Governance** | How the programme will be governed; escalation paths; decision authorities |
| **Recommendation** | Approve/Reject/Defer the programme investment |

### 7.2 Benefit Types in TOGAF

| Benefit Type | Examples |
|---|---|
| **Financial** | Cost reduction (infrastructure consolidation, headcount); revenue growth (new digital products); cost avoidance (legacy maintenance avoided) |
| **Risk Reduction** | Regulatory fine avoidance; reduction in data breach risk; improved business continuity |
| **Strategic** | Market share; competitive differentiation; customer experience improvement |
| **Operational** | Process efficiency (FTE hours saved); error reduction; cycle time reduction |
| **Compliance** | Meeting regulatory requirements (GDPR, BCBS 239, PCI DSS) that are mandatory (non-negotiable) |

---

## 8. Risk Management in Phase F

Phase F adds detailed risk assessment to the high-level risk ratings from Phase E:

### 8.1 Risk Categories

| Risk Category | Examples | Mitigation |
|---|---|---|
| **Technical Risk** | Unproven technology; integration complexity; data migration risk | Proof of Concept; phased rollout; data quality assessment |
| **Programme Risk** | Resource unavailability; budget overrun; scope creep | Governance controls; risk reserves; change control |
| **Business Risk** | Stakeholder resistance; process change failure; business disruption | Change management; training; pilot programmes |
| **Regulatory Risk** | Non-compliance with deadline; regulatory interpretation change | Legal review; regulatory engagement; compliance tracking |
| **Vendor/Third-party Risk** | Vendor financial failure; product discontinuation; SLA breach | Contractual protections; alternative sourcing; escrow |
| **Security Risk** | Data breach during migration; access control failures | Security architecture review; penetration testing; data masking |

### 8.2 Risk Scoring in Phase F

Phase F uses a standard risk matrix:
- **Impact** × **Probability** = **Risk Score**
- High risk scores require mitigation plans and risk owners
- Residual risk (after mitigation) is the risk accepted by the Architecture Board / Programme Board
- Programme-level risks above a threshold are escalated to the enterprise risk register

---

## 9. Portfolio and Programme Management Alignment

A key Phase F activity is aligning the Implementation and Migration Plan with corporate portfolio and programme management:

| Management Level | Definition | Phase F Interaction |
|---|---|---|
| **Portfolio** | Strategic set of all programmes and projects | Phase F checks the programme fits within the portfolio; no resource conflict with other programmes |
| **Programme** | Group of related projects delivering a common strategic outcome | Phase F structures work packages into programmes aligned to Transition Architectures |
| **Project** | Delivers specific output on a defined timescale | Work packages from Phase E become one or more projects in Phase F |
| **PMO (Programme Management Office)** | Central function supporting programme delivery | Phase F governance structure includes the PMO |

**Agile vs Waterfall in Phase F:**
- Traditional programmes use PRINCE2/MSP (waterfall project structures)
- Modern programmes use SAFe (Scaled Agile Framework) or other agile-at-scale methods
- TOGAF Phase F is methodology-agnostic; it supports both approaches
- The Implementation and Migration Plan should reflect the chosen methodology

---

## 10. Real-World Examples

### 10.1 Global Bank — Core Banking Transformation

**Context:** Phase E produced an Architecture Roadmap with 47 work packages. Phase F must translate this into a funded, resourced implementation plan for the bank's Investment Committee.

**Phase F Activities:**
- **Business Case:** Total programme investment £340M over 4 years; benefit case: £180M/year operational savings (post-Year 4) + £95M legacy infrastructure decommission cost avoidance; NPV at 5 years: £420M; IRR: 23%; Payback: 4.2 years
- **Resource plan:** 240 FTE programme staff (mix of internal + Big 4 SI partner); 3 specialist FinTech vendors (cloud banking platform); 8 dedicated Enterprise Architects
- **Risk:** Mainframe data migration rated CRITICAL risk; mitigation = dedicated parallel data validation workstream with 6-month overlap; contingency budget £25M held in reserve
- **Programme structure:** 5 programmes (Infrastructure; Data; Application Modernisation; Customer; Decommission) each with a Programme Manager and separate budget line
- **Approval:** Business Case approved by Investment Committee; £340M release authorised over 4 years; quarterly review gates

### 10.2 NHS England — National Digital Programme

**Context:** NHS Integrated Care System Phase E produced a phased Architecture Roadmap. Phase F must produce a plan compatible with NHS governance (NHS England approval; HM Treasury CDEL/RDEL accounting).

**Phase F Activities:**
- **Business Case:** NHS Five Case Model (Strategic, Economic, Commercial, Financial, Management) — mandatory for NHS programmes above £20M
- **Resource plan:** NHS Digital Programme team (internal) + NHS Delivery Partners; GPs to have dedicated training budget
- **Financial structure:** Capital Expenditure (CDEL) for platform build; Revenue Expenditure (RDEL) for operational costs; separately approved by NHS England
- **Key risk:** Local Trust engagement — NHS Trusts are independent organisations; cannot be directed; engagement strategy = benefit demonstration + peer champion model
- **Governance:** NHS Programme Board; NHSE Digital Senior Responsible Owner; Quarterly Business Reviews

### 10.3 Retail — Omnichannel Commerce

**Context:** Global retailer; Phase E Architecture Roadmap has 3 Transition Architectures over 3 years; Phase F must plan delivery within the retailer's annual capital budgeting cycle.

**Phase F Activities:**
- **Financial constraint:** IT capital budget fixed at £45M/year; Phase F must schedule work packages to stay within annual budget envelope
- **Business Case:** Revenue uplift £120M/year (post-Year 3 target); cost reduction £30M/year (platform consolidation); customer NPS +15 points
- **Seasonal constraint:** No production deployments November–January (peak retail season); Phase F builds this into all project schedules
- **Resource plan:** Internal teams + AWS Professional Services + 3 SaaS vendors (Salesforce Commerce Cloud; Adyen; Contentful)
- **Agile delivery model:** SAFe (Scaled Agile); 6-week Programme Increments aligned to Transition Architecture milestones

### 10.4 Government — Digital Benefits Platform

**Context:** DWP Universal Credit expansion programme; Phase E produced Architecture Roadmap. Phase F must produce a plan compatible with HM Treasury spending review and Parliamentary scrutiny.

**Phase F Activities:**
- **Five Case Business Case:** Required for HM Treasury approval (£2.3B programme); Strategic Case (mandate from legislation); Economic Case (£1.8B NPV); Commercial Case (procurement strategy); Financial Case (spending profile); Management Case (governance)
- **Spending Review alignment:** Phase F schedules must align to 3-year Spending Review periods; no budget certainty beyond current Spending Review
- **Parliament scrutiny:** NAO (National Audit Office) will review the plan; Phase F documentation must meet NAO audit standards
- **Risk:** High-profile political risk; programme failure covered by national press; Phase F includes a separate risk management workstream with Cabinet Office reporting
- **Agile with governance:** GDS (Government Digital Service) standards require agile delivery; Phase F plans agile sprints within a programme governance structure approved by the Major Projects Authority

---

## 11. Common Mistakes and Examiner Traps

| Mistake | Why It Is Wrong | Correct Answer |
|---|---|---|
| Confusing Phase E and Phase F deliverables | Architecture Roadmap = Phase E; Implementation Plan = Phase F | Phase F takes the Roadmap and adds detailed cost, resource, and timeline data |
| Thinking Phase F designs architecture | Phase F plans implementation; architecture was designed in Phases B–D | Phase G governs implementation conformance; Phase F plans it |
| Ignoring portfolio management alignment | Phase F must align with the corporate portfolio to prevent resource conflicts | Portfolio alignment is a mandatory Phase F activity |
| Forgetting the Business Case in Phase F | The Business Case is a key Phase F output | Phase F must produce (or update) the formal Business Case for approval |
| Thinking architecture and project planning are separate | Phase F bridges architecture and project management | Phase F formally links work packages to projects/programmes |
| Ignoring change management in Phase F | People change is a risk; training and change management must be planned | Phase F should include organisational change management plans |
| Confusing Phase F with Phase G | Phase F = plan; Phase G = execute and govern | Phase G begins when Phase F is approved and work packages start delivery |
| Forgetting that Phase F may revisit the Roadmap | Resource/budget constraints in Phase F may require Roadmap revision | Phase F confirms or updates the Phase E Roadmap |

---

## 12. Frequently Confused Concepts

| Pair | Concept A | Concept B |
|---|---|---|
| **Phase E vs Phase F** | Phase E = WHAT and in what order (Architecture Roadmap) | Phase F = HOW to resource, fund, and schedule in detail (Implementation Plan) |
| **Work Package vs Project** | Work Package = unit of implementation from Phase E | Project = formal managed delivery vehicle in Phase F/G |
| **Architecture Roadmap vs Implementation Plan** | Roadmap = high-level sequenced view (Phase E) | Implementation Plan = detailed costs, resources, timelines (Phase F) |
| **Business Case vs Architecture Vision** | Business Case = financial/strategic justification for the programme (Phase F) | Architecture Vision = what architecture will look like and why (Phase A) |
| **Programme vs Portfolio** | Programme = group of related projects delivering one strategic outcome | Portfolio = all programmes and projects in the organisation |
| **Phase F vs Phase G** | Phase F = plan approved; budget released | Phase G = implementation starts; architecture conformance governed |

---

## 13. Foundation Exam Questions (10 Questions)

**Q1.** What is the PRIMARY deliverable of Phase F (Migration Planning)?
- A) Architecture Roadmap
- B) Consolidated Gaps, Solutions, and Dependencies Matrix
- C) Implementation and Migration Plan
- D) Architecture Definition Document

**Answer: C** — The Implementation and Migration Plan is the primary Phase F deliverable. The Architecture Roadmap is the primary Phase E deliverable (Phase F takes it as input and enriches it with costs, resources, and timelines).

---

**Q2.** What is the key distinction between the Architecture Roadmap (Phase E) and the Implementation and Migration Plan (Phase F)?
- A) The Roadmap lists projects; the Plan lists work packages
- B) The Roadmap is high-level sequences of work; the Plan adds detailed costs, resources, and timelines
- C) The Roadmap is approved by the Architecture Board; the Plan is approved by the CEO
- D) The Roadmap covers technology; the Plan covers business processes

**Answer: B** — Phase E produces the high-level, sequenced Architecture Roadmap. Phase F takes this as input and adds the detail needed for implementation: confirmed costs, resource allocations, project timelines, and risk mitigations.

---

**Q3.** Phase F must ensure the Implementation and Migration Plan is aligned with which enterprise management function to avoid resource conflicts?
- A) Architecture Repository Management
- B) Portfolio Management
- C) Requirements Management
- D) Architecture Governance

**Answer: B** — Phase F must align the Implementation and Migration Plan with the corporate portfolio management function. Without portfolio alignment, the implementation programme may conflict with other programmes for the same resources, causing delays.

---

**Q4.** A Phase F activity includes assigning business value to each work package. Which of the following is NOT a dimension of business value assessment in TOGAF?
- A) Financial value (revenue growth, cost reduction)
- B) Regulatory compliance value
- C) The personal preferences of the programme manager
- D) Strategic alignment with corporate objectives

**Answer: C** — Personal preferences have no place in business value assessment. TOGAF dimensions include financial value, strategic alignment, regulatory compliance value, risk reduction, customer experience value, and time to value.

---

**Q5.** What document does Phase F produce to justify the programme investment to the organisation's executive sponsors and investment committee?
- A) Architecture Principles Catalogue
- B) Architecture Requirements Specification
- C) Business Case
- D) Architecture Vision

**Answer: C** — The Business Case is a key Phase F output. It contains the financial and strategic justification for the programme: costs, benefits, ROI, risks, and a recommendation to approve or reject the investment.

---

**Q6.** A Phase F resource plan reveals that two critical work packages both require the same team of Java developers in Q1. The team can only work on one. How does Phase F resolve this?
- A) Cancel one of the work packages
- B) Proceed with both simultaneously and hope the developers can cope
- C) Revise the Architecture Roadmap schedule to sequence the work packages and re-confirm with the Architecture Board
- D) Hire external contractors immediately without Architecture Board consultation

**Answer: C** — Resource contention is resolved by adjusting the Architecture Roadmap schedule in Phase F. Any changes to the Roadmap must be re-approved by the Architecture Board before being reflected in the Implementation and Migration Plan.

---

**Q7.** In TOGAF, what is the formal name for a group of related projects managed in a coordinated way to deliver a strategic outcome?
- A) Portfolio
- B) Work Package
- C) Programme
- D) Initiative

**Answer: C** — A Programme (in TOGAF/MSP terminology) is a group of related projects managed in a coordinated way to deliver a common strategic outcome. Phase F structures work packages from Phase E into programmes aligned to Transition Architectures.

---

**Q8.** Which of the following risks is typically rated CRITICAL in Phase F for large-scale data transformation programmes?
- A) Vendor marketing material being inaccurate
- B) Data migration from legacy systems to new platforms
- C) The Architecture Board changing membership
- D) Choice of project management methodology

**Answer: B** — Data migration is consistently one of the highest-rated risks in large-scale transformation programmes. Phase F should include a dedicated data migration risk mitigation plan: parallel validation, data quality assessment, rollback procedures, and adequate contingency time.

---

**Q9.** Phase F is described as the gateway to implementation. What is required before work packages can move from Phase F to Phase G?
- A) The CEO must personally approve every work package
- B) All technical risks must be fully resolved
- C) Formal approval of the Implementation and Migration Plan and Business Case by the relevant governance authorities
- D) The entire Architecture Roadmap must be completed before any project begins

**Answer: C** — Phase F concludes with formal approval by the Architecture Board (architectural integrity), the Programme/Investment Board (business case and budget release), and other relevant governance authorities. Without this approval, work packages cannot move to Phase G.

---

**Q10.** TOGAF Phase F is described as methodology-agnostic. What does this mean?
- A) Phase F does not follow any process
- B) Phase F supports both agile (SAFe) and traditional (PRINCE2/MSP) programme management approaches
- C) Phase F cannot be used with agile delivery methods
- D) Phase F requires all programmes to use waterfall delivery

**Answer: B** — Phase F is methodology-agnostic: the Implementation and Migration Plan can be structured to support waterfall (PRINCE2, MSP), agile (SAFe, Scrum), or hybrid approaches. TOGAF does not mandate a specific project management methodology.

---

## 14. Practitioner Scenario Questions

### Scenario 1: Financial Services — Payments Platform Modernisation

**Background:** A large European payments processor has completed Phases A–E of its TOGAF architecture programme. The Phase E Architecture Roadmap contains 38 work packages across 3 Transition Architectures targeting a cloud-native, ISO 20022-compliant payments platform. Phase F must now produce the Implementation and Migration Plan. The programme budget is €180M over 3 years. There is a regulatory deadline: PSD3 (Payments Services Directive 3) compliance required by Q4 Year 2. The organisation uses SAFe (Scaled Agile Framework) for delivery.

**Question 1:** The Chief Architect needs to present a Business Case to the Investment Committee. What should the Business Case contain, and how should the regulatory deadline be reflected?

**Model Answer:** The Business Case for Phase F should include:

**Business Case components:**
1. **Executive Summary:** €180M investment over 3 years; regulatory compliance by Q4 Year 2 (PSD3 non-negotiable); full cloud-native platform by end Year 3; ROI of €95M/year from Year 4
2. **Strategic Alignment:** Alignment to the company's "Payments Leadership 2028" strategy; positions firm to compete in Open Banking and real-time payments markets
3. **Investment:** €180M total — €35M infrastructure (cloud); €80M development (internal + SI partner); €25M vendor licences; €25M programme management; €15M contingency
4. **Benefits:**
   - Financial: €95M/year operational savings (ISO 20022 message processing efficiency; legacy infrastructure decommission = €40M/year; headcount automation = €30M/year; new product revenue = €25M/year)
   - Regulatory: PSD3 compliance avoids €50M+ regulatory fine risk; preserves EU payment licence
   - Risk: Elimination of 15-year-old legacy platform with 3 × annual outage average = €12M/year operational risk reduction
5. **ROI:** NPV at 5 years (8% discount rate): €190M; IRR: 28%; Payback: 3.2 years
6. **PSD3 Regulatory Deadline:** Presented as a MANDATORY, NON-NEGOTIABLE milestone in the Business Case; non-compliance risks the firm's payment services licence; the risk of NOT investing is explicitly quantified (loss of EU payments licence = €800M annual revenue at risk) — this makes the programme investment look far more attractive than any alternative
7. **Risk Summary:** Top 3 risks: (1) ISO 20022 data migration complexity (CRITICAL); (2) Customer bank connectivity during transition (HIGH); (3) SI partner capacity (MEDIUM)
8. **Recommendation:** Approve full €180M; release Year 1 tranche (€55M) immediately; subsequent tranches subject to programme gate reviews

**Question 2:** The programme will use SAFe for delivery. How should Phase F plan the Implementation and Migration Plan to accommodate agile delivery within TOGAF's governance framework?

**Model Answer:** Phase F must bridge TOGAF's governance requirements with SAFe's agile delivery model:

**SAFe within TOGAF Phase F:**
1. **Programme Increment (PI) aligned to Transition Architecture milestones:** SAFe works in Programme Increments (typically 8–12 weeks). Phase F aligns PI boundaries to Transition Architecture milestones: TA1 = PI 4 completion; TA2 = PI 8 completion; Target = PI 12 completion
2. **Architecture Runway:** Phase F defines an Architecture Runway — the pre-approved architectural work that enables SAFe teams to build without waiting for architecture decisions mid-sprint. This is a TOGAF-SAFe integration concept: architects stay ahead of delivery teams
3. **Architecture Conformance in SAFe:** Instead of traditional Architecture Contracts (Phase G), Phase F plans for Architecture Guardrails — non-negotiable architectural constraints embedded in SAFe team backlogs (e.g., "All services must use the approved API Gateway"; "No direct database access from applications")
4. **Financial governance:** SAFe uses "Lean Portfolio Management" — Phase F aligns the €180M budget to SAFe Epics (large work items) rather than traditional project cost centres; Investment Committee approves Epics at a portfolio level
5. **TOGAF gate reviews at PI boundaries:** Phase G architecture governance reviews are scheduled at each PI Review (every 12 weeks) rather than at traditional project milestones; Architecture Board attends PI System Demos to verify conformance
6. **Risk management in SAFe:** Phase F plans that risks are surfaced in SAFe's PI Planning events and managed through the programme's Risk Board; critical architectural risks are escalated to the Architecture Board as before

---

### Scenario 2: Healthcare — National Pathology Modernisation

**Background:** A national health service is modernising its pathology IT systems. Phase E Architecture Roadmap includes 24 work packages. Phase F must produce the Implementation and Migration Plan. Key constraint: no disruption to clinical pathology services (patient safety = paramount). The programme will involve 40 pathology labs across the country, each with its own legacy Laboratory Information Management System (LIMS).

**Question:** The Programme Director asks for a Phase F plan that guarantees patient safety during migration. How does Phase F address patient safety as an implementation constraint?

**Model Answer:** Patient safety during a clinical system migration is the highest-priority Implementation Factor in Phase F. The plan must explicitly address:

**Patient Safety as Implementation Constraint in Phase F:**

1. **Parallel running:** Phase F mandates a minimum 4-week parallel-running period for each LIMS migration: old system and new system run simultaneously; results compared; clinical staff validate; go-live only when parallel results match 100%. This is written into all project schedules as a non-compressible activity.

2. **Never-go-live criteria:** Phase F defines explicit "never-go-live" criteria — conditions that AUTOMATICALLY prevent go-live regardless of schedule pressure:
   - Unresolved test result discrepancy between old and new LIMS
   - Any patient safety incident during parallel running
   - Pathology clinical staff not trained and signed-off
   - Data migration validation below 100% (no tolerance for missing records)

3. **Rollback plans:** Every LIMS project has a tested rollback plan: the old LIMS must be capable of returning to production service within 2 hours if a critical issue is detected post-go-live. Phase F schedules a rollback rehearsal for each site before go-live.

4. **Sequential, not parallel, lab migrations:** Phase F does NOT allow multiple labs to migrate simultaneously; each lab migrates sequentially; lessons learned from each migration are applied to the next. This extends the programme timeline but dramatically reduces risk.

5. **Clinical governance involvement:** Phase F programme governance includes the Medical Director and a Clinical Safety Officer; they have veto authority over any go-live decision — not the IT Programme Director. This is formally documented in the governance structure.

6. **DCB0129 / DCB0160 compliance:** UK clinical system migrations must comply with NHS Digital standards for clinical safety (DCB0129 for manufacturers; DCB0160 for deployers). Phase F schedules Clinical Safety Case development as a mandatory work package — not optional, not compressible.

7. **Business continuity plan:** Phase F produces a Business Continuity Plan for each lab migration: if the new LIMS fails, pathology services continue using manual/paper processes for 48 hours while IT resolves the issue; the plan is tested before each go-live.

---

## 15. Five-Minute Revision Sheet

```
+========================================================================+
|   PHASE F: MIGRATION PLANNING — COMPLETE REVISION SHEET               |
|   Source: https://pubs.opengroup.org/togaf-standard/adm/chap12.html  |
+========================================================================+
| PURPOSE OF PHASE F:                                                    |
|  Turn Phase E Architecture Roadmap into a detailed Implementation      |
|  and Migration Plan with costs, resources, timelines, and governance  |
|                                                                        |
| PRIMARY DELIVERABLE:                                                   |
|  Implementation and Migration Plan                                     |
|  (Phase E = Roadmap; Phase F = detailed Plan)                         |
|                                                                        |
| KEY ACTIVITIES:                                                        |
|  1. Confirm management framework interactions                          |
|  2. Assign business value to each work package                        |
|  3. Estimate resource requirements and availability                   |
|  4. Confirm/update Architecture Roadmap                               |
|  5. Generate Implementation and Migration Plan                        |
|  6. Stakeholder management and approval                               |
|  7. Complete the Business Case                                        |
|                                                                        |
| PHASE F → PHASE G GATEWAY:                                            |
|  Formal approval by Architecture Board + Investment Board             |
|  releases budget and initiates Phase G (Implementation Governance)   |
|                                                                        |
| PORTFOLIO ALIGNMENT:                                                   |
|  Phase F MUST align with corporate portfolio management               |
|  to avoid resource conflicts with other programmes                    |
|                                                                        |
| METHODOLOGY-AGNOSTIC:                                                  |
|  Phase F supports both waterfall (PRINCE2/MSP) and agile (SAFe)      |
+========================================================================+
```

---

*Source: The Open Group TOGAF Standard, 10th Edition — https://www.opengroup.org/togaf*
*Phase F Migration Planning: https://pubs.opengroup.org/togaf-standard/adm/chap12.html*
*Architecture Roadmap: https://pubs.opengroup.org/togaf-standard/arch-tools/*

---

## 16. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Phase F — Migration Planning** | The phase that finalises the Implementation and Migration Plan, ensuring it is coordinated with the enterprise's other change activity and business planning cycles | NOT where work packages are first identified — that is Phase E |
| **Implementation and Migration Plan** | The detailed, resourced, costed, and sequenced plan for realising the Transition Architectures | NOT the Architecture Roadmap — the roadmap is the ordered set of increments, the plan is the executable schedule |
| **Business Value Assessment** | Technique for assessing and prioritising work packages by business value and risk | NOT a financial business case alone — value, risk, and dependency all weigh |
| **Implementation Governance Model** | Defines how architecture governance will apply during implementation, prepared in Phase F for use in Phase G | NOT the Architecture Governance Framework — that is enterprise-wide and set in the Preliminary Phase |
| **Transition Architecture (in Phase F)** | Confirmed and scheduled here, having been defined in Phase E | NOT redefined in F — F sequences and resources what E defined |
| **Architecture Roadmap (finalised)** | The roadmap updated with agreed dates, dependencies, and resourcing | NOT a new roadmap — Phase F refines the Phase E output |
| **Project/Portfolio alignment** | Ensuring architecture increments align to existing portfolio, budget, and delivery cycles | NOT architecture surrendering to project convenience — alignment is negotiated, not conceded |
| **Cost/benefit and risk validation** | Final confirmation that the sequence delivers value and that risks are acceptable | NOT the Business Transformation Readiness Assessment (Phase A) |

---

## 17. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Phase F |
|--------|--------------------------|
| **ADM** | Converts the Phase E roadmap into an executable, funded plan; hands over to Phase G for governed delivery |
| **Architecture Content Framework** | Produces the finalised Implementation and Migration Plan and the Implementation Governance Model |
| **Content Metamodel** | Adds timing, dependency, and resourcing attributes to the work packages already modelled |
| **Enterprise Continuum** | Solution assets selected in E are confirmed as deliverable, and reusable solutions are prioritised to reduce cost |
| **Architecture Repository** | The approved plan and updated roadmap are stored; the Architecture Landscape is updated with planned states |
| **Architecture Governance** | The Architecture Board approves the plan; Architecture Contracts are prepared for the implementers |
| **Capability-Based Planning** | Sequencing is driven by capability increments and their dependencies, aligned to business planning cycles |

---

## 18. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | What Phase F produces; the E/F boundary | How to prioritise and sequence competing work packages under real constraints |
| **Typical stem** | "In which phase is the Implementation and Migration Plan finalised?" | "Budget covers only half the roadmap this year. How should the architect decide what goes first?" |
| **Correct-answer signal** | Phase F = finalised, resourced, sequenced plan | Prioritise on **business value, risk, and dependency**, keeping each Transition Architecture coherent |
| **Distractor style** | Attributing work package identification to F | Options that sequence by technical convenience, by loudest stakeholder, or that break a transition into an unusable state |

**Flag:** Practitioner scenarios here are almost always **prioritisation under constraint**. The winning answer uses an explicit value-and-risk technique and preserves the integrity of each Transition Architecture; the second-best usually gets the technique right but ignores dependencies.

---

## 19. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Phase E vs Phase F | E **identifies and groups**; F **sequences, resources, and costs** |
| Roadmap vs Implementation and Migration Plan | Roadmap = **ordered increments**; Plan = **executable schedule with owners and money** |
| Implementation Governance Model vs Governance Framework | Model = **for this implementation** (Phase F); Framework = **enterprise-wide** (Preliminary) |
| Phase F vs Phase G | F **plans** the delivery; G **governs** it while it happens |
| Prioritisation basis | Business **value and risk**, not technical convenience |
| Who owns the plan | Architecture contributes; **the business owns funding and scheduling decisions** |
| Transition integrity | Never sequence a transition into a state the enterprise cannot operate |
| Architecture Contracts | Prepared around the F→G boundary, **signed** to govern implementation |

---

## 20. 30-Second Memory Aid

**E vs F — "E = WHAT and IN WHAT ORDER. F = WHEN, WHO, HOW MUCH."**

**Prioritisation triad — "V-R-D": Value · Risk · Dependency.**

```
+======================================================================+
| PHASE F - MIGRATION PLANNING - ONE BOX                               |
+======================================================================+
| INPUT  : Architecture Roadmap + Transition Architectures (from E)    |
| DO     : - assess BUSINESS VALUE of each work package                |
|          - confirm dependencies and risks                            |
|          - align to portfolio, budget, business planning cycles      |
|          - sequence into a funded, resourced schedule                |
|          - prepare Implementation Governance Model                   |
| OUTPUT : IMPLEMENTATION AND MIGRATION PLAN (finalised)               |
|          finalised Architecture Roadmap                              |
|          Implementation Governance Model -> used in Phase G          |
+======================================================================+
| PRIORITISE ON: Value + Risk + Dependency  (NOT technical preference) |
+======================================================================+
| x F does not identify work packages (that was E)                     |
| x F plans; G governs delivery                                        |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap10.html
