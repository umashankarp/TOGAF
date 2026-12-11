# 10 — Phase C: Application Architecture

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Source: https://pubs.opengroup.org/togaf-standard/adm/chap09.html
> Also: https://www.opengroup.org/togaf | https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Strategic Importance

**Application Architecture** is the SECOND sub-phase of Phase C (Information Systems Architecture). It describes the application systems needed to manage the data entities defined in the Data Architecture sub-phase, process information, and support the business capabilities identified in Phase B (Business Architecture).

**Critical Sequence Rule:** Application Architecture can ONLY proceed after Data Architecture is complete. The data entities and logical data model from Phase C-Data define WHAT data must be managed — Application Architecture then defines WHICH applications will manage that data.

**Strategic Importance:**
- Defines the portfolio of application systems the enterprise needs — both current (baseline) and future (target)
- Establishes how applications interact: integration patterns, APIs, events, messaging
- Identifies candidate packaged solutions (COTS) vs. bespoke build vs. SaaS
- Ensures applications are aligned to business capabilities (from Phase B) and data entities (from Phase C-Data)
- Prevents application sprawl, duplication, and redundant functionality
- Drives make/buy/partner decisions for the solution architecture
- Provides the application-level input to Phase D Technology Architecture (what must be hosted, integrated, and supported)

**TOGAF 10 Context:** TOGAF 10 (The Open Group, April 2022) explicitly acknowledges modern application patterns: microservices, API-first, cloud-native SaaS, event-driven architecture, and composable enterprise. These patterns are valid application architecture styles within the TOGAF framework.

---

## Official Steps of Phase C: Application Architecture (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Select Reference Models, Viewpoints, and Tools** | Choose application reference models, viewpoints and tools. |
| 2 | **Develop Baseline Application Architecture Description** | Describe the current applications and how they interact, as far as needed. |
| 3 | **Develop Target Application Architecture Description** | Describe the required application architecture. |
| 4 | **Perform Gap Analysis** | Find the gaps between Baseline and Target application architecture. |
| 5 | **Define Candidate Roadmap Components** | Turn the application gaps into candidate roadmap components. |
| 6 | **Resolve Impacts Across the Architecture Landscape** | Check effects on other architectures and the wider landscape. |
| 7 | **Conduct Formal Stakeholder Review** | Review the application architecture with stakeholders. |
| 8 | **Finalize the Application Architecture** | Complete building blocks, standards and documentation. |
| 9 | **Create/Update the Architecture Definition Document** | Record the application architecture in the Architecture Definition Document. |

The same nine-step pattern is used in Phases B, C (Data and Application) and D.

---

## 2. Where Application Architecture Fits in the ADM Flow

```
Phase A: Architecture Vision
        |
        v
Phase B: Business Architecture
  (Capabilities, processes, business functions)
        |
        v
Phase C — Part 1: Data Architecture
  (Data entities, logical model, governance)
        |
        v
Phase C — Part 2: APPLICATION Architecture    <== YOU ARE HERE
  (Application portfolio, interactions, integration)
        |
        v
Phase D: Technology Architecture
  (Infrastructure, platforms, deployment architecture)
        |
        v
Phase E → F → G → H
```

**Dependency chain:** Business capabilities (Phase B) → Data entities needed (Phase C-Data) → Applications to manage data and support capabilities (Phase C-App) → Technology to host applications (Phase D).

**Application Architecture consumes:**
- Data entities and logical data model (from Phase C-Data)
- Business capability model and process model (from Phase B)
- Stakeholder concerns about system integration, user experience, and vendor preferences

---

## 3. Core Application Architecture Concepts

| Concept | Definition | Exam Significance |
|---|---|---|
| **Application** | A software system that manages data, supports a business process, or delivers a service | Basic unit of Application Architecture |
| **Application Component** | A deployable unit of software; may be a module, microservice, or service | Used in Application Component Catalogue |
| **Application Interface** | A defined boundary through which applications exchange data | Must be explicitly modelled in Phase C-App |
| **Logical Application Component** | A technology-independent application unit defined in Phase C | NOT tied to specific products or platforms |
| **Physical Application Component** | A specific technology product instance (e.g., SAP S/4HANA, Salesforce) | Phase D concern — NOT Phase C |
| **Application Portfolio** | The full inventory of current and planned applications | Subject to REAP gap analysis |
| **Integration Pattern** | The architectural style for connecting applications (API, event, file, database) | Key design decision in Phase C-App |
| **API** | Application Programming Interface — a defined contract for application interaction | Preferred modern integration pattern |
| **SaaS** | Software as a Service — cloud-hosted application managed by vendor | Valid application type in modern architectures |
| **COTS** | Commercial Off-The-Shelf — packaged commercial software | Make/buy decision in Phase C-App |
| **Legacy Application** | An existing application that may or may not fit the target architecture | Subject to REAP: Retain / Eliminate / Acquire / Promote |
| **Application Service** | A capability exposed by an application for consumption by other applications or users | Links to business services (Phase B) |
| **Composable Architecture** | Architecture assembled from discrete, reusable application building blocks | TOGAF 10 modern pattern; Business Capability Map drives composition |
| **Event-Driven Architecture** | Applications communicate via events (asynchronous); decouples producers and consumers | Modern integration pattern; reduces tight coupling |

