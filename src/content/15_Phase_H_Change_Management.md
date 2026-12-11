# 15 — Phase H: Architecture Change Management

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Source: https://pubs.opengroup.org/togaf-standard/adm/chap14.html
> Also: https://www.opengroup.org/togaf | https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Purpose

**Phase H (Architecture Change Management)** manages changes to the approved enterprise architecture after implementation. Its primary purpose is to ensure the architecture remains current, relevant, and fit for purpose as the business and technology environment evolves.

**Phase H is a standing governance phase** — it runs continuously after the target architecture is implemented, not as a one-time sequential step. When a significant change driver is identified, Phase H assesses whether it warrants a new ADM cycle (returning to Phase A or a specific phase) or can be managed as a maintenance change.

**Critical distinction:**
- **Phase G** manages changes DURING implementation (when projects are building the architecture)
- **Phase H** manages changes AFTER implementation (when the architecture is in production)

**Phase H Objectives:**
1. Ensure the enterprise architecture does not become stale or irrelevant as the environment changes
2. Monitor the technology, business, and regulatory environment for change drivers
3. Assess change requests to determine whether they require a new ADM cycle or can be handled as maintenance
4. Maintain the currency and integrity of the Architecture Repository
5. Manage the lifecycle of the Architecture Roadmap (kept current)
6. Provide a controlled mechanism for evolving the architecture in response to legitimate business needs
7. Prevent ad-hoc, uncontrolled changes that undermine the architecture's integrity

---

## Official Steps of Phase H (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Establish Value Realization Process** | Set up how the business will measure and capture the value promised by the architecture (linked to the KPIs defined in Phase A). |
| 2 | **Deploy Monitoring Tools** | Put tools in place to monitor technology change, business change, performance and value. |
| 3 | **Manage Risks** | Keep managing architecture risks and recommend actions. |
| 4 | **Provide Analysis for Architecture Change Management** | Analyse performance and changes to support decisions. |
| 5 | **Develop Change Requirements to Meet Performance Targets** | Turn the analysis into change requirements. |
| 6 | **Manage Governance Process** | Run the governance process for deciding on changes, typically through the Architecture Board. |
| 7 | **Activate the Process to Implement Change** | Start the agreed changes, which may trigger a new Request for Architecture Work and a new ADM cycle. |

Phase H's approach covers **drivers for change** (technology-related and business-related) and **guidelines for maintenance versus architecture redesign**: the basis for the simplification / incremental / re-architecting classification.

---

## 2. Where Phase H Fits in the ADM Flow

```
Phase G: Implementation Governance (delivery governed and completed)
        |
        v
Phase H: ARCHITECTURE CHANGE MANAGEMENT       <== YOU ARE HERE
  (Ongoing monitoring; change request management; architecture maintenance)
  [Runs continuously; loops back to Phase A (or other phases) when needed]
        |
        v
        [When significant change trigger identified]
        |
        +-> NEW ADM CYCLE: Back to Phase A (new Architecture Vision)
            OR targeted sub-cycle to a specific phase (e.g., Phase D only)
```

**Phase H is the "watch and respond" phase.** It watches the architecture in production, watches the environment for change drivers, and responds appropriately — maintaining the architecture or triggering iteration.

---

## 3. Core Concepts in Phase H

| Concept | Definition | Exam Significance |
|---|---|---|
| **Architecture Change** | Any modification to the approved enterprise architecture; can range from minor maintenance to a new ADM cycle | Phase H manages the full spectrum of architecture change |
| **Change Driver** | A force causing the need to change the architecture: business strategy change, new regulation, technology disruption, business incident | Monitoring for change drivers is a core Phase H activity |
| **Simplification Change** | A minor change that reduces complexity; usually handled as maintenance; does not trigger a new ADM cycle | Low-impact change type |
| **Incremental Change** | A change that evolves the architecture without fundamental redesign; may trigger a targeted ADM sub-cycle | Medium-impact change type |
| **Re-architecting Change** | A fundamental change to the architecture requiring a full new ADM cycle | High-impact change type; triggers Phase A |
| **Architecture Maintenance** | Keeping the Architecture Repository current: updating ABBs, correcting errors, adding delivered SBBs | Routine Phase H activity; does not require new ADM cycle |
| **Technology Watch** | Systematic monitoring of technology developments (emerging, strategic, retiring) | Core Phase H monitoring activity |
| **Business Scenario** | An impact of a business change on the architecture; used to assess whether a new ADM cycle is needed | Phase H assessment technique |
| **Architecture Board** | The governance body that reviews and approves architecture changes in Phase H | Key Phase H decision-maker |
| **Architecture Roadmap (maintained)** | The living document updated continuously in Phase H to reflect completed work and new priorities | Phase H keeps the Roadmap current |

---

## 4. What Triggers Phase H?

Phase H is triggered when ANY of the following change drivers are identified:

### 4.1 Business Change Drivers

