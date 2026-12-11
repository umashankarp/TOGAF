# 03 — Architecture Content Framework

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `03_Architecture_Content_Framework.md` + `Session_15_Architecture_Content_Framework.md`
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — Part IV: Architecture Content Framework*
> https://pubs.opengroup.org/togaf-standard/arch-content/

---

## 1. Definition

The **Architecture Content Framework** is TOGAF's structured model for categorizing and organizing everything architects produce during the ADM. It answers:

> *"When the ADM runs, what exactly does it create — and how do all those outputs relate to each other?"*

Think of it as a **filing and classification system for an architect's work products**. Without it, teams produce inconsistent, disconnected outputs with no clear relationships; with it, every work product has a defined type, a clear home in a deliverable, and traceable relationships to building blocks.

The framework has three layers:
- **Deliverables** — formally agreed, contractual phase outputs
- **Artifacts** — granular work products (catalogs, matrices, diagrams) within deliverables
- **Building Blocks** — reusable capability components (ABBs and SBBs)

It is underpinned by a metamodel that defines the detailed entity types and relationships between all content objects.

> **TOGAF 10 naming.** The 10th Edition separates two ideas that TOGAF 9 combined: the **TOGAF Content Framework** (which models the *deliverables* and work products) and the **TOGAF Enterprise Metamodel** (which models the *enterprise entities* such as actors, processes, applications and technology, and their relationships). They are described in the *Architecture Content* document, chapter "Content Framework and Enterprise Metamodel". Much of this guide and most training material still say "Content Metamodel" for the metamodel; in the exam, expect either term.

> **Source:** The Open Group, TOGAF Standard 10th Edition, Part IV: Architecture Content Framework — https://pubs.opengroup.org/togaf-standard/arch-content/toc.html

---

## 2. The Three-Layer Structure

```diagram
{
  "type": "layers",
  "title": "Architecture Content Framework — how the work products relate",
  "layers": [
    {
      "title": "Architecture Development Method (ADM)",
      "text": "The phases A–H that do the architecture work",
      "tone": "accent"
    },
    {
      "title": "Deliverables",
      "text": "Contractually specified, formally reviewed, agreed and signed off by stakeholders (e.g. Architecture Vision, SoAW, ADD)"
    },
    {
      "title": "Artifacts",
      "text": "Architectural work products that describe one aspect of the architecture",
      "chips": [
        "Catalogs — lists of things",
        "Matrices — relationships between things",
        "Diagrams — pictures of things"
      ]
    },
    {
      "title": "Building Blocks",
      "text": "Potentially re-usable components of business, IT or architectural capability",
      "chips": [
        "Architecture Building Blocks (ABBs)",
        "Solution Building Blocks (SBBs)"
      ]
    }
  ],
  "arrows": [
    "produces",
    "which contain",
    "which describe"
  ],
  "source": {
    "label": "TOGAF Standard — Architecture Content",
    "url": "https://pubs.opengroup.org/togaf-standard/arch-content/"
  }
}
```

```diagram
{
  "type": "columns",
  "title": "Content Framework — areas of the content metamodel",
  "columns": [
    {
      "title": "Architecture Principles, Vision and Requirements",
      "items": [
        "Preliminary",
        "Architecture Vision",
        "Architecture Requirements"
      ],
      "tone": "accent"
    },
    {
      "title": "Business Architecture",
      "items": [
        "Motivation, organization",
        "Function, capability, value stream",
        "Business services and processes"
      ]
    },
    {
      "title": "Information Systems Architectures",
      "items": [
        "Data Architecture",
        "Application Architecture"
      ]
    },
    {
      "title": "Technology Architecture",
      "items": [
        "Platform services",
        "Logical and physical technology components"
      ]
    },
    {
      "title": "Architecture Realization",
      "items": [
        "Opportunities, solutions and migration planning",
        "Implementation governance"
      ],
      "tone": "pass"
    }
  ],
  "source": {
    "label": "TOGAF Standard — Architecture Content",
    "url": "https://pubs.opengroup.org/togaf-standard/arch-content/"
  }
}
```


