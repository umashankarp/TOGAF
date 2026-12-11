# 07 — Phase A: Architecture Vision

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `07_Phase_A_Architecture_Vision.md` + `Session_04_Phase_A_Architecture_Vision.md`
> **Official Source:** https://pubs.opengroup.org/togaf-standard/adm/chap06.html

---

## 1. Definition

**Phase A (Architecture Vision)** is the first phase of the ADM cycle proper — immediately following the Preliminary Phase. It establishes the high-level, aspirational picture of where the organization wants to go and — critically — secures **formal approval and commitment** from sponsors before any detailed architectural work begins in Phases B through D.

It answers: *"Before we invest in detailed design, can we agree on WHAT we're trying to achieve and WHY?"*

**Analogy:** Before drawing detailed floor plans, an architect presents the client a **sketch** — what we're building, why, for whom, and the key constraints. The client signs off the sketch first. That sketch is the Architecture Vision.

> Phase A is deliberately **high-level, not detailed design**. Detailed architecture is Phases B–D. Phase A is a **governance gate** — nothing proceeds to detailed design without formal sign-off.

**TOGAF 10 Context:** In TOGAF 10's modular structure, Phase A operates within the ADM iteration framework. It can be the entry point for:
- An **Enterprise Architecture cycle** — initial or periodic full architecture effort
- A **Capability Increment cycle** — scoped to a specific capability or business outcome
- A **Re-entry point** from Phases F, G, H — when significant change triggers a new vision cycle

The phase produces governance artefacts, not technical ones. Architecture Vision is about *direction* and *commitment*, not *specification*.

---

## Official Steps of Phase A (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Establish the Architecture Project** | Set the work up as a project within the enterprise's change management processes. |
| 2 | **Identify Stakeholders, Concerns, and Business Requirements** | Find the stakeholders, their concerns and requirements; build the stakeholder map. |
| 3 | **Confirm and Elaborate Business Goals, Business Drivers, and Constraints** | Make sure the goals, drivers and constraints are clear and agreed. |
| 4 | **Evaluate Capabilities** | Understand the capabilities of the enterprise today and those needed, including the architecture capability. |
| 5 | **Assess Readiness for Business Transformation** | Run the Business Transformation Readiness Assessment to see how ready the organization is for change. |
| 6 | **Define Scope** | Set breadth, depth, time period and architecture domains, and note what is out of scope. |
| 7 | **Confirm and Elaborate Architecture Principles, including Business Principles** | Check the principles from the Preliminary Phase still fit this work. |
| 8 | **Develop Architecture Vision** | Create a high-level view of the Baseline and Target, often using business scenarios. |
| 9 | **Define the Target Architecture Value Propositions and KPIs** | State the business value of the target and the measures (KPIs) that will show it was achieved. |
| 10 | **Identify the Business Transformation Risks and Mitigation Activities** | Identify the main risks of the change and how they will be reduced. |
| 11 | **Develop Statement of Architecture Work; Secure Approval** | Document scope, approach, plan and resources, and get the sponsor's sign-off. |

Key outputs: the approved Statement of Architecture Work, refined principles and business goals, the Architecture Vision, a draft Architecture Definition Document and Architecture Requirements Specification, and the Communications Plan.

---

## 2. What Phase A Must Accomplish — "Scope, Stake, Vision, Sign-off"

Phase A has four essential obligations, captured in the mnemonic **Scope → Stake → Vision → Sign-off**:

1. **Scope** — Define the boundaries of this architecture cycle: which business domains, organizational units, geographies, and time horizons are in scope; what is explicitly out of scope.
2. **Stakeholders (Stake)** — Identify ALL relevant stakeholders (including negative stakeholders), capture their concerns, and produce the Stakeholder Map. These concerns drive the Concerns→Viewpoints→Views chain throughout the ADM.
3. **Vision** — Develop a high-level view of the target state, justified by a compelling business case, grounded in Business Scenarios, and expressed in the Architecture Vision document.
4. **Sign-off** — Obtain formal approval of the Statement of Architecture Work from the sponsoring organization, creating a contractual basis for proceeding to Phase B.

**Key Principle:** Phase A must be completed before Phase B begins. The SoAW is the gate. No SoAW approval = no Phase B.

---

## 3. Triggers for Phase A

Phase A is initiated by a **Request for Architecture Work** — the formal document that commissions an architecture effort. The underlying business trigger can take many forms:

| Trigger Category | Examples | Typical Sponsor |
|-----------------|----------|----------------|
| **Initial Architecture Effort** | First formal EA program; "greenfield" enterprise | Board, CEO |
| **Strategic Change** | New business model; digital transformation; market expansion | CEO, CTO, CSO |
| **Regulatory / Compliance** | GDPR, Basel III, MiFID II, Solvency II, DORA | CRO, CCO, Legal |
| **Technology Disruption** | Cloud migration, AI adoption, platform modernization | CTO, CIO |
| **M&A / Restructuring** | Merger integration, divestiture, business unit carve-out | CEO, CFO |
| **Program Initiation** | Major transformation program requiring architecture oversight | Programme Director |
| **Re-entry from ADM** | Phase H change identified requiring new Vision; F/G feedback loop | Architecture Board |

**Important:** The trigger determines the scope and urgency of Phase A. A regulatory trigger (e.g., DORA compliance by a fixed date) will constrain the SoAW timeline and acceptance criteria differently than a strategic initiative with flexible horizons.

**Request for Architecture Work Contents:**
- Organization name and sponsoring executive
- Business purpose and problem statement
- Scope (domains, timeframe, constraints)
- Budget and resources available
- High-level risks and assumptions
- Governance expectations

---

## 4. Complete Inputs and Outputs Reference

### 4.1 Phase A Inputs

| Input | Source | Purpose in Phase A |
|-------|--------|-------------------|
| **Request for Architecture Work** | Sponsoring Organization | Primary trigger; defines scope, sponsor, and business context |
| **Architecture Principles** | Preliminary Phase | Constraints on all architectural decisions; reaffirmed in Phase A |
| **Organizational Strategy / Business Plans** | Business Leadership | Defines strategic intent that the Vision must align to |
| **Enterprise Continuum Assets** | Architecture Repository | Existing patterns, reference architectures, reusable ABBs |
| **Architecture Repository** (Landscape, SIB, Reference Library) | Architecture Capability | Existing Baseline Architecture, standards, governance artefacts |
| **Governance Framework / Architecture Board Charter** | Architecture Capability | Defines approval authorities, escalation paths, review cadence |
| **Existing Architecture Documentation** | Previous ADM cycles | Baseline and in-progress architectural work to incorporate |
| **Capability Assessment (from Preliminary)** | Architecture Capability | Current EA maturity and capability to inform what is achievable |

### 4.2 Phase A Outputs

