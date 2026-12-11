# 12 — Phase E: Opportunities and Solutions

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Source: https://pubs.opengroup.org/togaf-standard/adm/chap11.html
> Also: https://www.opengroup.org/togaf | https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Strategic Importance

**Phase E (Opportunities and Solutions)** is the bridge phase between architecture design and implementation planning. It is the first phase of the ADM that explicitly focuses on DELIVERY — converting the approved architectures (Phases B, C, D) into implementable work packages organised in an Architecture Roadmap.

**Phase E is a pivotal pivot point in the ADM:**
- All phases before E (Preliminary, A, B, C, D) are concerned with DEFINING what the architecture should be
- Phase E is concerned with HOW to get from baseline to target, in what order, and through which delivery vehicles
- Phases after E (F, G, H) are concerned with PLANNING and MANAGING that implementation

**Strategic Importance:**
- Produces the **Architecture Roadmap** — the sequenced, prioritised plan for implementing the target architecture
- Defines **Work Packages** — the discrete units of implementation work
- Identifies implementation opportunities: quick wins, synergies, dependencies
- Determines implementation strategy: phased approach, parallel workstreams, big-bang vs incremental
- Evaluates build vs buy vs re-use vs partner options for each work package
- Identifies gaps between what can be delivered immediately and what requires longer-term investment
- Produces the **Transition Architecture(s)** — intermediate architecture states on the path from baseline to target

**Key TOGAF 10 Principle:** Phase E does NOT design solutions — it identifies and packages the implementation work. Actual solution design happens in Phase G (Implementation Governance) when work packages are handed to solution architects and delivery teams.

---

## Official Steps of Phase E (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Determine/Confirm Key Corporate Change Attributes** | Understand how the enterprise handles change: its culture, capacity and transition style. |
| 2 | **Determine Business Constraints for Implementation** | Identify business constraints that will shape implementation, such as funding or timing. |
| 3 | **Review and Consolidate Gap Analysis Results from Phases B to D** | Bring together the gaps from every domain (Consolidated Gaps, Solutions, and Dependencies Matrix). |
| 4 | **Review Consolidated Requirements Across Related Business Functions** | Check requirements across related business functions so solutions can be shared. |
| 5 | **Consolidate and Reconcile Interoperability Requirements** | Make sure the solutions can meet the interoperability needed. |
| 6 | **Refine and Validate Dependencies** | Confirm the dependencies between gaps and solutions. |
| 7 | **Confirm Readiness and Risk for Business Transformation** | Revisit the readiness assessment and risks from Phase A. |
| 8 | **Formulate Implementation and Migration Strategy** | Decide the overall approach, for example greenfield, revolutionary or evolutionary, and whether to build, buy or reuse. |
| 9 | **Identify and Group Major Work Packages** | Group related gaps and solutions into work packages. |
| 10 | **Identify Transition Architectures** | Define the stable intermediate states between Baseline and Target. |
| 11 | **Create the Architecture Roadmap & Implementation and Migration Plan** | Produce the initial roadmap and the draft Implementation and Migration Plan. |

TOGAF 10 calls the factor-recording technique the **Implementation Factor Catalog** (TOGAF 9 called it the Implementation Factor Assessment and Deduction Matrix). See [35](35_Migration_Planning_Techniques.md).

---

## 2. Where Phase E Fits in the ADM Flow

```
Phase A: Architecture Vision (approved)
        |
Phase B: Business Architecture (approved)
        |
Phase C-Data: Data Architecture (approved)
        |
Phase C-App: Application Architecture (approved)
        |
Phase D: Technology Architecture (approved)
        |
        v
Phase E: OPPORTUNITIES AND SOLUTIONS     <== YOU ARE HERE
  (Architecture Roadmap; Work Packages; Transition Architectures)
        |
        v
Phase F: Migration Planning
  (Detailed transition plan; resource allocation; business case)
        |
Phase G: Implementation Governance
        |
Phase H: Architecture Change Management
```

**Critical dependency:** Phase E requires ALL four domain architecture phases (B, C-Data, C-App, D) to be sufficiently complete before it can produce a comprehensive Architecture Roadmap. Phase E consolidates and sequences the gap analysis outputs from all previous phases.

---

## 3. Core Phase E Concepts

| Concept | Definition | Exam Significance |
|---|---|---|
| **Architecture Roadmap** | The sequenced, prioritised plan of work packages from baseline to target architecture | Primary deliverable of Phase E |
| **Work Package** | A discrete unit of implementation: a defined set of changes with scope, dependencies, and estimated effort | The unit of planning in Phase E |
| **Transition Architecture** | An intermediate architecture state (a stepping stone) between baseline and target | Multiple transitions are common in large programmes |
| **Implementation Factor** | A factor that affects how the architecture can be implemented (risk, resource constraint, dependency, political) | Captured in Phase E; shapes roadmap |
| **Architecture Contract** | A joint agreement between a development team and the Architecture Board on architecture conformance | Phase G artifact; initiated in Phase E |
| **Consolidated Gaps, Solutions, and Dependencies Matrix** | Brings together all gap analysis results from Phases B, C, D into one cross-domain view | Cross-domain dependency identification |
| **Capability Increment** | A meaningful step towards the target capability; aligns work packages to business outcomes | Links delivery to business value |
| **Big Bang** | An implementation strategy deploying all changes in a single release | High risk; rarely appropriate for large programmes |
| **Incremental/Phased** | Implementation strategy deploying changes in planned increments | Most common strategy in TOGAF programmes |
| **Parallel Workstreams** | Multiple work packages progressing simultaneously; requires dependency management | Common in large enterprise programmes |
| **Quick Win** | A work package that can be implemented rapidly with high business value | Builds stakeholder confidence and programme momentum |
| **Dependency** | A work package that must be completed before another can begin | Critical path analysis in Phase E |