| Driver | Example | Likely Impact |
|---|---|---|
| **New corporate strategy** | CEO announces "AI-First" strategy; existing architecture not AI-native | Re-architecting change; new ADM cycle |
| **Merger or acquisition** | Acquisition of a competitor; two IT estates must be integrated | Major re-architecting; new ADM cycle |
| **New business model** | Traditional retailer launches direct-to-consumer e-commerce | Significant incremental or re-architecting change |
| **Strategic divestment** | Division sold; its systems must be separated from the enterprise estate | Significant incremental change |
| **Outsourcing or insourcing** | Decision to outsource IT operations | Technology Architecture change; may need Phase D sub-cycle |
| **Geographic expansion** | Enterprise enters new market with different regulatory requirements | Application and Technology change; sub-cycle |

### 4.2 Technology Change Drivers

| Driver | Example | Likely Impact |
|---|---|---|
| **Technology end-of-life** | Vendor announces product discontinuation | Technology refresh; may trigger Phase D sub-cycle |
| **Security vulnerability** | Critical vulnerability in approved technology component | Emergency change; may require expedited sub-cycle |
| **New disruptive technology** | GenAI capabilities emerge; existing architecture does not leverage them | Incremental or re-architecting depending on strategic response |
| **Cloud migration opportunity** | New cloud services make a previously on-premise component cheaper in cloud | Technology Architecture maintenance or sub-cycle |
| **Open-source adoption** | Enterprise decides to replace commercial product with open-source alternative | Technology Architecture change |

### 4.3 Regulatory and Compliance Change Drivers

| Driver | Example | Likely Impact |
|---|---|---|
| **New legislation** | New data protection regulation requires data residency constraints not in current architecture | Application/Technology sub-cycle (mandatory) |
| **Regulatory revision** | PSD3 replaces PSD2; API requirements change | Application Architecture sub-cycle |
| **Sector regulator guidance** | FCA guidance on operational resilience requires new DR architecture | Technology Architecture sub-cycle |
| **Court ruling / enforcement action** | Regulator enforcement action reveals a compliance gap | Emergency change |

### 4.4 Lessons from Implementation (Phase G Outputs)

Phase G produces learnings that feed Phase H:
- Actual delivered architecture differs from approved architecture (documented non-conformances)
- Implementation discovered that approved architecture had errors or impractical elements
- Post-implementation performance data reveals architecture assumptions were wrong
- These feed back as Phase H change requests

---

## 5. Change Classification in Phase H

Phase H classifies change requests to determine the appropriate response:

| Change Type | Definition | Examples | Response |
|---|---|---|---|
| **Simplification** | Reduces complexity; streamlines the architecture; no fundamental redesign | Removing a redundant system; consolidating duplicate data stores | Architecture maintenance; update Architecture Repository; no new ADM cycle |
| **Incremental** | Evolves the architecture in a specific area; maintains overall structure | Adding a new application component; upgrading a technology platform | Targeted ADM sub-cycle (specific phase only) |
| **Re-architecting** | Fundamentally changes the architecture structure, principles, or strategic direction | Cloud migration of entire estate; adopting microservices from monolith; merger integration | New full ADM cycle starting from Phase A |

### 5.1 Change Impact Assessment

Phase H assesses each change request on:
- **Scope:** How many architecture domains are affected? (Business, Data, Application, Technology)
- **Impact on Architecture Principles:** Does the change violate or require revising Architecture Principles?
- **Strategic alignment:** Is the change aligned to corporate strategy?
- **Risk:** What is the risk of making vs not making this change?
- **Cost:** What is the cost of the change vs the cost of the current pain?
- **Urgency:** Is there a regulatory deadline or business crisis driving urgency?

---

## 6. The Phase H Change Management Process

```diagram
{
  "type": "layers",
  "title": "Phase H change request flow",
  "layers": [
    {
      "title": "Change driver identified"
    },
    {
      "title": "Change Request raised",
      "text": "Internal: Architecture team; external: business stakeholder, regulator, vendor"
    },
    {
      "title": "Architecture Board triage",
      "tone": "accent",
      "items": [
        "Classify: Simplification / Incremental / Re-architecting",
        "Assess: scope, impact, risk, urgency, cost"
      ]
    },
    {
      "branches": [
        {
          "label": "Simplification / maintenance",
          "steps": [
            {
              "title": "Update Architecture Repository; update Roadmap",
              "tone": "pass"
            }
          ]
        },
        {
          "label": "Incremental or re-architecting",
          "steps": [
            {
              "title": "Approve change",
              "text": "Trigger an ADM sub-cycle (targeted) or a full new ADM cycle (Phase A restart)",
              "tone": "flag"
            }
          ]
        }
      ]
    }
  ],
  "arrows": [
    null,
    null,
    null
  ]
}
```

---

## 7. Architecture Maintenance Activities

Routine Phase H maintenance (without triggering a new ADM cycle) includes:

