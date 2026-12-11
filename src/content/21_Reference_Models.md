# 21 — Reference Models (TRM and III-RM)

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Official Source:** https://pubs.opengroup.org/togaf-standard/arch-content/chap32.html
> **Supporting Reference:** https://pubs.opengroup.org/togaf-standard/arch-content/ · https://www.opengroup.org/togaf

---

## 0. ⚠ Status of Reference Models in TOGAF 10 — Read This First

**The TRM and III-RM are no longer part of the TOGAF Standard's Fundamental Content, and they do not appear in the current TOGAF Library's "Reference Models & Method" section at all.**

The 10th Edition Fundamental Content is six documents — *Introduction and Core Concepts · ADM · ADM Techniques · Applying the ADM · Architecture Content · Enterprise Architecture Capability and Governance*. Reference models are not among them.

The reference models published in the current Library under **Reference Models & Method** are:

| Current TOGAF reference model | Focus |
|-------------------------------|-------|
| **Digital Business Reference Model (DBRM)** | Reference model for the digital enterprise |
| **Government Reference Model (GRM)** | Public-sector reference model |
| **Microservices Architecture (MSA)** | Reference architecture for microservices-based systems |

Also under that section: *An Approach to Selecting Building Blocks · Architecture Maturity Models · Architecture Project Management · Architecture Roles and Skills · Architecture Skills Framework [Superseded]*.

**What this means for your exam:**

| | Guidance |
|---|---|
| **TRM / III-RM** | Still widely examined because they remain long-standing syllabus material and appear across third-party question banks. **Learn them** — sections 1–11 below. But do **not** answer that they are part of the TOGAF 10 core Standard. |
| **"What is in the Standard?"** | Reference models are **not** a safe answer for TOGAF 10 |
| **DBRM / GRM / MSA** | Know that they **exist and what each is for** — they are the current published reference models |
| **Continuum placement** | TRM → **Foundation Architecture**; III-RM → **Common Systems Architecture** (see §4) |

---

## 1. Definition and Purpose of TOGAF Reference Models

TOGAF has historically provided two **Foundation-level** reference models — the most generic, universally applicable architecture patterns, valid for any enterprise in any industry. They represent the leftmost end of the **Enterprise Continuum** (most generic, most reusable).

A **Reference Model** in TOGAF is a standardised collection of pre-built Architecture Building Blocks (ABBs) that provides a starting point for developing enterprise architectures, eliminating the need to design common capability structures from scratch.

```
REFERENCE MODELS IN THE ENTERPRISE CONTINUUM
==============================================

  Most Generic                                        Most Specific
  ◄─────────────────────────────────────────────────────────────────►

  Foundation        Common Systems      Industry-Specific    Org-Specific
  Architecture      Architecture        Architecture         Architecture
  ─────────────     ──────────────      ─────────────────    ────────────
  TRM               Cross-industry      Banking Platform     ACME Corp
  III-RM            platforms           HL7 FHIR Model       Tech Stack

  ↑ TRM and III-RM live here
  (pre-built, universally applicable ABB collections)
```

**Why Reference Models matter:**
- Provide a **common vocabulary** for architecture discussions
- Reduce architecture design time by offering pre-built ABB starting points
- Enable **comparison** between organisational architectures and a neutral standard
- Support **interoperability** by encouraging adoption of standard ABB taxonomy
- Serve as the **foundation level** of the Architecture Repository

The two TOGAF Reference Models:
1. **Technical Reference Model (TRM)** — the technology platform taxonomy
2. **Integrated Information Infrastructure Reference Model (III-RM)** — the information integration model

> **Critical relationship: the III-RM sits ON TOP of the TRM** — they are complementary, not competing. The TRM provides the platform; the III-RM provides the information integration services that run on that platform.

---

## 2. The Technical Reference Model (TRM) — Complete Specification

```diagram
{
  "type": "layers",
  "title": "Technical Reference Model (TRM) — high-level view",
  "layers": [
    {
      "row": [
        {
          "title": "Business Applications",
          "text": "Application software specific to the business"
        },
        {
          "title": "Infrastructure Applications",
          "text": "Common, general-purpose application software"
        }
      ]
    },
    {
      "title": "Application Platform Interface",
      "text": "The interface between application software and the platform"
    },
    {
      "title": "Application Platform",
      "tone": "accent",
      "side": "Qualities (e.g. availability, security, manageability) apply across the whole platform.",
      "chips": [
        "Data Interchange",
        "Data Management",
        "Graphics and Imaging",
        "International Operation",
        "Location and Directory",
        "Network Services",
        "Operating System Services",
        "Security Services",
        "Software Engineering",
        "System and Network Management",
        "Transaction Processing",
        "User Interface"
      ]
    },
    {
      "title": "Communications Infrastructure Interface",
      "text": "The interface between the platform and the communications infrastructure"
    },
    {
      "title": "Communications Infrastructure",
      "text": "Networks and communications services"
    }
  ],
  "notes": [
    "The Application Platform groups its services into these 12 service categories."
  ],
  "source": {
    "label": "TOGAF Standard — Architecture Content: Reference Models",
    "url": "https://pubs.opengroup.org/togaf-standard/arch-content/chap32.html"
  }
}
```


### 2.1 Purpose and Scope

The **Technical Reference Model (TRM)** is TOGAF's foundational taxonomy of technology services. It describes the full set of technology platform services that any enterprise computing environment requires, organised into a coherent, two-dimensional structure.

> **Official definition:** "A fundamental architecture upon which more specific architectures can be based. The TOGAF TRM provides a model and taxonomy of generic platform services."

The TRM serves three primary purposes:
1. **Taxonomy** — a standard vocabulary for all technology services
2. **Reference** — a starting point for Phase D (Technology Architecture)
3. **Comparison** — enables organisations to assess their technology landscape against a standard

### 2.2 The TRM Two-Dimensional Structure

The TRM is structured across two dimensions:

```
TECHNICAL REFERENCE MODEL — STRUCTURAL OVERVIEW
=================================================

  ┌─────────────────────────────────────────────────────────────────────┐
  │                    BUSINESS APPLICATIONS                            │
  │         (the applications that deliver business value)              │
  └─────────────────────────────────────────────────────────────────────┘
                                  │
                   uses / depends upon
                                  │
  ┌─────────────────────────────────────────────────────────────────────┐
  │                  APPLICATION PLATFORM                                │
  │                                                                     │
  │  ┌─────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────────┐  │
  │  │ Data        │ │ Transaction  │ │ Network      │ │ Operating  │  │
  │  │ Management  │ │ Processing   │ │ Services     │ │ System     │  │
  │  │ Services    │ │ Services     │ │              │ │ Services   │  │
  │  └─────────────┘ └──────────────┘ └──────────────┘ └────────────┘  │
  │  ┌─────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────────┐  │
  │  │ Security    │ │ Location &   │ │ User         │ │ System     │  │
  │  │ Services    │ │ Directory    │ │ Interface    │ │ Management │  │
  │  │             │ │ Services     │ │ Services     │ │ Services   │  │
  │  └─────────────┘ └──────────────┘ └──────────────┘ └────────────┘  │
  │  ┌─────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────────┐  │
  │  │ Software    │ │ Graphics &   │ │ Distributed  │ │ Data       │  │
  │  │ Engineering │ │ Imaging      │ │ Computing    │ │ Interchange│  │
  │  │ Services    │ │ Services     │ │ Services     │ │ Services   │  │
  │  └─────────────┘ └──────────────┘ └──────────────┘ └────────────┘  │
  └─────────────────────────────────────────────────────────────────────┘
                                  │
                 connects through / runs on
                                  │
  ┌─────────────────────────────────────────────────────────────────────┐
  │              COMMUNICATIONS INFRASTRUCTURE                          │
  │   (network protocols, connectivity, physical infrastructure)        │
  └─────────────────────────────────────────────────────────────────────┘
```

### 2.3 The Twelve TRM Service Categories — Complete Detail

The Application Platform of the TRM contains **12 service categories**, each representing a cluster of related technology ABBs:

| # | Service Category | Key Functions | Modern Examples (SBBs) |
|---|-----------------|---------------|----------------------|
| 1 | **Data Management Services** | Database management, data storage, query processing, data lifecycle | Oracle DB, PostgreSQL, MongoDB, Snowflake |
| 2 | **Data Interchange Services** | Data format conversion, message translation, data mapping | Apache Kafka, MuleSoft, IBM MQ |
| 3 | **Transaction Processing Services** | ACID transactions, distributed transactions, two-phase commit | Java EE, .NET Framework, Spring Boot |
| 4 | **Network Services** | Name resolution, remote access, routing, protocol management | DNS, VPN, SD-WAN, Load Balancers |
| 5 | **Operating System Services** | Process management, memory management, file systems, scheduling | Linux (RHEL, Ubuntu), Windows Server |
| 6 | **Security Services** | Authentication, authorisation, encryption, audit logging, certificate management | Active Directory, HashiCorp Vault, Okta |
| 7 | **Location and Directory Services** | Directory lookup, naming services, resource discovery | LDAP, Active Directory, Consul, Kubernetes DNS |
| 8 | **User Interface Services** | Display management, windowing, rendering, accessibility | React, Angular, Vue.js, HTML5 browsers |
| 9 | **System Management Services** | Configuration management, monitoring, alerting, capacity management | Prometheus, Grafana, Ansible, Terraform |
| 10 | **Software Engineering Services** | Development tools, build systems, testing frameworks, version control | Git, Jenkins, Maven, JUnit, Sonar |
| 11 | **Graphics and Imaging Services** | Image rendering, graphics processing, visualisation | GPU drivers, OpenGL, DirectX, WebGL |
| 12 | **Distributed Computing Services** | Remote procedure calls, object brokering, distributed coordination | gRPC, ZooKeeper, etcd, Kubernetes API |

### 2.4 The TRM Interface Layer

Between the Application Platform and Business Applications, the TRM defines an **Application Platform Interface (API)** layer:

```
TRM INTERFACE LAYER
====================

  Business Applications
         │
         │ Application Platform Interface (API)
         │ (the published contracts between applications and platform)
         ▼
  Application Platform
  (the 12 service categories above)
         │
         │ Communications Infrastructure Interface (CII)
         │ (the published contracts between platform and network)
         ▼
  Communications Infrastructure

  KEY PRINCIPLE: Applications access platform services ONLY through
  the API layer. This enforces:
  • Technology Independence (change platform without changing apps)
  • Interoperability (standard interfaces work across products)
  • Substitutability (swap one platform SBB for another)
```

---

## 3. The Integrated Information Infrastructure Reference Model (III-RM)

### 3.1 Purpose and Scope

The **III-RM** extends the TRM with a set of ABBs specifically enabling **Boundaryless Information Flow** — the ability for information to flow freely, securely, and reliably across heterogeneous systems, organisations, and technical boundaries.

> **Official definition:** "Supports the vision of Boundaryless Information Flow by providing a model and taxonomy for information integration services."

The III-RM addresses the reality that most enterprises have:
- Multiple heterogeneous systems that do not naturally communicate
- Organisational silos preventing information sharing
- Legacy systems with incompatible data formats
- External partners needing controlled access to enterprise data

The III-RM provides ABBs that bridge these gaps.

### 3.2 Boundaryless Information Flow

**Boundaryless Information Flow** is The Open Group's vision for the ideal information environment:

```diagram
{
  "type": "columns",
  "title": "Boundaryless Information Flow — the vision",
  "columns": [
    {
      "title": "Without Boundaryless Information Flow",
      "tone": "fail",
      "chips": [
        "ERP system",
        "CRM system",
        "SCM system"
      ],
      "items": [
        "Silos — no integration between systems",
        "Manual re-entry; delays; errors"
      ]
    },
    {
      "title": "With Boundaryless Information Flow (III-RM)",
      "tone": "pass",
      "chips": [
        "ERP system",
        "CRM system",
        "SCM system",
        "Portal system"
      ],
      "items": [
        "Every system connects through III-RM Integration Services",
        "Information flows freely; single source of truth"
      ]
    }
  ]
}
```

### 3.3 III-RM Structure — Full Architecture