```
+========================================================+
||               ARCHITECTURE CONTENT FRAMEWORK          ||
||                                                       ||
||  LAYER 3: DELIVERABLES                                ||
||  ┌────────────────────────────────────────────┐       ||
||  │ Contractually agreed, formally reviewed,   │       ||
||  │ signed-off outputs from ADM phases         │       ||
||  │ (Architecture Vision, ADD, SoAW, Contract) │       ||
||  └──────────────────────┬─────────────────────┘       ||
||                         │ contains                    ||
||  LAYER 2: ARTIFACTS                                   ||
||  ┌────────────────────────────────────────────┐       ||
||  │ Granular work products within deliverables │       ||
||  │ Type 1: Catalogs (lists of things)         │       ||
||  │ Type 2: Matrices (relationships)           │       ||
||  │ Type 3: Diagrams (visual pictures)         │       ||
||  └──────────────────────┬─────────────────────┘       ||
||                         │ describe/reference          ||
||  LAYER 1: BUILDING BLOCKS                             ||
||  ┌────────────────────────────────────────────┐       ||
||  │ Reusable capability components             │       ||
||  │ ABBs = Architecture Building Blocks (WHAT) │       ||
||  │ SBBs = Solution Building Blocks (HOW)      │       ||
||  └────────────────────────────────────────────┘       ||
+========================================================+
```

**Hierarchy rule:**
- Deliverables *contain* Artifacts
- Artifacts *describe and reference* Building Blocks
- Building Blocks are the fundamental units architectures are composed of

---

## 3. Deliverables — Complete Reference

A **Deliverable** is a work product **formally agreed** between the architect (or Architecture Board) and the sponsor, produced and signed off at the end of a phase or major milestone. It is the "contractual invoice" — agreed upfront in the Statement of Architecture Work or Architecture Contract.

**Properties of a deliverable:**
- Formally reviewed and approved
- Contractually agreed (appears in the Statement of Architecture Work or Architecture Contract)
- Has a defined owner and audience
- Archived in the Architecture Repository (Architecture Landscape)

| ADM Phase | Key Deliverable(s) | Nature |
|-----------|-------------------|--------|
| **Preliminary** | Architecture Principles, Tailored ADM, Architecture Governance Framework | Foundational documents |
| **A** | Architecture Vision, Statement of Architecture Work, Stakeholder Map | Authorization + vision |
| **B** | Business Architecture (in ADD), Architecture Requirements Specification | Domain architecture |
| **C** | Data Architecture (in ADD), Application Architecture (in ADD), Specs | Domain architecture |
| **D** | Technology Architecture (in ADD), Technology Requirements Specification | Domain architecture |
| **E** | Architecture Roadmap (v1), Transition Architecture definitions, Work Packages | Transition planning |
| **F** | Implementation & Migration Plan, finalized Transition Architectures | Delivery planning |
| **G** | Architecture Contracts (per project), Architecture Compliance Assessments | Governance |
| **H** | Updated ADD and Architecture Repository, Architecture Change Requests | Change management |

### The Architecture Definition Document (ADD) — Primary Deliverable

The ADD is the **primary container deliverable** produced across Phases B, C, and D. It is initiated in Phase B and extended through Phases C and D.

```
ARCHITECTURE DEFINITION DOCUMENT (ADD)
├── Section 1: ARCHITECTURE CONTEXT
│     Organisation scope, constraints, assumptions
├── Section 2: BASELINE ARCHITECTURE
│     2B: Business Architecture (as-is)
│     2D: Data Architecture (as-is)
│     2A: Application Architecture (as-is)
│     2T: Technology Architecture (as-is)
├── Section 3: TARGET ARCHITECTURE
│     3B: Business Architecture (to-be)
│     3D: Data Architecture (to-be)
│     3A: Application Architecture (to-be)
│     3T: Technology Architecture (to-be)
├── Section 4: GAP ANALYSIS
│     REAP dispositions per domain; consolidated gap matrix
└── Section 5: ARCHITECTURE VIEWS
      Executive View · Business Stakeholder View
      Technical View · Security View · Operations View
```

**ADD vs Architecture Requirements Specification:**