| Activity | Description |
|---|---|
| **Update Architecture Repository** | Add delivered SBBs; correct errors; update ABBs; record technology lifecycle changes |
| **Maintain Technology Standards Catalogue** | Update technology statuses (Emerging → Strategic → Tactical → Retiring → Retired); reflect vendor announcements |
| **Maintain Architecture Roadmap** | Mark completed work packages; add new work packages from maintenance changes; update priorities |
| **Conduct Architecture Reviews** | Periodic reviews of the architecture's fitness for purpose; annual or bi-annual |
| **Monitor compliance** | Review dispensation expiry; follow up on post-Phase G non-conformances |
| **Manage Architecture Contracts** | Archive discharged contracts; review active dispensations |
| **Stakeholder briefings** | Keep key stakeholders informed of the architecture's current state and planned evolution |

---

## 8. Phase H and the Technology Standards Catalogue

Phase H actively maintains the **Technology Standards Catalogue** — the enterprise's approved technology standards with their lifecycle statuses:

| Status | Definition | Phase H Action |
|---|---|---|
| **Emerging** | New technology under evaluation; not yet approved for production | Monitor; evaluate; update status when ready |
| **Strategic** | Preferred technology for new deployments; fully approved | Maintain; promote to projects |
| **Tactical** | Acceptable for specific use cases; not preferred for new work | Monitor for migration opportunities |
| **Retiring** | Approved for existing use; must not be used for new deployments | Plan migration work packages; add to Architecture Roadmap |
| **Retired** | No longer approved for any use; decommission required | Enforce removal; track decommission progress |

**Phase H responsibility:** As vendors announce end-of-life, as new technologies mature, as the enterprise's strategy evolves, Phase H updates the Technology Standards Catalogue and triggers appropriate responses (new work packages, dispensation reviews, Architecture Roadmap updates).

---

## 9. Real-World Examples

### 9.1 Global Bank — GenAI Architecture Response

**Context:** A global bank completed its core banking modernisation (Phase G complete). 18 months later, large language model (LLM) capabilities mature commercially. The CEO announces an "AI-First Banking" strategy. This is a Phase H change driver.

**Phase H Assessment:**
- **Change Driver:** New corporate strategy (AI-First); new technology capability (LLMs commercially available)
- **Classification:** Re-architecting — the current architecture has no AI layer; adding AI requires changes across all four domains (Business: new AI-enabled processes; Data: AI training data governance; Application: AI services layer; Technology: GPU infrastructure, LLM API integration)
- **Decision:** Full new ADM cycle triggered:
  - Phase A: New Architecture Vision — "AI-Enhanced Banking Platform"
  - Phase B: Business Architecture — AI-enabled advisory; AI fraud detection; AI customer service
  - Phase C: Data Architecture — AI training data governance; RAG (Retrieval Augmented Generation) data structures
  - Phase C: Application Architecture — LLM API gateway; AI orchestration layer; human-in-the-loop applications
  - Phase D: Technology Architecture — GPU cloud clusters; vector databases; LLM platform (Azure OpenAI / AWS Bedrock)
- **Architecture Maintenance in parallel:** The existing architecture (core banking) continues in production; Phase H maintains it while the new ADM cycle designs the AI overlay

### 9.2 NHS — COVID-19 Emergency Architecture Change

**Context:** NHS operational architecture (pre-COVID). March 2020: COVID-19 pandemic declared. NHS must stand up virtual consultation (video), COVID-19 data reporting, vaccination record systems within weeks. This is an extreme Phase H scenario.

**Phase H Assessment:**
- **Change Driver:** Business crisis (pandemic); regulatory (government mandate for data reporting); technology urgency (mass-scale remote consultation)
- **Classification:** Re-architecting (new major capabilities required immediately)
- **Emergency ADM sub-cycle:** Given urgency, a compressed ADM cycle was used:
  - Emergency Architecture Vision (days, not months): COVID-19 Digital Response Platform
  - Emergency Phase B/C/D (weeks): Identify quick-deploy options; leverage existing NHS Login; deploy Microsoft Teams for GP video consultations (tactical); COPI (Control of Patient Information) notice enables data sharing without individual consent
  - Emergency Phase E/F: Rapid work packages; immediate procurement without normal competitive tendering
  - Emergency Phase G: Reduced governance (speed critical); post-implementation review committed
- **Phase H learning:** Post-pandemic, Phase H reviewed all emergency architecture decisions; some became permanent (video consultations); some were decommissioned (emergency data sharing powers); Architecture Repository updated to reflect final state

### 9.3 Retail — Product Line Discontinuation

**Context:** A global retailer's Phase G completed 2 years ago. A product line (physical music CDs) is being discontinued. The inventory, pricing, and warehouse management applications specific to this product line need to be decommissioned.

