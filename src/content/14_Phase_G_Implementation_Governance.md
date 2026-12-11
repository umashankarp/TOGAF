# 14 — Phase G: Implementation Governance

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Source: https://pubs.opengroup.org/togaf-standard/adm/chap13.html
> Also: https://www.opengroup.org/togaf | https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Purpose

**Phase G (Implementation Governance)** provides architecture oversight during the actual delivery of work packages defined in Phases E and F. It is the phase where the architecture is BUILT — and where the Architecture Board ensures it is built CONFORMANTLY.

**Critical distinction:** Phase G does NOT manage the project delivery itself. That is the job of the Programme Manager and PMO. Phase G provides the ARCHITECTURAL OVERSIGHT of that delivery — ensuring the solution being built conforms to the approved architecture.

**Phase G Objectives:**
1. Ensure implementation projects conform to the approved target architecture and Transition Architectures
2. Govern Architecture Contracts — formal agreements between the Architecture Board and delivery teams
3. Handle architecture change requests that arise during implementation
4. Produce Architecture Compliance Reviews for each project
5. Maintain the Architecture Repository as solutions are built and deployed
6. Provide architectural guidance and decision support to delivery teams
7. Manage dispensations — approved deviations from the architecture

**Phase G runs in parallel with project delivery.** It is not a sequential phase that starts when projects start and ends when they end — it is an ongoing governance activity that continues throughout the implementation programme.

---

## Official Steps of Phase G (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Confirm Scope and Priorities for Deployment with Development Management** | Agree with delivery management what will be deployed and in what order. |
| 2 | **Identify Deployment Resources and Skills** | Make sure the people and skills needed for deployment are available. |
| 3 | **Guide Development of Solutions Deployment** | Steer delivery so it follows the architecture, including formulating project recommendations and Architecture Contracts. |
| 4 | **Perform Enterprise Architecture Compliance Reviews** | Review implementations for compliance with the architecture. |
| 5 | **Implement Business and IT Operations** | Put the new business and IT operations in place. |
| 6 | **Perform Post-Implementation Review and Close the Implementation** | Review the results once live and formally close the implementation. |

Key outputs: Architecture Contracts (signed), Compliance Assessments, Change Requests, and architecture-compliant solutions deployed.

---

## 2. Where Phase G Fits in the ADM Flow

```
Phase F: Implementation and Migration Plan (approved; budget released)
        |
        v
Phase G: IMPLEMENTATION GOVERNANCE       <== YOU ARE HERE
  (Architecture oversight; Contracts; Compliance Reviews; Change Requests)
  [Runs in parallel with project delivery]
        |
        v
Phase H: Architecture Change Management
  (Manage changes to architecture after delivery; maintain architecture currency)
```

**Phase G is the architecture equivalent of a quality assurance function — but with decision-making authority.** The Architecture Board, through Phase G, has the authority to:
- Approve or reject architecture change requests
- Issue dispensations for agreed deviations
- Require remediation when projects deliver non-conformant solutions
- Ultimately recommend suspension of a project that is consistently non-conformant

---

## 3. Core Concepts in Phase G

| Concept | Definition | Exam Significance |
|---|---|---|
| **Architecture Contract** | A joint agreement between the Architecture Board and a development/delivery team on architecture conformance | The primary Phase G governance instrument |
| **Architecture Compliance Review** | A formal assessment of whether a project's solution conforms to the approved architecture | Conducted at defined project milestones in Phase G |
| **Conformant** | A project/solution that meets ALL requirements of the approved architecture | The target state; Architecture Board approves deployment |
| **Compliant** | A project/solution that meets requirements in spirit, possibly with minor approved deviations | Acceptable; dispensation may be issued |
| **Non-conformant** | A project/solution that fails to meet architecture requirements; may be deploying without approval | Requires remediation before deployment |
| **Dispensation** | An approved, time-limited exception to an architecture requirement; issued by the Architecture Board | Formal mechanism for managing approved deviations |
| **Architecture Change Request** | A formal request to change the approved architecture, raised during implementation when a project discovers the architecture needs modification | Phase G route for managing implementation-driven changes |
| **Request for Architecture Work** | Formal initiation document to trigger a new ADM cycle or sub-cycle for a change request | Phase G can generate these when changes exceed a threshold |
| **Architecture Compliance Rating** | Formal rating of a project's conformance level (Conformant / Compliant / Conditional / Non-Conformant / Architecturally Unacceptable) | Used in Architecture Compliance Reviews |
| **Architecturally Unacceptable** | A project that poses an unacceptable architectural risk; should not be deployed | The most severe Phase G rating; escalated to Architecture Board |

---

## 4. Architecture Contracts

The **Architecture Contract** is the primary governance instrument of Phase G. The Standard defines Architecture Contracts as **joint agreements between development partners and sponsors on the deliverables, quality and fitness-for-purpose of an architecture**. Successful implementation depends on effective architecture governance of these contracts.