| Attribute | Architecture Definition Document | Architecture Requirements Specification |
|-----------|----------------------------------|----------------------------------------|
| **Nature** | Descriptive — what the architecture IS | Prescriptive — what it must DO / measurable |
| **Produced** | Phases B, C, D | Phases B, C, D (companion document) |
| **Content** | Structure, components, relationships | NFRs, performance targets, capacity, SLAs |
| **Phase G use** | Does the project implement the right architecture? | Does it meet performance/quality thresholds? |
| **Examples** | "The API gateway pattern is used for all external integrations" | "API gateway must process 10,000 TPS with <50ms p95 latency" |

---

## 4. Artifacts — Three Types in Full

An **Artifact** is a specific work product within a deliverable. It is NOT itself contractual — it is the evidence that informs a deliverable. Three types exist:

### Type 1: Catalogs

**Definition:** An ordered list of assets within a domain — the *inventory* of architecture.

| Domain | Example Catalog |
|--------|----------------|
| Business | Business Capability Catalog, Business Service Catalog, Actor Catalog |
| Data | Data Entity Catalog, Data Component Catalog |
| Application | Application Portfolio Catalog, Application Service Catalog |
| Technology | Technology Standards Catalog, Technology Portfolio Catalog |

### Type 2: Matrices

**Definition:** A grid showing relationships *between* two sets of things — the *connections* in architecture.

| Example Matrix | Relates |
|----------------|---------|
| Actor/Role Matrix | Business actors to their organizational roles |
| Business Interaction Matrix | Business functions/units to each other |
| Application/Organization Matrix | Applications to the business units they serve |
| Application/Function Matrix | Applications to business functions they support |
| Application/Technology Matrix | Applications to technology components they run on |
| Gap Analysis Matrix | All capability changes (REAP) summarized by domain |
| Data Entity/Application Matrix | Data entities to the applications that manage them |

### Type 3: Diagrams

**Definition:** A visual representation of architecture elements and relationships — the *pictures* of architecture.

| Domain | Example Diagrams |
|--------|-----------------|
| Business | Value Chain Diagram, Business Process Diagram, Organization Chart, Business Capability Map, Value Stream Map |
| Data | Conceptual Data Diagram, Logical Data Diagram, Data Dissemination Diagram, Data Lifecycle Diagram |
| Application | Application Communication Diagram, Application/User Location Diagram, Process/Application Realization Diagram |
| Technology | Environment & Locations Diagram, Network Computing Diagram, Platform Decomposition Diagram, Environments & Locations Diagram |

---

## 5. Building Blocks — ABB vs SBB

A **Building Block** is a reusable, replaceable component of business or technology capability. Like a LEGO brick: defined interfaces, interchangeable, some generic (ABB), some specific (SBB).

**Properties of a good building block:**
- Defined boundary (clear scope)
- Published interfaces (explicit interactions)
- Interoperability (works with other building blocks)
- Replaceable (can swap one SBB for another without architectural impact)

| Attribute | ABB — Architecture Building Block | SBB — Solution Building Block |
|-----------|-----------------------------------|-------------------------------|
| **What it defines** | WHAT capability is needed (abstract) | HOW it is implemented (concrete) |
| **Technology-specific** | No — technology-independent | Yes — product/version-specific |
| **Resides in** | Architecture Continuum | Solutions Continuum |
| **ADM phase** | Phases B, C, D (design phases) | Phase E (solution identification) |
| **Example (Identity)** | "Authentication & Authorization Service" | "Azure Active Directory B2C with MFA" |
| **Example (Data)** | "Enterprise Data Warehouse" | "Snowflake on AWS eu-west-1" |
| **Example (Integration)** | "API Management Gateway" | "Kong Gateway 3.4 on Kubernetes" |
| **Example (Messaging)** | "Asynchronous Messaging Bus" | "Apache Kafka 3.5 cluster" |

**Transition from ABB to SBB:**
```
PHASE B/C/D (Design):          PHASE E (Solution identification):
ABB "Authentication Service"   → SBB "Okta Identity Cloud v18.12"
ABB "Document Management"      → SBB "Microsoft SharePoint Online"
ABB "Core Banking Platform"    → SBB "Temenos Transact v.24"
ABB "Analytics Platform"       → SBB "Databricks on Azure"
```

**Make / Buy / Reuse decision for SBBs (Phase E):**
- **Make** — build custom (when no available product meets the ABB spec)
- **Buy** — procure commercial off-the-shelf (COTS) or SaaS
- **Reuse** — leverage an existing SBB from the Repository (Solutions Continuum)