```diagram
{
  "type": "layers",
  "title": "Integrated Information Infrastructure Reference Model (III-RM) — high-level view",
  "layers": [
    {
      "row": [
        {
          "title": "Business Applications",
          "tone": "accent",
          "chips": [
            "Information Provider Applications",
            "Brokering Applications",
            "Information Consumer Applications"
          ]
        },
        {
          "title": "Infrastructure Applications",
          "chips": [
            "Development Tools",
            "Management Utilities"
          ]
        }
      ]
    },
    {
      "title": "Application Platform Interface"
    },
    {
      "title": "Application Platform",
      "text": "Platform services that let information flow between the applications",
      "side": "Qualities apply across the platform.",
      "tone": "pass"
    },
    {
      "title": "Communications Infrastructure Interface"
    },
    {
      "title": "Communications Infrastructure"
    }
  ],
  "notes": [
    "The III-RM is a subset of the TRM focused on Boundaryless Information Flow: getting information to the right people at the right time."
  ],
  "source": {
    "label": "TOGAF Standard — Architecture Content: Reference Models",
    "url": "https://pubs.opengroup.org/togaf-standard/arch-content/chap32.html"
  }
}
```


```diagram
{
  "type": "layers",
  "title": "III-RM complete structure",
  "layers": [
    {
      "title": "Business Applications",
      "chips": [
        {
          "label": "Brokering Applications",
          "note": "Knowledge mgmt, collaboration"
        },
        {
          "label": "Vertical Applications",
          "note": "Industry-specific; ERP / SCM / CRM"
        },
        {
          "label": "Infrastructure Applications",
          "note": "Systems mgmt, network mgmt"
        }
      ]
    },
    {
      "title": "Integrated Information Infrastructure (III)",
      "tone": "accent",
      "chips": [
        {
          "label": "Portal / Identity Services",
          "note": "Single sign-on, unified portal, personalisation"
        },
        {
          "label": "Content Management Services",
          "note": "Documents, records, digital assets"
        },
        {
          "label": "Information Discovery Services",
          "note": "Search, cataloguing, metadata"
        },
        {
          "label": "Integration Services",
          "note": "Brokering, transformation, orchestration, process integration, directory"
        }
      ]
    },
    {
      "title": "Application Platform (TRM)",
      "text": "12 service categories from the TRM"
    },
    {
      "title": "Communications Infrastructure"
    }
  ],
  "arrows": [
    null,
    null,
    null
  ]
}
```

### 3.4 The Four III-RM Service Clusters — Complete Detail

| III-RM Service Cluster | Sub-Services | Modern SBB Examples |
|------------------------|-------------|-------------------|
| **Portal / Identity Services** | Single Sign-On (SSO), Federated Identity, User Personalisation, Role-Based Access | Okta, Azure AD B2C, Ping Identity, Keycloak |
| **Content Management Services** | Document Management, Records Management, Digital Asset Management, Web Content Management | SharePoint, Documentum, Contentful, Adobe Experience Manager |
| **Information Discovery Services** | Enterprise Search, Metadata Management, Data Catalogue, Knowledge Graph | Elasticsearch, Alation, Collibra, Apache Atlas |
| **Integration Services** | Message Brokering, Data Transformation, Process Orchestration, Event Streaming, API Management | Apache Kafka, MuleSoft, Dell Boomi, Kong, Apache Camel |

---

## 4. Comparing TRM and III-RM — The Definitive Distinction

```
TRM vs III-RM — DEFINITIVE COMPARISON
========================================

  DIMENSION              TRM                        III-RM
  ──────────────────     ────────────────────────   ────────────────────────
  Focus                  Technology PLATFORM         Information INTEGRATION
  Scope                  Infrastructure services     Application integration
  Answers                "What platform do I need?"  "How do I connect systems?"
  Position               Foundation layer            Sits ABOVE the TRM
  Granularity            Platform services           Integration patterns
  Primary user           Technology Architect        Integration Architect
  ADM Phase              Phase D (Technology Arch)   Phase C (App Arch) + D
  Goal                   Technology platform clarity Boundaryless Info Flow
  Service count          12 categories               4 clusters
  Dependency             Independent                 DEPENDS ON TRM
  Example question       "Which OS service category  "How does CRM data reach
                          covers DNS?"               the customer portal?"
```

**The relationship is vertical, not competing:**
- TRM provides the **foundation layer** (platform services, OS, network)
- III-RM provides the **integration layer** that runs ON the TRM platform
- Business Applications run ON the III-RM integration layer
- Stack order: Communications Infrastructure → TRM → III-RM → Business Applications

---

## 5. Reference Models and the Enterprise Continuum

Both reference models occupy a specific position in the Enterprise Continuum:

```
REFERENCE MODELS IN THE ENTERPRISE CONTINUUM
==============================================

  ◄─────────────────────────────────────────────────────────────────────►
  GENERIC                                                       SPECIFIC

  Foundation Architecture    Common Systems    Industry    Org-Specific
  ───────────────────────    ──────────────    ────────    ────────────
  TRM                        ↑                 ↑           ↑
  III-RM                     Extend/inherit    Extend/     Extend/
                             from TRM/III-RM   inherit     inherit
                             (e.g., cloud      (e.g.,      (ACME Corp
                             reference arch)   BIAN for    tech stack)
                                               banking)

  Architecture Repository Levels:
  ┌─────────────────────────────────────────────────────────────────┐
  │ Foundation Architecture → TRM ABBs + III-RM ABBs (most reusable)│
  ├─────────────────────────────────────────────────────────────────┤
  │ Common Systems Architecture → Cross-industry patterns           │
  ├─────────────────────────────────────────────────────────────────┤
  │ Industry Architecture → Sector-specific models                  │
  ├─────────────────────────────────────────────────────────────────┤
  │ Organisation-Specific → Your enterprise's actual architecture   │
  └─────────────────────────────────────────────────────────────────┘
```

**Key principle:** Organisations should start from Foundation Architecture (TRM/III-RM), extend to Common Systems, then Industry, then Org-Specific. This is the "continuum" — moving from generic to specific while inheriting from more generic levels.

---

## 6. Using Reference Models in the ADM

Reference Models are actively used throughout the ADM cycle:

| ADM Phase | How Reference Models Are Used |
|-----------|------------------------------|
| **Preliminary** | Establish reference model adoption policy; import TRM and III-RM into Architecture Repository |
| **Phase A: Vision** | Use TRM vocabulary when describing target state technology capabilities |
| **Phase B: Business** | III-RM Integration Services vocabulary for business process integration requirements |
| **Phase C: Application** | III-RM Portal, Content, Discovery, Integration services inform application architecture |
| **Phase C: Data** | III-RM Information Discovery Services inform data architecture |
| **Phase D: Technology** | TRM 12 categories directly used to structure Technology Architecture; each TRM category → Technology ABBs for the enterprise |
| **Phase E: Opportunities** | TRM categories guide SBB selection; III-RM integration services selected as SBBs |
| **Phase F: Migration** | Reference model alignment used to sequence technology deployment |
| **Phase G: Governance** | Compliance reviews check that deployed SBBs align with TRM/III-RM ABB expectations |

```
PHASE D EXAMPLE — TRM APPLIED
================================

  TRM Category             Enterprise ABB              Selected SBB
  ─────────────────────    ───────────────────────     ──────────────────
  Security Services    →   Enterprise Identity         Okta Workforce
                           Provider (ABB)              Identity (SBB)

  Data Management      →   Relational Database         PostgreSQL 15 on
  Services                 Service (ABB)               AWS RDS (SBB)

  Network Services     →   API Gateway Service         Kong API Gateway
                           (ABB)                       (SBB)

  System Management    →   Infrastructure              Prometheus +
  Services                 Monitoring Platform         Grafana (SBBs)
                           (ABB)
```

---

## 7. Customising Reference Models for Organisational Use

Organisations do not use TRM/III-RM verbatim — they customise them:

```
REFERENCE MODEL CUSTOMISATION PROCESS
========================================

  Step 1: Import
  ──────────────
  Import TRM and III-RM into Architecture Repository
  as the Foundation Architecture level

  Step 2: Review and Tailor
  ─────────────────────────
  Review each TRM category and III-RM cluster
  • Relevant? → Retain as-is
  • Needs extension? → Add sub-categories
  • Not applicable? → Mark as "out of scope" (document why)
  • Missing? → Add new categories specific to your industry

  Step 3: Map to Existing Technology
  ────────────────────────────────────
  Map current technology SBBs to TRM categories
  Identify gaps where no SBB exists for a TRM category

  Step 4: Define Enterprise ABBs
  ────────────────────────────────
  Define enterprise-specific ABBs within each TRM category
  These become the Organisation-Specific Architecture level

  Step 5: Populate Standards Information Base
  ────────────────────────────────────────────
  Select approved SBBs for each ABB
  Publish in SIB; communicate to all architects

  EXAMPLE:
  TRM: "User Interface Services"
  Enterprise ABB: "Customer Web Channel"
  Enterprise SBB: "React 18 + TypeScript (SIB approved)"
  Enterprise SBB: "iOS Native Swift (SIB approved)"
  Enterprise SBB: "Android Kotlin (SIB approved)"
```

---

## 8. Reference Models and Industry Standards

The TRM and III-RM deliberately align with major industry standards to enable interoperability:

| TRM Category | Key Standards Referenced |
|-------------|-------------------------|
| Data Management Services | SQL, JDBC, ODBC, OData, SPARQL |
| Data Interchange Services | XML, JSON, Avro, Protocol Buffers, EDI |
| Network Services | TCP/IP, HTTP/S, DNS, LDAP, SMTP |
| Security Services | OAuth 2.0, OIDC, SAML 2.0, X.509, TLS 1.3 |
| User Interface Services | HTML5, CSS3, W3C WCAG 2.1, REST |
| Distributed Computing Services | gRPC, REST, GraphQL, WebSockets |

| III-RM Cluster | Key Standards Referenced |
|---------------|-------------------------|
| Portal / Identity | SAML 2.0, OAuth 2.0, OIDC, FIDO2 |
| Content Management | CMIS, Dublin Core, OAI-PMH |
| Information Discovery | OWL, RDF, SPARQL, OpenSearch |
| Integration Services | AMQP, CloudEvents 1.0, AsyncAPI, OpenAPI 3.0 |

---

## 9. Real-World Examples Across Four Industries

### 9.1 Financial Services (European Bank — MiFID II Compliance)

**Context:** Bank applying TRM and III-RM to design its regulatory reporting infrastructure.

**TRM Application:**

| TRM Category | Enterprise ABB | Selected SBB | MiFID II Relevance |
|-------------|---------------|-------------|-------------------|
| Data Management | Trade Data Repository | Refinitiv DataScope | Stores all executed trade data; 5-year retention |
| Transaction Processing | Real-Time Trade Reporting Engine | Custom Java microservice | Submits trade reports to ESMA within T+1 |
| Security Services | Regulatory Access Control | Azure AD + custom RBAC | Role-based access to sensitive trade data |
| System Management | Regulatory Audit Platform | Splunk SIEM | Immutable audit trail for all regulatory events |

**III-RM Application:**

| III-RM Cluster | ABB | SBB | Purpose |
|---------------|-----|-----|---------|
| Integration Services | Trade Data Integration Hub | Apache Kafka + Schema Registry | Aggregates trade events from 12 trading systems |
| Information Discovery | Regulatory Data Catalogue | Apache Atlas | Tracks lineage of all reported data elements |
| Portal / Identity | Compliance Officer Portal | Custom React + Okta | Compliance monitoring dashboard |

### 9.2 Healthcare (NHS — Patient Data Integration)

**Context:** NHS applying III-RM to enable cross-trust patient data sharing.

**III-RM Application:**

| III-RM Cluster | Healthcare ABB | NHS SBB | Purpose |
|---------------|---------------|---------|---------|
| Integration Services | NHS FHIR Integration Platform | NHS API Platform (APIM) | FHIR R4 API gateway for all clinical data exchange |
| Information Discovery | Patient Data Catalogue | NHS Data Dictionary | Standardised clinical data definitions |
| Portal / Identity | NHS Login | NHS One Login Service | Single patient identity across all NHS services |
| Content Management | Clinical Document Repository | NHS Spine Document Store | Structured clinical notes in CDA format |

**TRM Application:**

| TRM Category | NHS ABB | NHS SBB |
|-------------|---------|---------|
| Security Services | Clinical Identity Management | NHS Spine IAM |
| Network Services | NHS N3/HSCN Network | Health and Social Care Network |
| Data Management | Spine Patient Data Store | NHS Spine (Oracle-based) |