| Output | Status | Description |
|--------|--------|-------------|
| **Architecture Vision Document** | Approved | High-level aspirational picture; Problem Statement, Objectives, Business Scenario, Key Stakeholders, Constraints, High-Level Target, KPIs, Risk Summary |
| **Statement of Architecture Work (SoAW)** | Approved (Gate) | Formal contract: scope, schedule, deliverables, resources, risks, acceptance criteria |
| **Stakeholder Map** | Living Artefact | Power/Interest Grid; concerns captured; updated throughout all ADM phases |
| **Communications Plan** | Initial Draft | Who gets what, when, in what format; governs communications for all subsequent phases |
| **Architecture Definition Document (ADD) stub** | Initiated / Draft | Container initiated in Phase A; fully populated in Phases B, C, D |
| **Refined Architecture Principles** | Updated | Any new or modified principles validated against the new scope |
| **Risk Log (initial)** | Created | Top architecture-level risks identified during Phase A scoping |
| **Value Proposition / Business Case summary** | Approved | Justification for the architecture effort; basis for sponsor commitment |

---

## 5. Architecture Vision Document — Full Structure

The Architecture Vision document is intentionally **high-level and directional**, not a detailed architectural specification. It contains five formal sections:

```
ARCHITECTURE VISION DOCUMENT — FORMAL STRUCTURE
+===============================================================+
| 1. PROBLEM STATEMENT                                         |
|    What business problem are we solving?                     |
|    Why is the status quo unacceptable?                       |
|    Quantified impact where possible                         |
+---------------------------------------------------------------+
| 2. OBJECTIVES                                                |
|    The business goals this architecture must achieve        |
|    Measurable, time-bound where possible                    |
|    Linked to organizational strategy                        |
+---------------------------------------------------------------+
| 3. BUSINESS SCENARIO                                         |
|    Narrative of who needs what, why, and what success looks |
|    like (EGAO: Environment, Goals, Actors, Desired Outcome) |
|    Stakeholder perspective, not technical specification     |
+---------------------------------------------------------------+
| 4. KEY STAKEHOLDERS AND CONCERNS                             |
|    Who cares about this architecture?                       |
|    What are their specific concerns?                        |
|    Power/Interest positioning                               |
+---------------------------------------------------------------+
| 5. CONSTRAINTS, ASSUMPTIONS, HIGH-LEVEL TARGET               |
|    Budget, timeline, regulatory, legacy constraints         |
|    Assumptions the architecture rests on                   |
|    Concept diagram of the future state (NOT detailed design)|
|    KPIs — how we measure success                            |
|    Risk Summary — top architecture-level risks              |
+===============================================================+
```

**Vision vs Target Architecture — Critical Distinction:**

| Dimension | Architecture Vision (Phase A) | Target Architecture (Phases B–D) |
|-----------|------------------------------|----------------------------------|
| **Nature** | Qualitative direction, aspirational | Detailed, domain-by-domain specification |
| **Level** | High-level concept | Detailed logical and physical |
| **Audience** | Sponsors, executives, senior stakeholders | Architects, technical leads, delivery teams |
| **Format** | Narrative + concept diagrams | ADD with catalog, matrix, diagram artefacts |
| **Scope** | All domains at once (high-level) | One domain at a time (deep) |
| **Purpose** | Secure commitment and approval | Enable design and implementation |
| **Produced** | Phase A | Phases B, C (Data), C (Application), D |

---

## 6. Statement of Architecture Work — Deep Dive

The **Statement of Architecture Work (SoAW)** is the formal contract/commission between the architect and the sponsoring organization. It is the governance gate at the end of Phase A — nothing proceeds to Phase B without it being **approved by the sponsoring organization**.

### 6.1 SoAW Mandatory Contents

| SoAW Section | What It Contains | Why It Matters |
|--------------|-----------------|----------------|
| **Scope** | Domains in/out; geographies; business units; time horizon | Prevents scope creep; defines what the architect is responsible for |
| **Constraints** | Budget cap, regulatory deadlines, technology mandates, legacy constraints | Sets boundaries before design begins |
| **Assumptions** | What the architecture assumes to be true (e.g., sponsor availability, budget stability) | Documents risk factors; basis for change control |
| **Roles and Responsibilities** | Who does what: Lead Architect, Architecture Board, sponsor representatives, review panels | Clarifies accountability; enables governance |
| **Schedule** | Phase-by-phase timeline; review milestones; Architecture Board review points | Enables programme management; sets expectations |
| **Acceptance Criteria** | How each deliverable will be evaluated and approved | Prevents disputes at phase completion; quality gate |
| **Risk Register (initial)** | Known risks to architecture programme success; mitigation strategies | Governance transparency; sponsor risk awareness |

### 6.2 Four Critical Documents — Distinctions Table

| Document | Phase | Nature | Approved By |
|----------|-------|--------|-------------|
| **Request for Architecture Work** | Pre-Phase A / Phase A entry | Trigger / Commission to design | Sponsoring Organization (issues it) |
| **Statement of Architecture Work (SoAW)** | Phase A output | Response / Contract to design | Sponsoring Organization (approves it) |
| **Architecture Vision** | Phase A output | High-level aspirational picture | Architecture Board + Sponsoring Organization |
| **Architecture Contract** | Phase G output | Commission to implement | Sponsor + Architecture Board |

**Exam Trap:** Students confuse SoAW (design commission, Phase A) with Architecture Contract (implementation commission, Phase G). They serve similar contractual purposes but at different stages. The SoAW says "go design it"; the Architecture Contract says "go build it."

---

## 7. Stakeholder Management in Phase A

### 7.1 Power/Interest Grid

Phase A formally identifies ALL stakeholders and maps their concerns. The Stakeholder Map uses the Power/Interest Grid:

```diagram
{
  "type": "quadrant",
  "title": "Stakeholder power/interest grid",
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
      "title": "Keep satisfied",
      "text": "Uninvolved Board members; silent shareholders",
      "tone": "flag"
    },
    {
      "title": "Manage closely",
      "text": "CTO, CFO, BU Heads; CEO; Regulator; Major customer",
      "tone": "accent"
    },
    {
      "title": "Monitor",
      "text": "General staff; external suppliers not yet affected"
    },
    {
      "title": "Keep informed",
      "text": "Project teams; end users; IT operations",
      "tone": "pass"
    }
  ]
}
```

**Management Strategy by Quadrant:**
- **Manage Closely (High Power, High Interest):** Regular bilateral engagement; involve in Architecture Vision review; address concerns explicitly in Vision document
- **Keep Satisfied (High Power, Low Interest):** Proactive briefings at milestones; escalation if their interest increases; brief, executive-level communications
- **Keep Informed (Low Power, High Interest):** Regular newsletters, working groups, review sessions; their input can be valuable
- **Monitor (Low Power, Low Interest):** Periodic awareness; watch for position changes; light-touch communications

### 7.2 Concerns → Viewpoints → Views Chain

The chain begins in Phase A:
1. **Concerns** identified in Phase A (stakeholder worries, interests, needs)
2. **Viewpoints** defined in Phase A/B (frameworks for addressing specific concerns — e.g., a Security Viewpoint addresses CISO concerns)
3. **Views** produced in Phases B–D (actual architectural documentation created using the viewpoints)

This chain is a fundamental TOGAF concept. Phase A is where it starts — without capturing concerns in Phase A, Phases B–D cannot produce the right Views.

