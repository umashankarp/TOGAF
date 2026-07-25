# 20 — Building Blocks (ABBs and SBBs)

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Official Source:** https://pubs.opengroup.org/togaf-standard/arch-content/chap31.html
> **Supporting Reference:** https://pubs.opengroup.org/togaf-standard/arch-content/chap30.html · https://www.opengroup.org/togaf

---

## 1. Definition and Purpose of Building Blocks

**Building Blocks** are the modular, reusable components from which architectures are assembled. TOGAF defines a Building Block as:

> **"A package of functionality defined to meet a business need. A building block may interoperate with other, inter-dependent building blocks."**

Building Blocks are the primary unit of architecture design and reuse in TOGAF. They represent capabilities — not technologies, not products, not organisational units — but discrete, nameable, reusable chunks of functional capability that together compose an enterprise architecture.

**Why Building Blocks matter:**
- Enable **reuse** — once defined, a building block can be used across multiple architectures and projects
- Enable **substitutability** — one implementation of a building block can be swapped for another without affecting the overall architecture
- Enable **modular architecture** — complex systems built from well-defined, interoperable components
- Provide the **bridge between architecture and implementation** — the most critical transition point in the ADM
- Support **governance** — building blocks are versioned, owned, and managed through lifecycle

```
BUILDING BLOCKS AS THE ARCHITECTURE CURRENCY
=============================================

  Business Need / Capability Gap
             │
             ▼
  ┌─────────────────────────────┐
  │  Architecture Building Block│  ← WHAT is needed (abstract)
  │  "Authentication Service"   │
  └─────────────────────────────┘
             │
             ▼
  ┌─────────────────────────────┐
  │  Solution Building Block    │  ← HOW it is delivered (concrete)
  │  "Microsoft Azure AD B2C"   │
  └─────────────────────────────┘
             │
             ▼
  Deployable, governed, reusable solution component
```

---

## 2. The Two Types of Building Blocks — Full Specification

TOGAF defines exactly two types of building blocks, operating at different levels of abstraction:

### 2.1 Architecture Building Block (ABB)

An **Architecture Building Block (ABB)** is:
- A **specification** of what a component must do
- **Technology-agnostic** — no mention of products, vendors, or specific technologies
- Expressed in terms of **capability, function, or service**
- Created during **Phases A through D** of the ADM
- Stored in the **Architecture Repository**
- Referenced in **Architecture Deliverables** (TOGAF catalogue/diagram/matrix artefacts)

**ABB characteristics:**
- Defines WHAT capability is needed, not HOW to deliver it
- Has defined interfaces (what it consumes and what it produces)
- Can be referenced across multiple architectures
- Is owned by the Architecture Function, not IT delivery

**Example ABBs:**
- "Authentication and Authorisation Service"
- "Event Streaming Platform"
- "Customer Data Repository"
- "API Gateway"
- "Batch Processing Engine"

### 2.2 Solution Building Block (SBB)

A **Solution Building Block (SBB)** is:
- A **concrete, physical implementation** that realises one or more ABBs
- **Technology-specific** — names actual products, systems, services, or software
- Can be an existing system, a COTS product, a cloud service, or custom-built software
- Selected or designed during **Phase E (Opportunities and Solutions)** of the ADM
- Governs actual deployment decisions

**SBB characteristics:**
- Defines HOW the capability is delivered
- References a specific product, version, or system
- Has a defined cost, vendor, and procurement route
- Is owned jointly by Architecture and IT Delivery

**Example SBBs (realising the ABBs above):**
- ABB "Authentication Service" → SBB "Microsoft Azure AD B2C v2.1"
- ABB "Event Streaming Platform" → SBB "Apache Kafka 3.4 on Kubernetes"
- ABB "Customer Data Repository" → SBB "Salesforce CRM Enterprise"
- ABB "API Gateway" → SBB "AWS API Gateway"
- ABB "Batch Processing Engine" → SBB "Apache Spark 3.3 on EMR"

### 2.3 The Critical Distinction

```
ABB vs SBB — THE FUNDAMENTAL DISTINCTION
==========================================

  DIMENSION          ABB                      SBB
  ─────────────────  ───────────────────────  ─────────────────────────────
  Abstraction        Abstract / Logical        Concrete / Physical
  Focus              WHAT is needed            HOW it is delivered
  Technology         Technology-agnostic        Technology-specific (named product)
  Created in         Phases A–D                Phase E (selected/designed)
  Owner              Architecture Function      Architecture + IT Delivery
  Language           Capability terms           Product/vendor terms
  Stored in          Architecture Repository    Solution Architecture documents
  Changes when       Business needs change       Technology changes / better product available
  Example            "Message Broker"           "RabbitMQ 3.11 on Azure AKS"
  Lifespan           Years to decades           Technology generation (3–5 years typically)
```

---

## 3. The Relationship Between ABBs and SBBs

The relationship between ABBs and SBBs is **many-to-many** (cardinality), not one-to-one:

```
ABB:SBB MANY-TO-MANY CARDINALITY
===================================

  One ABB realised by multiple SBBs (across contexts):
  ───────────────────────────────────────────────────
  ABB: "Relational Database"
       ├── SBB: Oracle Database 21c (production financial systems)
       ├── SBB: PostgreSQL 15 (cloud-native microservices)
       └── SBB: Azure SQL Managed Instance (Azure-hosted workloads)

  One SBB realising multiple ABBs:
  ─────────────────────────────────
  SBB: "AWS RDS"
       ├── Realises ABB: "Relational Database"
       ├── Realises ABB: "High Availability Data Store"
       └── Realises ABB: "Managed Database Service"

  ┌─────────────┐    realises    ┌─────────────┐
  │    ABB 1    │◄───────────────│    SBB A    │
  └─────────────┘                └─────────────┘
         ▲                              │
         │                              │ also realises
  ┌─────────────┐    realises    ┌──────▼──────┐
  │    ABB 2    │◄───────────────│    SBB B    │
  └─────────────┘                └─────────────┘
         ▲
         │
  ┌─────────────┐
  │    SBB C    │ (also realises ABB 2)
  └─────────────┘
```