---

## 4. Relationship Between Application Architecture and Data Architecture

This relationship is fundamental and frequently tested:

| Aspect | Data Architecture (Phase C-Part 1) | Application Architecture (Phase C-Part 2) |
|---|---|---|
| **Defines** | WHAT data entities exist; their attributes and relationships | WHICH applications create, read, update, delete those entities |
| **Primary artifact** | Logical Data Model | Application Component Catalogue + Application Interaction Diagram |
| **Governance** | Data Trustee (Accountable); Data Steward (Responsible) | Application Owner (business); Application Manager (IT) |
| **Gap analysis** | REAP applied to data entities and data stores | REAP applied to application components |
| **Sequence** | FIRST | SECOND (cannot start until Data Architecture complete) |
| **Key matrix** | Data Entity / Business Function Matrix | Application / Data Matrix; Application / Organisation Matrix |

**Application / Data Matrix:** The key artifact that connects both sub-phases. It maps each Application Component to the Data Entities it manages (Create, Read, Update, Delete — CRUD). This matrix proves that every data entity has at least one authoritative application creating it.

---

## 5. Phase C Application Architecture — Nine-Step Activity Structure

Every domain phase follows the same nine-step universal structure:

| Step | Activity | Key Output |
|---|---|---|
| 1 | Select reference models, viewpoints, tools | Reference model selection (e.g., industry application framework) |
| 2 | Develop Baseline Application Architecture | Current-state: Application Component Catalogue; existing integration map |
| 3 | Develop Target Application Architecture | Future-state: target application portfolio; target integration architecture |
| 4 | Perform Gap Analysis (REAP) | Application Portfolio Gap Analysis |
| 5 | Define candidate roadmap components | Application migration/decommission/replacement work packages |
| 6 | Resolve impacts across the Architecture Landscape | Impacts on data architecture, technology architecture, security |
| 7 | Conduct formal stakeholder review | Business owners, IT leaders, vendors; concerns documented |
| 8 | Finalise Application Architecture | Approved Baseline and Target Application Architecture descriptions |
| 9 | Create Application Architecture document (ADD section) | ADD — Application Architecture section completed |

---

## 6. Inputs and Outputs

### 6.1 Key Inputs to Phase C Application Architecture

| Input | Source |
|---|---|
| Data Architecture Document (baseline + target) | Phase C — Data Architecture (just completed) |
| Business Architecture Document | Phase B |
| Architecture Vision | Phase A |
| Statement of Architecture Work | Phase A |
| Architecture Principles | Preliminary Phase |
| Application Portfolio inventory | Enterprise (existing systems catalogue) |
| Technology Standards | Architecture Repository |
| Vendor capability assessments | Market research; RFI responses |

### 6.2 Key Outputs from Phase C Application Architecture

| Output | Description |
|---|---|
| **Application Architecture Document (ADD section)** | Primary deliverable: baseline + target + gap analysis |
| **Application Component Catalogue** | All application components: name, function, owner, technology, REAP status |
| **Application Interface Catalogue** | All interfaces between applications: protocol, data exchanged, frequency |
| **Logical Application Diagrams** | Technology-independent application maps |
| **Application Interaction Diagrams** | How applications communicate: API calls, event flows, batch transfers |
| **Application / Data Matrix** | Maps applications to data entities (CRUD) |
| **Application / Organisation Matrix** | Maps applications to business units that use them |
| **Application / Function Matrix** | Maps applications to business functions they support |
| **Architecture Requirements Specification (updated)** | Application-related constraints and requirements added |

---

## 7. Key Artifacts

### 7.1 Catalogs

| Catalog | Contents |
|---|---|
| **Application Portfolio Catalogue** | All applications: name, description, business owner, technology, lifecycle status |
| **Application Component Catalogue** | Decomposed application units; logical components (technology-independent at Phase C) |
| **Application Interface Catalogue** | Integration points: source application, target application, protocol, data schema, frequency |

### 7.2 Matrices

| Matrix | Contents |
|---|---|
| **Application / Data Matrix** | Application vs Data Entity: CRUD operations (Create, Read, Update, Delete) |
| **Application / Organisation Matrix** | Application vs Business Unit: which units use which applications |
| **Application / Function Matrix** | Application vs Business Function: which functions are supported by which applications |
| **Application / Technology Matrix** | Application vs Technology Component: developed in Phase D but seeded in Phase C-App |

### 7.3 Diagrams

| Diagram | Purpose |
|---|---|
| **Application Communication Diagram** | How applications communicate: synchronous APIs, asynchronous events, file transfers |
| **Application and User Location Diagram** | Where applications are hosted; where users are located; network implications |
| **Application Use-Case Diagram** | How business actors interact with application components |
| **Application Migration Diagram** | Baseline applications → migration path → target application portfolio |
| **Software Engineering Diagram** | Logical decomposition of application components (for development reference) |
| **Enterprise Manageability Diagram** | How applications are monitored, managed, and maintained |

---

## 8. Integration Patterns and Architectural Styles

Integration is a core design decision in Application Architecture. The choice of integration pattern has significant implications for Technology Architecture (Phase D) and must be documented in Phase C-App.

### 8.1 Key Integration Patterns