**The Standard's three typical Architecture Contracts** (learn these):

| Contract | Between | When |
|---|---|---|
| **Statement of Architecture Work** | The architecture function and the sponsor | Phase A: sets the scope and approach of the architecture work |
| **Contract between Architecture Design and Development Partners** | The architecture function and the teams or partners who design and build the solution | Phase G: governs delivery against the architecture |
| **Contract between Architecting Function and Business Users** | The architecture function and the business users of the delivered capability | When the architecture moves into operation and maintenance |

In everyday practice the Phase G contract is often summarized as an agreement between:
- **The Architecture Board** (representing the enterprise architecture function)
- **The Project / Development Team** (delivering a work package)

### 4.1 Architecture Contract Contents

| Section | Content |
|---|---|
| **Project Identity** | Project name, scope, reference work package |
| **Architecture Reference** | Which approved architecture documents this project must conform to |
| **Architecture Standards** | Specific standards the project must comply with (technology standards, data standards, API standards, security standards) |
| **Conformance Requirements** | What must be true of the delivered solution to be considered conformant |
| **Change Control** | How changes to the agreed architecture will be managed; who approves changes |
| **Architecture Reviews** | Scheduled Architecture Compliance Review dates; what must be demonstrated |
| **Dispensations (if any)** | Any pre-agreed deviations from architecture standards with rationale and time limit |
| **Signatories** | Signed by the Project Manager/Solution Architect AND the Chief Architect/Architecture Board Chair |

### 4.2 Architecture Contract Lifecycle

```
Phase E: Architecture Contract DRAFTED (high level)
Phase F: Architecture Contract REFINED (detailed; aligned to project schedule)
Phase G: Architecture Contract FINALISED, SIGNED, and EXECUTED
         |
         +-> Architecture Compliance Reviews at milestone gates
         +-> Change Requests handled as per contract
         |
         Project Go-Live: Architecture Contract discharged (or extended)
```

---

## 5. Architecture Compliance Reviews

Phase G conducts **Architecture Compliance Reviews** at defined project milestones to assess whether the solution being built conforms to the approved architecture.

### 5.1 When Compliance Reviews Occur

| Milestone | Review Focus |
|---|---|
| **Design Phase Completion** | Does the solution design conform to the logical architecture? Are approved technology components used? |
| **Build Phase Completion** | Has the solution been built to the approved design? Are deviations documented and approved? |
| **Integration Test Completion** | Does the integrated solution behave as specified? Are interfaces conformant? |
| **Pre-Production** | Is the solution deployment-ready and architecturally conformant? |
| **Post-Go-Live (60 days)** | Did the delivered solution in production conform to the architecture? What were the actuals vs planned? |

### 5.2 Architecture Compliance Ratings

| Rating | Definition | Action |
|---|---|---|
| **Conformant** | Meets all architecture requirements | Approved for deployment; Architecture Contract discharged |
| **Compliant** | Meets architecture requirements in spirit; minor agreed deviations only | Approved for deployment; dispensations documented |
| **Conditionally Compliant** | Mostly conformant; specific issues must be resolved before deployment | Conditional approval; issues tracked; re-review scheduled |
| **Non-Conformant** | Fails to meet architecture requirements; significant deviations | Not approved for deployment; remediation plan required |
| **Architecturally Unacceptable** | Poses fundamental architectural risk to the enterprise; incompatible with approved architecture | Escalated to Architecture Board; project may be suspended |

### 5.3 Architecture Compliance Review Process

```
1. Project team prepares compliance evidence
2. Architecture Compliance Review scheduled
3. Review panel: Chief Architect + domain architects + project team
4. Evidence assessed against Architecture Contract requirements
5. Rating issued (Conformant / Compliant / Conditionally Compliant / Non-Conformant / Unacceptable)
6. Review findings documented; remediation actions agreed (if needed)
7. Rating filed in Architecture Repository
8. Dispensations (if any) approved by Architecture Board
```

---

## 6. Handling Architecture Change Requests in Phase G

During implementation, projects frequently discover that:
- The approved architecture cannot be implemented as designed (technical constraint)
- A better solution exists than the one approved
- A vendor product has changed making the approved approach invalid
- Regulatory requirements have changed

**Phase G manages these through Architecture Change Requests (ACRs):**

### 6.1 Change Request Assessment

| Factor | High-Impact Change | Low-Impact Change |
|---|---|---|
| **Scope of change** | Affects multiple domains or multiple projects | Affects only one project; contained within approved boundaries |
| **Risk** | Introduces new technology risk; affects critical path | Low risk; proven technology |
| **Architecture conformance** | Changes a foundational architecture principle or standard | Local deviation; does not affect other projects |
| **Business impact** | Affects business capabilities or service delivery | No business impact |
| **Response** | Triggers a new ADM cycle (back to Phase A or specific phase) | Approved via dispensation; Architecture Contract updated |

### 6.2 Change Request Routing