**Why this matters for the exam and real architecture:**
- An organisation may use different SBBs in different contexts (cloud vs on-premises, different geographic regions) to realise the same ABB
- A single enterprise product (SBB) often satisfies multiple capability requirements (ABBs)
- This flexibility is precisely why ABBs are defined separately from SBBs

---

## 4. Building Block Characteristics — The Seven Properties

TOGAF specifies that any well-formed building block exhibits the following seven characteristics:

```
7 BUILDING BLOCK CHARACTERISTICS
==================================

  1. SELF-CONTAINED
     ───────────────
     Provides a complete unit of functionality
     No hidden dependencies; all interfaces published
     Can be reasoned about independently

  2. PUBLISHED INTERFACES
     ─────────────────────
     Consumes and produces via defined, documented interfaces
     Hides internal implementation details
     Enables substitution without architectural impact

  3. VERSIONED
     ──────────
     Has a unique version identifier
     Changes managed through version control
     Enables backward compatibility analysis

  4. COMPOSABLE
     ───────────
     Can be combined with other building blocks
     Follows published integration standards
     Enables complex capabilities from simple components

  5. SATISFIES A BUSINESS NEED
     ──────────────────────────
     Exists to address a specific, named business capability
     Not a technology artefact; has a business justification
     Traceable to business requirements

  6. INTERCHANGEABLE
     ─────────────────
     Can be substituted by another building block
     Without affecting overall architecture integrity
     Provided the interface contract is preserved

  7. INTER-OPERABLE
     ────────────────
     Works with other building blocks
     Follows agreed integration standards
     Part of a coherent, composable architecture
```

---

## 5. Building Block Granularity and Levels

Building blocks exist at multiple levels of granularity. A building block at one level may be composed of building blocks at a finer level:

```
BUILDING BLOCK GRANULARITY HIERARCHY
======================================

  Enterprise Architecture Level
  ┌────────────────────────────────────────────────────────────┐
  │  "Customer Engagement Platform"  (coarse-grained ABB)      │
  │  Composed of:                                               │
  │  ┌─────────────────┐ ┌──────────────┐ ┌─────────────────┐ │
  │  │ CRM System (ABB)│ │ Web Channel  │ │ Analytics       │ │
  │  │                 │ │ (ABB)        │ │ Platform (ABB)  │ │
  │  └────────┬────────┘ └──────┬───────┘ └────────┬────────┘ │
  └───────────┼─────────────────┼──────────────────┼──────────┘
              │                 │                  │
  Solution Architecture Level
              ▼                 ▼                  ▼
  ┌──────────────────┐ ┌──────────────┐ ┌──────────────────────┐
  │ Salesforce CRM   │ │ React.js     │ │ Snowflake + Tableau  │
  │ Enterprise (SBB) │ │ App (SBB)    │ │ (SBB)                │
  └──────────────────┘ └──────────────┘ └──────────────────────┘

  PRINCIPLE: Coarse-grained BBs composed of fine-grained BBs.
  No prescribed number of levels — determined by architecture need.
```

**Granularity decisions:**
- Too coarse → building blocks are not reusable (whole platform as single BB)
- Too fine → excessive complexity, governance overhead
- Right-sized → each building block represents one nameable, reusable capability

---

## 6. Building Blocks and the Architecture Content Framework

Building Blocks are defined within the **Architecture Content Framework (ACF)**, which organises architecture outputs into three categories:

```
BUILDING BLOCKS IN THE ARCHITECTURE CONTENT FRAMEWORK
=======================================================

  Architecture Content Framework
  │
  ├── DELIVERABLES (formal work products — contractually required)
  │   ├── Architecture Definition Document → specifies ABBs per domain
  │   ├── Architecture Requirements Specification → requirements driving ABBs
  │   └── Solution Architecture Document → specifies SBBs selected
  │
  ├── ARTEFACTS (granular content within deliverables)
  │   ├── Catalogues → list of all ABBs and SBBs
  │   │   └── Application Portfolio Catalogue (lists system SBBs)
  │   ├── Diagrams → visual representation of BB relationships
  │   │   └── Application Communication Diagram (shows SBB interactions)
  │   └── Matrices → mapping relationships
  │       └── Application/Data Matrix (ABB:SBB mapping)
  │
  └── BUILDING BLOCKS (the reusable components themselves)
      ├── Architecture Building Blocks (ABBs) — logical, abstract
      └── Solution Building Blocks (SBBs) — physical, concrete

  RELATIONSHIP: Artefacts DESCRIBE building blocks.
  Building blocks ARE the architecture content.
  Deliverables CONTAIN artefacts that describe building blocks.
```

---

## 7. Building Blocks in the ADM — Phase-by-Phase Interaction

Building Blocks are created, used, and governed throughout the entire ADM cycle:

| ADM Phase | Building Block Activity | Output |
|-----------|------------------------|--------|
| **Preliminary** | Identify existing BBs in Architecture Repository; establish BB governance | BB governance policy |
| **Phase A: Vision** | Identify high-level capability ABBs from Architecture Vision | Initial ABB list |
| **Phase B: Business** | Define Business ABBs (processes, functions, roles) | Business ABB catalogue |
| **Phase C: Data** | Define Data ABBs (data entities, data services) | Data ABB catalogue |
| **Phase C: Application** | Define Application ABBs (application services, functions) | Application ABB catalogue |
| **Phase D: Technology** | Define Technology ABBs (infrastructure services, platforms) | Technology ABB catalogue |
| **Phase E: Opportunities** | Map ABBs to SBBs; identify gaps; select/design SBBs | ABB→SBB mapping; Solution Architecture |
| **Phase F: Migration** | Sequence SBB deployment; define BB migration packages | Implementation and Migration Plan |
| **Phase G: Governance** | Verify SBBs deployed match architecture; govern BB changes | Compliance assessments |
| **Phase H: Change** | Assess impact of change on existing BBs | Change impact assessment |