| Pattern | Description | When to Use | Phase C Concern |
|---|---|---|---|
| **API (REST/GraphQL)** | Synchronous request-response via HTTP APIs | Real-time data access; external partner integration | Define API catalogue; document contracts |
| **Event-Driven / Messaging** | Applications publish events; consumers subscribe (Kafka, RabbitMQ) | Asynchronous processing; decoupled systems; audit trails | Define event catalogue; data entities carried in events |
| **File-Based / Batch** | Scheduled file transfers (CSV, XML, fixed-width) | Legacy integration; bulk data processing | Data lifecycle for files; archival and disposal |
| **Database Integration** | Applications share a common database schema | Legacy pattern; tightly coupled; avoid in new architecture | Data entity ownership conflict — a single entity should have ONE authoritative application |
| **Enterprise Service Bus (ESB)** | Centralised integration hub mediates all messages | Complex transformations; protocol mediation; legacy | Potential single point of failure; being replaced by event mesh |
| **Point-to-Point** | Direct integration between each pair of applications | Small number of integrations only; N*(N-1)/2 problem at scale | Exponential complexity; avoid in large portfolios |

### 8.2 Architectural Styles for Application Architecture

| Style | Description | TOGAF Applicability |
|---|---|---|
| **Monolithic** | Single deployable unit; all functions in one application | Baseline architecture for legacy; target for simple domains |
| **Service-Oriented Architecture (SOA)** | Coarse-grained services; SOAP/WSDL; ESB integration | Common in enterprise; many existing estates built on SOA |
| **Microservices** | Fine-grained, independently deployable services; API-first | Modern target architecture; aligns with composable enterprise |
| **Serverless / FaaS** | Event-triggered functions; no infrastructure management | Modern pattern; Phase D concern for infrastructure |
| **Composable Enterprise** | Architecture assembled from packaged business capabilities (PBC) | TOGAF 10 explicitly supports; Gartner-coined term |
| **SaaS-First** | Preference for SaaS applications over build | Modern enterprise default; reduces infrastructure burden |

---

## 9. Application Portfolio Gap Analysis — REAP Framework

REAP gap analysis is applied to the Application Portfolio:

| REAP Action | Meaning | Example |
|---|---|---|
| **R — Retain** | Keep in target architecture | CRM system meets requirements; no replacement needed |
| **E — Eliminate** | Remove from target architecture | Legacy billing system replaced by new platform; decommission |
| **A — Acquire/Create** | Add new application to target | No current fraud detection system; acquire or build one |
| **P — Promote** | Promote from local to enterprise standard | Departmental reporting tool → promoted to enterprise BI platform |

### 9.1 Application Portfolio REAP Example — Insurance Company Transformation

| Application | Current State | REAP Decision | Rationale |
|---|---|---|---|
| Legacy Policy Admin System | 25 years old; COBOL mainframe | **Eliminate** | Being replaced by modern cloud platform |
| Modern Claims Platform | Implemented 2021; cloud-native | **Retain** | Meets target requirements; recent investment |
| Fraud Detection Model | Spreadsheet-based | **Eliminate + Acquire** | Replace with AI-powered fraud detection SaaS |
| Customer Portal | Basic; no mobile support | **Acquire/Create** | Replace with mobile-first self-service portal |
| Actuarial Modelling Tool | Departmental tool; sophisticated | **Promote** | Promote to enterprise-wide actuarial platform |
| Document Management | 3 separate systems across divisions | **Eliminate 2, Retain 1** | Consolidate to single enterprise DMS |

---

## 10. Make / Buy / Partner / SaaS Decisions

A key output of Phase C Application Architecture is the make/buy/partner/SaaS recommendation for each application in the target portfolio.

| Option | Description | When to Choose |
|---|---|---|
| **Build (Bespoke)** | Custom-developed application | Unique competitive differentiator; no COTS solution fits |
| **Buy (COTS)** | Purchase commercial off-the-shelf software | Commodity function; standard solution exists; vendor support |
| **SaaS** | Cloud-hosted, vendor-managed application | Low customisation needed; subscription model suits; speed to value |
| **Partner** | Third-party managed service or outsourced | Non-core capability; specialist expertise required |
| **Reuse** | Use existing internal application | Application already exists and meets requirements (REAP: Retain) |
| **Extend** | Enhance existing application with new features | Application partially meets requirements; cost-effective to extend |

**TOGAF Guidance:** The Architecture Principles should guide make/buy decisions. A common principle is "buy commodity, build differentiator" — standard ERP, HR, and finance functions should be COTS or SaaS; unique customer-facing or competitive capabilities may justify bespoke development.

---

## 11. Real-World Examples

### 11.1 Retail Bank — Digital Banking Transformation

**Context:** A major UK retail bank replacing legacy banking systems with a cloud-native digital banking platform.

**Phase C Application Architecture Actions:**
- **Baseline Application Portfolio:** 47 applications including mainframe core banking, 6 channel applications (branch, ATM, internet, mobile, call centre, post), multiple data silos
- **REAP Analysis:** Eliminate 23 legacy applications (mainframe decommission), Retain 8 (modern enough to integrate), Acquire 12 new (cloud-native replacements), Promote 4 (enterprise-wide standards)
- **Target Application Architecture:** Microservices core banking platform; API Gateway for all channel integrations; Customer Portal (SaaS — Salesforce); Fraud Detection (SaaS — FICO); Payments Hub (build — proprietary competitive advantage)
- **Application / Data Matrix:** Maps Customer entity (from Phase C-Data) to: CRM (Read only), Core Banking (Create/Update), Customer Portal (Read), KYC Platform (Create/Read)
- **Integration Pattern:** API-first; all inter-application communication via REST APIs; event streaming (Apache Kafka) for real-time transaction events
- **Key Decision:** Core banking = Build (competitive differentiator); Payments = Buy (ISO 20022 standard); CRM = SaaS (commodity function)