```
Architecture Change Request raised
        |
        v
Chief Architect triage:
Is this a HIGH-IMPACT change?
        |
   YES  |   NO
        |
   v    v
New ADM   Dispensation review:
Cycle     - Architecture Board approves/rejects dispensation
(Phase A  - Architecture Contract updated
or B/C/D  - Architecture Repository updated
sub-cycle)- Project proceeds with approved deviation
```

---

## 7. Dispensations

A **dispensation** is an approved, time-limited exception to an architecture requirement:

| Characteristic | Detail |
|---|---|
| **Approval authority** | Architecture Board |
| **Time limit** | All dispensations must have an expiry date; not open-ended |
| **Rationale** | Must be documented; why is the deviation necessary? |
| **Compensating controls** | If deviating from a security standard, what compensates? |
| **Review** | Dispensations are reviewed periodically; expired dispensations must be remediated |
| **Scope** | Limited to the specific project/solution; does not set a precedent for others |

**Example Dispensations:**
- A project must use a legacy API protocol because the target vendor has not yet released a REST API; dispensation for 12 months; vendor roadmap is the evidence; REST API migration is planned in Phase F
- A cloud deployment must use an older TLS version because a legacy partner system has not yet been upgraded; dispensation for 6 months; partner upgrade plan required

---

## 8. Key Artifacts in Phase G

| Artifact | Type | Description |
|---|---|---|
| Architecture Contract | Agreement | Signed conformance agreement per project |
| Architecture Compliance Review Report | Report | Conformance assessment at each milestone |
| Change Request Log | Catalogue | All change requests, their status, and outcomes |
| Dispensation Register | Catalogue | All active dispensations with expiry dates and rationale |
| Architecture Repository (updated) | Repository | Updated with delivered solutions as Building Blocks |
| Implementation/Migration Plan (updated) | Plan | Updated as projects complete; roadmap actuals vs planned |

---

## 9. Real-World Examples

### 9.1 Global Bank — Core Banking Modernisation

**Context:** A global bank in Phase G is overseeing the migration of its core banking mainframe to a cloud-native platform. 12 delivery teams are working simultaneously.

**Phase G Activities:**
- **Architecture Contracts:** 12 Architecture Contracts (one per team); each specifying: must use API-first design; must not access the mainframe database directly; must publish events to the Kafka event backbone; must conform to the bank's security classification standards
- **Compliance Reviews:** Conducted at Design Completion and Integration Test Completion for each team; results tracked in a compliance dashboard
- **Change Request example:** Team 5 (Payments) discovers the approved message format (ISO 20022) cannot be supported by the payment card vendor's current software version. Architecture Change Request raised:
  - Assessment: HIGH impact (affects inter-bank settlement regulatory compliance)
  - Resolution: Architecture Board approves a 9-month dispensation for the older ISO 8583 format; mandates ISO 20022 migration plan from the card vendor; dispensation expires Q4
- **Non-conformance example:** Team 8 (Customer Data) has implemented a direct database connection from an application to the core banking database — explicitly prohibited in the Architecture Contract. Non-conformant rating issued. Remediation: replace with API call within 4-week sprint. Go-live blocked until remediation confirmed.

### 9.2 NHS England — Electronic Patient Record

**Context:** NHS Phase G governing 8 Clinical Systems Integration projects across an ICS.

**Phase G Activities:**
- **Architecture Contracts:** Each Trust's EPR system integration must conform to FHIR R4 API standards; NHS Login for authentication; NHS Data Dictionary terminology; DCB0129/DCB0160 clinical safety standards
- **Compliance Review outcome:** Trust 3 (community hospital) submits Integration Test Completion evidence; review finds FHIR version mismatch (DSTU2 vs R4); rated Conditionally Compliant; remediation: upgrade FHIR version before go-live; 8-week remediation window
- **Dispensation:** Trust 7 (mental health) requires a dispensation for NHS Login integration — their patient population includes high proportions of patients without smartphones; paper-based authentication maintained as fallback; dispensation approved with quarterly review
- **Change Request:** NHS SNOMED-CT terminology release (June) changes 12 clinical code mappings; Architecture Change Request raised; Architecture Board approves update to the approved data architecture; all 8 systems must update mappings before their respective go-live dates

### 9.3 Global Retailer — E-Commerce Platform

**Context:** Phase G overseeing 6 parallel delivery teams building the new omnichannel commerce platform.

**Phase G Activities:**
- **Architecture Contracts:** All teams must use the approved microservices chassis (logging, monitoring, auth); REST APIs on the API Gateway; no direct database access across service boundaries; Kafka for async events
- **Compliance Review:** At Design Completion, Team Loyalty discovers the approved loyalty calculation engine (Apache Flink) is not supported by their team's Java version. They propose switching to a custom in-memory solution. Architecture Board assessment: unacceptable (introduces vendor lock-out risk; creates unplanned performance risk at scale). Ruling: Team Loyalty must upgrade Java version to support Flink. Architecture Contract not modified.
- **Dispensation:** Black Friday constraint requires the new platform to run alongside the old platform for the first peak season (operational risk management). The approved architecture specifies a clean-cut switchover. Dispensation for 3-month parallel-run approved; dual-platform cost absorbed in the programme budget