```
PHASE E — THE CRITICAL ABB→SBB TRANSITION
===========================================

  Phases A–D Output:          Phase E Decision:          Phases F–H Output:
  ────────────────────        ─────────────────────      ────────────────────
  ABBs defined:               For each ABB:              SBBs selected:
  "Authentication Service"    ┌──────────────────┐       "Azure AD B2C"
  "Data Warehouse"       →    │ Reuse existing?  │  →    "Snowflake"
  "API Gateway"               │ Buy COTS product?│       "AWS API Gateway"
  "Messaging Platform"        │ Build custom?    │       "Apache Kafka"
                              └──────────────────┘
                                      │
                              Architecture Decision:
                              Documented in Solution
                              Architecture Document
```

---

## 8. The Architecture Repository and Building Block Storage

All Building Blocks are stored in and retrieved from the **Architecture Repository**:

```
ARCHITECTURE REPOSITORY — BUILDING BLOCK STORAGE
==================================================

  Architecture Repository
  │
  ├── Architecture Metamodel
  │   └── BB templates, schemas, governance rules
  │
  ├── Architecture Capability
  │   └── BB governance policy, standards, lifecycle rules
  │
  ├── Architecture Landscape ◄──── PRIMARY BB STORE
  │   ├── Foundation Architecture
  │   │   └── Foundation ABBs (most abstract; e.g., TOGAF TRM)
  │   ├── Common Systems Architecture
  │   │   └── Cross-industry ABBs (reusable across sectors)
  │   ├── Industry Architecture
  │   │   └── Sector-specific ABBs (financial, healthcare, etc.)
  │   └── Organisation-Specific Architecture
  │       └── Enterprise ABBs and approved SBBs
  │
  ├── Standards Information Base (SIB)
  │   └── Approved technology standards → defines permitted SBBs
  │       (SIB entries are effectively pre-approved SBBs)
  │
  └── Reference Library
      └── TOGAF TRM, III-RM, industry reference models
          (pre-built ABB collections)
```

---

## 9. TOGAF Reference Models as Pre-Built ABB Collections

TOGAF provides two pre-built collections of Architecture Building Blocks as reference models:

### 9.1 Technical Reference Model (TRM)

The **Technical Reference Model (TRM)** is TOGAF's foundational pre-built ABB collection for technology services:

```
TOGAF TECHNICAL REFERENCE MODEL (TRM) — ABB CATEGORIES
=========================================================

  Application Platform (Core ABBs)
  ├── Data Management Services
  │   ├── Data Interchange Services
  │   ├── Data Management Services
  │   └── Data Warehousing Services
  ├── Transaction Processing Services
  ├── Network Services
  ├── Operating System Services
  ├── Security Services
  ├── Location and Directory Services
  ├── User Interface Services
  │   └── Presentation / Window Services
  ├── System Management Services
  ├── Software Engineering Services
  ├── Data Interchange Services
  ├── Graphics and Imaging Services
  └── Distributed Computing Services
      └── Object Services

  External Environment: Communications Infrastructure
  (provides the network connectivity to the Application Platform)
```

**Using TRM in practice:**
- TRM ABBs serve as the starting point for Technology Architecture (Phase D)
- Organisations inherit TRM ABBs and customise/extend them for their context
- TRM provides a common vocabulary for technology architecture across the enterprise

### 9.2 Integrated Information Infrastructure Reference Model (III-RM)

The **III-RM** extends the TRM with additional ABBs specifically supporting **Boundaryless Information Flow**:

```
III-RM STRUCTURE — INFORMATION INTEGRATION ABBs
=================================================

  Business Applications
  ├── Brokering Applications
  │   ├── Knowledge Management
  │   └── Collaboration
  ├── Vertical Applications
  │   ├── Industry-Specific
  │   └── Enterprise Resource Planning
  └── Infrastructure Applications
      ├── Systems Management
      └── Network Management

  Integrated Information Infrastructure Services
  ├── Portal / Identity Services
  ├── Content Management Services
  ├── Information Discovery Services
  └── Integration Services
      ├── Message Brokering
      ├── Data Transformation
      └── Directory Services

  GOAL: Enable "Boundaryless Information Flow" across
  heterogeneous systems and organisational boundaries
```

---

## 10. Building Block Interface Specification

Building Blocks interact through defined interfaces. TOGAF specifies that interfaces must be:

| Interface Type | Description | Example |
|---------------|-------------|---------|
| **Service Interface** | Published API through which BB provides services | REST API, SOAP WSDL, gRPC proto |
| **Data Interface** | Data format for information exchange | JSON schema, Avro schema, XML XSD |
| **Network Interface** | Protocol and port specification | HTTPS/443, AMQP/5672 |
| **Event Interface** | Event format and channel specification | Kafka topic schema, Event Bridge schema |

```
BUILDING BLOCK INTERFACE SUBSTITUTION PRINCIPLE
================================================

  Architecture Landscape (BBs defined):
  ┌─────────────────────────────────────────┐
  │ ABB: "Message Broker"                   │
  │ Required Interface: AMQP 1.0 protocol   │
  │ Event format: CloudEvents 1.0           │
  └─────────────────────────────────────────┘
                      │
                      │ Any SBB that implements this interface can substitute
                      ▼
  ┌──────────────────┐ OR ┌──────────────────┐ OR ┌──────────────────┐
  │ SBB: RabbitMQ    │    │ SBB: Azure        │    │ SBB: ActiveMQ    │
  │ Implements AMQP  │    │ Service Bus       │    │ Implements AMQP  │
  │ + CloudEvents    │    │ Implements AMQP   │    │ + CloudEvents    │
  └──────────────────┘    │ + CloudEvents     │    └──────────────────┘
                          └──────────────────┘

  PRINCIPLE: The interface contract defines the substitution boundary.
  Any SBB meeting the interface can replace any other SBB.
```