---

## 6. Architecture Content Metamodel

The **Architecture Content Metamodel** (Part IV, Section 30 of the TOGAF Standard) defines the entity types and relationships between content objects. It provides:

- A formal taxonomy of what architects describe
- The relationships between entity types (e.g., "Actor *plays* Role", "Application *realizes* Function")
- Extensibility — organizations can extend the metamodel for sector-specific content

**Core entity types in the Metamodel:**

| Layer | Core Entities |
|-------|--------------|
| **Motivation** | Driver, Goal, Objective, Measure, Principle |
| **Business** | Actor, Role, Function, Process, Service, Event, Product, Contract |
| **Data** | Data Entity, Logical Data Component, Physical Data Component |
| **Application** | Application Component, Logical/Physical, Service, Interface |
| **Technology** | Node, Location, Network, Communication Path, Platform Service |
| **Implementation** | Work Package, Deliverable, Gap, Constraint |

---

## 7. Relationship Between Layers — Worked Example

```
DELIVERABLE: Architecture Definition Document (Phase B — Business Architecture section)

├── ARTIFACT: Business Capability Catalog
│     Lists: Customer Management, Product Catalogue, Order Fulfilment, Financial Reporting
│     Each capability = one ABB in the Architecture Continuum

├── ARTIFACT: Business Capability Map (Diagram)
│     Visual heat map showing capability maturity across the enterprise
│     Each cell = an ABB; red = eliminate; green = retain; amber = promote

├── ARTIFACT: Business Process / Capability Matrix
│     Shows which processes support which capabilities
│     Identifies gaps in capability coverage

└── ARTIFACT: Value Chain Diagram
      Identifies primary and support activities
      Each value-adding activity = candidate ABB
```

---

## 8. Content Framework in Each ADM Phase

| Phase | Typical Artifacts Produced |
|-------|---------------------------|
| **A** | Stakeholder Map, Architecture Vision diagram, value chain overview |
| **B** | Business Capability Catalog, Business Service Catalog, Process Flow Diagrams, Business Interaction Matrix, Org Charts |
| **C Data** | Data Entity Catalog, Logical Data Diagram, Data Dissemination Diagram, Data Entity/Application Matrix |
| **C Application** | Application Portfolio Catalog, Application Communication Diagram, Application/Organization Matrix |
| **D** | Technology Standards Catalog, Network Computing Diagram, Application/Technology Matrix, Platform Decomposition Diagram |
| **E** | Architecture Roadmap (diagram), Work Package definitions, Project Context Diagram, Transition Architecture diagrams |
| **F** | Implementation & Migration Plan (document), prioritized roadmap views |
| **G** | Compliance Assessment matrix, Architecture Contract documents |
| **H** | Change Request documents, updated Architecture Landscape diagrams |

---

## 9. Real-World Examples

| Industry | Phase | Artifacts | Building Blocks |
|----------|-------|-----------|-----------------|
| **Banking (Phase D ADD)** | Technology | Technology Standards Catalog + Application/Technology Matrix + Network Computing Diagram | ABB "Core Banking Platform" → SBB "Temenos Transact on Azure" |
| **Healthcare (Phase C ADD)** | Data + Application | Data Entity Catalog (Patient, Encounter, Prescription) + Logical Data Diagram + App Communication Diagram | ABB "Patient Identity" → SBB "NHS PDS (Personal Demographics Service)" |
| **Retail (Phase E Roadmap)** | Opportunities | Application Portfolio Catalog + Project Context Diagram + Transition Architecture diagrams | ABB "Order Management" → SBB "IBM Sterling OMS v10.0" |
| **Government (Phase G)** | Governance | Architecture Compliance Assessment matrix + per-service Gap Analysis matrix | ABB "Citizen Identity" → SBB "GOV.UK Verify / DI" |
| **Insurance (Phase B ADD)** | Business | Business Capability Map + Value Stream diagrams + Actor/Role Matrix | ABB "Claims Processing" → SBB "Majesco Claims v7" |

---