### 7.3 Negative Stakeholders — Identification and Engagement

**Negative stakeholders** are those who may oppose, resist, or actively work against the architecture initiative. TOGAF explicitly requires they be identified and engaged, not ignored. Ignoring them is a governance failure.

| Negative Stakeholder Type | Characteristics | Engagement Strategy |
|--------------------------|-----------------|---------------------|
| **Opponent** | Actively opposes; may have political or resource motivations | Direct engagement by sponsor; address root concerns; involve in governance |
| **Blocker** | Holds authority or resources that can impede progress | Formal risk log entry; escalation path defined; executive sponsor engagement |
| **Skeptic** | Doubts value; questions approach | Evidence-based engagement; involve in Architecture Vision review; early wins |
| **Indifferent** | Not engaged; risk of late resistance | Awareness campaign; explain impact on their area; involve in relevant workstreams |

**Key Principle:** The Stakeholder Map must explicitly include negative stakeholders. The Communications Plan must have tailored engagement strategies for each category.

---

## 8. Business Scenarios — Full Description

### 8.1 What Is a Business Scenario?

A **Business Scenario** is a TOGAF technique used in Phase A to:
- **Discover** requirements (from concrete narrative rather than abstract specification)
- **Validate** requirements (by testing the scenario against proposed architecture directions)
- **Communicate** requirements to stakeholders (narrative form is more accessible than formal specs)
- **Scope** the architecture work (the scenario boundaries help define what is in/out of scope)

### 8.2 EGAO Four Components

| Component | Description | Banking Example |
|-----------|-------------|----------------|
| **Environment** | The current business context and problem | Legacy core banking system unable to support real-time digital channels; 3-day account opening process; 30% application abandonment |
| **Goals** | The business objectives the scenario must achieve | Reduce account opening to under 5 minutes; support omnichannel access; cut abandonment to under 5% |
| **Actors** | People and computing elements involved | CIO (sponsor), Regulators (FCA/PRA), Customers (retail and business), IT Operations teams, Third-party Identity Verification service |
| **Desired Outcome** | What success looks like — measurable | Omnichannel digital account opening platform; real-time identity verification; <5 minutes; 24/7 availability; FCA-compliant audit trail |

### 8.3 Six-Step Business Scenario Process

1. **Identify, analyse, and define the problem** — document the gap between current capability and business need
2. **Identify the business and technical environment** — context in which the scenario operates (regulatory, technology, organizational)
3. **Identify and define the objectives** — what the organization wants to achieve (measurable business goals)
4. **Identify the human actors** — people with roles in the scenario (named roles, not individuals)
5. **Identify the computer actors** — systems, applications, data sources involved in the scenario
6. **Identify and document roles and responsibilities, and desired outcome** — close the loop with explicit success criteria

### 8.4 Detailed Banking Example

**Business Scenario: Digital Current Account Opening**

- **Environment:** Retail bank operating legacy mainframe core banking (IBM z/OS, installed 1995). Current account opening requires branch visit or postal forms. Process takes 3–5 business days. Drop-off rate: 30% of applicants abandon. Competitors (challenger banks) offer instant digital onboarding. FCA requires KYC/AML compliance. GDPR governs data handling.
- **Goals:** (1) Enable account opening in under 5 minutes via mobile/web/branch; (2) Reduce abandonment from 30% to under 5%; (3) Achieve full FCA KYC/AML compliance; (4) Support 100,000 applications/day at peak; (5) Integrate with existing core banking without full replacement
- **Actors (People):** CIO (programme sponsor), Head of Retail Banking (business owner), FCA (regulator), Retail customers (primary user), Fraud and Compliance team (control authority)
- **Actors (Computing):** Legacy core banking (IBM z/OS), Digital Identity Verification API (e.g., Experian/Onfido), Mobile Banking App, API Gateway, KYC/AML screening system, CRM platform
- **Desired Outcome:** Omnichannel account opening capability — same customer journey across mobile, web, and branch — with real-time identity verification, instant account number issuance, and automated FCA-compliant audit trail; zero manual intervention for standard applications

**Architecture Implications:** Multi-channel ABB required; Digital Identity ABB (ABB not SBB); API-first integration layer; event-driven architecture for real-time processing; data architecture must separate PII for GDPR; governance log entry for regulatory compliance

---

## 9. Capability Assessment in Phase A

Phase A requires an assessment of the organization's current capabilities to understand what is achievable within the architecture scope. This is distinct from the Architecture Capability assessed in the Preliminary Phase — Phase A assesses **business and IT capability** relevant to the scope of THIS architecture effort.

| Capability Domain | What Is Assessed | Why It Matters in Phase A |
|------------------|------------------|--------------------------|
| **Business Capability** | Current organizational ability to deliver the required business outcomes (skills, processes, maturity) | Identifies business transformation needed alongside IT change; informs scope realism |
| **Architecture Capability** | EA team maturity, tooling, methodology adherence, Architecture Board effectiveness | Determines what architecture deliverables are realistic; informs SoAW schedule |
| **IT Capability** | Technical infrastructure maturity, application portfolio health, integration capability, cloud readiness | Reveals constraints on Target Architecture options; informs Phase D |
| **Governance Capability** | Ability of the organization to govern architecture decisions, enforce standards, manage compliance | Without governance capability, architecture will not be implemented as designed |

**Capability Assessment Output:** A short narrative in the Architecture Vision document (or a separate Capability Assessment deliverable) that states current capability levels and identifies gaps that the architecture programme must address or work around.

**ACMM Link:** The TOGAF Architecture Capability Maturity Model (ACMM) levels 0–5 can provide a structured framework for assessing Architecture Capability specifically. (See File 22: Architecture Maturity for full ACMM detail.)

---

## 10. Architecture Vision and ADM Iteration

### 10.1 Re-Entry into Phase A

Phase A is not only the starting point — it can be a re-entry point from elsewhere in the ADM. Re-entry triggers include:

| Re-Entry Trigger | Source Phase | Nature of Re-Entry |
|-----------------|--------------|-------------------|
| **Significant change identified** | Phase H (Change Management) | New Vision required for a change that exceeds approved scope |
| **Major requirement discovered** | Requirements Management | Scope change so significant it requires a new Vision and SoAW |
| **Migration planning reveals new work** | Phase F | New capability programme requires its own Vision cycle |
| **Implementation feedback** | Phase G | Discovered constraints requiring architectural reconsideration |
| **Strategic shift** | External | New CEO/strategy/regulation requiring a fresh architecture direction |

When re-entering Phase A mid-ADM, the existing Architecture Repository, Stakeholder Map, and Architecture Principles provide a richer starting point than first entry.

### 10.2 Agile Architecture Compatibility

Phase A maps naturally to Agile and SAFe frameworks, enabling organizations to practise TOGAF in iterative delivery environments:

| TOGAF Phase A Concept | SAFe / Agile Equivalent | Notes |
|----------------------|------------------------|-------|
| **Architecture Vision** | Product Vision / Value Stream Vision | High-level aspirational direction; reviewed at PI Planning |
| **Statement of Architecture Work** | Enabler Epic | Commissions architecture work with scope, schedule, acceptance criteria |
| **Request for Architecture Work** | Epic Hypothesis Statement | The business case trigger for architectural investment |
| **Architecture Vision document** | PI Planning input (Architecture Briefing) | Used to frame solution context for Agile Release Trains |
| **Stakeholder Map** | Agile Team Topology / Lean Portfolio stakeholder map | Power/Interest Grid maps to Product Owner / Business Owner roles |
| **Communications Plan** | Agile ceremonies cadence | Iteration Reviews, System Demos, PI Events as communications vehicles |
| **SoAW approval** | Portfolio Kanban: Funnel → Reviewing state | Governance gate equivalent in Lean Portfolio Management |

**Key Insight:** TOGAF 10 explicitly acknowledges Agile compatibility. Phase A's governance artefacts (SoAW, Architecture Vision) can be produced iteratively and refined, but the governance gate (approval before Phase B) remains. The SoAW can be a short, lean document for an Agile programme — it doesn't need to be 50 pages.

---

## 11. ADM Phase Sequence Context

Understanding Phase A's position in the full ADM flow:

```diagram
{
  "type": "layers",
  "title": "ADM phase sequence",
  "layers": [
    {
      "title": "Preliminary Phase",
      "items": [
        "Establish: Architecture Capability · Principles · Board",
        "Output: Architecture Framework · PPTCG Capability"
      ]
    },
    {
      "title": "Phase A: Architecture Vision — you are here",
      "tone": "accent",
      "items": [
        "Scope · Stakeholders · Vision · Sign-off",
        "Gate: SoAW approved by Sponsoring Organization",
        "Output: Architecture Vision · SoAW · Stakeholder Map"
      ]
    },
    {
      "title": "Phase B",
      "text": "Business Architecture",
      "side": "Requirements Management (ongoing) runs throughout ALL phases and feeds requirements up and down."
    },
    {
      "row": [
        {
          "title": "Phase C (Data)",
          "text": "Data Architecture"
        },
        {
          "title": "Phase C (App)",
          "text": "Application Architecture"
        }
      ]
    },
    {
      "title": "Phase D",
      "text": "Technology Architecture"
    },
    {
      "title": "Phases E → F → G → H",
      "text": "Then back to A if needed"
    }
  ],
  "arrows": [
    "Request for Architecture Work",
    null,
    null,
    null,
    null
  ]
}
```

**Critical Path:** Preliminary → A → B → C → D → E → F → G → H is the nominal sequence. Phase H can trigger re-entry to Phase A for significant changes, creating an iterative governance loop.

---

## 12. Real-World Examples

### Banking: Group Digital Transformation
**Trigger:** Board mandate to become a "digital-first" bank; legacy mainframe cost >£200M/year; challenger bank market share growing.
**Phase A Actions:** Group CEO as sponsor; Architecture Board convened; Business Scenario: "Customers can open accounts, apply for loans, and manage investments entirely digitally without branch visits"; Stakeholder Map: FCA (High Power/High Interest = Manage Closely); IT Operations (High Power on legacy = Keep Satisfied); Retail customers (indirect stakeholder = Monitor); Vision: "By 2028, every customer journey digital-first, AI-augmented, omnichannel, with legacy mainframe retired"; SoAW: 3-year programme, £50M architecture investment cap, Phase B begins Q2.
**Key Phase A Outputs:** Architecture Vision approved by Board; SoAW signed; Negative stakeholder identified: Head of Branch Network (Blocker — branch closure implications) — engagement plan added to Communications Plan.

### Healthcare: Integrated Care System (ICS)
**Trigger:** NHS England mandate for Integrated Care Systems; siloed patient records across GP, hospital, and community care causing clinical errors and duplication.
**Phase A Actions:** ICS CEO as sponsor; Business Scenario: "A GP in a consultation can see a patient's full medication history, recent hospital letters, and community care plan in real-time on one screen"; Stakeholder Map: CQC Regulator (Manage Closely); Hospital CIOs (Mixed Power/Interest — Keep Satisfied); GPs (Keep Informed — high user impact); Vision: "Unified patient record across all care settings, real-time to authorized staff, GDPR-compliant, interoperable via FHIR"; SoAW: 18-month Phase A-D programme; Architecture Principles include "Patient Safety First" and "Data Minimization by Design".
**Lesson:** CISO was initially a Negative Stakeholder (Skeptic — concerned about data breach risk). Architecture Vision explicitly addressed security viewpoint; CISO became a supporter after Architecture Board review.

### Retail: Omnichannel Commerce Platform
**Trigger:** E-commerce revenue 20% of total vs 60% target in 3 years; SAP ERP upgrade due; warehouse management system end-of-life.
**Phase A Actions:** COO as sponsor (CEO has low interest initially — Monitor); Business Scenario: "A customer can browse on mobile, add to cart on tablet, collect in store, and return online with real-time inventory accuracy across all 500 stores"; Key constraint: SAP ERP must be integrated, not replaced (Board decision); SoAW accepted 3-year timeline with Agile delivery cadence (6-week iterations); Architecture Vision: "Unified commerce platform with single inventory truth, personalized experience engine, and API-first integration"; ADD stub initiated with Domain = Commerce; Scope = UK + Ireland initially.
**Agile Note:** SoAW was 8 pages — intentionally lean; Architecture Vision was a 12-slide deck rather than formal document; Architecture Board accepted this as compliant with TOGAF's principle-based (not prescription-based) approach.

### Government: Digital Service Platform
**Trigger:** Cabinet Office directive: all citizen-facing services must be GOV.UK-compatible and accessible (WCAG 2.1 AA) by 2026; 47 legacy departmental portals to consolidate.
**Phase A Actions:** Permanent Secretary as sponsor; Business Scenario: "A Universal Credit claimant completes the application in a single online session using GOV.UK Verify identity, without paper forms, within 30 minutes, on any device"; Regulatory constraint: GDPR, Government Security Classifications (GSC), Accessibility Regulations; Negative stakeholders: Departmental CIOs (Blockers — concerned about losing control of their systems); Engagement: Architecture Board representation for each CIO; Architecture Vision: "API-first, GOV.UK design system, shared identity (GOV.UK One Login), cloud-hosted (GDS-approved), any device"; SoAW: phased by department; Acceptance Criterion: each department must pass a GDS Service Standard Assessment.

---

## 13. Common Mistakes and Examiner Traps