---

## 11. Gap Analysis Using Building Blocks

Building Blocks are central to **Gap Analysis** — one of the key analytical techniques in the ADM:

```
GAP ANALYSIS WITH BUILDING BLOCKS
===================================

  Baseline Architecture (AS-IS)        Target Architecture (TO-BE)
  ─────────────────────────────────    ──────────────────────────────
  ABBs/SBBs currently in place:        ABBs/SBBs required:
  ✓ CRM System                          ✓ CRM System (enhanced)
  ✓ Email Platform                      ✓ Email Platform
  ✓ Data Warehouse (legacy)             ✓ Modern Data Platform
  ✗ Mobile App Platform                 ✓ Mobile App Platform
  ✗ Real-time Analytics                 ✓ Real-time Analytics
  ✓ Identity Provider (on-prem)         ✓ Identity Provider (cloud)

  GAP ANALYSIS MATRIX:
  ┌───────────────────────┬──────────────────────────────────────────────┐
  │ Building Block        │ Gap Type                                     │
  ├───────────────────────┼──────────────────────────────────────────────┤
  │ Data Warehouse        │ REPLACE — legacy → modern cloud data platform│
  │ Mobile App Platform   │ NEW — does not exist in baseline             │
  │ Real-time Analytics   │ NEW — does not exist in baseline             │
  │ Identity Provider     │ MIGRATE — on-prem → cloud                    │
  │ CRM System            │ ENHANCE — add digital engagement features    │
  │ Email Platform        │ RETAIN — no change required                  │
  └───────────────────────┴──────────────────────────────────────────────┘

  Gap Types:
  NEW:      ABB exists in target but not baseline → must be built/bought
  REPLACE:  SBB in baseline replaced by different SBB in target
  MIGRATE:  SBB moved/re-platformed (same capability, different hosting)
  ENHANCE:  Existing SBB extended with new capabilities
  RETAIN:   No change required
  RETIRE:   ABB/SBB in baseline not in target → to be decommissioned
```

---

## 12. Building Block Taxonomy — Full Classification

Building Blocks are classified across all four architecture domains:

### 12.1 Business Domain ABBs

| Category | Example ABBs |
|----------|-------------|
| Business Processes | Customer Onboarding Process, Order Fulfilment Process |
| Business Functions | Customer Management, Product Management, Risk Management |
| Business Services | Customer Enquiry Service, Payment Processing Service |
| Roles & Actors | Customer Service Agent, Risk Officer, System Administrator |
| Business Events | Customer Order Placed, Regulatory Change Notified |

### 12.2 Data Domain ABBs

| Category | Example ABBs |
|----------|-------------|
| Data Entities | Customer Record, Product Catalogue, Transaction |
| Data Services | Customer Data Service, Reference Data Service |
| Data Stores | Operational Data Store, Data Warehouse, Data Lake |
| Data Flows | Customer Data Feed, Transaction Event Stream |
| Data Policies | Data Retention Policy, Data Quality Standard |

### 12.3 Application Domain ABBs

| Category | Example ABBs |
|----------|-------------|
| Application Services | Authentication Service, Notification Service, Reporting Service |
| Application Functions | Order Management, Inventory Management, Risk Calculation |
| Application Interfaces | Customer Portal, Mobile App, API Gateway |
| Integration Services | Message Broker, Event Bus, ETL Pipeline |

### 12.4 Technology Domain ABBs

| Category | Example ABBs |
|----------|-------------|
| Platform Services | Container Orchestration, Server Virtualisation, Bare Metal Compute |
| Infrastructure Services | Load Balancer, DNS, CDN, Firewall |
| Cloud Services | Cloud Object Storage, Managed Kubernetes, Serverless Compute |
| Security Infrastructure | Identity Provider, Certificate Authority, SIEM |
| Network Services | Wide Area Network, Software-Defined Network, VPN |

---

## 13. Real-World Examples Across Four Industries

### 13.1 Financial Services (Global Investment Bank)

**Context:** Modernising trade processing infrastructure across 12 asset classes.

| ABB | Selected SBB | Rationale |
|-----|-------------|-----------|
| Real-Time Market Data Platform | Bloomberg B-PIPE + internal normalisation layer | Market standard; regulatory requirement for tick data |
| Trade Execution Engine | FIX Protocol gateway (custom) + vendor dark pool connectivity | Proprietary execution algorithms; open protocol for interoperability |
| Risk Calculation Platform | OpenGamma Strata + Apache Spark cluster | Open-source library + enterprise compute; Technology Independence principle |
| Regulatory Reporting Service | Axiom SL ControllerView | FCA/EMIR/MiFID II mandated formats; specialist COTS reduces compliance risk |
| Message Broker | Apache Kafka 3.4 | High-throughput event streaming for trade events; open standard |

**Key architecture decision:** Technology Independence principle drove selection of OpenGamma (open-source) over proprietary risk engine. This allows future substitution as computational methods evolve.

### 13.2 Healthcare (NHS Digital Programme)

**Context:** National patient records modernisation.

| ABB | Selected SBB | Rationale |
|-----|-------------|-----------|
| Clinical Data Repository | Epic EHR + NHS FHIR R4 API layer | FHIR standard mandated; Epic for clinical workflow |
| Patient Identity Service | NHS Login (NHS Digital) | National identity; single patient identity across organisations |
| Medical Imaging Platform | Sectra IDS7 PACS | DICOM standard compliance; NHS approved supplier |
| Clinical Decision Support | IBM Watson Health (limited) + local ML models | Evaluated COTS for specific decision types; local models for data sovereignty |
| Integration Platform | MuleSoft Anypoint (NHS-wide) | NHS standard integration platform; pre-approved in NHS SIB |