---

## 4. Key Activities in Phase E

### 4.1 Determine / Confirm Key Corporate Change Attributes

Before organising work packages, Phase E must confirm the enterprise's constraints on implementation:

| Attribute | Examples | Impact on Roadmap |
|---|---|---|
| **Change appetite** | "No big-bang changes"; "incremental only" | Forces phased roadmap; multiple Transition Architectures |
| **Risk tolerance** | Low risk → more extensive testing; higher risk → faster delivery | Affects work package size and validation requirements |
| **Budget envelope** | Fixed budget per year | Constrains how many work packages can run in parallel |
| **Resource constraints** | Limited skilled architects; shared delivery teams | Creates capacity bottlenecks in the roadmap |
| **Regulatory deadlines** | BCBS 239 compliance by Q4 2025 | Creates non-negotiable milestone in the roadmap |
| **Programme dependencies** | ERP implementation starting Q1; cannot clash | Cross-programme dependency in roadmap sequencing |

### 4.2 Consolidate Gap Analysis Results

Phase E consolidates gap analysis results from ALL domain phases into a single cross-domain view:

**Consolidated Gaps, Solutions, and Dependencies Matrix:**
- Collects all REAP outcomes from Phase B (business functions), Phase C-Data (data entities/stores), Phase C-App (application components), Phase D (technology components)
- Identifies cross-domain dependencies: e.g., "Application X cannot be deployed until Technology Platform Y is in place"
- Identifies synergies: work packages in different domains that can be combined into a single delivery increment
- Identifies conflicts: work packages that cannot run simultaneously due to resource, dependency, or risk constraints

### 4.3 Review and Consolidate Gap Analysis Results for Each Gap

For each identified gap across all domains, Phase E determines:
1. **Whether the gap can be resolved in a single work package or requires multiple**
2. **What the implementation vehicle is:** internal development, COTS procurement, SaaS adoption, outsourcing
3. **What the dependency chain is:** which other work packages must precede this one
4. **What the risk profile is:** technical risk, business risk, regulatory risk
5. **What the estimated effort and cost is** (high-level at this stage; detail comes in Phase F)

### 4.4 Review the Target Architecture

Phase E re-examines the target architecture (from Phases B, C, D) through an implementation lens:
- Is the target architecture achievable within the enterprise's constraints?
- Are any elements of the target too ambitious? Should a revised target or Transition Architecture be defined?
- Are there implementation risks that require architectural changes to reduce delivery risk?

**Important:** Phase E may feed back to earlier phases. If the gap analysis reveals that the target is unachievable within constraints, the architecture may need to be revisited (ADM iteration).

### 4.5 Define Work Packages

Each work package in Phase E is defined with:
- **Name and description:** what is being delivered
- **Scope:** which architecture components are being changed
- **Dependencies:** what must be in place before this work package starts
- **Estimated duration and effort:** high-level; refined in Phase F
- **Risk rating:** High/Medium/Low
- **Business value:** financial benefit, strategic alignment, regulatory compliance
- **Implementation approach:** build/buy/reuse/partner
- **Architecture conformance:** reference to the relevant architecture domain document

### 4.6 Identify Transition Architectures

A **Transition Architecture** is an intermediate state between baseline and target that represents a coherent, usable, and deliverable architecture in its own right:

**When to define Transition Architectures:**
- The gap between baseline and target is too large to bridge in a single increment
- Regulatory deadlines require specific capabilities to be in place by a certain date
- Stakeholders need to realise business value before the full target is achieved
- Risk management requires incremental validation before committing to full target

**Transition Architecture vs Target Architecture:**
| Aspect | Transition Architecture | Target Architecture |
|---|---|---|
| **Definition** | An intermediate state on the path to target | The desired future-state architecture |
| **Duration** | Temporary; exists until replaced by next transition or target | Enduring (until next architecture cycle) |
| **Purpose** | Enables delivery in manageable increments | Defines the end goal |
| **Number** | Multiple (TA1, TA2, TA3...) | One per architecture cycle |

### 4.7 Confirm Architecture Roadmap and Implementation Plan

The **Architecture Roadmap** produced in Phase E:
- Sequences all work packages in dependency and priority order
- Aligns work packages to Transition Architectures (TA1, TA2, TA3...)
- Identifies the critical path (longest dependency chain)
- Maps work packages to business value milestones
- Provides the input to Phase F Migration Planning (where detailed resource, cost, and timeline planning occurs)

---

## 5. Inputs and Outputs

### 5.1 Key Inputs to Phase E

| Input | Source |
|---|---|
| Architecture Definition Document (B, C-Data, C-App, D sections) | Phases B, C, D |
| Architecture Requirements Specification | Accumulated from all phases |
| Gap Analysis results from all domain phases | Phases B, C, D |
| Architecture Principles | Preliminary Phase |
| Capability Assessment | Phase A |
| Business transformation readiness assessment | Phase A |
| Technology forecasts and vendor roadmaps | Architecture Repository |
| Re-usable Building Blocks | Architecture Repository |