### 9.3 Government (UK Cabinet Office — GDS Digital Platform)

**Context:** Government Digital Service applying TRM/III-RM to build GOV.UK platform.

**TRM Mapping:**

| TRM Category | GDS ABB | GDS SBB |
|-------------|---------|---------|
| User Interface Services | GOV.UK Frontend Framework | GOV.UK Design System (React components) |
| Security Services | GOV.UK Identity | GOV.UK One Login (OIDC) |
| Data Management | Government Data Repository | AWS S3 + Glue (GovCloud) |
| System Management | GOV.UK Platform Monitoring | Prometheus + Grafana (GDS hosted) |

**III-RM Mapping:**

| III-RM Cluster | GDS ABB | GDS SBB |
|---------------|---------|---------|
| Integration Services | Cross-Government API Platform | GOV.UK API catalogue + Kong |
| Portal / Identity | Citizen Identity Hub | GOV.UK One Login |
| Information Discovery | Government Data Discovery | data.gov.uk (CKAN-based) |

### 9.4 Retail (Global Retailer — Omnichannel Platform)

**Context:** Retailer applying III-RM to integrate 18 systems across digital and physical channels.

**III-RM Application:**

| III-RM Cluster | Retail ABB | Selected SBB | Business Purpose |
|---------------|-----------|-------------|-----------------|
| Integration Services | Retail Event Bus | Apache Kafka + Confluent Schema Registry | Real-time inventory events; order state machine |
| Portal / Identity | Customer Identity Platform | Auth0 (Okta) | Single customer identity across web, app, in-store |
| Content Management | Product Content Hub | Contentful (headless CMS) | Single source of truth for product descriptions |
| Information Discovery | Product Search Platform | Elasticsearch 8.x + custom ML ranking | Personalised product discovery; 200ms response time |

**TRM Application:**

| TRM Category | Retail ABB | Selected SBB |
|-------------|-----------|-------------|
| Transaction Processing | Order Management Engine | Custom Kotlin microservices |
| Data Management | Retail Data Platform | Snowflake (warehouse) + PostgreSQL (operational) |
| Network Services | Global CDN | Cloudflare (30+ PoPs for sub-100ms global delivery) |

---

## 10. Reference Models and the Standards Information Base

The Standards Information Base (SIB) is directly informed by TRM and III-RM:

```
TRM/III-RM → SIB RELATIONSHIP
================================

  TRM Category: "Security Services"
          │
          ▼
  Enterprise ABBs defined:
  • Identity Provider
  • Certificate Authority
  • SIEM Platform
          │
          ▼
  SIB Entries (approved SBBs):
  ┌────────────────────────────────────────────────────────────────┐
  │ Identity Provider: Okta Workforce Identity 2024.x (APPROVED)  │
  │ Certificate Authority: AWS Certificate Manager (APPROVED)      │
  │ Certificate Authority: DigiCert Enterprise (APPROVED)          │
  │ SIEM Platform: Splunk Enterprise Security (APPROVED)           │
  │ SIEM Platform: Microsoft Sentinel (APPROVED — Azure only)      │
  │ Identity Provider: Active Directory (APPROVED — on-prem legacy)│
  │ Identity Provider: Ping Identity — DEPRECATED; migrate by 2026 │
  └────────────────────────────────────────────────────────────────┘

  PRINCIPLE: Every TRM category should have at least one
  pre-approved SBB in the SIB. Gaps in SIB coverage indicate
  governance risk — architects must seek ad hoc approval for
  each project.
```

---

## 11. Reference Model Governance

Reference Models are governed artefacts in the Architecture Repository:

```
REFERENCE MODEL GOVERNANCE LIFECYCLE
======================================

  Initial Adoption            Review Cycle             Update Triggers
  ──────────────────          ─────────────────        ───────────────────
  • Preliminary Phase         • Annual review           • New TOGAF version
  • Architecture Board        • Technology refresh      • Industry standard
    approves adoption           assessment                change
  • Stored in Architecture    • Architecture Board      • New technology
    Repository                  reviews updates           category required
  • Communicated to all       • SIB refreshed to        • Regulatory
    architects                  reflect current SBBs      requirement

  OWNER: Architecture Function (Chief Architect or Architecture Board)
  FREQUENCY: Annual review minimum; triggered review on major tech shift
```

---

## 12. Common Mistakes and Examiner Traps

| # | Mistake | Correct Understanding |
|---|---------|----------------------|
| 1 | Saying III-RM replaces TRM | III-RM EXTENDS the TRM; it sits above TRM; both are needed |
| 2 | Confusing TRM with a technology product catalogue | TRM is an ABB taxonomy (what services are needed); NOT a product list (SBBs) |
| 3 | Thinking TRM has more than 12 categories | TRM has exactly 12 service categories in the Application Platform |
| 4 | Believing reference models are only used in Phase D | TRM used in Phase D; III-RM relevant in Phases C and D; both relevant throughout |
| 5 | Confusing "Boundaryless Information Flow" as a TOGAF concept with cloud | Boundaryless Information Flow is about integration across organisational/system silos; cloud is one enabler, not the definition |
| 6 | Thinking reference models are mandatory to adopt verbatim | Reference models are STARTING POINTS; organisations customise and extend them |
| 7 | Placing TRM and III-RM at Organisation-Specific level | Both are at FOUNDATION ARCHITECTURE level — the most generic end of Enterprise Continuum |
| 8 | Confusing SIB with the TRM | SIB = approved technology standards (SBBs); TRM = taxonomy of service categories (ABBs) |
| 9 | Believing III-RM is about the internet/web | III-RM addresses internal and external information integration; web is one channel but not the scope |
| 10 | Thinking reference models are only for large enterprises | Reference models apply to organisations of any size; smaller orgs use a subset of the 12 TRM categories |

---

## 13. Frequently Confused Concepts