### 9.4 UK Government — Benefits Platform

**Context:** DWP Benefits Platform Phase G; Cabinet Office scrutiny; National Audit Office oversight.

**Phase G Activities:**
- **Architecture Contracts:** All GDS (Government Digital Service) standards enforced as architecture requirements: accessibility (WCAG 2.2 AA), security (Cyber Essentials Plus), data protection (UK GDPR), GOV.UK Design System for UI
- **Architecture Compliance Reviews:** Conducted at Alpha, Beta, and Live phases (GDS Service Standard gates); Architecture Board attends GDS assessments
- **Non-conformance example:** The ESA (Employment Support Allowance) team has used a commercial analytics product that requires data to be processed outside the UK — violating UK data sovereignty architecture requirement (post-Brexit data constraint). Non-conformant. Architecture Board demands data processing moved to UK data centres before the GDS Beta assessment
- **Change Request:** A late-stage legislative change (new Social Security Act) requires a new benefit type to be added to the platform. High-impact change: requires new business process architecture; new data entities; new application components. Architecture Board initiates a targeted ADM sub-cycle (Phases B→C→D for the new benefit type) within the ongoing Phase G

---

## 10. Common Mistakes and Examiner Traps

| Mistake | Why It Is Wrong | Correct Answer |
|---|---|---|
| Thinking Phase G manages project delivery | Phase G provides ARCHITECTURE OVERSIGHT; project delivery is managed by the PMO | The Programme Manager manages delivery; the Architecture Board governs architecture conformance |
| Confusing Architecture Contract with Project Charter | Architecture Contract = architecture conformance agreement | Project Charter = project management initiation document |
| Thinking all deviations are bad | Approved deviations (dispensations) are acceptable | Dispensations are a formal, legitimate mechanism — the problem is UNAPPROVED deviation |
| Forgetting Architecture Contracts are SIGNED | They are not advisory documents — they are formal, signed agreements | Non-conformance with a signed Architecture Contract has consequences |
| Thinking Phase G runs sequentially | Phase G runs in PARALLEL with project delivery | It is an ongoing governance function, not a sequential phase |
| Forgetting that Phase G can trigger a new ADM cycle | Major change requests trigger iteration back to earlier ADM phases | The ADM is iterative; Phase G is a trigger point for revisiting architecture |
| Confusing Compliant and Conformant | Conformant = fully meets all requirements; Compliant = meets in spirit with minor approved deviations | They are different ratings with different implications for approval |
| Thinking dispensations are permanent | Dispensations are time-limited; they must expire and be either remediated or re-approved | All dispensations have an expiry date |

---

## 11. Frequently Confused Concepts

| Pair | Concept A | Concept B |
|---|---|---|
| **Phase G vs Phase F** | Phase G = ongoing architecture oversight during implementation | Phase F = planning phase that produces the Implementation and Migration Plan |
| **Architecture Contract vs SLA** | Architecture Contract = architecture conformance agreement between Architecture Board and delivery team | SLA = Service Level Agreement on operational performance (not architecture) |
| **Dispensation vs Waiver** | Dispensation = formal, time-limited, Architecture Board-approved exception with compensating controls | Waiver = generic project management term; TOGAF specifically uses "dispensation" |
| **Conformant vs Compliant** | Conformant = 100% meets all requirements | Compliant = meets requirements in spirit; minor approved deviations only |
| **Architecture Compliance Review vs Code Review** | Compliance Review = formal architectural assessment at milestone gates | Code Review = peer review of code quality; separate from architecture governance |
| **Change Request vs Change in Scope** | Architecture Change Request = formal request to modify the APPROVED ARCHITECTURE | Change in Scope = project management term for changes to a project's deliverables |

---

## 12. Foundation Exam Questions (10 Questions)

**Q1.** What is the primary governance instrument used in Phase G to ensure projects conform to the approved architecture?
- A) Architecture Definition Document
- B) Architecture Roadmap
- C) Architecture Contract
- D) Architecture Vision

**Answer: C** — The Architecture Contract is the primary Phase G governance instrument: a formal, signed agreement between the Architecture Board and the delivery team specifying the architecture requirements that the delivered solution must conform to.

---

**Q2.** Phase G is described as running "in parallel with project delivery." What does this mean?
- A) Phase G is managed by the same team as the delivery projects
- B) Phase G is an ongoing architecture oversight activity throughout the implementation programme, not a sequential phase that starts and finishes at a single point
- C) Phase G begins only when all projects are complete
- D) Phase G runs before projects start and ends when delivery begins