| Mistake / Trap | Why Wrong | Correct Approach |
|----------------|-----------|-----------------|
| **Producing detailed design in Phase A** | Phase A is a governance gate, not a design phase; detailed design forecloses options prematurely | Keep Architecture Vision high-level; detail is Phases B-D |
| **No formal Architecture Vision document** | Without a formal document, there is no approved reference for the rest of the ADM | Always produce and formally approve the Architecture Vision document |
| **Ignoring or skipping the SoAW** | SoAW is the contractual basis for all subsequent work; without it, scope and responsibilities are undefined | Produce SoAW; have it approved by the sponsoring organization before Phase B |
| **Skipping stakeholder mapping** | Unknown stakeholder concerns cannot be addressed; unknown negative stakeholders will resist later | Identify ALL stakeholders in Phase A including negative ones |
| **Confusing SoAW with Architecture Contract** | These are different: SoAW = design commission (Phase A); Architecture Contract = implementation commission (Phase G) | Know the phase, nature, and approval authority of each |
| **Thinking Phase A produces a complete ADD** | Phase A produces an ADD *stub* — a container initiated but not populated | ADD is fully populated in Phases B, C, D; Phase A just initializes it |
| **Treating Stakeholder Map as static** | Stakeholders, their concerns, and their positions change throughout the ADM | Stakeholder Map is a living artefact — updated in every phase |
| **Ignoring negative stakeholders** | TOGAF explicitly requires negative stakeholders to be identified and engaged; ignoring them leads to late resistance and governance failures | Identify, classify (Opponent/Blocker/Skeptic/Indifferent), and engage all negative stakeholders with tailored strategies |

---

## 14. Frequently Confused Concepts

1. **Architecture Vision (document) vs Architecture Vision (phase)** — The phase (Phase A) produces the document (Architecture Vision). The phase also produces SoAW, Stakeholder Map, Communications Plan, and ADD stub — don't confuse the phase with any single output.

2. **SoAW vs Architecture Contract** — Statement of Architecture Work is a design commission (Phase A output); Architecture Contract is an implementation commission (Phase G output). Both are contractual; they apply at different stages.

3. **Concerns vs Requirements** — Stakeholder concerns are interests, worries, perspectives (captured in Phase A). Architecture Requirements are specific, measurable statements of what the architecture must do (formalized in Requirements Management). Concerns precede and generate requirements.

4. **Architecture Vision vs Target Architecture** — Architecture Vision is qualitative direction (Phase A, high-level). Target Architecture is detailed, domain-by-domain specification (Phases B-D, detailed). The Vision tells you *where* you're going; the Target tells you *exactly how*.

5. **Request for Architecture Work vs Statement of Architecture Work** — Request = the trigger/commission issued by the sponsoring organization. SoAW = the architect's formal response, agreed and approved. Trigger vs response.

6. **Business Scenario vs Use Case** — Business Scenario (TOGAF) captures business context using EGAO; it discovers and validates requirements. Use Case (UML/RUP) captures system interactions. Business Scenarios are higher-level and business-focused; Use Cases are more technical and system-focused. Both can coexist, with Business Scenarios informing Use Cases.

7. **Capability Assessment vs ACMM** — Capability Assessment in Phase A evaluates business/IT/governance capability relevant to the architecture scope. ACMM (Architecture Capability Maturity Model) specifically assesses EA practice maturity (levels 0-5). ACMM is one tool used in Capability Assessment, not the same thing.

---

## 15. Foundation Exam Questions

**Q1.** The primary output of Phase A is:
- A) Business Architecture Document
- B) Architecture Roadmap
- C) **Architecture Vision** ✓
- D) Architecture Principles

*Note: Architecture Roadmap is produced in Phase E. Architecture Principles are produced in Preliminary. Business Architecture is Phase B.*

---

**Q2.** The Statement of Architecture Work BEST describes:
- A) The high-level target picture of the future state
- B) A list of stakeholders and their concerns
- C) **A formal commitment to perform specific architecture work within defined scope and schedule** ✓
- D) Adopted technology standards for the enterprise

*Note: The Architecture Vision document is the high-level picture. Stakeholder Map captures concerns. SIB documents standards.*

---

**Q3.** The formal trigger that initiates Phase A is:
- A) Architecture Vision
- B) Architecture Principles
- C) **Request for Architecture Work** ✓
- D) Architecture Roadmap

*Note: The Request for Architecture Work is the initiating document. Architecture Vision is an output, not a trigger.*

---

**Q4.** A Business Scenario is used PRIMARILY to:
- A) Define technology standards
- B) **Understand stakeholder needs in concrete, narrative form to discover and validate requirements** ✓
- C) Produce the Architecture Roadmap
- D) Assess technology compliance against the SIB

*Note: Business Scenarios discover and validate requirements; they are a Phase A technique for requirements elicitation.*

---

**Q5.** Who approves the Statement of Architecture Work?
- A) Delivery project managers
- B) **The sponsoring organization** ✓
- C) End users of the architecture
- D) External auditors

*Note: The SoAW is approved by the sponsoring organization (the body commissioning the work), not just the Architecture Board.*

---

**Q6.** How detailed is the Phase A Architecture Vision document?
- A) Fully detailed across all four BDAT domains
- B) **High-level and aspirational — provides directional guidance without foreclosing design options** ✓
- C) Detailed for Business Architecture only
- D) As detailed as the sponsor specifically requests

*Note: Phase A is deliberately high-level. Foreclosing design options in Phase A undermines the purpose of Phases B-D.*

---

**Q7.** Which of the following is a living artefact that is updated throughout ALL ADM phases?
- A) Statement of Architecture Work
- B) Architecture Vision
- C) **Stakeholder Map** ✓
- D) Business Scenario

*Note: The Stakeholder Map is a living artefact. SoAW is agreed in Phase A. Architecture Vision is high-level. Business Scenarios may be updated but are primarily Phase A.*

---

**Q8.** What does the Concerns → Viewpoints → Views chain mean in TOGAF?
- A) Concerns are the same as requirements; viewpoints are the same as views
- B) **Stakeholder concerns identified in Phase A drive viewpoint definitions, which produce views (architectural documentation) in later phases** ✓
- C) Views are produced before viewpoints
- D) The chain begins in Phase B when detailed architecture starts

*Note: The chain explicitly begins in Phase A when stakeholders and their concerns are first identified.*

---

**Q9.** An organization has identified a senior manager who actively opposes the architecture initiative. According to TOGAF, what should the architect do?
- A) Exclude the manager from stakeholder communications to avoid conflict
- B) Proceed with the architecture initiative without their input
- C) **Identify them as a negative stakeholder, document their concerns, and develop an engagement strategy** ✓
- D) Escalate immediately to the Architecture Board to override the manager

*Note: TOGAF requires negative stakeholders to be explicitly identified and engaged. Ignoring them is a governance failure.*

---

**Q10.** Which statement BEST distinguishes the Statement of Architecture Work from the Architecture Contract?
- A) Both are produced in Phase A; they address different audiences
- B) **The SoAW is a commission to design (Phase A); the Architecture Contract is a commission to implement (Phase G)** ✓
- C) The Architecture Contract is produced in Phase A; SoAW in Phase G
- D) They are the same document with different names in different phases

*Note: SoAW = design commission (Phase A); Architecture Contract = implementation commission (Phase G). Different phases, different purposes.*

---

## 16. Practitioner Scenario Questions

### Scenario 1: Digital Insurance Claims Platform

**Background:** An insurance company is launching a Phase A for a new digital claims management platform. The key stakeholders include: the CTO (High Power, High Interest), the Head of Claims Operations (High Power, High Interest), the CISO (High Power, initially skeptical — concerned about data breach risk from API integration), the Actuarial team (Low Power, High Interest), and a trade union representing 500 claims handlers (Low Power, High Interest — concerned about job automation). The CTO wants API specifications immediately. The Head of Claims wants a process roadmap. The CISO refuses to engage until security architecture is proven.