**Key architecture decision:** NHS FHIR R4 as the mandatory data interface standard — all SBBs must expose HL7 FHIR APIs, regardless of internal data model. This is an Interface Standard derived from the Interoperability Architecture Principle.

### 13.3 Government (HMRC Digital Transformation)

**Context:** Moving tax assessment services to cloud-native architecture.

| ABB | Selected SBB | Rationale |
|-----|-------------|-----------|
| Digital Identity Platform | GOV.UK Verify + UK One Login (migration) | Government-mandated identity; cross-department reuse |
| Tax Calculation Engine | Custom Python + HMRC tax rules engine | Complex UK tax law; no COTS product adequate; maximum control |
| Public-Facing Portal | GOV.UK Design System + React | Government design standards; accessibility compliance |
| Data Analytics Platform | AWS Lake Formation + Glue + Athena | GovCloud; data sovereignty within UK; managed service reduces operational overhead |
| API Gateway | Kong API Gateway (self-managed) | Open-source; avoids vendor lock-in; Open Standards principle |

**Key architecture decision:** "Reuse Before Buy Before Build" principle drove adoption of GOV.UK Design System and GOV.UK One Login (reuse existing government BBs) before considering any bespoke development.

### 13.4 Retail (Global E-Commerce Platform)

**Context:** Scaling from 5M to 50M customers; Black Friday resilience.

| ABB | Selected SBB | Rationale |
|-----|-------------|-----------|
| Product Catalogue Service | Contentful CMS + custom product graph | Headless CMS for flexibility; custom GraphQL layer for performance |
| Order Management System | Custom Kotlin microservices + PostgreSQL | No COTS OMS scales to required throughput; event-sourced design |
| Payment Processing Service | Stripe Connect + Adyen (backup) | PCI DSS compliant; two-provider resilience for Black Friday |
| Search and Discovery | Elasticsearch 8.x on managed cloud | Open standard; battle-tested at scale; no vendor lock-in |
| Recommendation Engine | Custom ML (TensorFlow) + AWS SageMaker | Proprietary data; competitive differentiator; managed ML infrastructure |

**Key architecture decision:** Two payment SBBs (Stripe + Adyen) realise one ABB ("Payment Processing Service") — this is a deliberate many-to-many ABB:SBB relationship implemented for resilience. During Black Friday 2023, Stripe had a 45-minute outage; Adyen failover prevented £2M+ revenue loss.

---

## 14. Building Block Governance and Standards

Building Blocks are governed throughout their lifecycle:

```
BUILDING BLOCK LIFECYCLE
=========================

  Proposed          Reviewed           Approved          Active
  ────────────      ─────────────      ─────────────     ──────────────
  Architect         Architecture       Architecture      Available for
  identifies        Board reviews      Board approves    use in all
  new BB need       against:           BB; added to      architectures
                    • Principles       Architecture
                    • Existing BBs     Repository
                    • Standards

       ↓                                                      ↓
  Deprecated        Retired            Superseded        Updated
  ────────────      ─────────────      ─────────────     ──────────────
  BB flagged as     BB removed         New BB replaces   BB enhanced;
  end-of-life;      from active        deprecated BB     new version
  successor         catalogue;         with migration    published
  identified        migration plan     path defined
                    mandatory
```

**Standards Information Base (SIB) and Building Blocks:**
- The **SIB** is the Architecture Repository component that lists approved technology standards
- SIB entries effectively define which SBBs are pre-approved for use
- An architect selecting an SBB from the SIB does not need separate Architecture Board approval
- SBBs not in the SIB require an Architecture Board waiver or formal addition to the SIB

```
SIB → APPROVED SBBs MAPPING
=============================

  Standards Information Base Entry:
  "Java 21 LTS" (approved)
  → All Java 21-based application SBBs are pre-approved
  → Java 17 deprecated; migration timeline: 2026-Q2
  → Java 8 retired; no new SBBs permitted

  "PostgreSQL 15.x" (approved)
  → PostgreSQL SBBs pre-approved for all new applications
  → Oracle Database: approved for existing systems only; no new deployments

  "Docker + Kubernetes (any CNCF-certified distribution)" (approved)
  → Container SBBs pre-approved using CNCF distributions
  → Non-containerised deployment: requires Architecture Board waiver
```

---

## 15. Common Mistakes and Examiner Traps

| # | Mistake | Correct Understanding |
|---|---------|----------------------|
| 1 | Saying ABB = specific product (e.g., "Oracle Database") | ABBs are technology-agnostic; naming a specific product = SBB |
| 2 | Believing ABB:SBB relationship is one-to-one | The relationship is many-to-many; one ABB can have multiple SBBs; one SBB can realise multiple ABBs |
| 3 | Thinking SBBs are selected in Phase D | SBBs are selected in **Phase E (Opportunities and Solutions)**; Phases A–D define ABBs |
| 4 | Confusing Building Block with Architecture Pattern | A building block is a reusable component; an architecture pattern is a reusable solution template |
| 5 | Believing Building Blocks are only for technology | Building Blocks exist in all four domains: Business, Data, Application, Technology |
| 6 | Thinking TRM is the only reference model | TOGAF provides TRM (technology services) AND III-RM (information integration) as pre-built ABB collections |
| 7 | Confusing SIB with the Architecture Repository | The SIB is a **component** of the Architecture Repository; it lists approved standards → pre-approved SBBs |
| 8 | Believing a building block must be software | Building Blocks can be processes, roles, data entities, application services, or technology components |
| 9 | Thinking Building Blocks are always fine-grained | Building Blocks exist at multiple levels of granularity; coarse-grained BBs are composed of finer-grained BBs |
| 10 | Assuming all SBBs need Architecture Board approval | SBBs listed in the SIB (Standards Information Base) are pre-approved; only novel SBBs require board review |

---

## 16. Frequently Confused Concepts