**Answer: B** — Phase G is an ongoing governance function that runs throughout the implementation programme. It monitors conformance, handles change requests, and conducts compliance reviews at each project's milestone gates — not at a single point in time.

---

**Q3.** A project discovers that the approved technology component cannot be implemented due to a vendor compatibility constraint. It raises a formal request. What is the correct Phase G mechanism for handling this?
- A) The project manager unilaterally decides to use a different technology
- B) The project issues a formal Architecture Change Request to the Architecture Board
- C) The project proceeds without the constraint and documents it in the project log
- D) The Architecture Board cancels the project

**Answer: B** — A formal Architecture Change Request (ACR) is the correct Phase G mechanism. The Architecture Board assesses the request and either approves a dispensation (low-impact change) or initiates a new ADM sub-cycle to address a high-impact change.

---

**Q4.** What is an "architecturally unacceptable" rating in an Architecture Compliance Review?
- A) A minor deviation from the architecture standards
- B) A project that is behind schedule
- C) A project that poses a fundamental architectural risk to the enterprise and is incompatible with the approved architecture
- D) A project that has not yet completed its compliance review

**Answer: C** — "Architecturally Unacceptable" is the most severe Architecture Compliance Rating. It means the project's solution poses fundamental risks to the enterprise architecture and should not be deployed. It is escalated to the Architecture Board, which may suspend the project.

---

**Q5.** What distinguishes a "conformant" project from a "compliant" project in Phase G?
- A) Conformant projects are managed by IT; compliant projects are managed by business
- B) Conformant projects meet ALL architecture requirements; compliant projects meet requirements in spirit with minor approved deviations
- C) Conformant projects are large programmes; compliant projects are small projects
- D) There is no difference; the terms are synonymous in TOGAF

**Answer: B** — "Conformant" means the project meets ALL requirements of the approved architecture. "Compliant" means the project meets the spirit of the architecture but has minor, approved deviations (typically covered by dispensations). Both are acceptable for deployment.

---

**Q6.** A dispensation in Phase G must always include which characteristic?
- A) Approval from the CEO
- B) An expiry date (it is time-limited)
- C) A refund from the vendor
- D) A new Architecture Roadmap entry

**Answer: B** — All dispensations are time-limited. They must have an expiry date. When a dispensation expires, the deviation must be remediated (brought into conformance) or the dispensation must be reviewed and re-approved by the Architecture Board. Open-ended dispensations are not compliant with TOGAF practice.

---

**Q7.** Who is responsible for managing the delivery of projects during Phase G?
- A) The Architecture Board
- B) The Chief Architect
- C) The Programme Manager / PMO
- D) The Enterprise Architect

**Answer: C** — The Programme Manager and PMO manage project delivery. The Architecture Board (Chief Architect, domain architects) manages architecture conformance through Phase G. These are distinct responsibilities — Phase G does NOT take over project management.

---

**Q8.** A Phase G Architecture Change Request is assessed as "high impact." What should happen next?
- A) The change is automatically approved
- B) The change is automatically rejected
- C) A new ADM cycle or sub-cycle is triggered to address the change through the architecture development process
- D) The project is suspended indefinitely

**Answer: C** — A high-impact Architecture Change Request triggers a new ADM cycle or targeted sub-cycle (e.g., returning to Phase C or Phase D to address the specific domain affected). This is the TOGAF mechanism for managing significant implementation-driven changes to the approved architecture.

---

**Q9.** An Architecture Contract has been signed between the Architecture Board and a delivery team. The delivery team later builds a solution that directly violates the contract. What is the Phase G response?
- A) The Architecture Board accepts the non-conformance and updates the architecture to match
- B) The delivery team updates the contract retrospectively
- C) The Architecture Board issues a Non-Conformant rating; a remediation plan is required; deployment is blocked until conformance is achieved
- D) The programme is cancelled

**Answer: C** — Non-conformance with an Architecture Contract results in a "Non-Conformant" rating from the Architecture Compliance Review. The Architecture Board blocks deployment until remediation is complete. The contract is a binding commitment, not an advisory document.

---

**Q10.** Phase G updates the Architecture Repository with what type of information?
- A) Project budget actuals from the Finance department
- B) Delivered solution Building Blocks — the actual components built and deployed as part of the implementation
- C) Staff performance reviews from the delivery teams
- D) Vendor marketing collateral

**Answer: B** — As projects complete and solutions are deployed, Phase G updates the Architecture Repository with the delivered solutions as Architecture Building Blocks (Solution Building Blocks). These become part of the organisation's Architecture Repository for future reference and reuse.

---

## 13. Practitioner Scenario Questions

### Scenario 1: Insurance — Policy Administration System Modernisation

**Background:** A large UK general insurer is in Phase G of its policy administration system (PAS) modernisation. The approved architecture requires: all policy processing via APIs (REST); no direct database access by external applications; Salesforce as the CRM (replacing 3 legacy systems); an event-driven architecture using Apache Kafka for real-time policy events; compliance with Solvency II regulatory data requirements.