**Question:** Which approach BEST describes correct Phase A practice?

- A) Begin designing API specifications to satisfy the CTO, then address other stakeholder concerns
- B) Commission a security architecture study to address the CISO before producing the Architecture Vision
- C) **Produce the Architecture Vision addressing all stakeholder concerns at a high level; classify the CISO as a Skeptic negative stakeholder with a tailored engagement strategy; include security as a key concern in the Vision; defer API specifications to Phase C** ✓
- D) Begin Phase B Business Architecture immediately, as stakeholder concerns are already sufficiently clear

**Analysis:**
- API specs are Phase C/D, not Phase A — the CTO must be "Managed Closely" but not allowed to pull Phase A into Phase C work
- A security study goes deeper than Phase A requires — CISO concerns should be captured in the Vision as a constraint (e.g., "all API integrations must meet ISO 27001 and PCI-DSS requirements") and addressed in Phase C
- Phase B cannot begin without an approved SoAW — option D violates the Phase A gate requirement
- The trade union represents potential negative stakeholders — their concerns about job automation should appear in the Stakeholder Map and Communications Plan
- Correct sequence: Stakeholder Map → capture all concerns → Architecture Vision (high-level, addresses all concerns) → SoAW → Phase A approval → Phase B

---

### Scenario 2: Government Agency — Legacy System Replacement

**Background:** A government agency receives a Request for Architecture Work to replace a 30-year-old benefit payment system. The system processes £2 billion in payments per year. The CEO is the sponsor. The programme has a hard regulatory deadline (18 months). The existing system has no documentation. Three previous replacement attempts failed. The Head of IT (High Power, High Interest) has led two of the failed programmes and is resistant to external architectural involvement. The Finance Director is concerned about cost overruns. Citizens (benefit recipients) are indirect stakeholders.

**Question A:** How should the architect handle the Head of IT as a stakeholder?

**Answer:** The Head of IT exhibits characteristics of both an Opponent (resistant to external involvement — threat to authority) and a Blocker (High Power, controls IT resources and institutional knowledge of the legacy system). The architect should:
1. Classify as a negative stakeholder (Opponent/Blocker type) in the Stakeholder Map
2. Escalate to CEO sponsor to define the Head of IT's role formally (possibly as a key architecture team member, converting the threat to involvement)
3. Acknowledge the Head of IT's expertise and previous programme experience in the SoAW — leverage institutional knowledge
4. Define a clear governance escalation path if the Head of IT blocks architectural decisions
5. Include a specific engagement workstream in the Communications Plan

**Question B:** The hard 18-month regulatory deadline is known in Phase A. Where should this appear, and how should it shape the Architecture Vision?

**Answer:** The deadline appears in THREE Phase A artefacts:
1. **Statement of Architecture Work** — as a hard constraint in the Schedule section; Acceptance Criteria must reference regulatory compliance by the deadline date
2. **Architecture Vision document** — as a constraint in Section 5 (Constraints, Assumptions, High-Level Target); the KPIs should include "System live and regulatory-compliant by [date]"
3. **Risk Log** — as the top risk: "Failure to deliver by regulatory deadline exposes agency to statutory penalties"; mitigation includes defining a phased delivery approach in Phase E/F

The Vision should explicitly scope the first delivery to the minimum viable capability required for regulatory compliance, with subsequent capability increments in a separate ADM cycle — this is the Architecture Partitioning approach (see File 23).

---

## 17. Interview Questions

**Q1. Explain the difference between the Architecture Vision document and the Statement of Architecture Work. Why does TOGAF produce both?**

*Full Answer:* The Architecture Vision document and the Statement of Architecture Work serve fundamentally different purposes, which is why TOGAF produces both as separate Phase A outputs. The Architecture Vision document is the *what* — the high-level picture of the future state the organization is trying to achieve. It contains the Problem Statement, Objectives, Business Scenario, Stakeholder concerns, Constraints, and a concept-level view of the Target State. Its audience is primarily senior stakeholders and sponsors who need to understand and agree on the direction. It answers: "Where are we going and why?" The Statement of Architecture Work, by contrast, is the *how we're going to do the architecture work* — it's the formal contract between the architect and the sponsoring organization. It defines scope, schedule, deliverables, resources, acceptance criteria, and the risk register for the architecture programme itself. Its audience is the Architecture Board and programme governance. It answers: "What has been commissioned, by whom, to what standard, by when?" TOGAF produces both because direction (Vision) and governance (SoAW) are distinct concerns. A visionary architecture with no governance contract will drift; a governance contract without a clear vision will produce architecture that technically complies but doesn't address the business problem.

---

**Q2. What is a Business Scenario in TOGAF, and why is it more effective than a traditional requirements list for discovering architecture needs?**

*Full Answer:* A Business Scenario is a TOGAF technique that captures stakeholder needs in the form of a structured narrative using four components: Environment (current context and problem), Goals (business objectives), Actors (people and computing elements involved), and Desired Outcome (what success looks like). Mnemonic: EGAO. It is more effective than a traditional requirements list for several reasons. First, it contextualizes requirements: "The system must process 100,000 applications per day" is a requirement; the Business Scenario explains *why* — 100,000 applications arise from a bank that processes applications from all channels simultaneously, and the legacy system currently handles only 5,000. The context reveals implicit requirements (e.g., horizontal scalability) that a standalone statement would miss. Second, it identifies actors (both human and computing), which naturally reveals integration requirements, data flows, and capability gaps — architects can "walk through" the scenario to discover what is missing. Third, it validates requirements: by testing the proposed architecture direction against the scenario, architects can identify whether the direction actually achieves the desired outcome before committing to detailed design. Fourth, it communicates to non-technical stakeholders: executives and business owners understand narratives far more readily than formal requirement specifications, enabling genuine stakeholder engagement.

---

**Q3. What is a negative stakeholder, and what happens if they are not identified in Phase A?**

*Full Answer:* A negative stakeholder is any stakeholder who may oppose, resist, or actively work against the architecture initiative or its outcomes. TOGAF recognizes four types: Opponents (active opposition, often politically or resource-motivated), Blockers (hold authority or resources that can impede progress), Skeptics (doubt the value or approach), and Indifferent stakeholders (not engaged, risk of late resistance when changes affect them). TOGAF explicitly requires negative stakeholders to be identified in Phase A and included in the Stakeholder Map and Communications Plan. If they are not identified, several failures can occur: (1) Their concerns are not captured, so the Architecture Vision and SoAW do not address them — the architecture may be technically sound but politically undeliverable. (2) They are not included in review and approval processes — they can legitimately challenge governance decisions as not having been consulted, causing delays. (3) They surface their resistance in later phases (B, C, D, G) when architectural decisions are much harder to reverse — the cost of late resistance is orders of magnitude greater than early engagement. (4) In extreme cases, a Blocker with sufficient authority can terminate the programme, wasting all investment made. The Architecture Vision must address negative stakeholder concerns explicitly, even if the answer is "here is why this initiative proceeds despite your concern, and here is how we will mitigate the impact on your area." Acknowledgement and engagement, not suppression, is the TOGAF approach.