| Concept A | Concept B | Key Distinction |
|-----------|-----------|-----------------|
| **ABB** | **SBB** | ABB = abstract WHAT (capability spec, technology-agnostic); SBB = concrete HOW (specific product/system) |
| **Building Block** | **Architecture Pattern** | BB = reusable component with defined interfaces; Pattern = reusable solution structure (how to organise BBs) |
| **TRM** | **III-RM** | TRM = technology platform services (12 categories); III-RM = information integration services (Boundaryless Information Flow) |
| **Architecture Landscape** | **Standards Information Base** | Landscape = where BBs are stored by level of abstraction; SIB = approved technology standards that define permitted SBBs |
| **Phase D output** | **Phase E output** | Phase D = Technology ABBs (WHAT infrastructure is needed); Phase E = Technology SBBs (WHICH products to use) |
| **Gap Analysis** | **Impact Analysis** | Gap Analysis = what BBs are missing/different between baseline and target; Impact Analysis = what effect a change has on existing BBs |

---

## 17. Foundation Exam Questions and Model Answers

**Q1. What is the primary distinction between an Architecture Building Block and a Solution Building Block?**
A: An **ABB** describes WHAT capability is needed — it is abstract and technology-agnostic, specifying the required function or service without naming any specific product. An **SBB** describes HOW that capability is delivered — it is a concrete, specific implementation (a named product, system, or service) that realises one or more ABBs. ABBs are created in Phases A–D; SBBs are selected in Phase E.

**Q2. What is the cardinality of the ABB:SBB relationship?**
A: **Many-to-many.** One ABB can be realised by multiple SBBs (e.g., different SBBs in cloud vs on-premises contexts). One SBB can realise multiple ABBs (e.g., a cloud platform product satisfying compute, storage, and database ABBs simultaneously).

**Q3. In which ADM phase are Solution Building Blocks primarily selected?**
A: **Phase E — Opportunities and Solutions.** This is the critical transition phase where the ABBs defined in Phases A–D are mapped to specific SBBs. The decision to reuse existing SBBs, buy COTS products, or build custom solutions is made in Phase E.

**Q4. What are the seven characteristics of a well-formed Building Block?**
A: (1) Self-contained, (2) Published interfaces, (3) Versioned, (4) Composable, (5) Satisfies a business need, (6) Interchangeable, (7) Inter-operable.

**Q5. What is the TOGAF Technical Reference Model (TRM)?**
A: The TRM is TOGAF's pre-built collection of technology Architecture Building Blocks organised into 12 service categories. It provides a universal taxonomy of technology services that organisations can adopt as a starting point for their Technology Architecture (Phase D), customising and extending as needed.

**Q6. Where are Building Blocks stored in the TOGAF framework?**
A: In the **Architecture Repository**, specifically in the **Architecture Landscape** section. The Architecture Landscape organises BBs into four levels: Foundation Architecture, Common Systems Architecture, Industry Architecture, and Organisation-Specific Architecture.

**Q7. What is the relationship between the Standards Information Base (SIB) and Solution Building Blocks?**
A: The **SIB** lists approved technology standards and products. Entries in the SIB effectively represent **pre-approved SBBs** — an architect can select an SBB listed in the SIB without requiring Architecture Board approval. New SBBs not in the SIB require formal governance review before use.

**Q8. What is the III-RM and how does it differ from the TRM?**
A: The **III-RM (Integrated Information Infrastructure Reference Model)** extends the TRM with additional ABBs focused on enabling Boundaryless Information Flow — information integration across heterogeneous systems and organisational boundaries. The TRM covers foundational technology platform services; the III-RM covers information integration services (portal, content management, information discovery, integration services).

**Q9. What is Gap Analysis in the context of Building Blocks?**
A: Gap Analysis compares the **Baseline Architecture** (current BBs) with the **Target Architecture** (required BBs) to identify: NEW BBs needed that don't exist; RETIRE BBs that are no longer needed; REPLACE BBs where the implementation changes; ENHANCE BBs where capability is extended. The gap becomes the work programme for Phases E–H.

**Q10. Can a Building Block exist at different levels of granularity?**
A: Yes. Building Blocks can be coarse-grained (entire platform capabilities) composed of fine-grained Building Blocks (individual services). A "Customer Engagement Platform" ABB may be composed of "CRM System", "Web Channel", and "Analytics Platform" ABBs. There is no prescribed number of levels — granularity is determined by architecture need and reuse potential.

---

## 18. Practitioner Scenarios

### Scenario 1: ABB→SBB Selection in a Cloud Migration

**Background:** A UK insurance company is migrating its legacy on-premises infrastructure to cloud. The Architecture team has completed Phases A–D and defined the following Technology ABBs:
- "Container Orchestration Platform"
- "Object Storage Service"
- "Managed Relational Database"
- "API Gateway"
- "Monitoring and Observability Platform"

The company has Architecture Principles: "Technology Independence", "Control Technical Diversity" (maximum 2 cloud providers), and "Open Standards".

**Task:** As the Enterprise Architect leading Phase E, describe how you would select SBBs for these ABBs.

**Model Answer:**

**Step 1 — Review Architecture Repository and SIB.** Check what SBBs are already approved. The SIB shows: Docker + Kubernetes (CNCF certified) approved for containers; PostgreSQL 15 approved for relational database; no approved object storage or API gateway SBBs yet.

**Step 2 — Apply "Control Technical Diversity" Principle.** Maximum 2 cloud providers. The company currently has an AWS contract with existing commitments. The candidate SBB evaluation must prioritise AWS services first, with Azure as the secondary provider.

**Step 3 — ABB→SBB Mapping with Rationale:**