### 5.2 Key Outputs from Phase E

| Output | Description |
|---|---|
| **Architecture Roadmap (version 0.1)** | Sequenced, prioritised work packages; Transition Architecture milestones |
| **Work Package definitions** | Scope, dependencies, effort, risk, value for each work package |
| **Transition Architecture descriptions** | Intermediate states TA1, TA2, TA3... with their own ADD sections |
| **Implementation and Migration Plan (draft)** | High-level plan; detailed in Phase F |
| **Consolidated Gaps, Solutions, Dependencies Matrix** | Cross-domain gap analysis consolidation |
| **Architecture Contract (draft)** | Initiated in Phase E; finalised in Phase G |
| **Updated Architecture Definition Document** | Transition architectures added |
| **Updated Architecture Requirements Specification** | Implementation constraints added |

---

## 6. The Architecture Roadmap

The Architecture Roadmap is the primary Phase E deliverable. It is a living document maintained through the ADM lifecycle.

### 6.1 Architecture Roadmap Structure

```
BASELINE                TRANSITION 1         TRANSITION 2           TARGET
ARCHITECTURE     -----> ARCHITECTURE  -----> ARCHITECTURE   -----> ARCHITECTURE
(Today)                 (End of Year 1)      (End of Year 2)        (End of Year 3)
    |                        |                    |                       |
Work Packages:         Work Packages:       Work Packages:         Work Packages:
- WP-001 (Quick Win)  - WP-004             - WP-008               - WP-012
- WP-002              - WP-005             - WP-009               - WP-013
- WP-003              - WP-006             - WP-010               - WP-014
                      - WP-007             - WP-011
```

### 6.2 Roadmap Sequencing Principles

| Principle | Application |
|---|---|
| **Quick wins first** | Work packages with high value and low risk/effort should be scheduled early to build momentum |
| **Dependencies respected** | A work package cannot be scheduled before all its dependencies are complete |
| **Regulatory deadlines fixed** | Work packages required for regulatory compliance have non-negotiable dates |
| **Business value milestones** | Transition Architectures should align to business value delivery points |
| **Risk distribution** | High-risk work packages should not all cluster in one time period |
| **Parallel workstreams** | Independent work packages in different domains can run concurrently |

---

## 7. Implementation Factors and the Implementation Factor Assessment

Phase E captures **Implementation Factors** — factors that affect HOW the architecture can be implemented:

| Factor Type | Examples |
|---|---|
| **Risk** | Technology risk (unproven platform); business risk (process change resistance); regulatory risk (compliance deadline) |
| **Constraint** | Fixed budget; regulatory deadline; resource limitation; existing contract lock-in |
| **Assumption** | Assumes vendor product X will be available; assumes team capacity Y |
| **Dependency** | Work Package B cannot start until Work Package A is complete; relies on third-party programme delivery |
| **Opportunity** | An existing project that is already doing related work (synergy) |

These factors are documented in the **Implementation Factor Catalog** (TOGAF 9: Implementation Factor Assessment and Deduction Matrix), which captures each factor, its impact, and the architectural response (e.g., de-risk by doing a proof of concept; mitigate by defining a fallback Transition Architecture).

---

## 8. Work Package Prioritisation

Phase E prioritises work packages using multiple criteria:

### 8.1 Common Prioritisation Framework

| Criterion | High Priority | Lower Priority |
|---|---|---|
| **Business Value** | Directly enables a strategic capability or revenue stream | Enables a supporting function |
| **Regulatory Deadline** | Required for imminent regulatory compliance | No regulatory dependency |
| **Dependency** | Many other work packages depend on this one | Few or no downstream dependencies |
| **Risk** | Derisking a critical technical uncertainty | Low technical uncertainty |
| **Effort** | Quick win: high value, low effort | High effort, incremental value |
| **Stakeholder Priority** | Executive sponsor-driven | Lower stakeholder visibility |

### 8.2 MoSCoW Prioritisation in Phase E

| Priority | Meaning | Architecture Application |
|---|---|---|
| **Must Have** | Non-negotiable; regulatory requirement or critical dependency | Mandatory work packages in Transition Architecture 1 |
| **Should Have** | Important; high business value; schedule if possible | Core work packages in Transition Architectures 2–3 |
| **Could Have** | Desirable; lower priority; include if resource allows | Optional work packages; may defer to later cycle |
| **Won't Have (this time)** | Out of scope for this architecture cycle | Documented for future consideration |

---

## 9. Real-World Examples

### 9.1 Global Bank — Digital Transformation Programme

**Context:** A global bank with approved target architecture (cloud-native core banking; API-first; microservices). Gap analysis identified 47 work packages across business, data, application, and technology domains.