An Architecture Compliance Review at Design Completion for the "Broker Portal" project reveals:
- The Broker Portal connects directly to the PAS database via a SQL connection (not via API) — the Architecture Contract explicitly prohibits direct database access
- The portal team argues this is "more efficient" and will not change
- The project is 4 weeks from its planned go-live date

**Question 1:** How should the Architecture Board respond to this non-conformance?

**Model Answer:** The Architecture Board must follow a formal, structured Phase G response:

**Immediate actions:**
1. **Issue a formal "Non-Conformant" rating** on the Architecture Compliance Review Report for the Broker Portal project. This is not a warning — it is a formal finding with consequences.
2. **Block go-live:** The Architecture Contract signed by the project team prohibits direct database access. Non-conformance means the project is NOT approved for deployment. The Architecture Board formally communicates to the Programme Board that the Broker Portal cannot go live until remediation is complete.
3. **Escalate to Programme Board:** The Architecture Board notifies the Programme Board that a non-conformance has been identified; the planned go-live date cannot be met. This is an escalation, not an apology — the project team violated a signed contract.

**Remediation process:**
1. Require the project team to submit a formal Remediation Plan within 5 business days: how they will replace the SQL connection with an API call; what the revised timeline is; what testing will confirm conformance
2. Architecture Board reviews the Remediation Plan and approves it (or requires modification)
3. A supplementary Architecture Compliance Review is scheduled when remediation is complete
4. Go-live approved only when the supplementary review returns a Conformant or Compliant rating

**Why the direct SQL connection is architecturally unacceptable (not just a style preference):**
1. **Security risk:** Direct database access bypasses the API security layer (authentication, authorisation, rate limiting, data classification enforcement)
2. **Data coupling:** Direct SQL access creates tight coupling between the Broker Portal and the PAS database schema; any schema change breaks the portal immediately — a maintenance risk
3. **Regulatory risk:** Solvency II requires full audit trails of data access; direct SQL connections bypass the audit logging in the API layer; this is a regulatory non-compliance risk
4. **Precedent:** Allowing this deviation signals to other projects that the Architecture Contract can be ignored; the Architecture Board's authority is undermined

**If the project team still refuses to remediate:** The Architecture Board escalates to the Chief Information Officer and the Regulatory Compliance function. At this point the programme sponsor must intervene. If the project is deployed non-conformantly, the Architecture Board formally documents this as a risk accepted at executive level (not architecture level).

**Question 2:** Two months after the Broker Portal go-live (post-remediation), a new regulatory requirement (FCA Consumer Duty) requires brokers to receive real-time notifications of all policy changes. The current architecture has no real-time notification mechanism. How does Phase G handle this?

**Model Answer:** This is an Architecture Change Request scenario — a regulatory-driven change discovered during Phase G:

**Phase G handling:**
1. **Raise Architecture Change Request:** The project team (or the architecture team, who identified the regulatory gap) formally raises an ACR: "Real-time Broker Notification Capability required for FCA Consumer Duty compliance by [regulatory deadline]"
2. **Triage:** Chief Architect assesses the ACR:
   - Impact scope: Affects Application Architecture (new notification service); Data Architecture (notification data model, event schema); Technology Architecture (Kafka consumer and notification delivery mechanism); Business Architecture (broker engagement process)
   - Rating: HIGH IMPACT (multi-domain; regulatory deadline; new capability not in approved architecture)
3. **ADM sub-cycle triggered:** Because the change is high-impact, a targeted ADM sub-cycle is initiated:
   - Phase C (Application): Design a Broker Notification Service (logical application component); define notification event schema
   - Phase C (Data): Define notification data entity; event payload data model
   - Phase D (Technology): Kafka consumer configuration; push notification delivery (email, API webhook)
   - Phase E (mini): Work package: "Broker Notification Service"; estimate 3-month delivery
4. **Regulatory deadline informs roadmap:** The FCA Consumer Duty deadline is a non-negotiable milestone; the mini-roadmap is built around it
5. **New Architecture Contract:** A new Architecture Contract is issued for the "Broker Notification Service" work package; signed by the delivery team before build begins
6. **Phase G continues:** The notification service is governed through its own Architecture Compliance Reviews as it is built

---

### Scenario 2: Utility Company — Smart Meter Programme

**Background:** A UK energy utility is in Phase G of its SMETS2 smart meter deployment programme (mandated by BEIS/Ofgem). The approved architecture requires: all smart meters to communicate via the DCC (Data Communications Company) national network; a TOGAF-approved Smart Metering Data Platform (SMDP); data retained for 30 months (regulatory requirement); customer consent captured before IHD (In-Home Display) data is collected; Zigbee HAN (Home Area Network) protocol for in-home communications.

**Question:** During Phase G, the delivery team proposes replacing the approved Zigbee HAN protocol with a proprietary Wi-Fi solution from the meter hardware vendor, arguing it is "cheaper and faster to deploy." How should Phase G handle this?