## 10. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Confusing deliverables and artifacts | A deliverable *contains* artifacts; artifacts are never standalone contractual items |
| Treating the ADD as the only deliverable | Each phase produces multiple deliverables (ADD is the primary one for B/C/D) |
| Producing artifacts nobody asked for | Tailor content to agreed viewpoints and stakeholder concerns |
| Missing the ABB→SBB distinction | ABBs in design phases B/C/D; SBBs emerge in Phase E via make/buy/reuse |
| Too many catalogs, too few diagrams | Balance all three artifact types for different audiences |
| No building-block reuse | Store and share building blocks in the Architecture Repository Solutions Continuum |
| Treating Content Framework as the Repository | Framework = classification; Repository = storage |
| ADD not updated through H | ADD is a living document; updated at every phase and by Phase H changes |

---

## 11. Frequently Confused Concepts

1. **Deliverable vs Artifact** — A deliverable is the formally reviewed, contractual output (e.g., ADD); an artifact is a granular component within it (e.g., Application Portfolio Catalog). Artifacts are never contractual in isolation.
2. **ADD vs Architecture Requirements Specification** — ADD is descriptive (what it IS); Specification is prescriptive (what it must DO and how well). Both are produced in Phases B–D and both used in Phase G compliance.
3. **ABB vs SBB** — ABBs are technology-independent capability definitions (WHAT); SBBs are product-specific implementations (HOW). ABBs → SBBs as design → solution.
4. **Content Framework vs Content Metamodel** — Framework = structural categories (deliverables/artifacts/BBs); Metamodel = detailed entity types and relationships within those categories.
5. **Content Framework vs Architecture Repository** — Framework classifies what you create; Repository stores it.

---

## 12. Foundation Exam Questions

**Q1.** Which BEST describes a Deliverable in TOGAF?
- A) A catalog of technology standards approved for use
- B) A diagram of application interactions
- C) **A work product formally agreed between architect and sponsor, reviewed and signed off at the end of an ADM phase** ✓
- D) A reusable component of architecture capability

**Q2.** Which is an example of an Artifact?
- A) Architecture Vision
- B) Statement of Architecture Work
- C) **Application Communication Diagram** ✓
- D) Architecture Contract

**Q3.** What is the main difference between an ABB and an SBB?
- A) ABBs are for business domains; SBBs are for technology domains
- B) **ABBs define WHAT capability is needed (technology-independent); SBBs define HOW it is implemented with a specific product or version** ✓
- C) ABBs are produced in Phase A; SBBs in Phase B
- D) There is no meaningful difference

**Q4.** Which is NOT one of the three artifact types in TOGAF?
- A) Catalog
- B) Matrix
- C) Diagram
- D) **Deliverable** ✓

**Q5.** The ADD is PRIMARILY produced during which phases?
- A) Preliminary and Phase A
- B) **Phases B, C, and D** ✓
- C) Phases E and F
- D) Phases G and H

**Q6.** A Gap Analysis Matrix is which type of artifact?
- A) Catalog
- B) Diagram
- C) **Matrix** ✓
- D) It is a deliverable, not an artifact

**Q7.** The Architecture Content Metamodel primarily defines:
- A) The sequence of ADM phases
- B) **The entity types and relationships between content objects in architecture** ✓
- C) The governance rules for Phase G
- D) The classification of assets in the Enterprise Continuum

**Q8.** When do ABBs transition to SBBs in the ADM?
- A) In Phase B during Business Architecture development
- B) In Phase D during Technology Architecture development
- C) **In Phase E — Opportunities & Solutions, during make/buy/reuse decisions** ✓
- D) In Phase G during compliance reviews

**Q9.** An Application Portfolio Catalog is what type of artifact?
- A) Matrix
- B) **Catalog** ✓
- C) Diagram
- D) Deliverable

**Q10.** Which document provides prescriptive (measurable) requirements that complement the ADD?
- A) Architecture Vision
- B) **Architecture Requirements Specification** ✓
- C) Statement of Architecture Work
- D) Architecture Contract

---

## 13. Practitioner Scenario

**Scenario:** An architect must document, for a logistics CTO, which applications run on which servers, which apps are being decommissioned, and which new ones are being introduced (Phase C/D work). Which combination of artifacts BEST addresses this?

- A) Business Capability Catalog and Value Chain Diagram
- B) **Application Portfolio Catalog (listing current/planned/decommissioning apps) and Application/Technology Matrix (mapping apps to the servers/platforms they run on)** ✓
- C) Data Entity Catalog and Conceptual Data Diagram
- D) Statement of Architecture Work and Architecture Contract