**Phase E Architecture Roadmap:**
- **Quick Wins (Month 1–3):** API Gateway deployment (Technology WP); Customer Identity service migration (Application WP) — high value, low risk, unblocks many downstream WPs
- **Transition Architecture 1 (End Year 1):** Cloud Landing Zone operational; 5 pilot microservices migrated; legacy data marts eliminated; customer-facing mobile app redesigned
- **Transition Architecture 2 (End Year 2):** Core banking mainframe decommission Phase 1 (15 of 47 legacy modules); Kafka event backbone operational; MDM Customer Hub live
- **Target Architecture (End Year 3):** All 47 legacy applications decommissioned; full cloud-native; real-time payments ISO 20022 compliant
- **Regulatory non-negotiable:** BCBS 239 risk data lineage capability — mandatory by Q4 Year 1 (fixed regulatory milestone)
- **Implementation Strategy:** Parallel workstreams (Technology team + Application team + Data team) + phased, incremental

### 9.2 NHS England — ICS Digital Transformation

**Context:** NHS Integrated Care System (ICS) approved target architecture: unified shared care record; FHIR APIs; cloud-native. 15 NHS Trusts; varying digital maturity.

**Phase E Architecture Roadmap:**
- **Key Implementation Factor:** NHS Trusts have varying digital maturity (Levels 1–5); cannot deploy same work packages simultaneously across all
- **Transition Architecture 1:** 3 most digitally mature Trusts onboard to Shared Care Record; prove the model
- **Transition Architecture 2:** 7 Trusts onboard; FHIR APIs connecting GP systems
- **Target Architecture:** All 15 Trusts on Shared Care Record; GP Connect live; social care integration
- **Quick Win:** NHS Login (SSO) deployed early — visible, high-value, low-risk; builds clinician trust in the programme
- **Risk factor:** Interoperability with 4 different clinical systems (EMIS, SystmOne, Lorenzo, RiO) — identified as technical risk requiring proof-of-concept work package before main rollout

### 9.3 Retail — E-Commerce Platform Replacement

**Context:** Global retailer replacing 3 regional e-commerce platforms with a single global platform. 40 countries; Black Friday constraint: no deployments in October–November.

**Phase E Architecture Roadmap:**
- **Key Constraint:** Black Friday freeze (October–November) = no production deployments in those months
- **Key Dependency:** New product catalogue service must precede e-commerce storefront replacement
- **Transition Architecture 1 (Q2 Year 1):** Product Catalogue migrated; APIs published; EMEA storefront pilot on new platform
- **Transition Architecture 2 (Q1 Year 2):** Americas storefront migrated (post-Black Friday)
- **Transition Architecture 3 (Q3 Year 2):** APAC storefront migrated; all regions on unified platform; legacy platforms decommissioned
- **Regulatory:** GDPR consent management capability must be deployed in Transition Architecture 1 (before EMEA pilot) — non-negotiable regulatory deadline

### 9.4 UK Government — Benefits Transformation

**Context:** DWP transforming 14 legacy benefit systems to a unified platform. £2.3B programme; 7 years; Cabinet Office scrutiny.

**Phase E Architecture Roadmap:**
- **Political constraint:** Programme must show tangible results within first Parliament (5 years); Cabinet Office mandated quarterly milestones
- **Quick Wins (Year 1):** Universal Credit digital notifications (high volume, low risk); claimant self-service address update (reduces call centre volume)
- **Risk work package:** Identity federation with GOV.UK One Login — must be proven before large-scale migration; proof of concept work package in Year 1
- **Implementation Strategy:** "Reform, not replace" for each benefit type; each of 14 benefit types migrated sequentially (not in parallel) to reduce operational risk
- **Transition Architecture per benefit type:** UC → ESA → PIP → Housing Benefit (sequence driven by user volume × risk)

---

## 10. Common Mistakes and Examiner Traps

| Mistake | Why It Is Wrong | Correct Answer |
|---|---|---|
| Thinking Phase E designs solutions | Phase E identifies and packages work; does NOT design solutions | Solution design happens in Phase G with delivery teams |
| Confusing Architecture Roadmap with Implementation Plan | Roadmap is high-level sequences of work packages | Detailed implementation plan (costs, resources, timelines) is Phase F |
| Thinking only one Transition Architecture is possible | Large programmes typically need multiple | Multiple Transition Architectures are common and expected |
| Forgetting that Phase E consolidates ALL domain gaps | Phase E must integrate gaps from B, C-Data, C-App, D | The Consolidated Gaps Matrix covers all domains |
| Treating quick wins as optional | Quick wins build momentum and stakeholder confidence | Phase E should actively identify and front-load quick wins |
| Ignoring implementation factors | Constraints, risks, and dependencies shape the roadmap | Implementation Factor Assessment is a mandatory Phase E activity |
| Thinking Phase E produces Architecture Contracts | Contracts are initiated in Phase E but finalised in Phase G | Phase E produces draft; Phase G finalises and executes |
| Forgetting that Phase E may trigger iteration | Undeliverable gaps may require revisiting target architecture | ADM is iterative; Phase E can feed back to earlier phases |

---

## 11. Frequently Confused Concepts