**Model Answer:** This is a classic Phase G scenario: a delivery team proposing a deviation from the approved architecture under commercial pressure.

**Phase G response:**

**1. Formal Architecture Change Request required:**
The delivery team CANNOT unilaterally substitute the communication protocol. They must raise a formal Architecture Change Request. Any informal agreement outside the Phase G process is non-conformant.

**2. Architecture Board assessment — reasons this is HIGH IMPACT:**
- **Regulatory:** SMETS2 programme requires DCC-compatible devices; Ofgem mandates interoperability; a proprietary Wi-Fi solution may not be DCC-compatible — potentially making the deployment NON-COMPLIANT with the regulatory mandate (programme failure risk)
- **Interoperability:** Zigbee HAN is an open standard; all DCC-certified meters support it; a proprietary Wi-Fi solution creates vendor lock-in; customer cannot switch energy supplier without hardware replacement (regulatory prohibition on switching barriers)
- **Security:** Zigbee HAN has passed DCC/NCSC security assessment; the proprietary Wi-Fi solution has not; introducing an unapproved protocol into the metering estate creates a significant cybersecurity risk (the national energy infrastructure is a CNI — Critical National Infrastructure)
- **Multi-domain impact:** Affects Technology Architecture (HAN protocol); Application Architecture (SMDP integration); Data Architecture (meter data collection events)

**3. Rating: Architecturally Unacceptable (if deployed without approval)**
If the vendor installs proprietary Wi-Fi meters without Architecture Board approval, the Architecture Board would rate this as "Architecturally Unacceptable" — the regulatory and security risks are unacceptable.

**4. Architecture Board response:**
- Reject the Architecture Change Request on regulatory and security grounds
- Require the delivery team to continue with Zigbee HAN as specified in the Architecture Contract
- Document the commercial pressure in the Phase G change request log (for programme governance record)
- If the vendor claims Zigbee HAN is genuinely undeliverable (supply constraint), require formal evidence; if true, this triggers an ADM sub-cycle to assess alternative DCC-compatible protocols (NOT proprietary Wi-Fi)
- Escalate to Ofgem if the programme's DCC compliance is at risk

**Key learning:** Phase G exists precisely to prevent well-intentioned but architecturally damaging decisions made under delivery pressure. The Architecture Contract is the mechanism that gives the Architecture Board the authority to say "no."

---

## 14. Five-Minute Revision Sheet

```
+========================================================================+
|  PHASE G: IMPLEMENTATION GOVERNANCE — COMPLETE REVISION SHEET         |
|  Source: https://pubs.opengroup.org/togaf-standard/adm/chap13.html   |
+========================================================================+
| PURPOSE OF PHASE G:                                                    |
|  Architecture oversight DURING project delivery                       |
|  Ensure solutions are built CONFORMANTLY with approved architecture   |
|                                                                        |
| PRIMARY INSTRUMENT:                                                    |
|  Architecture Contract (signed agreement between Architecture Board   |
|  and delivery team on conformance requirements)                       |
|                                                                        |
| COMPLIANCE RATINGS (5 levels):                                        |
|  1. Conformant — fully meets all requirements                         |
|  2. Compliant — meets spirit; minor approved deviations               |
|  3. Conditionally Compliant — issues to resolve before go-live        |
|  4. Non-Conformant — fails requirements; deployment BLOCKED           |
|  5. Architecturally Unacceptable — fundamental risk; escalated        |
|                                                                        |
| DISPENSATION:                                                          |
|  Approved, TIME-LIMITED exception to an architecture requirement      |
|  Approved by Architecture Board; must have expiry date                |
|                                                                        |
| CHANGE REQUESTS:                                                       |
|  Low-impact: approved via dispensation                                |
|  High-impact: triggers new ADM cycle/sub-cycle                        |
|                                                                        |
| KEY DISTINCTION:                                                       |
|  Architecture Board = architecture oversight (Phase G)                |
|  Programme Manager / PMO = project delivery management               |
|  These are SEPARATE responsibilities                                  |
|                                                                        |
| PHASE G RUNS IN PARALLEL WITH DELIVERY (not sequential)               |
+========================================================================+
```

---

*Source: The Open Group TOGAF Standard, 10th Edition — https://www.opengroup.org/togaf*
*Phase G Implementation Governance: https://pubs.opengroup.org/togaf-standard/adm/chap13.html*
*Architecture Governance: https://pubs.opengroup.org/togaf-standard/arch-tools/*

---