**Why B:** The Application Portfolio Catalog (a catalog artifact) inventories all applications with their status (current, planned, retiring); the Application/Technology Matrix (a matrix artifact) maps each application to the technology components it runs on. Together, they answer exactly the CTO's question.

---

## 14. Interview Questions

1. **What is the difference between a deliverable and an artifact?** — Deliverables are formally signed off and contractually agreed; artifacts are granular components (catalogs/matrices/diagrams) within deliverables that support their content.
2. **Name the three artifact types and give an example of each.** — Catalog (Application Portfolio Catalog), Matrix (Application/Technology Matrix), Diagram (Application Communication Diagram).
3. **What is the ADD and when is it produced?** — Primary container deliverable for Phases B, C, D; holds baseline and target architecture across all four BDAT domains plus gap analysis and architecture views.
4. **Explain ABBs vs SBBs with an example.** — "Authentication Service" (ABB — WHAT, defined in Phase B/C) → "Okta Identity Cloud" (SBB — HOW, selected in Phase E via make/buy/reuse).
5. **What is the Content Metamodel?** — The formal entity-type model defining exactly what architects describe (actors, roles, processes, services, data entities, application components, technology nodes) and the relationships between them; extends the Content Framework with precise semantics.

---

## 15. Five-Minute Revision Sheet

```
+======================================================================+
|           ARCHITECTURE CONTENT FRAMEWORK — REVISION SHEET            |
+======================================================================+
| THREE WORK-PRODUCT TYPES:                                            |
|   Deliverable  = formally signed off (Vision, ADD, SoAW, Contract)  |
|   Artifact     = granular product (Catalog / Matrix / Diagram)      |
|   Building Block = reusable capability (ABB = WHAT / SBB = HOW)     |
+----------------------------------------------------------------------+
| THREE ARTIFACT TYPES:                                                |
|   Catalog = list of things (Application Portfolio Catalog)           |
|   Matrix  = relationships between things (App/Technology Matrix)    |
|   Diagram = visual picture (Application Communication Diagram)       |
+----------------------------------------------------------------------+
| ADD (Phases B+C+D) = Baseline + Target + Gap Analysis + Views        |
|   ADD = descriptive (what it IS)                                    |
|   Arch Requirements Spec = prescriptive (what it must DO)           |
+----------------------------------------------------------------------+
| ABB → SBB TRANSITION in Phase E (make / buy / reuse):               |
|   ABB "API Gateway" → SBB "Kong Gateway 3.4 on Kubernetes"          |
|   ABBs in Architecture Continuum · SBBs in Solutions Continuum       |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Artifact != Deliverable (artifact is component; deliverable is  |
|     the formal, contractual output that contains artifacts)         |
|   x Building blocks span all BDAT, not only IT                     |
|   x Content Framework != Architecture Repository                    |
|   x ABBs in Phases B/C/D; SBBs emerge in Phase E                  |
+======================================================================+

SOURCE: https://pubs.opengroup.org/togaf-standard/arch-content/
```

---

## 16. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Architecture Content Framework** | A structured model defining the outputs of the ADM — deliverables, artifacts, and building blocks — and how they relate | NOT the ADM; the ADM is the *process*, the Content Framework is the *product specification* |
| **Deliverable** | A contractually specified work product that is formally reviewed, agreed, and signed off | NOT an artifact — a deliverable is a *container* holding artifacts |
| **Artifact** | A fine-grained architectural work product describing an aspect of the architecture; classed as **catalog, matrix, or diagram** | NOT a deliverable and NOT a building block — an artifact *describes* building blocks |
| **Building Block** | A (potentially re-usable) component of business, IT, or architectural capability | NOT an artifact — building blocks are the *things*, artifacts are the *descriptions of the things* |
| **Catalog** | A **list** of things of one entity type (e.g. Application Portfolio Catalog) | NOT a relationship view — one entity type only |
| **Matrix** | A grid showing **relationships between two entity types** (e.g. Actor/Role Matrix, Application/Data Matrix) | NOT a list and NOT a picture — its whole purpose is the *mapping* |
| **Diagram** | A **visual** rendering of architecture for stakeholder communication | NOT the authoritative model — it is a presentation of it |
| **Content Metamodel** | The formal definition of entities, their attributes, and their relationships that architecture content describes | NOT a repository and NOT a continuum — it is the *schema*, not the store or the classification |