| Pair | Concept A | Concept B |
|---|---|---|
| **Work Package vs Project** | Work Package = a scoped unit of implementation work defined in Phase E | Project = a formal managed initiative that may implement one or more work packages (Phase F/G) |
| **Transition Architecture vs Solution Architecture** | Transition Architecture = an intermediate enterprise architecture state | Solution Architecture = a detailed design for a specific solution within a work package (Phase G) |
| **Architecture Roadmap vs Migration Plan** | Roadmap = sequenced work packages; high-level (Phase E output) | Migration Plan = detailed resource, cost, timeline, dependency plan (Phase F output) |
| **Phase E vs Phase F** | Phase E = WHAT work needs to be done and in what order | Phase F = HOW to resource, fund, and schedule that work in detail |
| **Quick Win vs Capability Increment** | Quick Win = high value, low effort, fast to deliver | Capability Increment = a meaningful step towards a target capability (may or may not be a quick win) |
| **Implementation Factor vs Architecture Principle** | Implementation Factor = a constraint or opportunity affecting HOW we implement | Architecture Principle = a rule governing HOW we design architecture |

---

## 12. Foundation Exam Questions (10 Questions)

**Q1.** What is the PRIMARY deliverable of Phase E (Opportunities and Solutions)?
- A) Architecture Definition Document
- B) Architecture Roadmap
- C) Implementation and Migration Plan
- D) Solution Architecture

**Answer: B** — The Architecture Roadmap is the primary Phase E deliverable: a sequenced, prioritised set of work packages and Transition Architectures. The Implementation and Migration Plan is the Phase F deliverable.

---

**Q2.** What is a Transition Architecture in TOGAF?
- A) A temporary architecture that replaces the baseline until the target is ready
- B) An intermediate architecture state on the path from baseline to target
- C) A revised version of the target architecture based on implementation feedback
- D) An architecture developed specifically for the migration phase

**Answer: B** — A Transition Architecture is a coherent intermediate state between baseline and target, representing a stable, usable architecture at a point in time during the implementation journey.

---

**Q3.** Phase E consolidates gap analysis results from which phases?
- A) Phase A and Phase B only
- B) Preliminary Phase only
- C) All domain architecture phases: B, C (Data and Application), and D
- D) Phase C and Phase D only

**Answer: C** — Phase E consolidates gap analysis results from ALL domain phases: Business Architecture (B), Data Architecture (C-Data), Application Architecture (C-App), and Technology Architecture (D) into the Consolidated Gaps, Solutions, and Dependencies Matrix.

---

**Q4.** Which of the following best describes the difference between Phase E and Phase F?
- A) Phase E designs solutions; Phase F identifies work packages
- B) Phase E identifies WHAT work needs to be done; Phase F plans HOW to resource and schedule it
- C) Phase E produces the Migration Plan; Phase F produces the Architecture Roadmap
- D) Phase E is for technical work; Phase F is for business work

**Answer: B** — Phase E focuses on identifying, defining, and sequencing work packages into an Architecture Roadmap. Phase F focuses on detailed planning: costs, resources, timelines, and formal project structures.

---

**Q5.** A work package has been identified as a "quick win." What characterises a quick win in Phase E?
- A) A work package with no dependencies on other work packages
- B) A work package that is free of cost
- C) A work package with high business value and low effort/risk that can be delivered rapidly
- D) A work package approved by the Architecture Board in advance

**Answer: C** — A quick win combines high business value with low effort and risk, enabling rapid delivery. Phase E actively identifies quick wins to build programme momentum and stakeholder confidence early.

---

**Q6.** An enterprise programme has a regulatory deadline that cannot be moved. Where is this captured in Phase E?
- A) Architecture Requirements Specification
- B) Architecture Principles Catalogue
- C) Implementation Factor Assessment and Deduction Matrix
- D) Technology Standards Catalogue

**Answer: C** — Regulatory deadlines are Implementation Factors — constraints that affect how the architecture can be implemented. They are captured in the Implementation Factor Assessment and Deduction Matrix and translated into non-negotiable milestones in the Architecture Roadmap.

---

**Q7.** At which phase does TOGAF say that Architecture Contracts are finalised and executed?
- A) Phase E (Opportunities and Solutions)
- B) Phase F (Migration Planning)
- C) Phase G (Implementation Governance)
- D) Phase H (Architecture Change Management)

**Answer: C** — Architecture Contracts are initiated/drafted in Phase E but finalised and executed in Phase G (Implementation Governance), where delivery teams formally commit to architecture conformance.

---

**Q8.** A large enterprise programme has identified 60 work packages from its gap analysis. The Architecture Board says the programme must show business value within 6 months. What Phase E mechanism directly addresses this requirement?
- A) Defining multiple Transition Architectures
- B) Front-loading quick wins in the Architecture Roadmap
- C) Creating a Consolidated Gaps Matrix
- D) Defining Architecture Contracts for each work package

**Answer: B** — Front-loading quick wins (high-value, low-risk work packages) in the early stages of the Architecture Roadmap is the Phase E mechanism for delivering business value rapidly and demonstrating programme progress.

---

**Q9.** Which TOGAF document captures cross-domain dependencies between work packages from different architecture domains (Business, Data, Application, Technology)?
- A) Architecture Roadmap
- B) Implementation and Migration Plan
- C) Architecture Definition Document
- D) Consolidated Gaps, Solutions, and Dependencies Matrix

**Answer: D** — The Consolidated Gaps, Solutions, and Dependencies Matrix is specifically designed to capture cross-domain gaps and the dependencies between work packages across Business, Data, Application, and Technology domains.

---

**Q10.** Phase E discovers that a critical element of the target architecture (from Phase D) is technically unachievable within the programme's budget and timeline constraints. What should happen?
- A) Proceed anyway and document the risk
- B) Cancel the programme
- C) Feed back to the relevant architecture phase to revise the target and iterate
- D) Remove the element from the Architecture Roadmap without revisiting the target

