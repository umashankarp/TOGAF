# 08 — Phase B: Business Architecture

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `08_Phase_B_Business_Architecture.md` + `Session_05_Phase_B_Business_Architecture.md`
> **Official Source:** https://pubs.opengroup.org/togaf-standard/adm/chap07.html

---

## 1. Definition

**Phase B (Business Architecture)** is the first of the three detailed architecture phases (B, C, D). It translates the high-level Architecture Vision from Phase A into a detailed description of **how the organization currently operates** (Baseline) and **how it needs to operate** (Target) to achieve the strategy defined in the Architecture Vision.

It answers: *"What must the business look like — its capabilities, processes, functions, organization, and governance structure — to achieve the strategy defined in Phase A?"*

> **Business Architecture is the "foundation domain"**: it drives Data Architecture → Application Architecture → Technology Architecture. If Phase B is wrong, everything downstream is wrong. Business capabilities determine what data is needed (Phase C Data), what applications process it (Phase C Application), and what infrastructure hosts it (Phase D).

**TOGAF 10 Context:** Phase B uses the nine-step universal phase structure applicable to all domain phases (B, C, D). The Business Architecture in TOGAF 10 has been elevated in importance — the TOGAF Standard now includes a dedicated **Business Architecture Series** (part of the six-series modular structure), recognizing that Business Architecture is a standalone discipline with its own body of knowledge.

**Key Output Distinction:** Phase B produces the **Business Architecture section of the Architecture Definition Document (ADD)** — it does NOT produce the Architecture Roadmap (that is Phase E) and does NOT produce the Implementation Plan (that is Phase F).

---

## Official Steps of Phase B (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Select Reference Models, Viewpoints, and Tools** | Choose the reference models, viewpoints and tools for describing the business architecture. |
| 2 | **Develop Baseline Business Architecture Description** | Describe the current business architecture, to the extent needed. |
| 3 | **Develop Target Business Architecture Description** | Describe the required future business architecture. |
| 4 | **Perform Gap Analysis** | Compare Baseline and Target to find the gaps. |
| 5 | **Define Candidate Roadmap Components** | Turn the gaps into candidate components of the Architecture Roadmap. |
| 6 | **Resolve Impacts Across the Architecture Landscape** | Check the effect on other architectures and on the wider landscape. |
| 7 | **Conduct Formal Stakeholder Review** | Review the architecture with stakeholders against the original motivation and the Statement of Architecture Work. |
| 8 | **Finalize the Business Architecture** | Complete the building blocks, standards and documentation. |
| 9 | **Create/Update the Architecture Definition Document** | Record the business architecture in the Architecture Definition Document. |

Phase B's approach section in TOGAF 10 explicitly covers applying **business capabilities, value streams, the organization map and information maps**, plus modelling techniques.

---

## 2. Objectives of Phase B

Phase B has six specific objectives, all of which must be achieved before Phase C begins:

1. **Document the Baseline Business Architecture** — describe the current state of the business: its capabilities, processes, functions, organizational structure, and information flows, with enough detail to identify gaps.
2. **Develop the Target Business Architecture** — describe the desired future state, aligned with the Architecture Vision, incorporating all stakeholder concerns captured in Phase A.
3. **Perform Gap Analysis** — systematically compare baseline to target; classify every capability, process, and function using REAP dispositions (Retain / Eliminate / Acquire-Create / Promote).
4. **Define Business Requirements for Phase C** — translate business capabilities and information needs into formal requirements that Phase C (Data and Application) must satisfy.
5. **Identify Candidate Roadmap Components** — identify the high-level work packages that will close the gaps (detailed in Phase E/F).
6. **Update the Architecture Repository** — record all new Business Architecture Blocks (ABBs), patterns, and decisions in the Architecture Landscape.

---

## 3. Phase B in the ADM Universal Nine-Step Structure

Every domain phase (B, C, D) follows the same nine steps. In Phase B these are:

| Step | Phase B Activity |
|------|----------------|
| **1. Select reference models, viewpoints, tools** | Choose industry business reference models (BIAN for banking, ACORD for insurance, TMF for telecom, HL7/FHIR for health); select business viewpoints |
| **2. Develop Baseline Business Architecture** | Document current capabilities, processes, org structure, value streams; may use existing documentation |
| **3. Develop Target Business Architecture** | Model the desired future business using the Architecture Vision as direction; include all BDAT-relevant business capability targets |
| **4. Perform Gap Analysis** | REAP disposition for every capability; produce gap list |
| **5. Define candidate roadmap components** | Identify work packages to close gaps; inputs to Phase E Architecture Roadmap |
| **6. Resolve impacts across ADM** | Check consistency with other domain architectures; update Architecture Repository; re-engage stakeholders whose concerns this impacts |
| **7. Conduct formal stakeholder review** | Present Business Architecture to Architecture Board and business stakeholders; obtain sign-off |
| **8. Finalize the Business Architecture** | Incorporate stakeholder feedback; ensure all concerns addressed |
| **9. Create the Architecture Definition Document (Business)** | Populate the Business Architecture section of the ADD; update Requirements Specification |

---

## 4. Complete Inputs and Outputs Reference

### 4.1 Phase B Inputs

| Input | Source | Purpose in Phase B |
|-------|--------|-------------------|
| **Architecture Vision** | Phase A | Directional context; defines scope, constraints, objectives for Business Architecture |
| **Statement of Architecture Work** | Phase A | Defines the scope and acceptance criteria that Phase B deliverables must meet |
| **Architecture Principles** | Preliminary Phase | Constraints and guidelines for all business architecture decisions |
| **Business Strategy and Plans** | Business Leadership | Strategic intent that the Target Business Architecture must realize |
| **Business Capability Model (if exists)** | Architecture Repository | Existing capability maps to reuse or extend |
| **Industry Reference Models** | Enterprise Continuum | BIAN, ACORD, TMF, APQC PCF — foundation for capability maps |
| **Architecture Repository** (Landscape) | Architecture Capability | Existing Baseline and in-progress architectures to build on |
| **Requirements from Phase A** | Phase A / Req Management | Business requirements driving the architecture |