### 11.2 NHS England — Integrated Care System

**Context:** NHS England creating a regional Integrated Care System (ICS) connecting 15 NHS trusts, 200 GP practices, and 30 social care providers.

**Phase C Application Architecture Actions:**
- **Baseline Application Portfolio:** Each Trust has separate clinical systems (EMIS, SystmOne, Lorenzo, RiO) — no interoperability
- **Target Architecture:** Regional Shared Care Record (SaaS — Graphnet CareCentric); GP Connect API for GP practice integration; NHS Login (single sign-on); Document Management (NHSX-mandated shared platform)
- **Integration Pattern:** HL7 FHIR R4 APIs connecting all clinical systems; NHS Spine as the national integration layer
- **Application / Data Matrix:** Patient entity (from Phase C-Data) → authoritative source: local Trust PAS; read access: Shared Care Record, GP Connect, social care portal
- **Make/Buy Decision:** Shared Care Record = SaaS (buy — vendor-managed); NHS Login = reuse (national platform); Clinical Decision Support = acquire (specialist AI vendor)

### 11.3 Global Insurer — Claims Automation Platform

**Context:** A global insurer automating 70% of claims processing using AI/ML.

**Phase C Application Architecture Actions:**
- **Target Application Portfolio:** Claims Ingestion API (build); Claims Triage Engine (AI/ML — acquire from specialist vendor); Policy Admin System (retain — modern platform); Fraud Detection (SaaS — FRISS); Payment Platform (buy — ISO 20022 compliant)
- **Application / Data Matrix:** Claim entity → authoritative source: Claims Ingestion API; processed by: Claims Triage Engine; validated by: Fraud Detection; settled by: Payment Platform
- **Integration Pattern:** Event-driven; claim submitted event → triage event → fraud check event → settlement event (Apache Kafka)
- **REAP:** Eliminate legacy claims forms processing application; Acquire AI triage; Retain modern policy system; Promote document management to enterprise standard

### 11.4 UK Government — HMRC Digital Services Platform

**Context:** HMRC (UK tax authority) building digital self-service for 30 million taxpayers.

**Phase C Application Architecture Actions:**
- **Baseline:** Separate applications for each tax type (PAYE, Corporation Tax, VAT, Self Assessment) — 12 separate taxpayer portals
- **Target Architecture:** GOV.UK-compliant unified taxpayer portal (Government Digital Service framework); GOV.UK Verify / One Login (SSO reuse); Individual tax calculation services (build — proprietary government tax logic); Payment gateway (buy — commercial provider)
- **Application / Data Matrix:** Taxpayer entity (from Phase C-Data) → created by: HMRC Identity; read by all tax applications; updated by each tax type application; financial records retained 6 years (HMRC legal requirement)
- **Make/Buy:** Tax calculation = build (complex government rules; no COTS fits); Payment gateway = buy (commodity); Identity = reuse (GOV.UK One Login)

---

## 12. Application Architecture and Cloud Strategy

Modern Phase C Application Architecture must explicitly address cloud strategy:

### 12.1 Cloud Deployment Models

| Deployment Model | Description | Phase C Consideration |
|---|---|---|
| **Public Cloud (SaaS)** | Application hosted and managed by cloud vendor | Application type in catalogue; vendor lock-in risk |
| **Public Cloud (PaaS/IaaS)** | Enterprise application deployed on cloud infrastructure | Logical application defined in Phase C; physical deployment in Phase D |
| **Private Cloud** | Enterprise-managed cloud infrastructure | Application portfolio same; infrastructure in Phase D |
| **Hybrid Cloud** | Combination of public and private; data sovereignty drives placement | Data sovereignty constraints from Phase C-Data drive hybrid decisions |
| **Multi-Cloud** | Multiple cloud providers; avoid single vendor lock-in | Phase C defines which applications go where; Phase D designs connectivity |

### 12.2 Cloud-Native Application Patterns

| Pattern | Description | Phase C-App Relevance |
|---|---|---|
| **Containerisation** | Applications packaged as containers (Docker) | Logical application component; physical deployment = Phase D |
| **Serverless** | Function-as-a-Service; event-triggered | Application component type; infrastructure-free deployment |
| **Managed Services** | Cloud-vendor managed middleware (databases, queues, AI) | Application dependency; reduces technology architecture complexity |
| **API Gateway** | Centralised API management; rate limiting; authentication | Integration architecture component in Phase C-App |
| **Service Mesh** | Infrastructure layer for microservice communication (Istio) | Application interaction; physical implementation = Phase D |

---

## 13. Composable Enterprise and TOGAF 10

TOGAF 10 explicitly embraces the **Composable Enterprise** concept:

**Definition:** A composable enterprise assembles business capabilities from discrete, reusable packaged business capabilities (PBCs) rather than building monolithic applications.