**Answer: C** — The ADM is iterative. Phase E discovering an unachievable target element is a valid trigger for iteration — feeding back to Phase B, C, or D to revise the target architecture. This is not a programme failure; it is a designed feature of the ADM.

---

## 13. Practitioner Scenario Questions

### Scenario 1: National Retailer — Digital Commerce Transformation

**Background:** A national retailer has completed architecture phases A through D for a Digital Commerce Transformation programme. The target architecture includes: a cloud-native e-commerce platform, an AI-powered personalisation engine, a unified inventory management system, real-time order management, and a loyalty platform. The gap analysis from Phases B, C, D has produced 52 work packages. The CEO has stated that the business must see tangible customer-facing improvements within 9 months. The IT programme budget is £35 million over 3 years.

**Question 1:** The Programme Director wants to run all 52 work packages simultaneously to deliver the full target architecture in 18 months. The Chief Architect disagrees. Using Phase E principles, how should the Chief Architect structure the Architecture Roadmap and argue against the parallel approach?

**Model Answer:** The Chief Architect should use Phase E principles to argue for a phased, prioritised approach based on dependencies, risk management, and business value sequencing:

**Arguments against running 52 work packages simultaneously:**
1. **Dependency violations:** Many work packages have mandatory predecessors. The AI personalisation engine cannot be built before the product catalogue service exists. The loyalty platform cannot integrate before customer identity is unified. Running them simultaneously would create blocking dependencies that halt work mid-delivery.
2. **Resource overload:** £35M over 3 years = approximately £11.7M/year. Running 52 work packages simultaneously would demand resources far exceeding the budget envelope. Phase E must map work packages to the available resource capacity.
3. **Risk concentration:** If all 52 work packages are in flight simultaneously, any significant technical problem (unproven technology, integration failure) affects the entire programme simultaneously — maximum risk exposure.
4. **No business value milestones:** Delivering everything simultaneously means the business sees nothing for 18 months (or longer if it slips) — the CEO's 9-month requirement is unmet.

**Phase E Architecture Roadmap structure:**
- **Transition Architecture 1 (9 months — CEO deadline):** 8 quick-win work packages:
  - Customer Identity unification (foundation for all customer-facing capabilities)
  - New mobile app launch (visible to customers; reuses existing product catalogue)
  - Inventory real-time visibility (operational quick win; high internal value)
  - This delivers the CEO's "tangible customer-facing improvements" milestone
- **Transition Architecture 2 (18 months):** 22 work packages:
  - E-commerce platform migration (EMEA region first); loyalty platform; AI personalisation pilot
- **Transition Architecture 3 / Target (36 months):** Remaining 22 work packages:
  - Legacy decommissions; global rollout; full AI personalisation at scale

**Question 2:** The Consolidated Gaps Matrix reveals that the AI personalisation engine work package has a critical dependency on the Data Platform work package (unified data lake and customer data model). The Data Platform is estimated to take 14 months to build. The AI team says they can start building personalisation models immediately using the existing fragmented data. How should Phase E handle this?

**Model Answer:** This is an Implementation Factor — specifically a **technical risk** and a **dependency** — that must be explicitly captured in the Implementation Factor Assessment:

**Phase E analysis:**
1. **Dependency documented:** AI Personalisation (WP-AI-01) blocked by Data Platform (WP-DATA-01); formal predecessor relationship in the Architecture Roadmap
2. **Risk assessment:** The AI team's proposal to use fragmented data creates a significant risk: models trained on poor-quality, inconsistent data produce poor personalisation results; customer experience damage; technical debt if models must be retrained once the Data Platform is live
3. **Phase E response options:**
   - **Option A (preferred):** Accept the dependency; schedule WP-AI-01 after WP-DATA-01 completes (Month 14+); use months 1–14 for AI capability proof-of-concept on a controlled dataset (low-cost, low-risk learning)
   - **Option B:** Define a Transition Architecture specifically for AI: a minimal data capability (not full Data Platform) that enables limited personalisation; reduce WP-DATA-01 scope to deliver core customer data model in 6 months; full Data Platform in 14 months
4. **Recommended:** Option B — define an intermediate data capability as part of Transition Architecture 1; this satisfies the CEO's 9-month deadline and avoids the risk of training AI models on poor data
5. **Document as Implementation Factor:** Risk = AI models trained on poor data create customer experience risk; Deduction = define intermediate data quality work package as prerequisite for any AI workload

---

### Scenario 2: Public Sector — Justice Digital Transformation

**Background:** The Ministry of Justice (MoJ) is transforming its case management systems across courts, prisons, probation, and legal aid. The target architecture (approved through Phases A–D) involves replacing 7 legacy case management systems with 2 modern platforms. The programme has a Parliamentary mandate to reduce recidivism by improving information sharing between courts, prisons, and probation services. The programme is under public scrutiny. There is a general election in 18 months.

**Question 1:** The Permanent Secretary (Senior Responsible Owner) asks the Chief Architect to design an Architecture Roadmap that demonstrates "visible progress on justice reform" before the election in 18 months. How does Phase E balance political timelines with sound implementation sequencing?