**Phase H Assessment:**
- **Change Driver:** Business strategic decision (product line exit)
- **Classification:** Simplification — removing complexity; no new architecture required
- **Response:** Architecture maintenance:
  - Identify application components to be decommissioned
  - Verify no other product lines share the components
  - Update the Application Portfolio Catalogue (move components from "Tactical" to "Retiring" to "Retired")
  - Add work package to Architecture Roadmap: "Physical Music Decommission" — a Phase H-initiated work package
  - Verify data retention requirements (are historical sales records needed for tax/regulatory purposes? If so, archive before decommission)
  - Update the Architecture Repository: mark components as Retired when decommission complete

### 9.4 UK Government — Post-Brexit Regulatory Divergence

**Context:** UK Government digital estate post-Brexit. EU's eIDAS regulation (digital identity) diverges from UK's emerging DIATF (Digital Identity and Attributes Trust Framework). Government digital services used eIDAS-based authentication.

**Phase H Assessment:**
- **Change Driver:** Regulatory divergence (Brexit); new UK-specific regulation (DIATF)
- **Classification:** Incremental — the authentication architecture needs updating; core application architecture is unaffected
- **Targeted sub-cycle triggered:**
  - Phase C (Application Architecture sub-cycle): Replace eIDAS-based authentication with GOV.UK One Login (DIATF-compliant)
  - Phase D (Technology sub-cycle): Technology standards for DIATF-compliant identity verification tools
  - Phase G: Governance of GOV.UK One Login integration across 50+ government services
- **Architecture Maintenance:** TOGAF Technology Standards Catalogue updated: eIDAS → Retiring (UK context); GOV.UK One Login → Strategic

---

## 10. Common Mistakes and Examiner Traps

| Mistake | Why It Is Wrong | Correct Answer |
|---|---|---|
| Confusing Phase G and Phase H | Phase G manages change DURING implementation; Phase H manages change AFTER implementation | They have different scopes and triggers |
| Thinking Phase H is optional | Phase H is a continuous standing phase; without it, the architecture becomes stale | Phase H runs continuously after implementation |
| Thinking all Phase H changes trigger a new ADM cycle | Simplification and minor maintenance do NOT require a new cycle | Only incremental and re-architecting changes trigger ADM sub-cycles or new cycles |
| Forgetting that Phase H monitors the environment | Phase H is proactive, not just reactive to requests | Technology watch, regulatory monitoring, business environment scanning are Phase H activities |
| Thinking Phase H only deals with technology changes | Phase H responds to business, technology, AND regulatory change drivers | All three categories can trigger Phase H responses |
| Confusing re-architecting with simplification | Re-architecting = fundamental redesign (Phase A restart); Simplification = removing complexity (maintenance) | These are different change classifications with different responses |
| Forgetting the Architecture Roadmap is maintained in Phase H | The Roadmap is a living document; Phase H keeps it current | Phase H updates the Roadmap continuously as work completes and priorities change |
| Thinking Phase H is the END of the ADM | Phase H loops back to Phase A (or sub-phases); the ADM is a cycle, not a linear process | The ADM is iterative; Phase H is the "watch and return" gate |

---

## 11. Frequently Confused Concepts

| Pair | Concept A | Concept B |
|---|---|---|
| **Phase G vs Phase H** | Phase G = architecture governance DURING implementation (when projects are building) | Phase H = architecture governance AFTER implementation (when architecture is in production) |
| **Simplification vs Re-architecting** | Simplification = removes complexity; maintenance; no new cycle | Re-architecting = fundamental redesign; triggers new ADM cycle from Phase A |
| **Change Driver vs Change Request** | Change Driver = an external or internal force creating the NEED to change | Change Request = the formal request submitted to the Architecture Board to make a change |
| **Architecture Maintenance vs ADM Sub-Cycle** | Maintenance = minor updates to Architecture Repository (no new ADM iteration) | Sub-cycle = targeted ADM iteration for a specific domain change (e.g., Phase D only) |
| **Phase H and Phase A** | Phase H = monitoring and assessing; triggers restart | Phase A = the phase restarted when a re-architecting change is approved |
| **Technology Watch vs Technology Standards Catalogue** | Technology Watch = the activity of monitoring technology developments | Technology Standards Catalogue = the document listing approved technologies and their lifecycle status |

---

## 12. Foundation Exam Questions (10 Questions)

**Q1.** What is the primary purpose of Phase H (Architecture Change Management)?
- A) To manage changes to project scope during delivery
- B) To ensure the enterprise architecture remains current and relevant as the environment changes after implementation
- C) To design new architectures when the business strategy changes
- D) To manage the Architecture Repository on a day-to-day basis

**Answer: B** — Phase H ensures the architecture does not become stale or irrelevant. It monitors the environment for change drivers and manages architecture changes in response — maintaining, evolving, or triggering a new ADM cycle as appropriate.

---

**Q2.** What is the key distinction between Phase G and Phase H?
- A) Phase G manages architecture; Phase H manages projects
- B) Phase G manages changes DURING implementation; Phase H manages changes AFTER implementation
- C) Phase G is for IT; Phase H is for business
- D) Phase G is a planning phase; Phase H is a design phase