| ABB | Candidate SBBs | Selected SBB | Rationale |
|-----|---------------|-------------|-----------|
| Container Orchestration | AWS EKS, Azure AKS, GKE | **AWS EKS** | Preferred provider; CNCF Kubernetes (open standard; Technology Independence) |
| Object Storage | AWS S3, Azure Blob, GCP GCS | **AWS S3** | Preferred provider; de facto standard; Technology Independence via S3-compatible API |
| Managed Relational Database | AWS RDS PostgreSQL, Azure PostgreSQL, Aurora | **AWS RDS PostgreSQL 15** | SIB-approved PostgreSQL; open standard engine; managed service reduces ops overhead |
| API Gateway | AWS API Gateway, Kong, Azure APIM | **Kong API Gateway** | Open-source; vendor-neutral; Technology Independence; can run on AWS or migrate to Azure without replatforming |
| Monitoring Platform | Datadog, Dynatrace, AWS CloudWatch, Prometheus+Grafana | **Prometheus + Grafana on EKS** | Open standards (CNCF projects); no vendor lock-in; Control Diversity (avoids fourth paid tool) |

**Step 4 — Document decisions.** Each ABB→SBB mapping recorded in Solution Architecture Document with rationale referencing Architecture Principles. Kong and Prometheus/Grafana selected specifically to uphold Technology Independence (can be migrated from AWS without replacement).

**Step 5 — Update SIB.** Propose adding S3-compatible object storage interface and Kong to SIB for future projects — reuse before buy before build.

---

### Scenario 2: Building Block Reuse Across Multiple Projects

**Background:** A global bank has 150 IT projects running simultaneously. The Architecture team observes that 12 different projects are each building their own authentication and identity service — 12 different SBBs realising the same ABB. Total estimated cost: £42M. Consolidated solution cost estimate: £8M.

**Task:** Design a Building Block governance approach to enforce reuse and prevent this duplication.

**Model Answer:**

**Root Cause Analysis:** The Architecture Repository does not have an approved SBB for "Authentication and Identity Service." Projects default to building their own because: (1) no approved alternative exists; (2) Architecture Board approval required per project; (3) each project considers its requirements unique.

**Resolution — Five-Step Governance Approach:**

**Step 1 — Define and approve the Enterprise ABB.** Formally define "Enterprise Authentication and Identity Service" ABB in the Architecture Repository with complete interface specification: OIDC/OAuth 2.0, SAML 2.0, FIDO2/WebAuthn support; multi-factor authentication; directory service integration.

**Step 2 — Conduct SBB selection (Phase E exercise).** Evaluate: Microsoft Azure AD (current Microsoft estate), Okta Workforce Identity, Ping Identity. Selection criteria: Architecture Principles compliance, cost at enterprise scale, regulatory requirements (FCA). Selected SBB: **Okta Workforce Identity** (cloud-neutral; avoids Azure estate concentration; enterprise scale pricing).

**Step 3 — Add to SIB.** Enter "Okta Workforce Identity" in Standards Information Base as the **mandatory** SBB for new authentication requirements. Mark all project-specific authentication builds as **non-compliant** requiring Architecture Board waiver.

**Step 4 — Establish BB governance process:**
- Architecture Board issues directive: all 12 in-flight projects must migrate to Enterprise SBB by Q3 2025
- Each project given a waiver timeline with conditions (must integrate with Okta by target date)
- New projects: must use SIB-listed SBB; no waiver available for authentication

**Step 5 — Measure and govern:**
- Monthly: Architecture compliance dashboard showing % projects using approved SBB
- Target: 12/12 migrated by Q3 2025 (saving £34M)
- Ongoing: quarterly SIB review; any new authentication requirements evaluated against existing Enterprise SBB before new SBB proposals considered

**Outcome:** Enterprise ABB + Enterprise SBB approach converts £42M of duplicate spend to £8M shared service, with governance preventing recurrence.

---

## 19. Revision Sheet