**Model Answer:** Phase E must navigate a real-world challenge: political timelines versus architectural dependencies. The Chief Architect's approach:

**First: Identify what CAN be delivered in 18 months without compromising architectural integrity:**
1. **Implementation Factor:** Election timeline = hard constraint (18 months); this is a political implementation factor, not an architectural one, but it constrains the roadmap
2. **Quick wins with political visibility:**
   - Shared court hearing notifications (courts → defendants via SMS/digital); low complexity; high public visibility; 6-month delivery
   - Prison release information sharing with probation (currently done by fax); digital API; 9-month delivery; directly supports recidivism reduction mandate
   - Legal aid digital application (replace paper); 12-month delivery; visible to legal aid recipients
3. **What NOT to rush for political reasons:**
   - Core case management platform replacement is complex; rushing creates risk of failure; a failed delivery before an election is politically far worse than a deferred delivery
   - These remain in Transition Architecture 2 (post-election)
4. **Transition Architecture 1 (18 months):** Focus on information-sharing capabilities (court-prison-probation integration) that directly deliver the Parliamentary mandate's stated goal — visible, measurable reduction in recidivism data gaps
5. **Architecture integrity:** The 18-month TA1 is designed to be a genuine, useful Transition Architecture — not a politically-motivated mini-release that creates technical debt requiring expensive rework. Every work package in TA1 builds towards the target architecture.

**Question 2:** Two work packages have been identified with conflicting resource requirements: both require the same pool of 8 senior Java developers, and both must start within the first quarter. How does Phase E resolve this resource conflict?

**Model Answer:** Resource conflicts are Implementation Factors — specifically **resource constraints** — that must be resolved in Phase E (and refined in Phase F):

**Phase E resolution approach:**
1. **Capture the conflict** in the Implementation Factor Assessment: "WP-JD-001 and WP-JD-003 both require 8 senior Java developers in Q1; only 8 available; conflict prevents parallel execution"
2. **Analyse the dependencies:** Which work package is on the critical path? If WP-JD-001 blocks 5 downstream work packages and WP-JD-003 blocks only 1, WP-JD-001 takes priority
3. **Options assessed:**
   - **Sequence:** WP-JD-001 in Q1; WP-JD-003 in Q2 (once WP-JD-001 team is available); delays WP-JD-003 by one quarter
   - **Split team:** 4 developers on each; both work packages take longer; assess if both can still meet TA1 milestone
   - **Acquire capacity:** Contract Java developers to augment team; resource cost increase; assessed against programme budget
   - **Scope reduction:** Reduce scope of one work package to reduce developer demand; acceptable if the reduced scope still constitutes a coherent deliverable
4. **Document in Roadmap:** The chosen option is reflected in the Architecture Roadmap schedule; the resource constraint is documented as an assumption in the work package definition
5. **Escalate if needed:** If resource conflicts cannot be resolved without compromising the TA1 milestone, this is escalated to the Architecture Board / Programme Board as a constraint requiring a decision (not a decision the architect makes unilaterally)

---

## 14. Five-Minute Revision Sheet

```
+========================================================================+
|   PHASE E: OPPORTUNITIES AND SOLUTIONS — COMPLETE REVISION SHEET       |
|   Source: https://pubs.opengroup.org/togaf-standard/adm/chap11.html   |
+========================================================================+
| PURPOSE OF PHASE E:                                                    |
|  Bridge from architecture design → implementation planning             |
|  Converts approved architectures (B, C, D) into deliverable work      |
|                                                                        |
| PRIMARY DELIVERABLE:                                                   |
|  Architecture Roadmap (sequenced, prioritised work packages)           |
|  NOT the Implementation Plan (that is Phase F)                         |
|                                                                        |
| KEY CONCEPTS:                                                          |
|  Work Package = discrete unit of implementation work                   |
|  Transition Architecture = intermediate state between baseline→target   |
|  Quick Win = high value + low effort/risk; schedule early              |
|  Implementation Factor = constraint/risk/dependency shaping roadmap    |
|                                                                        |
| PHASE E CONSOLIDATES GAPS FROM:                                        |
|  Phase B (Business) + Phase C-Data + Phase C-App + Phase D (Tech)      |
|  → Consolidated Gaps, Solutions, and Dependencies Matrix               |
|                                                                        |
| ROADMAP SEQUENCING RULES:                                              |
|  1. Dependencies respected (predecessor before successor)              |
|  2. Quick wins front-loaded                                            |
|  3. Regulatory deadlines = non-negotiable milestones                   |
|  4. Resource constraints = capacity cap on parallel workstreams        |
|                                                                        |
| ARCHITECTURE CONTRACTS:                                                |
|  Initiated/drafted in Phase E → finalised/executed in Phase G          |
|                                                                        |
| ADM IS ITERATIVE:                                                      |
|  If Phase E reveals unachievable target → feed back to B/C/D          |
+========================================================================+
```

---

*Source: The Open Group TOGAF Standard, 10th Edition — https://www.opengroup.org/togaf*
*Phase E Opportunities and Solutions: https://pubs.opengroup.org/togaf-standard/adm/chap11.html*
*Architecture Roadmap: https://pubs.opengroup.org/togaf-standard/arch-tools/*

---