**Answer: B** — Phase G provides architecture governance while projects are building the architecture (during implementation). Phase H manages the architecture after it has been implemented and is in production.

---

**Q3.** A vendor announces that a technology in the approved architecture will reach end-of-life in 18 months. This is an example of which type of Phase H change driver?
- A) Business strategy change driver
- B) Regulatory change driver
- C) Technology change driver
- D) Implementation lesson

**Answer: C** — Vendor end-of-life announcements are technology change drivers. Phase H monitors the technology environment (Technology Watch) and responds to these events by updating the Technology Standards Catalogue and initiating appropriate migration work packages.

---

**Q4.** A Phase H change request involves removing a redundant legacy system after business operations have confirmed it is no longer needed. This is classified as which type of change?
- A) Re-architecting change
- B) Incremental change
- C) Simplification change
- D) Emergency change

**Answer: C** — Removing a redundant system to reduce complexity is a Simplification change. It does not require a new ADM cycle; it is handled as architecture maintenance (updating the Architecture Repository and Roadmap).

---

**Q5.** A corporation announces it will acquire a major competitor. The two organisations have entirely different enterprise architectures that must be merged. What type of Phase H change does this represent?
- A) Simplification change
- B) Incremental change
- C) Re-architecting change
- D) Architecture maintenance

**Answer: C** — Merging two enterprise architectures is a Re-architecting change — a fundamental redesign that requires a new full ADM cycle starting from Phase A. The scale and complexity of this change cannot be managed as maintenance or an incremental sub-cycle.

---

**Q6.** Which of the following is a routine Phase H maintenance activity that does NOT require triggering a new ADM cycle?
- A) Adopting a new corporate strategy based on AI capabilities
- B) Updating technology lifecycle statuses in the Technology Standards Catalogue
- C) Integrating an acquired company's IT estate
- D) Responding to a new major regulatory requirement

**Answer: B** — Updating technology lifecycle statuses in the Technology Standards Catalogue (e.g., moving a technology from "Strategic" to "Retiring" when a vendor announces end-of-life) is routine maintenance. It does not require a new ADM cycle — it is a Phase H maintenance activity.

---

**Q7.** The Architecture Roadmap is described as a "living document." What does Phase H do with it?
- A) Archives it when the target architecture is delivered
- B) Maintains it continuously: marking work packages complete, adding new work packages from change requests, and updating priorities
- C) Transfers responsibility for it to the PMO after Phase F
- D) Deletes and recreates it at the start of each new ADM cycle

**Answer: B** — Phase H maintains the Architecture Roadmap continuously as a living document. Work packages are marked complete as they are delivered; new work packages from Phase H change requests are added; priorities are updated in response to business and technology changes.

---

**Q8.** An incremental change is identified in Phase H that affects only the Technology Architecture domain. What is the appropriate Phase H response?
- A) Restart the full ADM cycle from Phase A
- B) Handle it as routine maintenance without triggering any ADM iteration
- C) Trigger a targeted ADM sub-cycle focusing on Phase D (Technology Architecture)
- D) Escalate to the CEO for decision

**Answer: C** — An incremental change affecting a single domain triggers a targeted ADM sub-cycle for that domain (Phase D in this case). A full ADM cycle restart is not needed for an incremental single-domain change.

---

**Q9.** Phase H is described as a "standing governance phase." What does this mean?
- A) Phase H runs only at the end of each ADM cycle
- B) Phase H runs continuously after implementation; it is always active, not a one-time sequential step
- C) Phase H is the only phase that requires standing governance meetings
- D) Phase H is optional for small enterprises

**Answer: B** — "Standing" means Phase H is permanently active — it runs continuously, monitoring the environment and managing change requests. It does not have a defined start and end date like a project phase; it is an ongoing governance function.

---

**Q10.** What is "Technology Watch" in the context of Phase H?
- A) A TOGAF-certified tool for monitoring technology performance
- B) The systematic monitoring of technology developments to identify change drivers that may affect the enterprise architecture
- C) The process of watching project teams to ensure they use approved technologies
- D) A monthly Architecture Board review of the Technology Standards Catalogue

**Answer: B** — Technology Watch is Phase H's systematic monitoring of the technology environment: vendor roadmaps, emerging technologies, end-of-life announcements, industry trends, and disruptive innovations. Its purpose is to identify technology change drivers early so the architecture can be proactively updated.

---

## 13. Practitioner Scenario Questions

### Scenario 1: Insurance — Post-Implementation Architecture Drift

**Background:** A UK general insurer completed its core platform modernisation programme 2 years ago (Phase G complete). The Architecture Board now conducts a Phase H architecture health check and finds:
- 14 dispensations were issued during Phase G; 9 have expired and not been remediated
- 3 application components listed as "Retiring" in the Technology Standards Catalogue are still in production with no migration plan
- A new FCA regulation (Consumer Duty, 2023) requires evidence of customer outcome monitoring; this capability is not in the current architecture
- A business unit has deployed a SaaS analytics tool without Architecture Board approval, connecting directly to production customer data