## 15. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Phase G — Implementation Governance** | The phase providing architectural oversight of implementation, ensuring delivered solutions conform to the target architecture | NOT where governance is established — the Architecture Board and governance framework come from the **Preliminary Phase** |
| **Architecture Contract** | The joint agreement between development partners and sponsors on the deliverables, quality, and fitness-for-purpose of an architecture | NOT a commercial contract, and NOT optional in governed delivery — it is the instrument that makes compliance enforceable |
| **Architecture Compliance Review** | A formal review of an implementation project against the agreed architecture, its standards, and its contracts | NOT a code review and NOT a project audit — the subject is **architectural conformance** |
| **Compliance status levels** | **Irrelevant · Consistent · Compliant · Conformant · Fully Conformant · Non-Conformant** — the six TOGAF terms for degrees of conformance | NOT a simple pass/fail — the exam expects all six gradations |
| **Dispensation** | A **time-limited, conditional** waiver permitting a deviation from the mandated architecture or standards | NOT a permanent exemption — every dispensation has an expiry and remediation conditions |
| **Implementation Governance Model** | The Phase F output describing how governance will operate during this implementation | NOT the enterprise Architecture Governance Framework |
| **Architecture-compliant implementation** | Delivery that meets the architecture as agreed, or that holds a valid dispensation for any deviation | NOT "close enough" — deviations without dispensation are non-conformant |
| **Change Request (raised in G)** | Where implementation reveals the architecture itself is wrong or unachievable, a change is raised | NOT resolved by the project unilaterally — it goes back through governance |

---

## 16. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Phase G |
|--------|--------------------------|
| **ADM** | The phase where architecture meets delivery; consumes Phase F's plan and governance model, and feeds Phase H with lessons and change requests |
| **Architecture Content Framework** | Produces Architecture Compliance Assessments, signed Architecture Contracts, and the Architecture-Compliant Implemented System |
| **Content Metamodel** | Traces delivered components back to the building blocks and requirements they were meant to satisfy |
| **Enterprise Continuum** | Confirms that the SBBs actually built conform to the ABBs specified |
| **Architecture Repository** | Compliance assessments, contracts, and dispensations are recorded in the **Governance Log** |
| **Architecture Governance** | Phase G **is** governance in action — the Architecture Board is the deciding authority throughout |
| **Capability-Based Planning** | Confirms each capability increment is actually delivered as specified before the next is funded |

---

## 17. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | What compliance review is for; what a dispensation is; where the board came from | What to do about a specific deviation, under delivery pressure |
| **Typical stem** | "What is the main purpose of the Architecture Compliance review?" | "A project has gone live with an unapproved integration pattern. The business benefit is real. What should the architect do?" |
| **Correct-answer signal** | Conformance of a project to the **agreed enterprise architecture** | Assess impact, then either grant a **time-limited dispensation with remediation** or raise a change request — always recorded |
| **Distractor style** | Confusing compliance review with budget approval or vendor selection | Options that permanently waive, that ignore the deviation, or that halt delivery without offering a governance route |

**Flag:** This is the sharpest Foundation/Practitioner divergence in the whole syllabus. Foundation wants the **definition** of compliance and dispensation. Practitioner wants the **proportionate governance response**: never permanent waiver, never silent acceptance, never obstruction without a route forward.

---

## 18. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Phase G vs Preliminary Phase | Preliminary **establishes** governance; Phase G **exercises** it |
| Phase G vs Phase H | G governs **this** implementation; H manages **change after** it |
| Compliance review vs project audit | Compliance review tests **architectural conformance**, not project management health |
| Dispensation vs exemption | Dispensation = **time-limited and conditional**; exemption implies permanence and is wrong |
| Architecture Contract vs commercial contract | Architecture Contract governs **architectural fitness**, not payment terms |
| Compliance levels | Not pass/fail — six terms: **Irrelevant, Consistent, Compliant, Conformant, Fully Conformant, Non-Conformant** |
| Who decides deviations | The **Architecture Board**, recorded in the Governance Log — not the project manager |
| Deviation discovered late | Assess impact and route through governance; "leave it, it works" is always wrong |

---

## 19. 30-Second Memory Aid

**Phase G in three words — "Contract, Check, Correct."**

**Dispensation rule — "Time-boxed, conditional, logged. Never permanent."**

```
+======================================================================+
| PHASE G - IMPLEMENTATION GOVERNANCE - ONE BOX                        |
+======================================================================+
| PURPOSE: make sure what gets BUILT matches what was AGREED           |
+======================================================================+
| INSTRUMENTS:                                                         |
|   ARCHITECTURE CONTRACT   -> the binding agreement with delivery     |
|   COMPLIANCE REVIEW       -> the periodic conformance check          |
|   DISPENSATION            -> time-limited, conditional deviation     |
|   GOVERNANCE LOG          -> where every decision is recorded        |
+======================================================================+
| DEVIATION FOUND -> assess impact                                     |
|                 -> comply | dispense (time-boxed) | change request   |
|                 -> ALWAYS record in the Governance Log               |
+======================================================================+
| x Governance is ESTABLISHED in Preliminary, EXERCISED in G           |
| x Dispensations are NEVER permanent                                  |
| x Silent acceptance of deviation is always the wrong answer          |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap11.html