### 4.2 Phase B Outputs

| Output | Status | Description |
|--------|--------|-------------|
| **ADD — Business Architecture section** | Approved | Baseline + Target Business Architecture with gap analysis; includes catalogs, matrices, diagrams |
| **Architecture Requirements Specification** | Updated | Formal requirements for Data and Application architectures (inputs to Phase C) |
| **Gap Analysis (Business)** | Completed | REAP-classified gap list; every baseline capability compared to target |
| **Candidate Architecture Roadmap components** | Draft | Work packages to close business capability gaps; input to Phase E |
| **Updated Architecture Repository** | Updated | New Business ABBs and patterns recorded in Architecture Landscape |
| **Business ABBs identified** | Documented | Business Architecture Building Blocks identified for reuse |
| **Updated Stakeholder Map** | Updated | Any new stakeholders discovered during Phase B; updated concerns and positions |

---

## 5. Core Business Architecture Concepts

### 5.1 Business Capability — *WHAT* the Organization Can Do

A **Business Capability** is a technology-independent description of what the organization CAN do (not how it does it). Capabilities are **stable over time** — they change less frequently than processes or org structures, making them the most reliable anchor for Enterprise Architecture.

**Key Properties of Business Capabilities:**
- Technology-independent (the capability to "manage customer identity" exists regardless of whether it uses a CRM or a custom system)
- Organization-independent (a capability can be delivered by one team today, outsourced tomorrow — the capability definition doesn't change)
- Hierarchical (decompose from Level 1 to Level 2/3 as needed)
- The basis for capability assessment (heat mapping) — identifying maturity, investment need, and strategic importance

**Capability Heat Map:** Capabilities are often rated by Strategic Importance (High/Medium/Low) and Current Maturity (High/Medium/Low) to prioritize investment. Red/Amber/Green (RAG) overlay on the Capability Map is a common Phase B deliverable.

```
CAPABILITY MAP (Banking — 3 Level Decomposition)
+--------------------+-------------------+-------------------+-------------------+
| CUSTOMER MGMT      | PRODUCT MGMT      | RISK MGMT         | OPERATIONS        |
+--------------------+-------------------+-------------------+-------------------+
| Acquisition        | Product Dev       | Credit Risk       | Transaction Proc  |
|   Prospect Mgmt    |   Market Research |   Scoring         |   Payments        |
|   Lead Mgmt        |   Product Design  |   Portfolio Mgmt  |   Settlement      |
| Onboarding         | Pricing           | Market Risk       | Reporting         |
|   KYC/AML          |   Rate Setting    |   VaR Calc        |   Regulatory      |
|   Identity Verify  |   Dynamic Pricing |   Stress Testing  |   Management      |
| Retention          | Product Bundling   | Operational Risk  | Finance           |
| Servicing          | Lifecycle Mgmt    | Compliance        | HR Services       |
+--------------------+-------------------+-------------------+-------------------+
```

### 5.2 Business Function vs Business Process vs Value Stream

Three closely related but distinct concepts:

| Concept | Definition | Key Characteristic | Example |
|---------|-----------|-------------------|---------|
| **Business Function** | A grouping of related activities, often corresponding to an org unit | Stable, organizational; describes *what* a unit does | Finance, HR, Compliance, IT |
| **Business Process** | A sequence of activities that produces a specific business outcome | Dynamic; describes *how* work flows; has start/end | Loan approval, account opening, claims settlement |
| **Value Stream** | End-to-end sequence of value-adding activities delivering an outcome to a customer; crosses organizational boundaries | Cross-functional; external customer perspective | "Customer applies for and receives a loan" spans Sales, Credit, Legal, Operations |
| **Value Chain** | High-level decomposition of primary and support activities (Porter's model) | Enterprise-wide; strategic view of value creation | Inbound Logistics → Operations → Outbound → Marketing → Service |

```
PROCESS: [Apply] -> [Identity Verified] -> [Credit Checked] -> [Account Created] -> [Confirmed]
   (Spans: Customer | Digital | Credit | Core Banking | Notifications)

VALUE CHAIN (Porter):
  PRIMARY:   Inbound Logistics -> Operations -> Outbound Logistics -> Marketing -> Service
  SUPPORT:   Infrastructure · Human Resources · Technology · Procurement
```

### 5.3 Business Service

A **Business Service** is an externally visible unit of business functionality provided by an actor or organization. Services are defined by their interface (what they offer), not their internal implementation. Business Services link directly to Application Services in Phase C Application Architecture — each Business Service will be supported by one or more Application Services.

### 5.4 Organization Structure and Roles

Phase B must model the organizational structure — not just capabilities. Org models include:
- **Organization Unit decomposition** (hierarchy of departments, teams)
- **Actor/Role definitions** (who performs which business function/process)
- **Location model** (where activities are performed — relevant for distributed organizations)

---

## 6. Industry Reference Models for Business Architecture

TOGAF encourages use of industry-standard reference models as foundations for Phase B, drawn from the Enterprise Continuum:

| Industry | Reference Model | What It Provides |
|----------|----------------|-----------------|
| **Banking** | BIAN (Banking Industry Architecture Network) | Standardized Banking Capability Map; 300+ Service Domains |
| **Insurance** | ACORD (Association for Cooperative Operations Research and Development) | Insurance data standards and capability reference |
| **Telecommunications** | TMF (TM Forum Frameworx / SID) | Telecom Business Capability Map and data model |
| **Healthcare** | HL7/FHIR, NHS Digital Standards | Clinical capability models; interoperability standards |
| **Government** | UK GDS Service Standard; US FEAF | Government business capability frameworks |
| **Cross-industry** | APQC Process Classification Framework (PCF) | Taxonomy of business processes across all industries |
| **Manufacturing** | Industry 4.0 Reference Architectures (RAMI 4.0) | Manufacturing capability and process models |

**Using Reference Models:** A reference model provides a starting point for the Target Business Architecture. The architect selects the most relevant model from the Enterprise Continuum, tailors it to organizational specifics, and uses it as the foundation for gap analysis (what capabilities does the reference model define that we don't yet have?).

---

## 7. Key Artifacts of Business Architecture

### 7.1 Catalogs (Lists of Things)

| Catalog | Contents | Used For |
|---------|----------|---------|
| **Business Capability Catalogue** | All business capabilities, hierarchy, owner, maturity level | Heat mapping; gap analysis; driver for Phase C |
| **Business Service/Function Catalogue** | All business services and functions, description, owner, consumers | Service definition; interface specification |
| **Location Catalogue** | All locations (offices, data centers, factories) where business activities occur | Geographic scope; distribution model |
| **Actor/Role Catalogue** | All human actors (roles) and their responsibilities | RACI; process ownership; org design |

### 7.2 Matrices (Relationships Between Things)

| Matrix | What It Maps | Used For |
|--------|-------------|---------|
| **Actor/Role Matrix** | Actors vs. Roles — who performs what role | RACI; process ownership |
| **Business Process/Service Matrix** | Business processes vs. Business services — which processes use which services | Integration requirements; service design |
| **Business Interaction Matrix** | Organization units vs. other units — interaction patterns | Boundary definition; communication flows |
| **Capability/Organization Matrix** | Capabilities vs. Organization units — who is responsible for which capability | Accountability; gap identification |

### 7.3 Diagrams (Visual Representations)

| Diagram | What It Shows | Used For |
|---------|--------------|---------|
| **Business Capability Map** | Hierarchical capability model | Strategic planning; investment prioritization; heat mapping |
| **Value Chain Diagram** | Primary and support activities and their relationships | Strategic context; executive communication |
| **Value Stream Diagram** | End-to-end customer-centric flow | Customer experience; cross-functional optimization |
| **Organization Decomposition Diagram** | Hierarchical org structure | Organizational context; role clarity |
| **Business Footprint Diagram** | Business roles, goals, functions, and actors linked | Traceability from goals to functions |
| **Process Flow Diagram** | Activity sequence with decisions and roles | Detailed process documentation; automation opportunities |
| **Business Capability Heat Map** | Capability Map overlaid with RAG status | Investment prioritization; portfolio planning |

---

## 8. Gap Analysis — REAP in Business Architecture

Gap Analysis is **mandatory in every domain phase** — it is not optional even when the target architecture seems obvious. It systematically compares the Baseline (as-is) to the Target (to-be) and classifies every element:

| REAP Disposition | Meaning | Phase B Example |
|-----------------|---------|----------------|
| **Retain** | Capability exists in baseline AND in target; no significant change needed | Core accounting function; HR administration |
| **Eliminate** | Capability exists in baseline but is NOT required in target | Manual paper-based account opening process (replaced by digital) |
| **Acquire/Create** | Capability does NOT exist in baseline but IS required in target | Digital Identity Verification capability; AI-based credit scoring |
| **Promote** | Capability exists partially or elsewhere; needs enhancement or redesign | Online banking (basic → feature-rich); fraud detection (rule-based → ML) |

**Gap Analysis Output Format:** For each capability, document:
- Baseline assessment (current state description + maturity)
- Target requirement (what is needed)
- REAP disposition
- Gap narrative (why the gap exists)
- Candidate work package to close the gap (input to Phase E)

**Industry Example (Banking — Digital Transformation):**

| Capability | Baseline | Target | REAP | Work Package |
|-----------|---------|--------|------|-------------|
| Digital Onboarding | Not present (branch only) | Full digital, <5 min | **Acquire** | Build Digital Onboarding Platform |
| Identity Verification | Manual, 3-day turnaround | Real-time digital biometric | **Acquire** | Implement eKYC API integration |
| Core Banking Processing | Legacy mainframe, batch | Cloud-native, real-time | **Eliminate + Acquire** | Core Banking Migration Programme |
| Regulatory Reporting | Semi-automated Excel | Fully automated regulatory feeds | **Promote** | Reporting Automation Programme |
| Fraud Detection | Rule-based | AI/ML real-time | **Promote** | AI Fraud Platform |
| Branch Operations | Full service | Advisory only (digital fallback) | **Eliminate** (partial) | Branch Network Transformation |

---

## 9. Relationship to Phases C and D

Business Architecture is the foundation for all downstream technical architecture:

```
PHASE B (Business Architecture)
  What capabilities are needed?
  What processes deliver them?
  What information is needed?
  |
  v  [Business Requirements Specification]
PHASE C Data: What data entities must exist to support these capabilities?
PHASE C App:  What applications process this data and support these capabilities?
  |
  v  [Application and Data Requirements]
PHASE D Tech: What infrastructure hosts these applications and data?
  |
  v  [Technology Requirements]
PHASE E:      What are the candidate solutions and transition states?
```

**Traceability Chain:** Every Technology Architecture decision in Phase D should be traceable back to an Application requirement (Phase C), which should be traceable to a Business Capability (Phase B), which should be traceable to the Architecture Vision (Phase A) and organizational strategy. This traceability is maintained in the ADD and Architecture Repository.

**Business Capabilities → Applications:** Each Business Capability in the Capability Map maps to one or more **Application Services** in Phase C Application Architecture. The Business/Application matrix (produced in Phase C) makes this explicit. Phase B must define these capability requirements with enough precision for Phase C to select appropriate application solutions.

---

## 10. Organizational Change and Business Architecture

Phase B is the phase where **organizational change** is explicitly modeled. Business Architecture is NOT just about IT — it encompasses the full spectrum of business transformation:

- **Organizational restructuring** — new org units, merged functions, changes in reporting lines
- **Role and responsibility changes** — new roles required; existing roles changing; roles eliminated
- **Governance changes** — new decision-making authorities; new policies; new committees
- **Process re-engineering** — new process flows; automation of manual steps; elimination of redundant steps
- **Capability development** — training requirements; new skills needed; sourcing decisions (build/buy/outsource)
- **Location strategy** — centralization, decentralization, near-shoring

These changes appear in Phase B artifacts (Org Decomposition, Actor/Role Catalogue, Process Flows) and drive the **Business Case for Change** that supports Phase E's opportunity and solution identification.

---

## 11. Real-World Examples

### Banking: Open Banking Transformation (PSD2 / Open Finance)
**Baseline:** Closed proprietary systems; manual onboarding (3-5 days); no third-party API access; product-centric organization structure.
**Target:** Open APIs (PSD2/Open Finance compliant); real-time digital onboarding (<5 minutes); product-led organization with Customer Capability Centre; cross-channel capability maturity.
**Gap Analysis:** API data sharing capability (Acquire); Consent Management capability (Acquire); Digital Onboarding process (Acquire); Product-Led Organization (Eliminate old structure + Acquire new structure); Branch Network (Eliminate high-street transactional; Retain advisory).
**Phase B Artifacts:** BIAN-based Capability Map (300+ service domains → tailored to 47 relevant capabilities); Actor/Role Matrix with new "API Partner Manager" role; Value Stream: "Customer accesses third-party app using bank data" (new stream, not currently modeled); Business Footprint Diagram linking PSD2 regulation → Compliance capability → Third-Party Access service.

### Healthcare: Integrated Care Board (ICB) — Single Care Record
**Baseline:** 8 NHS Trusts operating independent systems; GP referrals by fax; 47 different patient identifier formats; no cross-organisational clinical governance.
**Target:** Integrated care pathways across all settings; single patient identifier (NHS Number as master); shared care record accessible to all authorized clinicians; joint clinical governance board.
**Gap Analysis:** Shared Care Record capability (Acquire); Cross-organisational Clinical Governance (Acquire); NHS Number as Master Record capability (Promote from partial use); Fax-based Referral Process (Eliminate).
**Phase B Artifacts:** Capability Map (NHS Digital standard capabilities as foundation); Business Process: "GP refers patient to hospital consultant" (as-is 7-step fax/paper → to-be 3-step digital via FHIR API); Organization Decomposition (new ICB governance layer above existing Trusts); Location Catalogue (24 clinic sites + 8 hospital sites + community care).

### Retail: Unified Commerce (Omnichannel)
**Baseline:** Separate e-commerce, store, and catalogue channels; no single customer view; inventory managed independently per channel; 4 separate loyalty programmes.
**Target:** Single commerce platform; unified customer identity and loyalty; real-time inventory across all 500 stores and online; click-and-collect; seamless return any channel.
**Gap Analysis:** Unified Order Management System (Acquire); Single Customer View (Acquire); Real-time Inventory capability (Promote — exists but not real-time); Unified Loyalty programme (Eliminate 4, Acquire 1); Click-and-collect Process (Acquire — new value stream).
**Phase B Artifacts:** Value Stream: "Customer browses on mobile, purchases online, collects in-store, returns through any channel" (entirely new — baseline doesn't support it); Capability Heat Map (Inventory Management: Strategic Importance High, Current Maturity Low = RED — priority investment).

### Government: Universal Credit Digital Service
**Baseline:** 47 legacy departmental web portals; paper-based Universal Credit application (6-week process); separate identity for each government service; WCAG non-compliant.
**Target:** GOV.UK Design System compliant services; Universal Credit application online in one session; GOV.UK One Login (shared identity); all services WCAG 2.1 AA accessible.
**Gap Analysis:** GOV.UK One Login integration (Acquire — service didn't exist at baseline); WCAG-compliant UI capability (Promote — partial compliance at baseline); Single Application Journey capability (Acquire); Legacy Portal Decommissioning (Eliminate — 47 portals).
**Phase B Artifacts:** Business Process: "Citizen applies for Universal Credit" (as-is 12-step paper → to-be 4-step digital); Actor/Role Matrix (new "Digital Service Manager" role; eliminated "Application Processing Clerk" role); Organizational Decomposition (new Digital Service Delivery team within DWP).

---

## 12. Common Mistakes and Examiner Traps

| Mistake / Trap | Why Wrong | Correct Approach |
|----------------|-----------|-----------------|
| **Jumping to application/tech design in Phase B** | Phase B is business-only; introducing technology decisions forecloses options and undermines domain independence | Keep Phase B strictly business: capabilities, processes, org — no application names, no technology choices |
| **No Baseline Business Architecture documented** | Without documenting current state, gap analysis is impossible; architects guess rather than measure | Always document as-is business architecture, even if imperfect or high-level |
| **Capability Map at wrong level of granularity** | Too high (3-4 top-level capabilities) — gap analysis is too vague; too low (200+ level-5 capabilities) — unmanageable | Target 3–5 hierarchy levels; 40–80 Level-2 capabilities for a medium enterprise |
| **Ignoring organizational implications** | Business Architecture is not just IT architecture translated to business; it includes org structure, roles, and governance | Model org structure, roles, responsibilities, and governance as explicit Phase B artifacts |
| **No formal stakeholder validation** | The business owns Phase B; without business sign-off, technical architects design for a business picture the business doesn't agree with | Validate Baseline and Target with business stakeholders; obtain formal Architecture Board approval |
| **Missing regulatory constraints in Baseline** | Regulatory requirements constrain both target and baseline; omitting them leads to non-compliant target architectures | Document the regulatory environment (applicable laws, regulations, standards) in the Baseline description |
| **Treating Phase B as producing the Roadmap** | The Architecture Roadmap is a Phase E output; Phase B produces candidate roadmap components only | Phase B identifies WHAT needs to change; Phase E determines HOW and WHEN (roadmap, sequencing, cost) |
| **Using application/system names as capabilities** | "SAP capability" is an application, not a business capability | Capabilities are technology-independent: "Financial Accounting" is a capability; SAP S/4HANA is the application that supports it |

---

## 13. Frequently Confused Concepts

1. **Business Capability vs Business Function** — Capability = what the org CAN do (technology-independent, stable). Function = a grouping of related activities, often aligned to an org unit (may change with restructuring). Capabilities are the stable anchor; functions are org-specific.

2. **Business Process vs Value Stream** — Process = sequence of activities within an organizational context, producing a specific outcome (e.g., Loan Approval Process). Value Stream = end-to-end cross-functional sequence delivering value to an external customer (e.g., "Customer obtains a loan"). Value Streams cross processes and org boundaries.

3. **Phase B Gap Analysis vs Phase A Vision** — Phase A produces a high-level direction (Vision). Phase B produces a detailed, measurable gap analysis comparing baseline capabilities to target capabilities. Vision is qualitative direction; Gap Analysis is quantitative measurement.

4. **REAP vs RAG** — REAP (Retain/Eliminate/Acquire/Promote) is the gap disposition classification — what to do with each capability. RAG (Red/Amber/Green) is a maturity/status rating — how well each capability currently performs. REAP goes on the Gap Analysis; RAG goes on the Capability Heat Map.

5. **Business Architecture ADD vs Architecture Requirements Specification** — ADD Business section documents the architecture itself (what the business looks like — baseline, target, artifacts). Architecture Requirements Specification documents what the technical architecture must deliver (requirements for Phases C and D). Different documents, different audiences, different purposes.

6. **Industry Reference Model vs Enterprise Architecture** — Industry reference models (BIAN, ACORD, TMF) are generic starting points for capability maps and data models; they represent what a typical organization in that industry does. Enterprise Architecture is organization-specific — it starts with the reference model and tailors/extends it to the specific organization's context.

---

## 14. Foundation Exam Questions

**Q1.** A Business Capability is BEST described as:
- A) A specific business process producing a measurable outcome
- B) The IT delivery organizational unit responsible for a system
- C) **What the organization can do, independent of how it does it or what technology supports it** ✓
- D) A technology system that supports a business function

*Note: Technology-independence is the defining characteristic of a Business Capability. It persists regardless of how the capability is delivered.*

---

**Q2.** The primary output of Phase B (Business Architecture) that feeds into Phase C is:
- A) The Architecture Roadmap
- B) The Statement of Architecture Work
- C) **The Architecture Requirements Specification (business requirements for Data and Application architectures)** ✓
- D) The Implementation Plan