**Question 1:** How should Phase H respond to each of these findings?

**Model Answer:**

**Finding 1: 9 expired dispensations not remediated**
- Phase H identifies this as a compliance drift risk — the enterprise has approved deviations that should have been corrected but weren't
- Response: Architecture Board convenes an emergency dispensation review; for each of the 9 expired dispensations:
  - Assess: Is the deviation still in place? (Yes, in all 9 cases assumed here)
  - Determine: (a) Is remediation now feasible? If yes, add to Architecture Roadmap as immediate work package; (b) If not feasible immediately, issue a SHORT-TERM dispensation renewal with a firm deadline and escalation commitment
  - Never simply ignore expired dispensations — they represent known architectural risks
- Governance action: Phase H tightens the dispensation monitoring process; add calendar alerts 60 days before dispensation expiry; monthly Architecture Board dispensation review agenda item

**Finding 2: 3 Retiring technologies still in production with no migration plan**
- Phase H classifies: Incremental change (migration of retiring technologies to strategic alternatives)
- Response: For each retiring technology:
  - Identify the strategic replacement (from Technology Standards Catalogue)
  - Define a migration work package: scope, effort, timeline
  - Add to Architecture Roadmap with priority (urgency based on vendor end-of-life date)
  - Issue Architecture Contract for each migration project when initiated
- Governance: Update Technology Standards Catalogue to show "Retiring with active migration plan" rather than just "Retiring"

**Finding 3: FCA Consumer Duty — new regulatory capability required**
- Phase H classifies: Incremental change (new application capability required; affects Application Architecture and Data Architecture)
- Response: Targeted ADM sub-cycle:
  - Phase C (Application sub-cycle): Design "Customer Outcome Monitoring" application capability; identify reporting components
  - Phase C (Data sub-cycle): Define customer outcome data entities; data lineage from product sale to outcome measurement
  - Phase E/F: Work package and project plan for the new capability
  - Phase G: Architecture Contract for the delivery team; compliance reviews before go-live
  - **Regulatory priority:** FCA Consumer Duty is a mandatory regulatory requirement; it is treated as a non-negotiable work package with a fixed deadline (July 2023 FCA deadline)

**Finding 4: Unapproved SaaS analytics tool connecting to production customer data**
- Phase H classifies: Architecture non-conformance (outside the approved architecture; potential data governance, security, and regulatory breach)
- Immediate response:
  - Architecture Board issues a formal "stop use" notice for the unapproved tool pending review
  - Security team disconnects the tool from production customer data immediately (data protection risk; ICO notification may be required if personal data has been shared without legal basis)
  - The business unit receives a formal briefing: Architecture Principles require Architecture Board approval for any new technology; GDPR requires Data Protection Impact Assessment before deploying tools that process customer personal data
  - The Architecture Board conducts a formal review of the tool:
    - If it meets architectural standards and is a good choice → initiate formal approval process; update Technology Standards Catalogue; add to approved Architecture; issue Architecture Contract for proper integration
    - If it does NOT meet standards → require decommission; business unit must use an approved alternative
  - Phase H adds a process improvement: automated Technology Asset Register integration to detect unapproved software deployments

**Question 2:** How does Phase H prevent architecture drift from happening in the first place?

**Model Answer:** Architecture drift — the gradual divergence between the approved architecture and the actual state of the estate — is the core risk that Phase H must prevent. Prevention mechanisms:

1. **Continuous monitoring:** Phase H maintains an Architecture Compliance Dashboard showing the conformance status of all production systems against the approved architecture; quarterly updates
2. **Dispensation expiry management:** Calendar alerts 60/30 days before dispensation expiry; automatic escalation if remediation not confirmed
3. **Annual Architecture Health Check:** A structured review comparing the actual estate (as-built) with the approved architecture; gaps identified and fed back as Phase H change requests
4. **Technology Asset Register integration:** Phase H maintains a Technology Asset Register aligned with the Architecture Repository; new software deployments must be registered; automated scanning for unregistered technologies
5. **Change Control culture:** Architecture Board sponsors a culture where technology decisions go through architecture governance; "shadow IT" is not acceptable; business units understand the risk they create by bypassing governance
6. **Architecture Principles promulgation:** Phase H regularly communicates Architecture Principles to business units and delivery teams; principles are embedded in project kickoff processes
7. **Proactive Technology Watch:** Phase H identifies retiring technologies 18–24 months before end-of-life; migration plans are in the Architecture Roadmap before the crisis hits; no emergency situations due to late identification

---

### Scenario 2: Telecommunications — 5G Architecture Evolution

**Background:** A major UK mobile operator completed its 4G network architecture (Phase G complete, 3 years ago). The telco industry is now mandated to deploy 5G and also facing pressure from government on Open RAN (Radio Access Network) adoption (replacing vendor-proprietary RAN with open, disaggregated components). Simultaneously, Ofcom has announced new spectrum sharing regulations that require architecture changes to how the operator manages its spectrum assets.