---

**Q4. How does Phase A relate to Agile delivery frameworks, particularly SAFe?**

*Full Answer:* TOGAF 10 explicitly acknowledges compatibility with Agile frameworks. Phase A maps naturally to SAFe's Portfolio and Solution Train levels. The Architecture Vision corresponds to the Product Vision or Value Stream Vision — a high-level aspirational direction reviewed at PI (Program Increment) Planning. The Statement of Architecture Work maps to a SAFe Enabler Epic, which commissions architectural capability work with defined acceptance criteria (enabling it to enter the Portfolio Kanban). The Request for Architecture Work maps to the Epic Hypothesis Statement, which is the business case trigger. The Stakeholder Map maps to Agile Team Topology and Lean Portfolio stakeholder identification. The key point is that TOGAF 10 does not require Phase A to produce heavyweight, waterfall-style documentation. In an Agile environment, the Architecture Vision can be a concise briefing deck, the SoAW a short agreement document, and approval can be structured as a portfolio governance review rather than a formal board meeting. What must not be compromised is the governance gate: the equivalent of SoAW approval must occur before detailed architectural work (Phase B equivalent) begins. The governance purpose of Phase A — secure commitment and establish scope before investing in detailed design — applies equally to Agile and waterfall environments.

---

**Q5. Why is the Stakeholder Map described as a "living artefact," and what does this mean in practice?**

*Full Answer:* The Stakeholder Map is called a living artefact because it is initiated in Phase A and updated throughout every subsequent ADM phase — it is never "finished." In practice, this means: (1) Stakeholders change — organizations are dynamic; people change roles, responsibilities, and levels of interest. A CTO who was High Interest in Phase A may be replaced in Phase B with someone who has different priorities. (2) Stakeholder concerns evolve — as the architecture becomes more concrete in Phases B, C, and D, stakeholders discover new concerns they didn't anticipate in Phase A. For example, a CISO may not fully appreciate data architecture security implications until Phase C (Data Architecture) produces data flow diagrams. (3) Stakeholder positions change — a Skeptic in Phase A who sees early architecture deliverables may become a supporter; a previously supportive stakeholder may become an Opponent if the architecture threatens their budget or headcount. (4) New stakeholders emerge — particularly in large programmes, stakeholders in downstream functions or geographies may not be visible in Phase A but become relevant as the architecture progresses. The practical implication is that the architect must review and update the Stakeholder Map at the start of each phase, and the Communications Plan must be updated to reflect changes in stakeholder positions, concerns, and required engagement level.

---

**Q6. Walk me through how you would approach Phase A for a major bank undertaking a core banking system replacement.**

*Full Answer:* This is a real-world scenario that tests end-to-end Phase A knowledge. My approach would be: First, I'd analyse the Request for Architecture Work — who commissioned this, what are the stated objectives, what is the mandate (full replacement vs transformation), what is the timeline, and what are the stated constraints (regulatory, budget, existing contracts). Second, I'd assemble the stakeholder list before the first Phase A working session, drawing on org charts, programme governance structures, and knowledge of similar programmes. Key stakeholders in a core banking replacement include: Group CEO (sponsor, Manage Closely), Group CTO/CIO (Manage Closely — technical authority), CFO (Manage Closely — cost and risk), Regulators (FCA, PRA, ECB where applicable — Manage Closely — regulatory approval may be needed), Head of Retail/Wholesale Banking (Manage Closely — business owner), CISO (Keep Satisfied — security implications are significant), Trade unions (Keep Informed — job impact), Major corporate customers (Monitor — service continuity risk). I'd explicitly identify negative stakeholders: Head of Technology Operations (likely Blocker — manages legacy system, job risk), and any business units with custom integrations to the legacy system (Skeptics). Third, I'd facilitate Business Scenario workshops with business leadership — the core scenario might be: "The bank processes 10 million transactions per day on a 40-year-old IBM z/OS system at £150M/year operating cost. Target: a cloud-native, API-first core banking platform that supports the same transaction volumes at 40% lower cost, with real-time payment capability, and open banking compliance." Fourth, I'd develop the Architecture Vision at a high level — concept architecture (not detailed design), key principles (e.g., "API-first; cloud-native; vendor-managed SaaS preferred for commodity functions; bespoke only for differentiating capability"), success metrics (cost reduction, time-to-market for new products, regulatory compliance). Fifth, I'd draft the SoAW — scope (all core banking functions: current accounts, savings, loans, payments; excludes trading systems and wealth management in this cycle), constraints (no customer data to leave UK jurisdiction; FCA must approve migration approach; zero downtime migration required), schedule (Phase A: 6 weeks; Phases B-D: 6 months; Architecture Review by Architecture Board: bi-monthly), acceptance criteria (Architecture Board approval of each phase deliverable; FCA no-objection letter for migration plan). Finally, I'd obtain Architecture Board and sponsor approval before presenting the Business Scenario to stakeholders for validation and proceeding to Phase B.

---

## 18. Five-Minute Revision Sheet

```
+======================================================================+
|             PHASE A: ARCHITECTURE VISION — REVISION SHEET           |
|   Source: https://pubs.opengroup.org/togaf-standard/adm/chap06.html |
+======================================================================+
| PURPOSE: Scope · Stakeholders · Vision · Sign-off (high-level)      |
| TRIGGER: Request for Architecture Work (formal trigger document)    |
| MNEMONIC: Scope -> Stake -> Vision -> Sign-off                     |
+----------------------------------------------------------------------+
| KEY INPUTS:                                                          |
|   Request for Architecture Work · Architecture Principles           |
|   Organizational Strategy · Enterprise Continuum · Arch Repository  |
+----------------------------------------------------------------------+
| KEY OUTPUTS:                                                         |
|   Architecture Vision (high-level, direction, NOT detailed design)  |
|   Statement of Architecture Work (approved — GATE to Phase B)       |
|   Stakeholder Map (LIVING — updated all phases) · Comm Plan         |
|   ADD stub (container only — populated in B/C/D) · Risk Log         |
+----------------------------------------------------------------------+
| KEY TECHNIQUES:                                                      |
|   Business Scenarios: EGAO (Environment · Goals · Actors · Outcome) |
|   6-step process: Problem -> Environment -> Goals -> Human Actors   |
|             -> Computer Actors -> Roles/Responsibilities/Outcome    |
|   Stakeholder Map: Power/Interest Grid (4 quadrants)               |
|   Concerns -> Viewpoints -> Views chain STARTS here                 |
+----------------------------------------------------------------------+
| CAPABILITY ASSESSMENT IN PHASE A:                                    |
|   Business · Architecture · IT · Governance Capability domains      |
+----------------------------------------------------------------------+
| SoAW MANDATORY CONTENTS:                                             |
|   Scope · Constraints · Assumptions · Roles · Schedule              |
|   Acceptance Criteria · Risk Register                               |
+----------------------------------------------------------------------+
| FOUR CRITICAL DOCUMENTS:                                             |
|   Request for Architecture Work -> SoAW -> Architecture Vision      |
|   -> Architecture Contract (Phase G — not Phase A!)                 |
+----------------------------------------------------------------------+
| NEGATIVE STAKEHOLDERS (must identify, NOT ignore):                  |
|   Opponent · Blocker · Skeptic · Indifferent                        |
+----------------------------------------------------------------------+
| AGILE COMPATIBILITY:                                                 |
|   Vision = Product Vision · SoAW = Enabler Epic                    |
|   Governance gate still applies in Agile environments               |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Phase A produces ADD STUB, not full ADD (B/C/D populate it)    |
|   x SoAW != Architecture Contract (Phase A design vs Phase G impl)  |
|   x No detailed Business Architecture in Phase A                   |
|   x Stakeholder Map is LIVING — updated in every phase             |
|   x Approval by SPONSORING ORGANISATION (not just Architecture Board|
|   x Negative stakeholders MUST be identified — ignoring = failure   |
|   x Business Scenario != Use Case (TOGAF EGAO vs UML actors)       |
|   x SoAW approved BEFORE Phase B begins (it is the gate)           |
+======================================================================+
```