| Concept A | Concept B | Key Distinction |
|-----------|-----------|-----------------|
| **TRM** | **III-RM** | TRM = technology platform services (12 categories, infrastructure focus); III-RM = information integration services (4 clusters, runs ON TRM) |
| **TRM** | **Standards Information Base (SIB)** | TRM = taxonomy of ABBs (WHAT services are needed); SIB = list of approved SBBs (WHICH products are permitted) |
| **Foundation Architecture** | **Organisation-Specific Architecture** | Foundation = TRM/III-RM (most generic, universally applicable); Organisation-Specific = your enterprise's actual implemented architecture |
| **Reference Model** | **Reference Architecture** | Reference Model = taxonomy of generic components (TRM/III-RM); Reference Architecture = opinionated implementation pattern for a specific context |
| **Boundaryless Information Flow** | **API-first architecture** | Boundaryless Information Flow = vision of unrestricted information exchange across all boundaries; API-first = specific implementation approach supporting that vision |
| **Application Platform Interface** | **Application Programming Interface (API)** | API in TRM context = interface layer between Business Applications and Application Platform (TRM concept); API in general IT = programmatic interface to a software component |

---

## 14. Foundation Exam Questions and Model Answers

**Q1. What are the two reference models provided by TOGAF?**
A: The **Technical Reference Model (TRM)** and the **Integrated Information Infrastructure Reference Model (III-RM)**. The TRM provides a taxonomy of technology platform services; the III-RM provides information integration services enabling Boundaryless Information Flow.

**Q2. Where do TRM and III-RM sit in the Enterprise Continuum?**
A: At the **Foundation Architecture** level — the leftmost, most generic end of the Enterprise Continuum. They represent the most universally applicable, industry-agnostic architecture patterns. Organisations extend them to create Common Systems, Industry-Specific, and Organisation-Specific architectures.

**Q3. How many service categories does the TOGAF TRM Application Platform contain?**
A: **Twelve (12)** service categories: Data Management, Data Interchange, Transaction Processing, Network Services, Operating System Services, Security Services, Location and Directory Services, User Interface Services, System Management Services, Software Engineering Services, Graphics and Imaging Services, and Distributed Computing Services.

**Q4. What is the relationship between the TRM and the III-RM?**
A: The **III-RM sits on top of the TRM** — they are complementary and hierarchical. The TRM provides the foundational technology platform; the III-RM provides information integration services that run on the TRM platform. The stack is: Communications Infrastructure → TRM Application Platform → III-RM Integration Services → Business Applications.

**Q5. What is the concept of "Boundaryless Information Flow" that the III-RM supports?**
A: **Boundaryless Information Flow** is The Open Group's vision of an information environment where any authorised person or system can access the information they need, where and when they need it, regardless of organisational, system, or technical boundaries. The III-RM provides the ABBs (integration services, portal, content management, discovery) that enable this vision.

**Q6. How does an organisation use the TRM in ADM Phase D?**
A: In **Phase D (Technology Architecture)**, the organisation maps the TRM's 12 service categories to their enterprise context. For each relevant TRM category, they define enterprise-specific Technology ABBs, then select SBBs (specific products) to realise each ABB. The TRM provides the structural framework and vocabulary; the organisation adds specificity.

**Q7. What are the four service clusters of the III-RM?**
A: (1) **Portal / Identity Services** — single sign-on, federated identity, personalisation; (2) **Content Management Services** — document management, records management, digital assets; (3) **Information Discovery Services** — enterprise search, metadata management, data cataloguing; (4) **Integration Services** — message brokering, data transformation, process orchestration, event streaming.

**Q8. How are TRM/III-RM related to the Standards Information Base (SIB)?**
A: The TRM and III-RM provide the **ABB taxonomy** (what categories of technology services are needed). The **SIB** lists the approved **SBBs** — specific technology products and standards — that are permitted to realise those ABBs. The TRM/III-RM defines the what; the SIB defines the which.

**Q9. Are TRM and III-RM mandatory to use exactly as published?**
A: No. They are **starting points** (Foundation Architecture level). Organisations customise and extend them: adding sub-categories for industry-specific needs, marking irrelevant categories as out-of-scope, and extending with organisation-specific ABBs. The goal is a coherent, complete ABB taxonomy; the TRM/III-RM provide the foundation.

**Q10. In which layer of the TRM do Business Applications sit?**
A: **Above** the Application Platform — Business Applications are not part of the Application Platform itself. The TRM structure is: Communications Infrastructure (bottom) → Application Platform (12 categories) → Business Applications (top). Business Applications access platform services through the Application Platform Interface (API) layer.

---

## 15. Practitioner Scenarios

### Scenario 1: Applying TRM to a Legacy Modernisation Programme

**Background:** A UK utility company (electricity distribution) is modernising 23-year-old SCADA infrastructure alongside customer-facing digital systems. The CTO wants a unified Technology Architecture. The Architecture team has been asked to use TOGAF TRM as the foundation.

**Task:** Describe how you would apply the TRM to structure the Technology Architecture for this programme.

**Model Answer:**

**Step 1 — TRM Tailoring for Utilities Context.**
Review all 12 TRM categories against the utility company's context:
- All 12 categories are relevant (both SCADA and customer systems need them)
- Add utility-specific sub-categories: "Real-Time Control Services" under Transaction Processing (for SCADA real-time constraints); "OT/IT Convergence Services" under Network Services (for OT network security)

**Step 2 — Map Current Technology (Baseline).**
For each TRM category, document current SBBs:

| TRM Category | Legacy SBB (Baseline) | Issues |
|-------------|----------------------|--------|
| Data Management | Oracle 11g (EoL 2020) | Unsupported; security risk |
| Network Services | Proprietary SCADA network | Air-gapped; no IT integration |
| Security Services | Local AD per site (47 sites) | No enterprise SSO; 47 separate admin domains |
| User Interface | Internet Explorer 11 | EoL; no mobile support |

**Step 3 — Define Target ABBs (per TRM Category).**
Define enterprise ABBs for each category:
- "Enterprise Identity Provider" (from Security Services category)
- "Industrial IoT Data Platform" (new sub-category under Data Management)
- "OT/IT Converged Network" (from Network Services category)
- "Multi-Channel Digital Platform" (from User Interface Services)

**Step 4 — Select Target SBBs (Phase E).**
Map ABBs to SBBs, applying Architecture Principles:

| ABB | Selected SBB | Rationale |
|-----|-------------|-----------|
| Enterprise Identity Provider | Okta Workforce Identity | Replaces 47 local ADs; cloud-hosted; supports MFA |
| Industrial IoT Data Platform | OSIsoft PI (now AVEVA) | Industry standard for OT data; SCADA integration |
| OT/IT Converged Network | Cisco SD-WAN + Purdue Model segmentation | Security by Design; OT/IT isolation with controlled data flow |
| Multi-Channel Digital Platform | React + GOV.UK design patterns | Mobile-first; accessibility compliant |

**Step 5 — Gap Analysis using TRM.**
Compare baseline SBBs against target SBBs per TRM category:
- 5 categories: significant gap (new SBBs needed)
- 4 categories: enhancement (same SBB, upgrade)
- 3 categories: retain (no change required)

The TRM structure ensures every technology area is assessed — no gaps in analysis coverage.

---

### Scenario 2: Using III-RM to Design an Information Integration Strategy

**Background:** A National Health Service Trust has 14 clinical systems (EHR, PAS, PACS, Lab systems, Pharmacy, etc.) that do not currently share data. Clinicians must log into multiple systems to access a complete patient picture. Patient safety incidents have been linked to information silos.

**Task:** Apply the III-RM to design an information integration strategy.

**Model Answer:**

**Step 1 — Map Clinical Systems to III-RM Requirements.**
Each clinical system failure maps to a III-RM gap:

| Clinical Problem | III-RM Gap | III-RM Cluster |
|-----------------|-----------|---------------|
| 14 separate logins | No single identity | Portal / Identity Services |
| No cross-system patient view | No information discovery | Information Discovery Services |
| Systems can't exchange data | No integration layer | Integration Services |
| No single patient record location | No content management | Content Management Services |

**Step 2 — Define III-RM ABBs for NHS Trust.**
Using III-RM clusters as the framework:

| III-RM Cluster | NHS Trust ABB |
|---------------|--------------|
| Portal / Identity | NHS Trust Clinician Identity Platform (SSO across all 14 systems) |
| Content Management | Clinical Document Repository (single location for clinical notes) |
| Information Discovery | Patient Data Discovery Service (search across all systems by NHS number) |
| Integration Services | Clinical Integration Platform (HL7 FHIR R4 messaging between all systems) |

**Step 3 — Select SBBs using NHS-approved standards.**
Applying "Interoperability" Architecture Principle (HL7 FHIR mandatory):

| ABB | Selected SBB | NHS Mandate |
|-----|-------------|------------|
| Clinician Identity Platform | NHS Login (NHS Digital service) | NHS mandatory; supports Smart Card |
| Clinical Document Repository | MESH (Message Exchange for Social Care and Health) | NHS standard |
| Patient Data Discovery | NHS Spine Patient Demographics Service (PDS) | Single national patient index |
| Clinical Integration Platform | NHS API Platform (MuleSoft-based) | NHS Digital approved; FHIR R4 |

**Step 4 — Design Boundaryless Information Flow for the Trust.**
With all four III-RM clusters implemented:
- Clinician logs in once via NHS Login (Portal/Identity) → SSO to all 14 systems
- Patient search via PDS (Information Discovery) → finds patient across all systems
- Clinical notes stored in MESH (Content Management) → accessible to any authorised system
- Clinical Integration Platform (Integration Services) → real-time event notifications (lab result → EHR)

**Patient safety outcome:** Complete patient timeline available in under 10 seconds from any clinical system; no system-switching required; estimated 23% reduction in medication errors (based on similar NHS implementations).

**Lesson:** III-RM provides the framework to diagnose integration failures and design the solution. Each III-RM cluster maps directly to a type of information boundary that the architecture must dissolve.

---

## 16. Revision Sheet

```
╔══════════════════════════════════════════════════════════════════════════════╗
║           REFERENCE MODELS (TRM & III-RM) — RAPID REVISION SHEET           ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  TWO TOGAF REFERENCE MODELS:                                                ║
║  1. TRM  — Technical Reference Model (PLATFORM services)                    ║
║  2. III-RM — Integrated Information Infrastructure RM (INTEGRATION services)║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  POSITION: Foundation Architecture level — leftmost in Enterprise Continuum ║
║  NATURE: Pre-built ABB collections (NOT SBBs; NOT product catalogues)       ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  TRM STRUCTURE:                                                              ║
║  Business Applications                                                       ║
║    → Application Platform (12 categories) ← APPLICATION PLATFORM INTERFACE ║
║      └── Data Mgmt · Data Interchange · Transaction Processing               ║
║          Network Services · OS Services · Security Services                  ║
║          Location/Directory · User Interface · System Management             ║
║          Software Engineering · Graphics/Imaging · Distributed Computing     ║
║    → Communications Infrastructure ← COMMUNICATIONS INFRASTRUCTURE IF       ║
║                                                                              ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  III-RM STRUCTURE (sits ABOVE TRM):                                          ║
║  4 Service Clusters:                                                         ║
║  1. Portal / Identity Services (SSO, federated identity)                    ║
║  2. Content Management Services (documents, records, digital assets)        ║
║  3. Information Discovery Services (search, metadata, data catalogue)       ║
║  4. Integration Services (messaging, transformation, orchestration)         ║
║                                                                              ║
║  PURPOSE: Enable BOUNDARYLESS INFORMATION FLOW                               ║
║  (information flows freely across org and system boundaries)                 ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  TRM vs III-RM:                                                              ║
║  TRM = WHAT platform services exist                                          ║
║  III-RM = HOW information integrates across systems (runs ON the TRM)       ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  ADM USE:                                                                    ║
║  Phase D → TRM (Technology Architecture)                                     ║
║  Phase C + D → III-RM (App + Tech Architecture)                             ║
╠══════════════════════════════════════════════════════════════════════════════╣
║  EXAM TRAPS:                                                                 ║
║  ✗ III-RM replaces TRM → WRONG (III-RM extends/sits above TRM)             ║
║  ✗ TRM has product lists → WRONG (TRM has ABBs; SIB has approved SBBs)     ║
║  ✗ TRM has more than 12 categories → WRONG (exactly 12)                     ║
║  ✗ Foundation Architecture = org-specific → WRONG (most generic level)      ║
║  ✗ Reference models must be used verbatim → WRONG (starting points only)    ║
╚══════════════════════════════════════════════════════════════════════════════╝
```