**Question:** How does Phase H manage these three simultaneous change drivers (5G, Open RAN, spectrum sharing)?

**Model Answer:** This is a multi-driver Phase H scenario requiring parallel assessment and coordinated response:

**Step 1: Triage all three change drivers independently**

| Driver | Type | Classification |
|---|---|---|
| 5G network deployment | Technology (new generation) + Regulatory (government mandate) | Re-architecting — 5G requires fundamental changes to core network architecture, transport, and Radio Access Network |
| Open RAN adoption | Technology (disaggregation) + Government policy | Re-architecting — replacing vendor-proprietary RAN components with open alternatives requires fundamental Technology Architecture redesign |
| Spectrum sharing regulation | Regulatory (Ofcom) | Incremental — existing spectrum management systems need new capabilities; existing architecture extends rather than redesigns |

**Step 2: Assess interdependencies**
The Architecture Board recognises that 5G and Open RAN are deeply interrelated:
- 5G deployment and Open RAN adoption should be planned together (deploying 5G on vendor-proprietary RAN only to then migrate to Open RAN later would be wasteful)
- Spectrum sharing regulation can be addressed in parallel as an independent sub-cycle

**Step 3: Determine ADM response**
- **Combined 5G + Open RAN:** Full new ADM cycle from Phase A ("Next Generation Network Architecture Vision"); covers all four domains
- **Spectrum Sharing:** Targeted Phase C/D sub-cycle (Application Architecture for spectrum management system; Technology Architecture for spectrum monitoring technology)

**Step 4: Manage parallel workstreams in Phase H**
Phase H manages two concurrent ADM activities:
1. New ADM cycle (5G + Open RAN): Phase A through Phase G (3-year programme)
2. Targeted sub-cycle (Spectrum Sharing): Phase C/D sub-cycle (18-month programme)

Phase H ensures the two programmes' Architecture Roadmaps are coordinated:
- Spectrum Sharing sub-cycle work packages must not conflict with 5G work packages in the same time periods
- Resource allocation is managed at Architecture Board level to prevent architect/delivery team conflicts
- The Architecture Repository is updated by both programmes; Phase H manages versioning and conflict resolution

**Step 5: Architecture Maintenance continues**
While the new ADM cycle and sub-cycle are running, Phase H continues routine maintenance of the existing 4G architecture — it remains in production during the transition; it must be maintained, patched, and governed throughout the transition period.

**Key Phase H principle demonstrated:** Phase H can manage multiple concurrent change streams — a full new ADM cycle, a targeted sub-cycle, and routine maintenance — simultaneously. The Architecture Board coordinates all three.

---

## 14. Five-Minute Revision Sheet

```
+========================================================================+
|  PHASE H: ARCHITECTURE CHANGE MANAGEMENT — REVISION SHEET             |
|  Source: https://pubs.opengroup.org/togaf-standard/adm/chap14.html   |
+========================================================================+
| PURPOSE OF PHASE H:                                                    |
|  Manage changes to the approved architecture AFTER implementation      |
|  Ensure architecture stays current, relevant, and fit for purpose     |
|                                                                        |
| PHASE G vs PHASE H:                                                    |
|  Phase G = DURING implementation (projects building the architecture) |
|  Phase H = AFTER implementation (architecture in production)          |
|                                                                        |
| CHANGE DRIVERS (3 types):                                             |
|  Business: strategy, merger, new model, divestment                   |
|  Technology: end-of-life, security, disruption, cloud                 |
|  Regulatory: new legislation, sector guidance, enforcement            |
|                                                                        |
| CHANGE CLASSIFICATION (3 types):                                      |
|  Simplification: reduces complexity; architecture maintenance only    |
|  Incremental: evolves architecture; targeted ADM sub-cycle            |
|  Re-architecting: fundamental redesign; NEW FULL ADM CYCLE (Phase A)  |
|                                                                        |
| PHASE H IS A STANDING PHASE:                                          |
|  Runs continuously after implementation; never "completes"            |
|  The ADM loops back through Phase H indefinitely                      |
|                                                                        |
| ARCHITECTURE ROADMAP:                                                  |
|  Maintained continuously in Phase H (living document)                |
|                                                                        |
| TECHNOLOGY WATCH:                                                      |
|  Systematic monitoring of technology developments                     |
|  Feeds changes to Technology Standards Catalogue                     |
+========================================================================+
```

---

*Source: The Open Group TOGAF Standard, 10th Edition — https://www.opengroup.org/togaf*
*Phase H Architecture Change Management: https://pubs.opengroup.org/togaf-standard/adm/chap14.html*
*Architecture Governance: https://pubs.opengroup.org/togaf-standard/arch-tools/*

---