**How it maps to Application Architecture:**
- **Business Capability Map** (Phase B) drives the composition: one or more PBCs per business capability
- **Application Component Catalogue** lists PBCs as logical application components
- **Integration Architecture:** PBCs interact via APIs and events; composable by design
- **REAP:** Existing monoliths may be Eliminated and replaced by composed PBCs; PBCs that are broadly useful may be Promoted to enterprise-level Building Blocks

**Examples of PBCs:**
- Customer Identity and Access Management (CIAM)
- Product Information Management (PIM)
- Order Management System (OMS)
- Digital Payment Processing
- Content Management System (CMS)

---

## 14. Common Mistakes and Examiner Traps

| Mistake | Why It Is Wrong | Correct Answer |
|---|---|---|
| Starting Application Architecture before Data Architecture | Violates mandatory Phase C sequence | Data Architecture FIRST; Application Architecture SECOND |
| Defining physical application components in Phase C | Physical components are Phase D | Phase C defines LOGICAL application components |
| Choosing a specific technology product in Phase C | Technology-specific decisions belong to Phase D | Phase C: "cloud-based CRM system"; Phase D: "Salesforce Sales Cloud" |
| Not producing the Application / Data Matrix | This matrix is a mandatory Phase C-App artifact | Map every application to the data entities it manages (CRUD) |
| Assuming "application" means only custom software | Applications include COTS, SaaS, shared services | Application Component Catalogue includes all types |
| Ignoring integration as an architectural concern | Integration is a first-class Phase C-App concern | Application Interface Catalogue and interaction diagrams are mandatory |
| Treating make/buy as a Phase E decision | Sourcing strategy is defined in Phase C-App | Phase E implements; Phase C defines requirements including make/buy preference |
| Overlooking decommission plans | Eliminating applications requires a transition plan | Migration diagrams must show decommission sequence and data migration |

---

## 15. Frequently Confused Concepts

| Pair | Concept A | Concept B |
|---|---|---|
| **Application vs Technology Component** | Application = a software system delivering business functionality (Phase C) | Technology Component = infrastructure supporting applications (Phase D) |
| **Logical vs Physical Application Component** | Logical = technology-independent; defined in Phase C | Physical = specific product instance (e.g., SAP); defined in Phase D |
| **Application Portfolio vs Application Architecture** | Portfolio = the inventory of applications | Architecture = the structure, interactions, and governance of those applications |
| **Integration vs Interface** | Integration = the overall approach to connecting applications | Interface = a specific boundary between two applications |
| **COTS vs SaaS** | COTS = purchased software; installed on enterprise infrastructure | SaaS = cloud-hosted; vendor manages infrastructure and upgrades |
| **Application Owner vs Application Manager** | Application Owner = business accountability; accepts business risk | Application Manager = IT responsibility; manages technical operation |

---

## 16. Foundation Exam Questions (10 Questions)

**Q1.** In TOGAF, which sub-phase of Phase C must be completed SECOND?
- A) Data Architecture
- B) Technology Architecture
- C) Application Architecture
- D) Business Architecture

**Answer: C** — Application Architecture is the second sub-phase of Phase C, always preceded by Data Architecture. Technology Architecture is Phase D, not Phase C.

---

**Q2.** What artifact in Phase C Application Architecture maps applications to the data entities they manage?
- A) Application Component Catalogue
- B) Application / Data Matrix
- C) Data Ownership Matrix
- D) Application Interface Catalogue

**Answer: B** — The Application / Data Matrix maps each application to the data entities it Creates, Reads, Updates, or Deletes (CRUD). This is the critical artifact that connects Phase C-Data and Phase C-App.

---

**Q3.** A Phase C Application Architecture defines a "cloud-based customer relationship management system" without specifying a vendor. Which type of application component is this?
- A) Physical Application Component
- B) Technology Component
- C) Logical Application Component
- D) Solution Building Block

**Answer: C** — A Logical Application Component is technology-independent — it defines what is needed functionally without specifying the product. Physical Application Components (e.g., "Salesforce Sales Cloud") are Phase D.

---

**Q4.** An organisation wants to replace its 15-year-old payroll application with a modern cloud solution. Which REAP decision applies to the legacy payroll application?
- A) Retain
- B) Promote
- C) Eliminate
- D) Acquire

**Answer: C** — The legacy application is removed from the target architecture (Eliminate). A new application is acquired or selected (Acquire). These are two separate REAP decisions applied to two different items.

---

**Q5.** Which artifact documents ALL integration points between applications, including the protocol used and the data exchanged?
- A) Application Communication Diagram
- B) Application / Data Matrix
- C) Application Interface Catalogue
- D) Application Portfolio Catalogue

**Answer: C** — The Application Interface Catalogue documents all integration points: source application, target application, protocol (REST API, event, file), data exchanged, and frequency.

---

**Q6.** A business principle states "buy commodity, build differentiator." In Phase C Application Architecture, this principle most directly influences which decision?
- A) Data classification framework
- B) Application lifecycle management
- C) Make / buy / SaaS sourcing strategy
- D) Application / Organisation Matrix

**Answer: C** — The "buy commodity, build differentiator" principle directly drives the make/buy/SaaS sourcing decision for each application in the target portfolio.

---