*Note: Phase B's Requirements Specification explicitly defines what Phase C must deliver. The Architecture Roadmap is Phase E. SoAW is Phase A.*

---

**Q3.** Which artifact type is the Business Capability Catalogue?
- A) Matrix
- B) Diagram
- C) **Catalog** ✓
- D) Model

*Note: Catalogs = lists of things. Matrices = relationships between things. Diagrams = visual representations.*

---

**Q4.** Gap Analysis in Phase B identifies:
- A) Products and vendors to purchase
- B) Project teams and delivery responsibilities
- C) **Differences between the baseline and target business architectures, classified by REAP disposition** ✓
- D) Network and infrastructure requirements

*Note: Gap Analysis is purely about comparing baseline to target. REAP is the classification scheme for gaps.*

---

**Q5.** Which phase directly uses Phase B outputs as its primary input?
- A) Phase A — Architecture Vision
- B) **Phase C — Information Systems Architecture** ✓
- C) Phase E — Opportunities and Solutions
- D) Phase G — Implementation Governance

*Note: Phase B → Phase C is the direct domain dependency chain. Phase C is driven by Phase B's requirements.*

---

**Q6.** Why is Business Architecture described as the "foundation domain" in TOGAF?
- A) It is always developed first in the ADM timeline
- B) **Its business requirements drive the content of Data, Application, and Technology architectures** ✓
- C) It is technically the most complex of the four BDAT domains
- D) The Architecture Board always approves it before other domains