## 15. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Phase H — Architecture Change Management** | The phase that establishes procedures for managing change to the new architecture, monitoring the business and technology environment, and determining whether a change warrants a new ADM cycle | NOT operational change management (ITIL) — Phase H governs change to the **architecture**, not to production services |
| **Change Request** | A request arising from implementation, operations, or environmental change that may affect the architecture | NOT automatically a new ADM cycle — it must first be **classified** |
| **Simplified Change** | A change absorbed without altering the architecture — handled through existing governance | NOT a trivial change by size — it is defined by having **no architectural impact** |
| **Incremental Change** | A change that can be accommodated by extending or amending the existing architecture, typically re-entering the ADM at a later phase | NOT a full cycle — it reuses the existing Architecture Vision |
| **Re-architecting Change** | A change so significant that it requires a **new ADM cycle starting at Phase A** | NOT merely a large project — it is change that invalidates the current architecture's assumptions |
| **Architecture Change Management process** | The continuous monitoring and classification process operated in Phase H | NOT a one-off review at the end of a project |
| **Value realisation monitoring** | Checking whether the delivered architecture is producing the expected business value | NOT benefits management by the project — architecture checks the *architectural* premise still holds |
| **Requirements Impact Assessment** | Assessment of how a change affects existing architecture requirements | NOT the same as gap analysis — it assesses impact of a *change*, not baseline-to-target distance |

---

## 16. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Phase H |
|--------|--------------------------|
| **ADM** | Closes the cycle and decides whether a **new cycle** is triggered — the ADM's feedback loop |
| **Architecture Content Framework** | Produces Change Requests, updated architecture documentation, and Requirements Impact Assessments |
| **Content Metamodel** | Updated so the models reflect the architecture as actually delivered and subsequently changed |
| **Enterprise Continuum** | Assets proven in delivery may be generalised and promoted to more reusable levels of the Continuum |
| **Architecture Repository** | **Kept current** by Phase H — the Architecture Landscape is updated to reflect the realised architecture |
| **Architecture Governance** | The Architecture Board classifies changes and authorises new cycles; decisions recorded in the Governance Log |
| **Capability-Based Planning** | Monitors whether delivered capability increments achieved their intended business outcomes |

---

## 17. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | The three change classifications; what Phase H is for | How to classify a described change and where to re-enter the ADM |
| **Typical stem** | "Which type of change requires a new ADM cycle?" | "A regulator introduces requirements that invalidate the target data architecture. What should the architect do?" |
| **Correct-answer signal** | Simplified / Incremental / Re-architecting, with re-architecting triggering a **new cycle from Phase A** | Classify first, then re-enter at the **appropriate phase** — not automatically at the beginning, not by patching silently |
| **Distractor style** | Treating all changes as new cycles, or none | Options that start a full new cycle for an incremental change (wasteful) or patch a re-architecting change (negligent) |

**Flag:** Foundation tests the **three names**; Practitioner tests **proportionality**. The most common Practitioner error is over-reacting — launching a full Phase A cycle when the change is incremental and the existing vision still holds.

---

## 18. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Phase H vs Phase G | G governs **delivery of this cycle**; H monitors **the architecture in life** |
| Phase H vs ITIL change management | Phase H changes the **architecture**; ITIL changes **services in operation** |
| Simplified vs Incremental | Simplified = **no architectural impact**; Incremental = **architecture extended, vision intact** |
| Incremental vs Re-architecting | Incremental **reuses** the Vision; re-architecting **invalidates** it and restarts at Phase A |
| Change size vs change class | Classification is by **architectural impact**, not by cost or effort |
| Who classifies | The **Architecture Board**, through the change management process |
| Repository currency | Phase H is what stops the Repository becoming fiction |
| "Phase H is the end" | The ADM is a **cycle** — H feeds the next Preliminary/Phase A, it does not terminate |

---

## 19. 30-Second Memory Aid

**Three classes — "S-I-R" (increasing severity):**
> **S**implified = absorb it · **I**ncremental = extend it · **R**e-architecting = **restart at Phase A**

**Test question to ask — "Does the Architecture Vision still hold?"**
> Yes, and nothing changes → Simplified · Yes, but architecture must extend → Incremental · No → Re-architecting

```
+======================================================================+
| PHASE H - ARCHITECTURE CHANGE MANAGEMENT - ONE BOX                   |
+======================================================================+
| PURPOSE: monitor the environment, classify change, keep the          |
|          architecture and the Repository honest                      |
+======================================================================+
| CHANGE CLASSIFICATION:                                               |
|   SIMPLIFIED     -> no architectural impact -> absorb                |
|   INCREMENTAL    -> extend architecture     -> re-enter ADM later    |
|                                                 phase (vision holds) |
|   RE-ARCHITECTING-> vision invalidated      -> NEW CYCLE FROM PHASE A|
+======================================================================+
| DRIVERS OF CHANGE: technology shift, regulation, M&A, strategy,      |
|                    value not realised, exception volume rising       |
+======================================================================+
| x H is not ITIL change management                                    |
| x Classify BEFORE reacting - proportionality is the exam point       |
| x The ADM is a cycle: H feeds the next round                         |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap12.html