```
╔══════════════════════════════════════════════════════════════════════════════╗
║           BUILDING BLOCKS (ABBs & SBBs) — RAPID REVISION SHEET             ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  BUILDING BLOCK DEFINITION: Reusable package of functionality meeting a     ║
║  business need; has published interfaces; self-contained; interoperable      ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ABB (Architecture Building Block)    SBB (Solution Building Block)         ║
║  ───────────────────────────────────  ────────────────────────────────────  ║
║  WHAT is needed                       HOW it is delivered                    ║
║  Abstract / Logical                   Concrete / Physical                    ║
║  Technology-agnostic                  Technology-specific (named product)    ║
║  Created: Phases A–D                  Selected: Phase E                      ║
║  Owner: Architecture Function         Owner: Architecture + IT Delivery      ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ABB:SBB CARDINALITY: Many-to-many                                          ║
║  • One ABB → multiple SBBs (different contexts, technologies)               ║
║  • One SBB → multiple ABBs (one product satisfies many capabilities)        ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  7 BB CHARACTERISTICS:                                                       ║
║  Self-contained · Published Interfaces · Versioned · Composable             ║
║  Satisfies Business Need · Interchangeable · Inter-operable                  ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  STORAGE: Architecture Repository → Architecture Landscape                   ║
║  APPROVED SBBs: Standards Information Base (SIB) — pre-approved for use    ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  TOGAF REFERENCE MODELS (pre-built ABB collections):                        ║
║  • TRM — 12 technology service categories (platform services)               ║
║  • III-RM — Information integration services (Boundaryless Information Flow)║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ADM PHASE KEY:                                                              ║
║  Phases A–D: Define ABBs (WHAT is needed)                                   ║
║  Phase E: Select SBBs (HOW to deliver) ← CRITICAL TRANSITION POINT         ║
║  Phase F–H: Deploy and govern SBBs                                          ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  GAP ANALYSIS BB TYPES: NEW · REPLACE · MIGRATE · ENHANCE · RETAIN · RETIRE║
╠══════════════════════════════════════════════════════════════════════════════╣
║  EXAM TRAPS:                                                                 ║
║  ✗ ABB = specific product → WRONG (ABBs are technology-agnostic)            ║
║  ✗ ABB:SBB is 1:1 → WRONG (many-to-many)                                   ║
║  ✗ SBBs selected in Phase D → WRONG (Phase E)                               ║
║  ✗ BBs only for technology → WRONG (all 4 domains)                          ║
║  ✗ SIB = Architecture Repository → WRONG (SIB is a component of Repo)      ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

---

> **Official TOGAF Reference:** https://pubs.opengroup.org/togaf-standard/arch-content/chap31.html
> **Architecture Content Framework:** https://pubs.opengroup.org/togaf-standard/arch-content/chap30.html
> **TOGAF Standard Overview:** https://www.opengroup.org/togaf
> *TOGAF® is a registered trademark of The Open Group.*

---

## 20. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Building Block** | A package of functionality defined to meet business needs across an organization; potentially re-usable | NOT an artifact — artifacts *describe* building blocks |
| **Architecture Building Block (ABB)** | Describes required capability and shapes the specification of SBBs — the **WHAT**, technology-agnostic | NOT a product, NOT a vendor choice, NOT implementation-specific |
| **Solution Building Block (SBB)** | Defines what products and components will implement the required capability — the **HOW** | NOT produced in Phases B/C/D — SBB selection belongs to **Phase E** |
| **Building block specification** | Definition of what the building block does, its interfaces, and its interoperability requirements | NOT the internal design — a building block is specified by its **boundary**, not its innards |
| **ABB→SBB relationship** | **Many-to-many** — one ABB may be realised by several SBBs, and one SBB may realise several ABBs | NOT one-to-one — this is a frequently examined fact |
| **Re-usability** | A building block is ideally re-usable and replaceable, and well specified | NOT guaranteed — re-usability is a design goal, not an automatic property |
| **Building block boundary** | Defined by what the block does and what it exposes, allowing it to be replaced without redesigning consumers | NOT arbitrary — poor boundaries are what make architectures brittle |
| **Building block evolution** | Building blocks evolve to exploit technology and standards, and may be assembled from, or be sub-assemblies of, other building blocks | NOT static — evolution is expected across ADM cycles |

---

## 21. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Building Blocks |
|--------|----------------------------------|
| **ADM** | ABBs are developed in **Phases A–D**; the ABB→SBB translation occurs in **Phase E**; Phase G verifies delivered SBBs conform to specified ABBs |
| **Architecture Content Framework** | Building blocks are the *things*; catalogs, matrices, and diagrams are the *artifacts that describe them* |
| **Content Metamodel** | Building blocks map to metamodel entities across all four domains (business service, data component, application component, technology component) |
| **Enterprise Continuum** | **ABBs populate the Architecture Continuum; SBBs populate the Solutions Continuum** — this is the cleanest mapping in TOGAF |
| **Architecture Repository** | Re-usable ABBs and patterns sit in the **Reference Library**; pre-approved SBBs and mandated products sit in the **SIB** |
| **Architecture Governance** | Compliance review asks one core question: do the delivered SBBs satisfy the agreed ABBs? |
| **Capability-Based Planning** | Building blocks are grouped into work packages that deliver capability increments |

---

## 22. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | ABB vs SBB; which phase each belongs to; the many-to-many cardinality | Whether a proposed solution component legitimately satisfies the specified capability |
| **Typical stem** | "Architecture Building Blocks are associated with which part of the Enterprise Continuum?" | "A vendor proposes a suite covering three specified ABBs plus functions nobody asked for. What should the architect do?" |
| **Correct-answer signal** | ABB = Architecture Continuum, Phases A–D; SBB = Solutions Continuum, Phase E | Evaluate the SBB **against the ABB specification and the SIB**, and govern the surplus scope rather than accepting it silently |
| **Distractor style** | Placing SBBs in Phases B/C/D; asserting one-to-one mapping | Options that accept the product because it is convenient, or reject it without assessing fit against the specification |

**Flag:** Foundation tests the **taxonomy and timing**; Practitioner tests **conformance judgement**. When a Practitioner scenario names a product, the correct move is always to test it against the ABB specification and SIB — never to evaluate the product on its own merits.

---

## 23. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| ABB vs SBB | ABB = **WHAT is needed** (abstract); SBB = **HOW it is delivered** (specific) |
| Which phase | ABBs: **A–D**; SBBs: **E** |
| Which continuum | ABB → **Architecture** Continuum; SBB → **Solutions** Continuum |
| Cardinality | **Many-to-many**, never one-to-one |
| Building block vs artifact | Building block **is**; artifact **describes** |
| Where approved SBBs live | The **Standards Information Base** |
| Building block vs component | "Component" is a metamodel entity type; "building block" is the packaging concept spanning domains |
| Specification scope | Specified by **boundary and interfaces**, not internal design |

---

## 24. 30-Second Memory Aid

**The two-word test — "ABB = Ability. SBB = Solution."**
> If you can name a vendor, it is an **SBB**. If you cannot, it is an **ABB**.

**Timing — "Abstract early, Specific late": A–D abstract, E specific.**

```
+======================================================================+
| BUILDING BLOCKS - ONE BOX                                            |
+======================================================================+
| ARCHITECTURE BUILDING BLOCK (ABB)   | SOLUTION BUILDING BLOCK (SBB)  |
|   WHAT capability is required       |   HOW it will be delivered     |
|   technology-agnostic               |   product/vendor specific      |
|   Phases A - B - C - D              |   Phase E                      |
|   Architecture Continuum            |   Solutions Continuum          |
|   Reference Library (re-usable)     |   Standards Info Base (approved)|
|   e.g. "Customer Master Data mgmt"  |   e.g. a named MDM product     |
+======================================================================+
| RELATIONSHIP: MANY-TO-MANY                                           |
|   one ABB  -> may need several SBBs                                  |
|   one SBB  -> may satisfy several ABBs                               |
+======================================================================+
| PHASE G asks: do the delivered SBBs satisfy the agreed ABBs?         |
+======================================================================+
| x SBBs are NOT selected in Phase C or D                              |
| x The mapping is NEVER one-to-one                                    |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/arch-content/