*Note: Foundation = downstream dependency. Business capabilities determine what data (C), applications (C), and technology (D) are needed.*

---

**Q7.** Which of the following is a DIAGRAM artifact in Business Architecture?
- A) Business Capability Catalogue
- B) Actor/Role Matrix
- C) **Value Chain Diagram** ✓
- D) Business Service/Function Catalogue

*Note: Value Chain Diagram is a diagram. Catalogue = catalog type. Actor/Role = matrix type.*

---

**Q8.** In TOGAF's REAP Gap Analysis, the "Acquire/Create" disposition means:
- A) The capability exists in the baseline and should be enhanced
- B) The capability exists in the baseline but is not needed in the target
- C) **The capability does not exist in the baseline but is required in the target** ✓
- D) The capability exists and should remain unchanged

*Note: Acquire = new capability needed; Promote = existing capability needs enhancement; Retain = keep as-is; Eliminate = remove.*

---

**Q9.** Which industry reference model is MOST relevant for a banking organization developing a Business Capability Map in Phase B?
- A) ACORD
- B) **BIAN (Banking Industry Architecture Network)** ✓
- C) TMF Frameworx
- D) APQC PCF

*Note: BIAN is the banking-specific capability reference model with 300+ standardized Service Domains. ACORD = insurance; TMF = telecom; APQC = cross-industry process framework.*