---

## 17. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to the Architecture Content Framework |
|--------|---------------------------------------------------|
| **ADM** | Every phase names the deliverables and artifacts it produces; the Content Framework standardises them so phases interlock |
| **Content Metamodel** | The Content Framework's formal core — defines the entities that catalogs, matrices and diagrams render |
| **Enterprise Continuum** | Classifies the content produced, Foundation → Organization-Specific, so it can be found and reused |
| **Architecture Repository** | Physically stores deliverables and artifacts; the Repository's **Architecture Metamodel** component *is* the Content Metamodel in use |
| **Architecture Governance** | Deliverables are the objects of formal review and sign-off; the Governance Log records decisions taken on them |
| **Building Blocks** | ABBs and SBBs are the content artifacts describe; ABBs dominate Phases A–D, SBBs appear in Phase E |
| **Capability-Based Planning** | Capability increments are expressed through Content Framework artifacts (capability catalogs, roadmaps) so planning and architecture share one vocabulary |

---

## 18. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Which artifact type is which; deliverable vs artifact vs building block | Which *specific* artifact answers a stakeholder's concern |
| **Typical stem** | "Which artifact type shows a structural mapping such as an actor's role in a process?" | "The CFO wants to know which applications support the claims process. Which artifact should the architect produce?" |
| **Correct-answer signal** | Definitional precision — catalog = list, matrix = relationship, diagram = picture | The artifact that *directly* answers the named concern at the right level of detail |
| **Distractor style** | Swapping catalog and matrix; calling a building block an artifact | Artifacts that are real and plausible but answer a *different* stakeholder question |

**Flag:** Foundation tests the **taxonomy**; Practitioner tests **artifact selection**. When a Practitioner scenario names a stakeholder and a concern, the answer is usually a **matrix** if the concern is about relationships ("which X supports which Y") and a **catalog** if it is about inventory ("what do we have").

---

## 19. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Deliverable vs Artifact | Deliverables are **signed off**; artifacts are **contained within** them |
| Artifact vs Building Block | Artifacts **describe**; building blocks **are** |
| Catalog vs Matrix | Catalog = **one** entity type (a list); Matrix = **two** entity types (a mapping) |
| Matrix vs Diagram | Matrix = a grid you read; Diagram = a picture you show |
| Content Framework vs Content Metamodel | Framework = the **whole output model**; Metamodel = the **entity schema inside it** |
| Content Framework vs Enterprise Continuum | Framework defines **what content is**; Continuum defines **how content is classified** |
| Content Framework vs Repository | Framework is the **specification**; Repository is the **filing cabinet** |
| "The diagram is the architecture" | A diagram is a *view* of the architecture, never the architecture itself |

---

## 20. 30-Second Memory Aid

**Artifact types — "C-M-D" = List, Link, Look:**
> **C**atalog = **List** (one thing) · **M**atrix = **Link** (two things) · **D**iagram = **Look** (a picture)

**Containment — "D-A-B" nests outward-in:**
> **D**eliverable *contains* **A**rtifacts *which describe* **B**uilding Blocks

```
+======================================================================+
| ARCHITECTURE CONTENT FRAMEWORK - ONE BOX                             |
+======================================================================+
| DELIVERABLE  = contractual, signed off      (e.g. the ADD, the SoAW) |
|    contains                                                          |
| ARTIFACT     = fine-grained work product                             |
|    +-- CATALOG : list of ONE entity type   "what do we have?"        |
|    +-- MATRIX  : mapping of TWO types      "what relates to what?"   |
|    +-- DIAGRAM : visual for stakeholders   "show me"                 |
|    describes                                                         |
| BUILDING BLOCK = the actual capability component (ABB / SBB)         |
+======================================================================+
| METAMODEL = the schema  |  CONTINUUM  = the classification           |
| FRAMEWORK = the spec    |  REPOSITORY = the store                    |
+======================================================================+
| x Catalog != Matrix   x Artifact != Deliverable   x Artifact != BB   |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/arch-content/