## 15. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Phase E — Opportunities & Solutions** | The phase that **consolidates** the gap analysis results from Phases B, C, and D, identifies delivery vehicles, and produces the first complete Architecture Roadmap | NOT where gap analysis is performed — B/C/D do that; E consolidates them |
| **Work Package** | A set of actions identified to achieve one or more objectives for the business — the unit of delivery | NOT a project — a project is a delivery vehicle that may implement one or more work packages |
| **Transition Architecture** | A formal description of the enterprise at an **agreed architecturally significant state** between the Baseline and Target Architectures | NOT a milestone or a phase gate — it is a **complete, coherent architecture** in its own right |
| **Architecture Roadmap** | The listing of individual increments of change, with timelines, showing progression from Baseline to Target | NOT the Migration Plan — the roadmap shows **what and in what order**, the plan shows **when, by whom, and at what cost** |
| **Solution Building Block (SBB)** | The concrete, implementable component selected to realise an ABB | NOT defined in Phases B/C/D — those define ABBs; **Phase E is where ABB becomes SBB** |
| **Implementation Factor Assessment and Deduction Matrix** | Documents factors (risks, constraints, dependencies) affecting implementation and their consequences | NOT a risk register in the project sense — it is architecture-level |
| **Consolidated Gaps, Solutions and Dependencies Matrix** | Groups gaps from all domains, assigns solutions, and exposes dependencies between them | NOT the gap analysis itself — it is the **consolidation** of gaps already found |
| **Capability Increment** | A discrete, deliverable step of business capability delivered by a Transition Architecture | NOT a technology release — capability increments are expressed in business outcomes |

---

## 16. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Phase E |
|--------|--------------------------|
| **ADM** | The pivot from **architecture definition** (B/C/D) to **architecture realisation** (F/G); the first phase concerned with delivery feasibility |
| **Architecture Content Framework** | Produces the Architecture Roadmap, Transition Architectures, work packages, and the Implementation and Migration Plan (initial version) |
| **Content Metamodel** | Links gaps to solutions and to the building blocks that will deliver them |
| **Enterprise Continuum** | The phase where architecture work **crosses from the Architecture Continuum to the Solutions Continuum** — ABB to SBB |
| **Architecture Repository** | Selected SBBs and reusable solution patterns are drawn from, and returned to, the Repository |
| **Architecture Governance** | Transition Architectures and the roadmap are approved by the Architecture Board; they become the baseline for Phase G compliance |
| **Capability-Based Planning** | Central here — work packages are grouped into **capability increments**, each realised by a Transition Architecture |

---

## 17. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Phase E outputs; definition of Transition Architecture and work package | How to sequence delivery when the target is too large to deliver at once |
| **Typical stem** | "What is the primary output of Phase E?" | "The target architecture needs three years, but the board wants demonstrable value in nine months. What should the architect do?" |
| **Correct-answer signal** | Consolidated gaps grouped into **work packages and Transition Architectures** | Define **Transition Architectures** delivering coherent capability increments — each a viable end state, not an arbitrary cut |
| **Distractor style** | Confusing Phase E outputs with Phase F's Migration Plan | Options that deliver a technically convenient slice with no business capability, or that defer all value to the end |

**Flag:** Transition Architecture is tested in both papers but with opposite emphasis. Foundation: *it is an intermediate agreed state*. Practitioner: *each transition must be independently coherent and deliver business value* — a slice that leaves the enterprise unable to operate is never the best answer.

---

## 18. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Phase E vs Phase F | E = **identify and group** (roadmap, transitions); F = **schedule and resource** (migration plan) |
| Where gap analysis happens | **B, C, D** perform it; **E consolidates** it |
| Transition Architecture vs milestone | Transition = a **complete, operable architecture**; a milestone is just a date |
| Roadmap vs Migration Plan | Roadmap = **what and in what order**; Plan = **when, who, how much** |
| Work package vs project | Work package = **unit of architectural change**; project = **delivery vehicle** |
| ABB vs SBB timing | ABBs in **A–D**; SBB selection in **E** |
| Transition count | There may be **zero, one, or many** Transition Architectures — only use them when the target cannot be reached in one step |
| Business value slicing | Increment on **capability**, not on technology layers |

---

## 19. 30-Second Memory Aid

**Phase E in four words — "Consolidate, Group, Sequence, Solutionise."**

**The E/F split — "E draws the map. F books the journey."**

```
+======================================================================+
| PHASE E - OPPORTUNITIES & SOLUTIONS - ONE BOX                        |
+======================================================================+
| INPUT  : gap analyses from B + C + D (already performed)             |
| DO     : 1 CONSOLIDATE gaps across all four domains                  |
|          2 GROUP related gaps into WORK PACKAGES                     |
|          3 Translate ABB -> SBB   (cross into Solutions Continuum)   |
|          4 Define TRANSITION ARCHITECTURES (coherent end states)     |
|          5 Assess implementation factors and dependencies            |
| OUTPUT : ARCHITECTURE ROADMAP                                        |
|          TRANSITION ARCHITECTURES                                    |
|          WORK PACKAGES                                               |
|          Implementation & Migration Plan (initial / v0.1)            |
+======================================================================+
| BASELINE ---> [Transition 1] ---> [Transition 2] ---> TARGET         |
|   each transition = operable, valuable, agreed state                 |
+======================================================================+
| x E does NOT perform gap analysis    x E != Migration Plan (that's F)|
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap09.html