---

**Q10.** A business analyst states that "documenting the baseline is unnecessary because everyone already knows how the business works." What is the CORRECT TOGAF response?
- A) Agree — if the business knows the current state, documentation is redundant
- B) Agree — only the target architecture matters for gap analysis
- C) **Disagree — the baseline must always be documented; informal knowledge is insufficient for formal gap analysis and stakeholder agreement** ✓
- D) Agree — skip baseline if the organization has done a previous ADM cycle

*Note: Baseline documentation is mandatory. Informal knowledge is inconsistent across stakeholders, undocumented, and cannot be used as a formal basis for gap analysis.*

---

## 15. Practitioner Scenario Questions

### Scenario 1: AI-First Retail Bank

**Background:** You are leading Phase B for a retail bank undergoing an "AI-first" transformation. Three senior stakeholders have competing priorities: The CDO insists on immediately selecting AI tools (Salesforce Einstein, Azure ML) to demonstrate progress. The Head of Operations argues that existing processes are "too complex to document" and wants to skip baseline documentation. The Head of Compliance requires the architecture to adhere to SR 11-7 (Model Risk Management guidance from the US Federal Reserve) as a hard constraint.

**Question:** Which THREE actions are the architect's highest priority in Phase B, and in what order?

**Answer:**
1. **Document baseline processes at capability level** (working with Operations despite resistance): The "too complex to document" objection must be resolved. If full process documentation is impractical, document at Business Capability level initially — the Capability Map can be developed even without detailed process flows. Capability-level gap analysis is sufficient for Phase B. The baseline MUST be documented; without it, gap analysis is a guess.
2. **Define target business capabilities without specifying technology**: The AI-first vision should be translated into business capability requirements (e.g., "AI-powered Credit Scoring capability," "Personalized Offer capability," "Automated Claims Triage capability") without specifying which AI platform implements them. AI tool selection is Phase D (Technology Architecture) — not Phase B.
3. **Incorporate SR 11-7 as a hard architectural constraint in the Target Business Architecture**: SR 11-7 requires model risk governance, validation, and explainability for AI/ML models used in material business decisions (credit, fraud). This is a business architecture constraint: the target must include a "Model Risk Management" capability with defined governance processes. This constraint will cascade into Phase C (data lineage requirements) and Phase D (model monitoring platform requirements).