**Q7.** Which integration pattern is most appropriate for connecting a modern microservices application portfolio where applications must react to events in real time without tight coupling?
- A) Point-to-point integration
- B) Database integration
- C) File-based batch integration
- D) Event-driven architecture

**Answer: D** — Event-driven architecture (using message brokers like Apache Kafka) is the preferred pattern for decoupled, real-time microservices integration. Point-to-point and database integration create tight coupling. File-based batch is asynchronous but not real-time.

---

**Q8.** In TOGAF, what distinguishes an Application Component from a Technology Component?
- A) Application Components are open source; Technology Components are proprietary
- B) Application Components deliver business functionality; Technology Components provide infrastructure support
- C) Application Components are defined in Phase D; Technology Components in Phase C
- D) Application Components are always SaaS; Technology Components are always on-premise

**Answer: B** — Application Components deliver business functionality (they are Phase C). Technology Components provide the infrastructure (hosting, networking, middleware) that supports application components (they are Phase D).

---

**Q9.** The Application / Organisation Matrix maps:
- A) Applications to the data entities they manage
- B) Applications to business functions they support
- C) Applications to the business units that use them
- D) Applications to the technology platforms that host them

**Answer: C** — The Application / Organisation Matrix maps applications to business units (organisations). The Application / Function Matrix maps to functions. The Application / Data Matrix maps to data entities.

---

**Q10.** A department has built an advanced analytics platform that is now being recognised as having enterprise-wide value. Which REAP decision applies?
- A) Retain
- B) Eliminate
- C) Acquire
- D) Promote

**Answer: D** — Promote is used when an application that was built at a local or segment level has enterprise-wide utility and should be elevated to an enterprise-level Building Block or standard. This is the exact scenario described.

---

## 17. Practitioner Scenario Questions

### Scenario 1: Global Retailer — E-Commerce Platform Transformation

**Background:** A global retailer operating in 40 countries is transforming its e-commerce platform. Currently, each of the three regional divisions (EMEA, Americas, APAC) has its own separate e-commerce platform, CRM, loyalty programme, and inventory management system — 12 applications in total, most of which are 8–12 years old. The Architecture Board has approved a new target state: a single global e-commerce platform with regional configuration capability.

**Question 1:** The Head of Digital argues that the first step should be to select the e-commerce platform vendor (Salesforce Commerce Cloud vs. SAP Commerce vs. VTEX) so that the architecture can be built around the chosen platform's capabilities. The EA team insists that Phase C Application Architecture should be vendor-agnostic at this stage. Who is correct, and what is the architectural basis for this position?

**Model Answer:** The EA team is correct, based on TOGAF's fundamental distinction between **Logical Application Components** (Phase C) and **Physical Application Components** (Phase D).

**The correct Phase C-App approach:**
1. Define the **Logical Application Components** the enterprise needs: e-commerce storefront, product catalogue management, shopping cart and checkout, order management, customer identity, loyalty engine, inventory management, pricing engine, content management
2. Define how these components interact in the **Application Communication Diagram**: API-first integration; product catalogue → storefront; order management → inventory; checkout → payment gateway
3. Define the **Application / Data Matrix**: which data entities each logical component manages (Product entity → Product Catalogue; Customer entity → Customer Identity + CRM; Order entity → Order Management)
4. Define **make/buy/SaaS preferences** for each logical component based on Architecture Principles: e-commerce storefront = buy/SaaS (commodity); loyalty engine = build or specialist SaaS (competitive differentiator in loyalty design)
5. THEN in Phase D (Technology Architecture), evaluate Salesforce Commerce Cloud vs SAP Commerce vs VTEX against the Phase C-App requirements

**Why vendor-first is wrong:** Vendor capabilities would constrain the logical architecture. The enterprise might end up with a data model shaped by Salesforce's objects rather than its own business requirements — this is "technology-led" architecture. Regulatory requirements (GDPR data minimisation in EU; PDPA in Thailand; CCPA in California) must be defined in Phase C before vendor selection, so they can be used as vendor evaluation criteria.

**Question 2:** The Gap Analysis reveals that the retailer has three separate loyalty programmes (one per region) with incompatible customer loyalty point schemes and data models. How should this be handled in Phase C Application Architecture?

**Model Answer:** This gap has both a **Data Architecture dimension** (the loyalty data entities are incompatible — should have been resolved in Phase C-Data) and an **Application Architecture dimension** (three separate loyalty applications — resolved in Phase C-App).

**Phase C-App treatment:**
1. **REAP for loyalty applications:** Eliminate 2 regional loyalty applications (as standalone systems); Retain the most modern one as the foundation; Acquire/Create the new enterprise loyalty platform
2. **Application / Data Matrix:** Define the authoritative application for Loyalty Point entity (single global loyalty engine)
3. **Migration requirement:** Three customer loyalty databases must be consolidated — this generates a data migration work package in the candidate roadmap (Phase E/F concern, but identified in Phase C)
4. **Application Interaction Diagram:** Show the new global loyalty engine integrating with all three regional e-commerce storefronts via API; regional storefronts award/redeem points via the central loyalty API
5. **Stakeholder concern:** Regional marketing teams' concern about losing local loyalty scheme flexibility → addressed by designing the loyalty engine with regional configuration capability (not three separate instances)

---

### Scenario 2: UK Government — Benefits Transformation Programme