---

> **Official TOGAF Reference:** https://pubs.opengroup.org/togaf-standard/arch-content/chap32.html
> **Architecture Content Framework:** https://pubs.opengroup.org/togaf-standard/arch-content/
> **TOGAF Standard Overview:** https://www.opengroup.org/togaf
> **Open Group Boundaryless Information Flow:** https://www.opengroup.org/bif
> *TOGAF® is a registered trademark of The Open Group.*

---

## 17. Key Terms — Definition vs What It Is NOT

> **Two accuracy flags for this topic.**
> **(1) Continuum placement.** The TOGAF Standard places the **TRM at the Foundation Architecture** level, but describes the **III-RM as a Common Systems Architecture** in Enterprise Continuum terms. Material that places *both* at Foundation level is a common simplification — if a question offers both options, TRM → Foundation, III-RM → Common Systems.
> **(2) Relationship.** The Standard describes the III-RM as **"a subset of the TRM in terms of overall scope, but which expands certain parts"** — notably the business and infrastructure applications parts. "Sits on top of the TRM" is a teaching shorthand, not the Standard's wording.
> **(3) TOGAF 10 status.** Reference models were **moved out of the Standard's fundamental content** in the 10th Edition and retained as supporting material in the TOGAF Library.

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Reference Model** | An abstract framework of concepts and relationships providing a common vocabulary and a starting point for architecture | NOT a target architecture — a reference model is a *template*, not a design |
| **TRM (Technical Reference Model)** | A model and taxonomy of generic platform services, providing a common vocabulary for technology architecture | NOT mandatory, and NOT a product architecture; it is a **completeness check** |
| **Application Platform** | The central TRM layer providing the services that applications consume | NOT the applications themselves |
| **Application Platform Interface** | The TRM interface between application software and the platform | NOT the Communications Infrastructure Interface, which sits below the platform |
| **III-RM** | Integrated Information Infrastructure Reference Model — supports **Boundaryless Information Flow**, focusing on integration and information access | NOT a technology stack model; its concern is *information flow across boundaries* |
| **Boundaryless Information Flow** | The Open Group vision of information moving across organizational and system boundaries to the people who need it | NOT the same as system integration — it is the **business objective** integration serves |
| **Foundation Architecture** | The most generic level of the Architecture Continuum, where the TRM sits | NOT the "best" architecture — generic means least specific |
| **Common Systems Architecture** | Cross-industry but non-universal architecture, where the **III-RM** sits | NOT industry-specific and NOT organization-specific |

---

## 18. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Reference Models |
|--------|-----------------------------------|
| **ADM** | The TRM supports **Phase D** as a completeness taxonomy; the III-RM informs **Phase C** information and integration architecture |
| **Architecture Content Framework** | Reference models supply ready-made structures that artifacts can be built against |
| **Content Metamodel** | Reference model categories map onto technology and application component entities |
| **Enterprise Continuum** | Reference models **are** the generic end of the Continuum — TRM at Foundation, III-RM at Common Systems |
| **Architecture Repository** | Held in the **Reference Library** for reuse across engagements |
| **Architecture Governance** | Reference models help the board judge whether an architecture has material gaps |
| **Capability-Based Planning** | Generic service taxonomies help confirm no enabling capability has been overlooked |

---

## 19. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | What each model is for; where each sits on the Continuum | Whether to adopt a reference model, and which one, in a described situation |
| **Typical stem** | "Which of the following correctly describes the III-RM?" | "A health provider must exchange records with external organizations. Which reference source should be used?" |
| **Correct-answer signal** | TRM = platform service taxonomy; III-RM = Boundaryless Information Flow | Prefer the **most specific applicable** model — an industry model (e.g. HL7 FHIR) over a generic one, per reuse before reinvent |
| **Distractor style** | Swapping TRM and III-RM purposes; misplacing them on the Continuum | Options that build bespoke models when an industry standard exists |

**Flag:** Foundation may still test TRM/III-RM detail because it is long-standing syllabus material, **even though TOGAF 10 moved reference models out of core content**. Practitioner rarely tests the models themselves — it tests the *reuse decision*: generic model, industry model, or bespoke.

---

## 20. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| TRM vs III-RM purpose | TRM = **platform services taxonomy**; III-RM = **Boundaryless Information Flow / integration** |
| TRM vs III-RM placement | TRM = **Foundation**; III-RM = **Common Systems** (per the Standard) |
| III-RM relationship to TRM | A **subset in overall scope that expands certain parts** — not a layer sitting on top |
| Reference model vs target architecture | Reference model = **generic template**; target = **your specific design** |
| TRM as mandatory | It is a **checking aid**, never a compliance requirement |
| Boundaryless Information Flow | A **business vision**, not a technology |
| TOGAF 10 status | Reference models are **no longer part of core fundamental content** |
| Which phase uses which | TRM → **Phase D**; III-RM → **Phase C** information/integration |

---

## 21. 30-Second Memory Aid

**Purpose split — "TRM = the platform. III-RM = the plumbing between organizations."**

**Continuum placement — "T before I": **T**RM sits at **F**oundation (most generic); **I**II-RM sits one step in, at **C**ommon Systems.

```
+======================================================================+
| REFERENCE MODELS - ONE BOX                                           |
+======================================================================+
| TRM  - Technical Reference Model                                     |
|   WHAT : taxonomy + graphic of generic PLATFORM SERVICES             |
|   USE  : Phase D completeness check ("have we missed a service?")    |
|   WHERE: FOUNDATION Architecture level                               |
|   KEY  : Application Platform + Application Platform Interface       |
|                                                                      |
| III-RM - Integrated Information Infrastructure Reference Model       |
|   WHAT : model for BOUNDARYLESS INFORMATION FLOW                     |
|   USE  : Phase C information access + integration                    |
|   WHERE: COMMON SYSTEMS Architecture level (per the Standard)        |
|   REL  : a SUBSET of the TRM in scope that EXPANDS certain parts     |
+======================================================================+
| TOGAF 10: reference models MOVED OUT of core fundamental content     |
+======================================================================+
| x Do not swap their purposes                                         |
| x "III-RM sits on top of the TRM" is shorthand, not Standard wording |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/