**Why CDO's request is wrong:** AI tool selection (Salesforce Einstein, Azure ML) is a Phase D/E decision — technology selection follows from business requirements (Phase B) → data requirements (Phase C) → application requirements (Phase C) → technology requirements (Phase D). Selecting tools in Phase B violates the TOGAF principle of technology independence in business architecture design.

---

### Scenario 2: Insurance Company — Claims Transformation

**Background:** A property and casualty insurance company is undertaking a digital claims transformation. Phase A produced an Architecture Vision: "Reduce average claims settlement from 28 days to 2 days through straight-through processing (STP) for standard claims, with AI triage and automated payment for claims under £10,000." The CISO has raised a concern that automating claims payment creates fraud risk. Claims Operations is concerned that the 2-day target is unrealistic for complex claims. The Architecture Board wants to see ACORD alignment.

**Question A:** How should the architect address the claims complexity concern in Phase B?

**Answer:** The claim complexity concern is a scoping and segmentation issue that Phase B must resolve through Business Architecture. The architect should:
1. Segment claims into categories in the Baseline Capability Map: Standard claims (<£10,000, single-peril, low-complexity), Complex claims (>£10,000 or multi-peril or liability), Fraud-suspected claims, Catastrophe claims
2. Develop Target capabilities for EACH segment — the 2-day STP target applies to Standard claims only; Complex claims may target 7 days; Catastrophe claims may have separate escalation processes
3. The Target Business Architecture should explicitly scope STP to Standard claims only, with human-in-the-loop escalation for all other segments
4. Document this segmentation as a key architectural decision in the ADD, with the Architecture Vision constraint (2-day target) refined to apply to Standard claims specifically

**Question B:** How should ACORD alignment be demonstrated in Phase B?

**Answer:** ACORD (Association for Cooperative Operations Research and Development) provides standardized insurance data models and capability reference architectures. In Phase B, ACORD alignment means:
1. Use ACORD's Claims Process Reference Model as the foundation for the Target Claims Process flows — mapping the STP process to ACORD standard activities
2. Reference ACORD data standards (e.g., AL3, XML ACORD Standards) in the Architecture Requirements Specification as requirements for Phase C Data Architecture
3. Document ACORD as the selected Industry Reference Model in Phase B's artifact set (Step 1 of the nine-step structure)
4. The Business Capability Map should use ACORD-aligned capability names where available, to enable industry benchmarking and future integration with industry peers
5. Include ACORD compliance as an Acceptance Criterion in the Gap Analysis — each target capability should note whether it uses ACORD-standard definitions

---

## 16. Interview Questions

**Q1. What is the difference between a Business Capability, a Business Function, and a Business Process? Why does TOGAF use Capabilities as the primary anchor?**

*Full Answer:* These three concepts describe different views of business activity. A Business Capability is what the organization CAN do, defined independently of how it does it or what technology supports it — for example, "Customer Identity Verification" is a capability whether it's done manually by a branch clerk or automatically by a biometric API. A Business Function is a grouping of related activities, typically aligned to an organizational unit — for example, a Finance Department performs Finance functions. A Business Process is the sequence of activities that delivers a specific outcome — for example, the Loan Approval Process consists of application receipt, credit check, underwriting decision, and offer issuance in sequence. TOGAF uses Capabilities as the primary Business Architecture anchor because they are the most stable: org structures change with restructuring, processes change with re-engineering, and technology changes with each upgrade cycle — but the underlying capability (e.g., "Process a Payment") remains constant. This stability makes capabilities the most reliable foundation for architecture that must survive organizational change.

---

**Q2. Why is Gap Analysis mandatory in Phase B, and what does "REAP" mean?**