**Background:** The Department for Work and Pensions (DWP) is transforming its benefits administration. Currently, 14 separate benefit types each have their own legacy application (Universal Credit, ESA, PIP, Housing Benefit, etc.). The target is a unified benefits administration platform with a single claimant view. The budget is £2.3 billion over 7 years.

**Question 1:** The programme director wants to consolidate all 14 legacy applications into a single monolithic "super-application" to avoid integration complexity. The EA team recommends a microservices architecture instead. How should Phase C Application Architecture evaluate these two approaches?

**Model Answer:** Phase C Application Architecture evaluates architectural styles against Architecture Principles, stakeholder requirements, and constraints — not just technical preference.

**Monolithic evaluation:**
- **Advantage:** Simpler initial development; no inter-service integration complexity
- **Disadvantage:** At DWP scale (millions of claimants, 14 benefit types, complex rules), a single monolith becomes unmaintainable; changes to one benefit type risk breaking others; deployment of changes requires full system redeployment; testing burden scales exponentially
- **TOGAF concern:** A single monolith creates a single point of failure for critical government services; resilience requirement from stakeholders (Government Digital Service standards) argues against this

**Microservices evaluation:**
- **Advantage:** Each benefit type as an independent service; changes to ESA do not affect PIP; independent deployability; resilience by isolation; team autonomy (Conway's Law alignment)
- **Disadvantage:** Distributed system complexity; inter-service communication must be designed; data consistency across services is harder
- **TOGAF mitigation:** Application Interaction Diagrams must explicitly document all service interactions; event-driven architecture (events for claim state changes) reduces synchronous coupling; Claimant entity (from Phase C-Data) is mastered in a dedicated Identity service consumed by all benefit services

**Phase C-App Recommendation:** Microservices, with a Domain-Driven Design decomposition aligned to the 14 benefit types as bounded contexts. Each benefit type = one application component in the Application Component Catalogue. A Shared Claimant Identity Service provides the single claimant view (master data for Claimant entity).

**Question 2:** The Government Digital Service (GDS) mandates that all citizen-facing services must use GOV.UK One Login for identity and authentication. How does this constraint affect the Phase C Application Architecture?

**Model Answer:** GOV.UK One Login is an **existing shared service** (a government-level Building Block) that must be incorporated as a Reuse (retained) application component in the target Application Architecture.

**Phase C-App treatment:**
1. **Application Component Catalogue:** Add "GOV.UK One Login" as a Retained application component; type = Shared Government Service; owner = Cabinet Office
2. **Application / Data Matrix:** Claimant Identity entity is mastered in GOV.UK One Login; all 14 benefit applications Read identity data from One Login; they do NOT Create or Update the Claimant Identity entity (that is the GOV.UK One Login domain)
3. **Application Interface Catalogue:** Document the GOV.UK One Login API integration for each benefit application; protocol = OpenID Connect / OAuth 2.0; data exchanged = verified identity attributes
4. **Application Interaction Diagram:** Show all 14 benefit services integrating with GOV.UK One Login at the authentication boundary
5. **REAP for legacy identity management:** Any existing legacy DWP identity management applications → Eliminate (replaced by GOV.UK One Login)
6. **Architectural constraint:** This constraint is non-negotiable (GDS mandate) — it is documented in the Architecture Requirements Specification and constrains all future benefit application design

---

## 18. Five-Minute Revision Sheet

```
+========================================================================+
|    PHASE C: APPLICATION ARCHITECTURE — COMPLETE REVISION SHEET         |
|   Source: https://pubs.opengroup.org/togaf-standard/adm/chap09.html   |
+========================================================================+
| PHASE SEQUENCE (NON-NEGOTIABLE):                                       |
|  Data Architecture FIRST → Application Architecture SECOND            |
|                                                                        |
| LOGICAL vs PHYSICAL:                                                   |
|  Logical Application Component = technology-independent (Phase C)      |
|  Physical Application Component = specific product (Phase D)           |
|                                                                        |
| KEY ARTIFACTS:                                                         |
|  Application Component Catalogue | Application Interface Catalogue      |
|  Application / Data Matrix (CRUD) | Application / Organisation Matrix  |
|  Application Communication Diagram | Application Migration Diagram      |
|                                                                        |
| REAP FOR APPLICATION PORTFOLIO:                                        |
|  R = Retain | E = Eliminate | A = Acquire/Create | P = Promote          |
|                                                                        |
| MAKE / BUY / SAAS DECISION:                                            |
|  Build = unique competitive differentiator                             |
|  Buy (COTS) = commodity function; standard solution exists             |
|  SaaS = cloud-hosted; low customisation; subscription model            |
|  Reuse = existing internal application meets requirements              |
|                                                                        |
| INTEGRATION PATTERNS (choose based on coupling requirement):           |
|  API (REST) = synchronous; real-time; external integration             |
|  Event-Driven = asynchronous; decoupled; high volume                   |
|  File/Batch = legacy; bulk data; scheduled processing                  |
|  ESB = complex transformation; legacy mediation                        |
|                                                                        |
| NINE-STEP STRUCTURE (same as all domain phases):                       |
|  1.Select refs → 2.Baseline → 3.Target → 4.REAP gap → 5.Roadmap →    |
|  6.Impacts → 7.Review → 8.Finalise → 9.ADD section                    |
+========================================================================+
```

---

*Source: The Open Group TOGAF Standard, 10th Edition — https://www.opengroup.org/togaf*
*Phase C Application Architecture: https://pubs.opengroup.org/togaf-standard/adm/chap09.html*
*Composable Enterprise: https://www.opengroup.org/togaf/togaf10-docs/togaf-10-getting-started-guide*

---

## 19. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Application Architecture** | The part of Phase C describing the major applications needed to process data and support the business — as **logical groups of capability**, not products | NOT a list of installed software — TOGAF asks for logical application components, and stresses they are **stable** while products change |
| **Application Component** | An encapsulation of application functionality aligned to implementation structure | NOT a product name — "CRM system" is a component; "Salesforce" is a product realising it |
| **Application Service** | Automated behaviour exposed through a defined interface, consumed by other components or business services | NOT a business service — the consumer differs (system vs business actor) |
| **Application Portfolio Catalog** | The inventory of application components in scope | NOT a matrix — it lists one entity type only |
| **Application/Organization Matrix** | Maps applications to the organizational units that use them | NOT the Application/Data matrix (that maps applications to data entities) |
| **Application Interaction Matrix** | Shows application-to-application dependencies and interfaces | NOT an integration design — it documents *that* they interact, not the protocol |
| **Application Communication Diagram** | Shows the flows between applications, and the data carried | NOT a network diagram — that is Phase D |
| **Application Migration/Rationalisation** | Deciding which applications are retained, replaced, retired, or consolidated | NOT vendor selection — product choice belongs in Phase E as SBB selection |

---

## 20. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Application Architecture |
|--------|------------------------------------------|
| **ADM** | Second half of Phase C; sits between Data Architecture and Phase D technology, constrained throughout by Phase B |
| **Architecture Content Framework** | Produces the application sections of the ADD and Architecture Requirements Specification, plus application catalogs/matrices/diagrams |
| **Content Metamodel** | Populates application components and their links to business services (which application supports which capability) and data entities |
| **Enterprise Continuum** | Application patterns and industry application reference models are evaluated before designing bespoke components |
| **Architecture Repository** | Baseline application landscape retrieved from the Architecture Landscape; approved application standards held in the SIB |
| **Architecture Governance** | Application rationalisation decisions carry high political cost — they are governance decisions, recorded in the Governance Log |
| **Capability-Based Planning** | Applications are mapped to the capabilities they enable, so investment can be argued in business terms rather than IT terms |

---

## 21. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Definitions of components, services, and the standard application artifacts | Which artifact exposes redundancy or dependency, and how to sequence rationalisation |
| **Typical stem** | "Which artifact shows application-to-application dependencies?" | "After a merger there are four overlapping CRM systems. What should the architect do first?" |
| **Correct-answer signal** | Logical components, technology-neutral; matrices map two entity types | Produce the **portfolio catalog and capability mapping** to expose overlap **before** choosing which system survives |
| **Distractor style** | Naming products as application components | Options that pick a winning product immediately, or that consolidate without business capability analysis |

**Flag:** Foundation accepts "application component = logical grouping". Practitioner punishes premature product choice: in a rationalisation scenario, the highest-scoring answer analyses **capability overlap first**, and selects a surviving product later (Phase E territory).

---

## 22. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Application component vs product | Component = **logical and stable**; product = **specific and replaceable** |
| Application service vs business service | Application service serves **systems**; business service serves **business actors** |
| Application/Data matrix vs Application Interaction matrix | Data matrix maps apps to **data**; Interaction matrix maps apps to **apps** |
| Communication diagram vs network diagram | Application communication = **Phase C**; network/infrastructure = **Phase D** |
| Phase C vs Phase E for product choice | Phase C defines **ABBs**; Phase E selects **SBBs** (products) |
| Portfolio catalog vs interaction matrix | Catalog = **what we have**; matrix = **how they connect** |
| Rationalisation vs migration planning | Rationalisation decision = **Phase C**; sequencing and resourcing = **Phase F** |
| Application Architecture as inventory | It is **architecture**, not an asset register — it must map to business capability |

---

## 23. 30-Second Memory Aid

**Component vs product — "Components persist, products get replaced."**

**Artifact selection — "One thing = Catalog. Two things = Matrix. Movement = Diagram."**

```
+======================================================================+
| PHASE C - APPLICATION ARCHITECTURE - ONE BOX                         |
+======================================================================+
| LOGICAL COMPONENT : "Customer Relationship Management"  (stable)     |
| PHYSICAL PRODUCT  : "Salesforce"                        (Phase E)    |
+======================================================================+
| KEY ARTIFACTS:                                                       |
|   Application Portfolio Catalog     -> what applications exist       |
|   Application/Organization Matrix   -> who uses them                 |
|   Application/Data Matrix (CRUD)    -> what data they touch          |
|   Application Interaction Matrix    -> how they depend on each other |
|   Application Communication Diagram -> what flows between them       |
| OUTPUTS: application sections of ADD + Requirements Spec + Roadmap   |
|          APPLICATION GAP ANALYSIS                                    |
+======================================================================+
| x Components are NOT product names                                   |
| x Product selection happens in PHASE E, not Phase C                  |
| x Rationalise on CAPABILITY overlap, not on preference               |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap07.html