---

*Study Guide maintained for TOGAF 10 Foundation — Part 1 (OGEA-101) and Practitioner — Part 2 (OGEA-102) certification.*
*Official reference: The Open Group — https://www.opengroup.org/togaf*
*Phase A specification: https://pubs.opengroup.org/togaf-standard/adm/chap06.html*

---

## 19. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Architecture Vision** | The high-level, aspirational **summary** of the target architecture created in Phase A — the "elevator pitch" and first-cut description of the end state | NOT the Architecture Definition Document — the ADD is the detailed version built across B/C/D |
| **Statement of Architecture Work (SoAW)** | The **agreed and approved** definition of scope, approach, deliverables, schedule, roles, and resources for the architecture engagement | NOT the Request for Architecture Work — the Request *asks*, the Statement *agrees* |
| **Request for Architecture Work** | The trigger document that initiates an ADM cycle; output of the Preliminary Phase (or Phase H), input to Phase A | NOT produced in Phase A — Phase A *receives* it |
| **Business Scenario** | A technique for discovering and documenting business requirements by describing the business process, actors, environment, and desired outcome | NOT a use case and NOT a user story — it is broader, capturing business context and drivers |
| **Capability Assessment** | Assessment of the enterprise's baseline and target capability — business, IT, and **architecture** capability — plus readiness | NOT the same as the Business Capability Map produced in Phase B |
| **Business Transformation Readiness Assessment** | A technique evaluating the organization's readiness and appetite for the change the architecture implies | NOT a risk register, though it feeds risk identification |
| **Communications Plan** | The plan for engaging stakeholders throughout the engagement, produced in Phase A | NOT the Stakeholder Map — the map identifies, the plan engages |
| **Architecture Vision scope** | Breadth, depth, time horizon, and architecture domains to be covered — agreed in Phase A | NOT fixed forever — scope may be re-agreed via governance if it changes |

---

## 20. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Phase A |
|--------|--------------------------|
| **ADM** | The first phase of the cycle proper; sets scope and approval that constrain B through H |
| **Architecture Content Framework** | Produces two key deliverables — Architecture Vision and Statement of Architecture Work — plus early artifacts (Value Chain, Solution Concept diagram) |
| **Content Metamodel** | Populates motivation entities first — drivers, goals, objectives, stakeholders — before structural entities in B/C/D |
| **Enterprise Continuum** | Consulted to find reusable reference architectures that could shape the vision, rather than designing from a blank page |
| **Architecture Repository** | Read for existing landscape and standards; the approved SoAW and Vision are written back |
| **Architecture Governance** | The SoAW is the **governance approval gate** for the whole engagement; the Architecture Board signs it |
| **Capability-Based Planning** | The Capability Assessment in Phase A establishes the capability baseline the roadmap will later increment |

---

## 21. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Which deliverables come from Phase A; Request vs Statement | Whether the architect has enough agreement to proceed, and what to secure first |
| **Typical stem** | "In which ADM phase is the Architecture Vision created?" | "The sponsor wants work to start immediately on Phase B, but scope and resourcing are unagreed. What should the architect do?" |
| **Correct-answer signal** | Phase A for Vision + SoAW; Preliminary for principles/board | Secure the **approved Statement of Architecture Work** before proceeding; use Business Scenarios to surface requirements |
| **Distractor style** | Confusing Request for / Statement of Architecture Work | Options that begin detailed design without agreed scope, or that escalate before attempting stakeholder agreement |

**Flag:** Both papers test the Request/Statement pair, but Practitioner adds a consequence: proceeding **without an approved SoAW** is a governance failure. If a scenario says work started without sign-off, the fix is to stop and obtain approval — not to carry on faster.

---

## 22. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Request for vs Statement of Architecture Work | Request = **"please do architecture"** (input); Statement = **"here is what we agreed"** (output) |
| Architecture Vision vs ADD | Vision = **Phase A, high-level**; ADD = **B/C/D, detailed** |
| Vision vs Solution Concept diagram | Vision is the **deliverable**; Solution Concept diagram is one **artifact** inside it |
| Phase A vs Preliminary | Phase A scopes **this engagement**; Preliminary builds **the capability** |
| Business Scenario vs use case | Business Scenario captures **business context and drivers**; a use case captures **system interaction** |
| Capability Assessment vs Business Capability Map | Assessment = **readiness and gaps** (Phase A); Map = **structured model of what the business can do** (Phase B) |
| Stakeholder Map vs Communications Plan | Map = **who they are**; Plan = **how and when you engage them** |
| "Vision must be detailed" | The Vision is deliberately **high-level and aspirational** — detail belongs in B/C/D |

---

## 23. 30-Second Memory Aid

**Phase A outputs — "V-S-C-C":**
> **V**ision · **S**tatement of Architecture Work · **C**apability Assessment · **C**ommunications Plan

**The pair to never mix — "Request comes IN, Statement goes OUT."**

```
+======================================================================+
| PHASE A - ARCHITECTURE VISION - ONE BOX                              |
+======================================================================+
| QUESTION IT ANSWERS: "What are we doing, for whom, and how far?"     |
+======================================================================+
| IN  : Request for Architecture Work                                  |
|       Business principles/goals/drivers, Org Model, Tailored fwk     |
| DO  : identify stakeholders + concerns                               |
|       BUSINESS SCENARIOS technique -> surface requirements           |
|       define scope: breadth / depth / time / domains                 |
|       Business Transformation Readiness Assessment                    |
|       high-level Baseline + Target (aspirational only)               |
| OUT : ARCHITECTURE VISION                                            |
|       STATEMENT OF ARCHITECTURE WORK  <- approved by Arch Board      |
|       Capability Assessment, Communications Plan                     |
+======================================================================+
| x Request (in) != Statement (out)                                    |
| x Vision (A, high-level) != ADD (B/C/D, detailed)                    |
| x No approved SoAW = do NOT proceed to Phase B                       |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap05.html