*Full Answer:* Gap Analysis is mandatory in every domain phase (B, C, D) because it is the mechanism that translates the abstract vision into actionable architectural work. Without Gap Analysis, there is no systematic basis for identifying what needs to change, what to invest in, what to decommission, or what to build. The REAP mnemonic captures the four canonical dispositions for every capability, process, or architectural element compared between baseline and target: Retain (it exists and is needed in target unchanged), Eliminate (it exists now but is not needed in target and should be decommissioned), Acquire/Create (it doesn't exist now but is required in target — must be built or bought), and Promote (it exists partially or elsewhere and needs enhancement, redesign, or expansion). REAP is not prescriptive about HOW to close the gap — that is Phase E's job (Opportunities and Solutions). Phase B simply classifies the gaps; Phase E determines the solutions.

---

**Q3. How does Phase B Business Architecture drive Phase C, and what happens if Phase B is incomplete?**

*Full Answer:* Phase B Business Architecture produces the Architecture Requirements Specification — the formal requirements document that Phase C must satisfy. Specifically, business capabilities drive application requirements: each capability in the Target Business Architecture maps to application services that must exist to deliver it. Business processes drive data requirements: the information flows in the target process reveal what data entities must exist, how they must be structured, and what data quality is required. Business rules and constraints drive integration requirements: regulatory requirements captured in Phase B (e.g., SR 11-7 for AI, GDPR for personal data) become data governance and application constraints in Phase C. If Phase B is incomplete, Phase C architects are designing without a validated business foundation. Common consequences: Phase C Data Architecture creates data entities that don't correspond to real business entities (wasted design effort); Phase C Application Architecture selects applications for functions the business doesn't actually need; Phase D Technology Architecture is sized incorrectly because it's based on wrong application requirements. The entire downstream cost of rework from an incomplete Phase B typically exceeds the effort to complete Phase B properly.

---

**Q4. What is the role of organizational change in Phase B, and why is it often the hardest part?**

*Full Answer:* Phase B explicitly models the organizational implications of the Target Business Architecture — it is not just about processes and capabilities but about who does what, how decisions are made, and how the organization is structured. The Target Business Architecture may require: new organizational units (e.g., a Digital Experience team, a Data Governance Office); elimination or merger of existing units (e.g., merging separate online and offline retail teams into a single Unified Commerce team); new roles that don't currently exist (e.g., API Product Manager, Chief Data Officer function); elimination of roles that automation makes redundant. This is where Business Architecture is most politically sensitive, because it directly impacts people's jobs, authority, and status. Architects must document organizational change in Phase B artifacts (Org Decomposition Diagram, Actor/Role Catalogue) while recognizing that the Architecture Board approval is based on the technical architecture merit — the organizational change implementation is governed through HR and Change Management processes outside the ADM. The difficulty is that many organizations resist documenting organizational implications because they don't want to commit to org change in an architecture document. The architect must be clear that Phase B documents the target state; how the organization gets there is a separate implementation concern.

---

**Q5. How do you use an industry reference model like BIAN in a Phase B engagement?**

*Full Answer:* Using BIAN (Banking Industry Architecture Network) in Phase B involves a structured approach. First, select the relevant BIAN Service Domains: BIAN defines 300+ Service Domains for banking; the architect selects those relevant to the scope (e.g., for a retail banking digital transformation, relevant domains include Customer Offer, Customer Relationship Management, Party Authentication, Product/Service Fulfillment). Second, map the organization's existing capabilities to BIAN Service Domains — this reveals where the organization is using non-standard capability definitions and where there are gaps relative to the industry standard. Third, use BIAN Service Domains as the basis for the Target Capability Map — rather than inventing capability names, use BIAN's standardized nomenclature. This makes the architecture interpretable by industry peers, vendors, and regulators. Fourth, use the BIAN Service Domain interaction model to inform the Business Interaction Matrix and identify integration points. Fifth, reference BIAN in the Architecture Requirements Specification as the capability standard — requirements for Phase C should reference the relevant BIAN Service Domain. The key is that BIAN is a starting point, not a constraint — the architect selects, tailors, and extends it rather than blindly adopting all 300+ domains. TOGAF's Enterprise Continuum principle supports this: generic reference models are adapted to organization-specific context.

---

**Q6. How does Phase B work in an Agile delivery environment?**

*Full Answer:* In an Agile environment, Phase B Business Architecture is typically produced iteratively at two levels: a Light-Touch Phase B for the full scope (producing a high-level Capability Map and Gap Analysis quickly — perhaps in two to four weeks) and then iterative deep-dives on specific capability areas as they are prioritized for delivery in Programme Increments. The Capability Map becomes an Agile tool: in SAFe, business capabilities map to Features and Enablers; the Capability Heat Map drives PI Planning prioritization; the Gap Analysis informs the Programme Backlog. The Architecture Requirements Specification becomes the basis for Enabler Epics — each major gap (Acquire/Create disposition) becomes an Enabler Epic in the Portfolio Backlog. The key TOGAF principle that must not be compromised in Agile: the Architecture Board must approve the Phase B Business Architecture (or at least a sufficient subset of it) before major Phase C design begins. In practice, this means the Capability Map and top-priority Gap Analysis must be agreed before the relevant PI Planning session. TOGAF 10's guidance explicitly supports this iterative approach — the nine-step universal phase structure can be applied at different levels of granularity depending on scope and delivery model.

---

## 17. Five-Minute Revision Sheet

```
+======================================================================+
|           PHASE B: BUSINESS ARCHITECTURE — REVISION SHEET           |
|  Source: https://pubs.opengroup.org/togaf-standard/adm/chap07.html  |
+======================================================================+
| PURPOSE: Baseline + Target Business Architecture + Gap Analysis      |
|   FOUNDATION domain -> drives Data, Application, Technology          |
+----------------------------------------------------------------------+
| OBJECTIVES:                                                          |
|   1. Document Baseline (as-is) Business Architecture                |
|   2. Develop Target (to-be) Business Architecture                   |
|   3. Perform Gap Analysis (MANDATORY, REAP dispositions)            |
|   4. Define Business Requirements for Phase C                       |
|   5. Identify Candidate Roadmap Components                          |
|   6. Update Architecture Repository                                 |
+----------------------------------------------------------------------+
| CORE CONCEPTS:                                                       |
|   Capability = WHAT (stable, tech-independent)                      |
|   Function = grouping of activities (org-aligned)                   |
|   Process = HOW (sequence, outcome-focused)                         |
|   Value Stream = end-to-end customer value (cross-functional)       |
+----------------------------------------------------------------------+
| KEY ARTIFACTS:                                                       |
|   CATALOG: Business Capability Catalogue · Service/Function         |
|            Actor/Role Catalogue · Location Catalogue                |
|   MATRIX:  Actor/Role · Business Process/Service · Interaction      |
|   DIAGRAM: Capability Map · Value Chain · Value Stream              |
|            Org Decomposition · Business Footprint · Process Flow    |
|            Capability Heat Map (RAG overlay)                        |
+----------------------------------------------------------------------+
| INDUSTRY REFERENCE MODELS:                                           |
|   BIAN (banking) · ACORD (insurance) · TMF (telecom)               |
|   HL7/FHIR (healthcare) · APQC PCF (cross-industry)               |
+----------------------------------------------------------------------+
| GAP ANALYSIS — REAP:                                                 |
|   R = Retain (keep as-is)                                          |
|   E = Eliminate (decommission)                                      |
|   A = Acquire/Create (new capability needed)                        |
|   P = Promote (enhance/redesign existing)                           |
+----------------------------------------------------------------------+
| OUTPUTS:                                                             |
|   ADD Business section + Architecture Requirements Specification    |
|   Gap Analysis + Candidate Roadmap Components                       |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Phase B does NOT produce Roadmap (that is Phase E)             |
|   x Business Architecture includes org, roles, governance           |
|   x Gap Analysis is MANDATORY (not optional)                       |
|   x Capabilities must be technology-INDEPENDENT                    |
|   x Do NOT name applications/products in Phase B                   |
|   x Baseline documentation is MANDATORY (not skippable)            |
+======================================================================+
```

---

*Study Guide maintained for TOGAF 10 Foundation — Part 1 (OGEA-101) and Practitioner — Part 2 (OGEA-102) certification.*
*Official reference: The Open Group — https://www.opengroup.org/togaf*
*Phase B specification: https://pubs.opengroup.org/togaf-standard/adm/chap07.html*

---

## 18. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Business Architecture** | The architecture domain describing business strategy, governance, organization, and key business processes — the first domain developed in the ADM | NOT organizational design or process re-engineering as such; it *describes and structures*, it does not run the change programme |
| **Business Capability** | A particular **ability** the business possesses or can exercise — expressed as *WHAT* the business does | NOT a process (*HOW*), NOT a function (*who is organised to do it*), NOT an application |
| **Value Stream** | An end-to-end collection of value-adding activities delivering a result to a stakeholder or customer | NOT a business process — value streams are **stakeholder-outcome oriented** and cross organizational boundaries |
| **Business Process** | A defined sequence of activities with inputs and outputs producing a specific result | NOT a capability — a process is one *way of exercising* a capability |
| **Business Function** | A grouping of business behaviour based on skills, resources, and organization | NOT a value stream — functions are internal groupings, value streams cut across them |
| **Business Service** | Supports business capabilities through an explicitly defined interface, with an explicit consumer | NOT an application service — the consumer is a business actor, not a system |
| **Organization Map** | Artifact showing organizational units and their relationships to capabilities and value streams | NOT a personnel org chart — it maps **architectural** relationships |
| **Business Architecture Gap** | The difference between Baseline and Target Business Architecture, classified using the gap categories | NOT a list of problems — gaps are classified (new, retain, remove, replace) and drive the roadmap |

---

## 19. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Phase B |
|--------|--------------------------|
| **ADM** | The first architecture domain developed; its outputs constrain Phases C and D — **business drives IT, never the reverse** |
| **Architecture Content Framework** | Produces the business sections of the Architecture Definition Document and Architecture Requirements Specification, plus business catalogs/matrices/diagrams |
| **Content Metamodel** | Populates the core business entities: actor, role, business service, function, process, capability, value stream, organization unit |
| **Enterprise Continuum** | Industry reference models (BIAN, ACORD, TM Forum, ARTS) give ready-made business capability taxonomies — reuse before reinvent |
| **Architecture Repository** | Baseline business models are retrieved from the Architecture Landscape; target models written back |
| **Architecture Governance** | The Business Architecture is a formal review point; business stakeholders sign off before IS architecture begins |
| **Capability-Based Planning** | Phase B is the **natural home** of capability-based planning — capability maps and heat maps here become the increments planned in Phases E/F |

---

## 20. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Definitions and distinctions: capability vs process vs function vs value stream | Which business artifact to produce for a stated concern, and how to sequence capability work |
| **Typical stem** | "Which of the following best describes a Value Stream?" | "The COO cannot see which capabilities are weakest before investment decisions. What should the architect produce?" |
| **Correct-answer signal** | Capability = WHAT, process = HOW, value stream = end-to-end stakeholder outcome | A **capability map / heat map** anchoring investment; business agreement obtained before moving to Phase C |
| **Distractor style** | Definitions that swap capability and process | Options that jump to application or technology solutions before business agreement |

**Flag:** Foundation tests the **vocabulary**; Practitioner tests **business-before-IT sequencing**. Any Practitioner option that resolves a business problem by selecting an application or platform, while Business Architecture is still unagreed, is designed to be wrong.

---

## 21. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Capability vs Process | Capability = **WHAT** the business can do (stable); Process = **HOW** it does it (changeable) |
| Capability vs Function | Capability is **ability**; Function is **organized grouping of behaviour** |
| Value Stream vs Process | Value stream = **end-to-end value to a stakeholder**; process = **a sequence of activities** inside it |
| Business Service vs Application Service | Business service is consumed by a **business actor**; application service by a **system** |
| Organization Map vs org chart | Org map links units to **capabilities and value streams**; an org chart shows reporting lines |
| Phase B before Phase C | Business Architecture **always precedes** Information Systems Architecture |
| Where gap analysis happens | Phase B performs **business** gap analysis; Phase E only consolidates gaps |
| Capability map vs Capability Assessment | Map = structural model (**Phase B**); Assessment = readiness/gap evaluation (**Phase A**) |

---

## 22. 30-Second Memory Aid

**The four-way distinction — "WHAT / HOW / WHO / FOR WHOM":**
> **Capability** = WHAT we can do · **Process** = HOW we do it · **Function** = WHO is organised to do it · **Value Stream** = FOR WHOM the value flows

**Sequencing rule — "B before C before D. Business drives IT."**

```
+======================================================================+
| PHASE B - BUSINESS ARCHITECTURE - ONE BOX                            |
+======================================================================+
| CAPABILITY   : WHAT the business can do        (noun, stable)        |
| PROCESS      : HOW it is done                  (verb, changeable)    |
| FUNCTION     : WHO is grouped to do it         (org-shaped)          |
| VALUE STREAM : END-TO-END value to a stakeholder (crosses functions) |
+======================================================================+
| KEY ARTIFACTS: Business Capability Map / heat map                    |
|                Value Stream map                                      |
|                Organization Map                                      |
|                Business Interaction & Actor/Role matrices            |
| KEY OUTPUTS  : Business sections of the ADD                          |
|                Architecture Requirements Specification (business)    |
|                Business components of the Architecture Roadmap       |
|                BUSINESS GAP ANALYSIS                                 |
+======================================================================+
| x Capability != Process   x Value Stream != Process                  |
| x Never solve a Phase B problem with a Phase C/D answer              |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap06.html
