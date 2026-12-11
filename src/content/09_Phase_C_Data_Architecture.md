# 09 — Phase C: Data Architecture

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Source: https://pubs.opengroup.org/togaf-standard/adm/chap09.html
> Also: https://www.opengroup.org/togaf | https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Strategic Importance

**Phase C (Information Systems Architecture)** has TWO sequential sub-phases:
1. **Data Architecture** — defines what data the enterprise needs, how it is structured, governed, and managed
2. **Application Architecture** — defines what applications are needed to manage that data

**The Non-Negotiable Sequence Rule:** Data Architecture MUST be completed BEFORE Application Architecture. You must know what data you need before you decide which applications will manage it. Reversing this order is a critical exam trap.

**Strategic Importance of Data Architecture:**
- Data is a strategic enterprise asset — it underpins every business capability
- Defines the enterprise's data entities, relationships, ownership, and lifecycle
- Establishes the governance framework: who is accountable and responsible for data quality
- Ensures regulatory compliance (GDPR, BCBS 239, HIPAA, PIPL) is built into architecture, not bolted on
- Prevents costly data duplication, data silos, and poor data quality discovered late in delivery
- TOGAF 10 aligns Phase C explicitly with DAMA-DMBOK (Data Management Body of Knowledge)

**TOGAF 10 Alignment:** TOGAF 10 (published April 2022, The Open Group) expanded Phase C to explicitly acknowledge modern data management patterns including Data Mesh, cloud-native data platforms, and AI/ML data requirements.

---

## Official Steps of Phase C: Data Architecture (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Select Reference Models, Viewpoints, and Tools** | Choose data reference models, viewpoints and tools. |
| 2 | **Develop Baseline Data Architecture Description** | Describe the current data architecture, as far as needed. |
| 3 | **Develop Target Data Architecture Description** | Describe the required data architecture. |
| 4 | **Perform Gap Analysis** | Find the gaps between Baseline and Target data architecture. |
| 5 | **Define Candidate Roadmap Components** | Turn the data gaps into candidate roadmap components. |
| 6 | **Resolve Impacts Across the Architecture Landscape** | Check effects on other architectures and the wider landscape. |
| 7 | **Conduct Formal Stakeholder Review** | Review the data architecture with stakeholders. |
| 8 | **Finalize the Data Architecture** | Complete building blocks, standards and documentation. |
| 9 | **Create/Update the Architecture Definition Document** | Record the data architecture in the Architecture Definition Document. |

The same nine-step pattern is used in Phases B, C (Data and Application) and D.

---

## 2. Where Data Architecture Fits in the ADM Flow

```
Phase A: Architecture Vision
        |
        v
Phase B: Business Architecture
  (Business capabilities, processes, functions defined)
        |
        v
Phase C — Part 1: DATA Architecture       <== YOU ARE HERE
  (Data entities, models, governance)
        |
        v
Phase C — Part 2: Application Architecture
  (Apps that create, store, retrieve data entities)
        |
        v
Phase D: Technology Architecture
  (Infrastructure, platforms, physical data models)
        |
        v
Phase E → F → G → H (Opportunities, Migration, Governance, Change)
```

**Key dependency chain:**
- Business Architecture defines WHAT the business does → Data Architecture defines WHAT DATA supports those activities → Application Architecture defines WHICH APPS manage that data → Technology Architecture defines WHERE and HOW that data is physically stored.

---

## 3. Core Data Architecture Concepts

| Concept | Definition | Exam Significance |
|---|---|---|
| **Data Entity** | A real-world concept about which data is stored (e.g., Customer, Product, Order) | Foundation unit of Data Architecture |
| **Logical Data Model** | Technology-independent model: entities, attributes, relationships, cardinality | Phase C deliverable — NOT technology-specific |
| **Physical Data Model** | Technology-specific: tables, indexes, partitioning, storage format | Phase D deliverable — NOT Phase C |
| **Data Store** | A repository holding data (database, file system, data lake, S3 bucket) | Subject to REAP gap analysis |
| **Data Trustee** | Accountable (A in RACI) for a data entity; business authority | Business role, not IT role |
| **Data Steward** | Responsible (R in RACI) for day-to-day data quality operations | Operational data management |
| **Data Classification** | Labelling data by sensitivity: Public, Internal, Confidential, Restricted | Mandatory for governance framework |
| **Data Sovereignty** | Legal constraint on WHERE data can be stored and processed | Hard architectural constraint (GDPR, PIPL) |
| **Data Lineage** | The documented journey of data from origin to consumption | Required by BCBS 239 for banking |
| **Master Data** | A single authoritative "golden record" for shared entities | Managed via MDM approaches |
| **Reference Data** | Controlled vocabulary (country codes, currency codes, status values) | Shared across systems |
| **Metadata** | Data about data: definitions, provenance, quality metrics | Governed in Architecture Repository |
| **Data Lifecycle** | Create → Use → Share → Archive → Dispose | Exam: all 5 stages in order |
| **Data Mesh** | Federated data ownership: domain teams own their data as products | Modern pattern; maps to Phase C governance |

---

## 4. Data Governance in Phase C

Data governance is a **mandatory Phase C deliverable** — not optional and not a Phase G concern. Architecture without governance is incomplete.

### 4.1 RACI for Data Entities

| Role | RACI | Responsibility | Who Holds It |
|---|---|---|---|
| **Data Trustee** | **A** (Accountable) | Business authority; resolves data disputes; signs off on data policies | Business executive / business owner |
| **Data Steward** | **R** (Responsible) | Day-to-day data quality; maintains definitions; enforces standards | Business analyst or data team member |
| **IT / Data Engineer** | **C/I** | Technical implementation; consulted on feasibility; informed of decisions | Technology team |

**Exam Trap:** The term "Data Owner" does NOT appear in TOGAF. If you see it, map it to "Data Trustee" (Accountable). Never confuse Trustee (A) with Steward (R).

### 4.2 Mandatory Phase C Governance Deliverables

| Deliverable | Description |
|---|---|
| **Data Ownership Matrix** | Maps every data entity to its Trustee and Steward |
| **Data Classification Framework** | Public / Internal / Confidential / Restricted labelling scheme |
| **Data Policy Framework** | Retention policies, access policies, disposal policies |
| **Data Governance Council Charter** | Terms of reference for cross-domain data decision-making |
| **Regulatory Compliance Map** | Maps data entities to applicable regulations |

### 4.3 Key Regulatory Constraints

| Regulation | Jurisdiction | Key Architectural Constraint |
|---|---|---|
| **GDPR** | EU / EEA | Purpose limitation (Art.5); data minimisation by design (Art.25); right to erasure (Art.17) |
| **BCBS 239** | Banking globally | Data lineage, risk data accuracy, completeness; auditability |
| **HIPAA** | United States healthcare | PHI protection, minimum necessary, audit logs |
| **PIPL** | China | Data localisation; cross-border transfer restrictions |
| **DAMA-DMBOK** | Cross-industry framework | 11 data management knowledge areas; TOGAF 10 references explicitly |

**Regulatory constraints are hard architectural constraints** — they constrain what architectures are permissible, not just how they are configured.

---

## 5. Phase C Data Architecture — Nine-Step Activity Structure

Every domain phase (B, C-Data, C-App, D) follows the same nine-step universal structure:

| Step | Activity | Key Output |
|---|---|---|
| 1 | Select reference models, viewpoints, tools | Reference model selection rationale |
| 2 | Develop Baseline Data Architecture Description | Current-state: entity catalogue, data stores, logical model |
| 3 | Develop Target Data Architecture Description | Future-state: target entities, models, governance, lifecycle |
| 4 | Perform Gap Analysis (REAP) | Data Architecture Gap Analysis document |
| 5 | Define candidate roadmap components | Data migration work packages; data quality initiatives |
| 6 | Resolve impacts across the Architecture Landscape | Cross-domain impacts (apps, technology, security) identified |
| 7 | Conduct formal stakeholder review | Stakeholder sign-off; concerns documented and addressed |
| 8 | Finalise Data Architecture | Approved Baseline and Target descriptions |
| 9 | Create Data Architecture document (ADD section) | ADD — Data Architecture section completed |

---

## 6. Inputs and Outputs

### 6.1 Key Inputs to Phase C Data Architecture

| Input | Source |
|---|---|
| Statement of Architecture Work | Phase A |
| Architecture Vision | Phase A |
| Business Architecture Document | Phase B |
| Architecture Principles | Preliminary Phase |
| Request for Architecture Work | Sponsoring organisation |
| Capability Assessment | Phase A / Preliminary |
| Organisational Model for EA | Preliminary Phase |
| Tailored Architecture Framework | Preliminary Phase |

### 6.2 Key Outputs from Phase C Data Architecture

| Output | Description |
|---|---|
| **Data Architecture Document (ADD)** | The primary deliverable; baseline + target + gap analysis |
| **Data Entity / Data Component Catalogue** | Complete list of data entities with attributes and ownership |
| **Logical Data Model** | Entities, relationships, cardinality — technology-independent |
| **Data Lifecycle Diagram** | Create → Use → Share → Archive → Dispose for key entities |
| **Data Migration Map** | Maps baseline data stores to target data stores (REAP applied) |
| **Data Ownership Matrix** | Trustee and Steward assignments for every entity |
| **Data Classification Framework** | Sensitivity classification scheme |
| **Data Governance Framework** | Policies, standards, council charter |
| **Architecture Requirements Specification (updated)** | Data-related constraints added |

---

## 7. Key Artifacts

### 7.1 Catalogs

| Catalog | Contents |
|---|---|
| **Data Entity / Data Component Catalogue** | All data entities: name, definition, owner (Trustee), classification, lifecycle stage |
| **Data Store Catalogue** | All data repositories: type, technology, owner, classification, REAP status |

### 7.2 Matrices

| Matrix | Contents |
|---|---|
| **Data Entity / Business Function Matrix** | Maps data entities to the business functions that create, read, update, or delete them (CRUD) |
| **Application / Data Matrix** | Maps applications to data entities they manage (created in Phase C-Application; referenced here) |
| **Data Ownership Matrix** | Data entity → Trustee (A) → Steward (R) |

### 7.3 Diagrams

| Diagram | Purpose |
|---|---|
| **Conceptual Data Diagram** | High-level entities and relationships; viewpoint for executives and business stakeholders |
| **Logical Data Diagram** | Entities, attributes, relationships, cardinality; technology-independent |
| **Data Dissemination Diagram** | How data flows between systems and organisations |
| **Data Security Diagram** | Classification zones, access controls, encryption boundaries |
| **Data Lifecycle Diagram** | Stages of the data lifecycle for key entities |
| **Data Migration Diagram** | Baseline stores → migration path → target stores |

---

## 8. Industry Data Reference Models

| Reference Model | Domain | What It Provides |
|---|---|---|
| **FIBO** (Financial Industry Business Ontology) | Banking / Financial Services | Standard ontology for financial entities (Loan, Account, Instrument, Counterparty) |
| **ACORD** | Insurance | Standard data model for insurance transactions (Policy, Claim, Risk) |
| **HL7 FHIR** | Healthcare | Standard for health data exchange (Patient, Encounter, Observation, Medication) |
| **NIEM** | US Government | National Information Exchange Model for government data sharing |
| **TM Forum SID** | Telecommunications | Shared Information/Data model for telecoms (Customer, Service, Resource) |
| **GS1** | Retail / Supply Chain | Global standard for product and supply chain data (GTIN, GLN) |
| **DAMA-DMBOK** | Cross-industry | Framework for data management disciplines; referenced in TOGAF 10 |

**Exam tip:** These reference models sit in the **Industry Architecture** level of the Enterprise Continuum. Using them avoids "reinventing the wheel" and accelerates Phase C by providing proven entity definitions.

---

## 9. Data Lifecycle — Complete Framework

TOGAF defines the data lifecycle as the stages through which data passes from creation to disposal. **All five stages must be considered** in Phase C.

```
CREATE → USE → SHARE → ARCHIVE → DISPOSE
```

| Stage | Description | Architecture Considerations |
|---|---|---|
| **Create** | Data is originated: entered, generated, received, or derived | Who creates it? What format? What quality checks at entry? |
| **Use** | Data is accessed, read, processed, analysed | Who has access? What access controls? What SLAs? |
| **Share** | Data is distributed to other systems, organisations, or consumers | What interfaces? What privacy obligations? Data sovereignty? |
| **Archive** | Data is moved to lower-cost storage; still accessible but not active | Retention policy? Retrieval SLA? Format preservation? |
| **Dispose** | Data is permanently deleted or destroyed | Right to erasure (GDPR Art.17)? Secure deletion? Audit trail? |

**Extended stage (operational):** Some frameworks add **Restore** between Archive and Dispose to handle data recovery scenarios. The TOGAF exam tests the core five stages.

**Regulatory implication:** GDPR's "right to erasure" (Article 17) means the Dispose stage is not optional — it must be architecturally designed, not an afterthought.

---

## 10. Master Data Management (MDM)

**Master Data** is the single authoritative record (golden record) for entities shared across multiple business domains and systems.

### 10.1 Common MDM Domains

| MDM Domain | Examples |
|---|---|
| **Customer Master** | Customer ID, name, address, contact details |
| **Product Master** | Product code, description, specifications, pricing |
| **Employee Master** | Employee ID, role, department, qualifications |
| **Supplier Master** | Supplier ID, contracts, bank details |
| **Location Master** | Office codes, geographic data, addresses |
| **Financial Master** | Cost centres, general ledger accounts, currencies |

### 10.2 Four MDM Architectural Approaches

| MDM Approach | How It Works | Best For |
|---|---|---|
| **Registry** | Each system keeps its own data; a central registry holds cross-references and links | Minimal integration; federated environments |
| **Consolidation** | Data is copied from source systems into a central "golden record" store (read-only hub) | Reporting and analytics; no write-back needed |
| **Centralized (Hub)** | The hub IS the system of record; all systems read from and write to the hub | High data quality requirements; single source of truth |
| **Co-existence** | Hub manages the golden record; source systems continue to operate with synchronisation | Gradual migration; legacy systems cannot be decommissioned immediately |

---

## 11. Gap Analysis — REAP Framework for Data Architecture

Gap analysis in Phase C uses the **REAP framework** applied to both data entities and data stores.

### 11.1 REAP Framework

| REAP Action | Meaning | When to Apply |
|---|---|---|
| **R — Retain** | Keep in target architecture | Baseline entity/store meets target requirements |
| **E — Eliminate** | Remove from target architecture | Entity/store is redundant, duplicated, or no longer needed |
| **A — Acquire/Create** | Bring into target architecture | New entity or store required; does not exist in baseline |
| **P — Promote** | Move from Solution Architecture to Segment or Foundation level | Entity/store has enterprise-wide utility; should be standardised |

### 11.2 Example: Banking BCBS 239 REAP

| Data Entity | Baseline Status | REAP Decision | Rationale |
|---|---|---|---|
| Risk Exposure Entity | Exists in 4 separate systems | **Promote** | Must be single authoritative source per BCBS 239 |
| Legacy Trade Record | Exists in retired trading platform | **Eliminate** | System being decommissioned; data migrated |
| Regulatory Report Entity | Not currently modelled | **Acquire/Create** | Required by new BCBS 239 reporting obligation |
| Customer Entity | Exists in CRM — meets quality standards | **Retain** | Already conforms to target data standards |

---

## 12. Real-World Examples

### 12.1 Banking — BCBS 239 Compliance Programme

**Context:** A global investment bank must comply with BCBS 239 (Risk Data Aggregation and Risk Reporting).

**Phase C Data Architecture Actions:**
- Identify 47 risk data entities across 12 legacy trading systems
- Apply REAP: 12 Eliminate (decommissioned systems), 8 Promote (enterprise-wide risk entities), 15 Retain, 12 Acquire/Create (new regulatory entities)
- Establish Data Trustee: Chief Risk Officer (accountable for risk data entities)
- Define data lineage from trade capture through risk calculation to regulatory report
- Classify all risk data as "Restricted" (highest sensitivity tier)
- Output: Risk Data Architecture document with full lineage diagrams satisfying BCBS 239 Article 3 requirements

### 12.2 NHS England — FHIR-Based Health Data Platform

**Context:** NHS England creating an integrated health data platform across 200+ NHS trusts.

**Phase C Data Architecture Actions:**
- Adopt HL7 FHIR R4 as the industry reference model for all health data entities
- Define Patient, Encounter, Observation, Medication, Practitioner as core master data entities
- Data sovereignty constraint: all NHS patient data must remain within UK jurisdiction (post-Brexit legal requirement)
- Data Trustee: Medical Director (accountable); Data Steward: Clinical Informatics team (responsible)
- Data lifecycle: patient record retained 8 years post-last-contact (NHS Records Management Code)
- Logical Data Model: FHIR resources mapped to NHS entity definitions; technology-independent

### 12.3 Insurance — Claims Processing Transformation

**Context:** A major UK insurer transforming its claims processing with a unified data platform.

**Phase C Data Architecture Actions:**
- Adopt ACORD reference model for insurance-specific entities (Policy, Claim, Claimant, Loss Event)
- Gap analysis: 6 separate claims databases → REAP: 4 Eliminate (duplicates), 1 Retain (compliant), 1 Promote (enterprise claim entity)
- Master Data: Claim entity → centralised MDM Hub approach
- GDPR: Claimant personal data classified Confidential; Article 5 purpose limitation applied; right to erasure process designed for Dispose lifecycle stage
- Output: Unified Claims Data Model; Data Migration Map; GDPR compliance annotation on all personal data entities

### 12.4 UK Government — DWP Universal Credit Data Architecture

**Context:** Department for Work and Pensions redesigning Universal Credit data architecture.

**Phase C Data Architecture Actions:**
- Adopt NIEM-inspired entity definitions for government benefit data (Claimant, Benefit, Assessment, Payment)
- Data Trustee: DWP Chief Data Officer (accountable); Data Steward: Benefits Operations team (responsible)
- Cross-government data sharing: UK GDPR constraints applied to data shared with HMRC (tax data), NHS (health data), Local Authorities (housing data)
- Data sovereignty: UK data localisation requirement post-Brexit
- Data lifecycle for Claimant entity: active benefit → closed benefit → 6-year retention → secure disposal

---

## 13. Common Mistakes and Examiner Traps

| Mistake | Why It Is Wrong | Correct Answer |
|---|---|---|
| Doing Application Architecture before Data Architecture | Violates the mandatory Phase C sequence | Data Architecture MUST precede Application Architecture |
| Calling someone a "Data Owner" | "Data Owner" is NOT a TOGAF term | Use "Data Trustee" (Accountable) |
| Saying the Physical Data Model is a Phase C output | Physical models are technology-specific | Physical Data Model is a Phase D output |
| Confusing Data Trustee and Data Steward | Different RACI levels | Trustee = Accountable (A); Steward = Responsible (R) |
| Thinking data governance is a Phase G concern | Governance is defined in Phase C | Data Trustee/Steward assignments are Phase C deliverables |
| Saying REAP stands for Remove/Evaluate/Add/Plan | Incorrect acronym | REAP = Retain / Eliminate / Acquire-Create / Promote |
| Missing regulatory constraints as architectural constraints | Regulations are not configuration options | GDPR Art.25 data minimisation must be in the logical data model |
| Skipping the data lifecycle for entities | Lifecycle is required for governance | All 5 stages (Create → Use → Share → Archive → Dispose) must be addressed |

---

## 14. Frequently Confused Concepts

| Pair | Concept A | Concept B |
|---|---|---|
| **Trustee vs Steward** | Trustee = Accountable (A) = business executive authority | Steward = Responsible (R) = day-to-day operational quality |
| **Logical vs Physical Model** | Logical = technology-independent entities/relationships (Phase C) | Physical = tables/indexes/partitions (Phase D) |
| **Master Data vs Reference Data** | Master Data = golden record for shared business entities (Customer, Product) | Reference Data = controlled vocabulary (country codes, status values) |
| **Data Architecture vs Data Management** | Data Architecture = WHAT entities/models/governance the enterprise needs | Data Management = HOW data is operationally maintained (DAMA-DMBOK) |
| **Data Lineage vs Data Provenance** | Data Lineage = the journey of data through systems (BCBS 239) | Data Provenance = the origin and history of data |
| **REAP Eliminate vs Dispose** | REAP Eliminate = architectural decision to remove a data store from target | Dispose = lifecycle stage: actual deletion of data from a store |

---

## 15. Data Architecture in Agile and Modern Patterns

### 15.1 Data Mesh

Data Mesh is a modern federated data architecture pattern that maps directly to TOGAF Phase C concepts:

| Data Mesh Principle | TOGAF Phase C Mapping |
|---|---|
| **Domain Ownership** | Data Ownership Matrix: each domain team is assigned as Data Trustee for their entities |
| **Data as Product** | Entity Catalogue: each data domain publishes a defined, governed data product |
| **Self-serve Data Platform** | Phase D concern: the technology infrastructure that enables domain data access |
| **Federated Computational Governance** | Data Governance Council: cross-domain standards with domain autonomy |

**Key exam point:** Data Mesh is an architectural pattern for Phase C (governance structure) AND Phase D (platform). Phase C establishes the federated governance model; Phase D designs the self-serve platform.

### 15.2 Cloud-Native Data Architecture

Modern Phase C must consider cloud-native data patterns:

| Pattern | Phase C Consideration |
|---|---|
| **Data Lake** | New data store type; must be included in Data Store Catalogue; REAP applied |
| **Data Lakehouse** | Hybrid: raw data lake + structured query layer; logical entity model still required |
| **Streaming Data** | Event streams (Kafka, Kinesis) as data entities; lifecycle: consume → process → archive |
| **AI/ML Data Requirements** | Training datasets as data entities; provenance and lineage for model explainability |
| **Multi-cloud** | Data sovereignty constraints applied per jurisdiction; data residency mapped to entity classification |

### 15.3 Data Architecture and AI Governance

TOGAF 10 recognises AI/ML implications for data architecture:
- **Training data** must be catalogued as data entities with full lineage
- **Model output data** must be classified and governed (e.g., credit decision scores under GDPR automated decision-making, Art. 22)
- **Bias and fairness** constraints are architectural constraints on training data selection
- **Explainability** requires data lineage from training data to model output

---

## 16. Foundation Exam Questions (10 Questions)

**Q1.** In TOGAF, which sub-phase of Phase C must be completed FIRST?
- A) Application Architecture
- B) Data Architecture
- C) Technology Architecture
- D) Information Architecture

**Answer: B** — Data Architecture is always completed before Application Architecture. You must define what data is needed before selecting applications to manage it.

---

**Q2.** What is the correct TOGAF term for the person who is ACCOUNTABLE (A in RACI) for a data entity?
- A) Data Owner
- B) Data Manager
- C) Data Trustee
- D) Data Steward

**Answer: C** — Data Trustee holds the Accountable (A) position. "Data Owner" is NOT a TOGAF term. Data Steward is Responsible (R), not Accountable.

---

**Q3.** Which model is a deliverable of Phase C Data Architecture?
- A) Physical Data Model
- B) Conceptual Business Model
- C) Technology Infrastructure Model
- D) Logical Data Model

**Answer: D** — The Logical Data Model (technology-independent entities, attributes, relationships) is a Phase C deliverable. The Physical Data Model is technology-specific and belongs to Phase D.

---

**Q4.** What does the REAP acronym stand for in TOGAF gap analysis?
- A) Review / Evaluate / Acquire / Plan
- B) Retain / Eliminate / Acquire-Create / Promote
- C) Remove / Enhance / Add / Publish
- D) Retain / Eliminate / Archive / Promote

**Answer: B** — REAP = Retain / Eliminate / Acquire-Create / Promote. This framework is applied to both data entities and data stores during gap analysis.

---

**Q5.** What is the correct sequence of the TOGAF data lifecycle?
- A) Use → Create → Share → Archive → Dispose
- B) Create → Archive → Use → Share → Dispose
- C) Create → Use → Share → Archive → Dispose
- D) Create → Share → Use → Archive → Dispose

**Answer: C** — The five-stage TOGAF data lifecycle is Create → Use → Share → Archive → Dispose. This sequence is a fixed exam fact.

---

**Q6.** The Basel Committee regulation BCBS 239 requires which specific data architecture capability?
- A) Data encryption at rest and in transit
- B) Data lineage and risk data accuracy and completeness
- C) Master Data Management using a centralised hub
- D) Data classification into four sensitivity tiers

**Answer: B** — BCBS 239 (Principles for Effective Risk Data Aggregation and Risk Reporting) requires banks to demonstrate accurate, complete risk data with full lineage from source to regulatory report.

---

**Q7.** Which TOGAF artifact maps data entities to the business functions that create, read, update, and delete them?
- A) Data Lifecycle Diagram
- B) Data Ownership Matrix
- C) Data Entity / Business Function Matrix
- D) Application / Data Matrix

**Answer: C** — The Data Entity / Business Function Matrix maps entities to CRUD operations performed by business functions. The Application / Data Matrix performs a similar mapping for applications.

---

**Q8.** Where in the TOGAF Architecture Content Framework does the Data Entity Catalogue belong?
- A) Architecture Principles Catalog
- B) The Architecture Roadmap
- C) The Architecture Definition Document
- D) The Statement of Architecture Work

**Answer: C** — The Data Entity / Data Component Catalogue is a key artifact within the Architecture Definition Document (ADD), which is the primary deliverable of Phase C Data Architecture.

---

**Q9.** An enterprise is selecting an MDM approach where a central hub IS the system of record and all systems read from and write to it. Which MDM approach is this?
- A) Registry
- B) Consolidation
- C) Co-existence
- D) Centralized (Hub)

**Answer: D** — In the Centralized (Hub) approach, the hub is the single system of record. Registry maintains cross-references only. Consolidation is read-only. Co-existence synchronises between hub and source systems.

---

**Q10.** GDPR Article 25 requires "data protection by design and by default." In TOGAF Phase C, this constraint means:
- A) Data encryption should be configured after deployment
- B) Data minimisation must be reflected in the logical data model itself
- C) Data governance policies are a Phase G concern
- D) GDPR compliance is an application layer responsibility

**Answer: B** — Article 25 makes data minimisation an architectural constraint. The logical data model must only include attributes that are necessary for the stated purpose — not an application configuration option.

---

## 17. Practitioner Scenario Questions

### Scenario 1: Global Bank — GDPR Customer Data Platform

**Background:** A global retail bank with operations in the EU, UK, and USA is building a unified Customer Data Platform (CDP). The bank wants to consolidate customer data from 8 legacy CRM systems across three jurisdictions into a single platform to enable personalised marketing, credit risk assessment, and regulatory reporting. The Architecture Board has asked for a Phase C Data Architecture.

**Question 1:** The CDO argues that the bank should first select the CDP technology platform (Salesforce vs. Adobe) and THEN design the data model around the chosen platform's native objects. The EA team disagrees. Using TOGAF principles, who is correct and why?

**Model Answer:** The EA team is correct. TOGAF mandates that the Logical Data Model in Phase C must be **technology-independent**. The correct sequence is:
1. Define what data entities the business needs (Customer, Account, Product, Interaction, Consent) and their relationships in the Logical Data Model
2. Apply GDPR constraints at the logical model level: Article 25 data minimisation (only collect necessary attributes), Article 5 purpose limitation (document the purpose for each attribute), Article 17 erasure provisions (design the Dispose lifecycle stage)
3. Then, in Phase D (Technology Architecture), map the logical model to the chosen CDP platform's physical implementation

Selecting Salesforce or Adobe first would produce a data model constrained by vendor capabilities rather than business requirements and legal obligations. This is "technology-led" architecture — a fundamental violation of TOGAF principles.

**Question 2:** The bank's legal team identifies that EU customer data cannot be processed in the USA (GDPR Chapter V constraints). UK customer data has separate rules post-Brexit (UK GDPR). USA customer data has CCPA obligations. How should these constraints be reflected in the Phase C Data Architecture?

**Model Answer:** Data sovereignty constraints are **hard architectural constraints** and must be reflected in Phase C as follows:
1. **Data Classification Framework:** Classify the Customer entity by jurisdiction: EU-Customer, UK-Customer, USA-Customer as separate data entities or as a single Customer entity with a Jurisdiction attribute that drives processing rules
2. **Data Security Diagram:** Define data residency zones: EU Processing Zone (EU data centres only), UK Processing Zone (UK data centres), USA Processing Zone
3. **Data Dissemination Diagram:** Show data flows with sovereignty annotations — EU customer data must not flow to USA processing nodes
4. **Regulatory Compliance Map:** Map each Customer entity attribute to the applicable regulation and its constraint
5. These constraints feed into Phase D (Technology Architecture) to require multi-region deployment with data residency controls — not a Phase D concern to invent, but a Phase C constraint to pass down.

---

### Scenario 2: NHS England — Mental Health Digital Transformation

**Background:** NHS England is transforming mental health services by creating a shared Mental Health Data Platform connecting 50 NHS Mental Health Trusts. The platform will hold sensitive patient records (Mental Health Act detentions, diagnoses, medication, risk assessments). Data will be shared between Trusts, GPs, and social care providers.

**Question 1:** A Trust CEO argues that mental health data is "too sensitive" to be included in a shared data platform and wants all data to remain siloed in each Trust's own system. The Architecture Board must respond. How does TOGAF Phase C Data Architecture address this tension?

**Model Answer:** This is a classic stakeholder concern about sensitivity vs. interoperability. Phase C addresses it through:
1. **Data Classification Framework:** Mental health records classified as "Restricted" (highest sensitivity tier). This does NOT mean data cannot be shared — it means sharing requires the highest controls.
2. **Data Dissemination Diagram:** Document the permitted sharing flows: between Trusts (for patient transfer), with GPs (for shared care), with social care (for Care Programme Approach). Each flow annotated with the legal basis (NHS Act 2006 s.251, Mental Capacity Act, etc.)
3. **Data Governance Framework:** Data Trustee assigned at NHS England level for the shared entities; local Data Stewards at each Trust
4. **Data Security Diagram:** Consent management entity (patient consent records) modelled as a core data entity; access to mental health records gated by consent and role-based access
5. **Stakeholder Concern Documentation:** The CEO's concern is formally documented as an Architecture Concern; the resolution is shown through the governance and security architecture

**Question 2:** NHS Digital mandates HL7 FHIR R4 as the data standard. How does this industry reference model accelerate Phase C and what must still be customised?

**Model Answer:** HL7 FHIR R4 provides:
- Pre-defined FHIR Resources that map to data entities: Patient, Encounter, Condition, Observation, MedicationRequest, EpisodeOfCare, RiskAssessment
- Standard attribute definitions that avoid the need to define attributes from scratch
- Cardinality rules and relationship definitions already validated across healthcare systems

**What still requires customisation in Phase C:**
- **NHS-specific extensions:** Mental Health Act detention status (MHA Section), Care Programme Approach (CPA) level — these are NHS-specific entities not in standard FHIR
- **Data Sovereignty:** FHIR does not specify data residency — Phase C must apply UK GDPR localisation constraints
- **Data Governance:** FHIR does not assign Trustees and Stewards — Phase C must define the Data Ownership Matrix
- **Data Lifecycle:** FHIR does not define retention rules — Phase C must apply the NHS Records Management Code (8 years post-last-contact for adults, until age 26 for children)
- The reference model accelerates entity definition but does NOT replace the full Phase C activity structure.

---

## 18. Five-Minute Revision Sheet

```
+========================================================================+
|        PHASE C: DATA ARCHITECTURE — COMPLETE REVISION SHEET           |
|   Source: https://pubs.opengroup.org/togaf-standard/adm/chap09.html   |
+========================================================================+
| PHASE SEQUENCE (NON-NEGOTIABLE):                                       |
|  Phase C = Data Architecture FIRST → Application Architecture SECOND  |
|                                                                        |
| DATA LIFECYCLE (5 STAGES — in order):                                  |
|  Create → Use → Share → Archive → Dispose                              |
|                                                                        |
| RACI FOR DATA:                                                         |
|  Trustee = ACCOUNTABLE (A) = business executive authority              |
|  Steward = RESPONSIBLE (R) = day-to-day data quality                  |
|  "Data Owner" = NOT a TOGAF term                                       |
|                                                                        |
| DATA MODELS:                                                           |
|  Logical Data Model = technology-INDEPENDENT (Phase C deliverable)     |
|  Physical Data Model = technology-SPECIFIC (Phase D deliverable)       |
|                                                                        |
| REAP GAP ANALYSIS:                                                     |
|  R = Retain | E = Eliminate | A = Acquire/Create | P = Promote         |
|                                                                        |
| MDM APPROACHES:                                                        |
|  Registry | Consolidation | Centralized (Hub) | Co-existence            |
|                                                                        |
| INDUSTRY REFERENCE MODELS:                                             |
|  FIBO (banking) | ACORD (insurance) | HL7 FHIR (healthcare)            |
|  NIEM (US gov) | TM Forum SID (telecom) | GS1 (retail)                 |
|                                                                        |
| KEY REGULATIONS AS HARD CONSTRAINTS:                                   |
|  GDPR Art.5 (purpose limitation) | Art.17 (erasure) | Art.25 (minimise)|
|  BCBS 239 (banking data lineage) | HIPAA (US health) | PIPL (China)    |
|                                                                        |
| NINE-STEP UNIVERSAL STRUCTURE (applies to ALL domain phases):          |
|  1.Select refs → 2.Baseline → 3.Target → 4.REAP gap → 5.Roadmap →    |
|  6.Impacts → 7.Review → 8.Finalise → 9.ADD section                    |
+========================================================================+
```

---

*Source: The Open Group TOGAF Standard, 10th Edition — https://www.opengroup.org/togaf*
*Phase C Data Architecture: https://pubs.opengroup.org/togaf-standard/adm/chap09.html*
*DAMA-DMBOK alignment: https://www.dama.org/cpages/body-of-knowledge*

---

## 19. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Data Architecture** | The part of Phase C describing the structure of an organization's logical and physical data assets and data management resources | NOT database design — Data Architecture is logical and enterprise-wide; database schemas are implementation |
| **Data Entity** | An encapsulation of data recognised by a business domain expert as a discrete, meaningful thing | NOT a table and NOT a file — those are physical realisations |
| **Conceptual Data Model** | The highest-level model — key business data entities and their relationships, technology-neutral | NOT a logical or physical model — no keys, no types, no platform |
| **Logical Data Model** | Detailed entities, attributes, and relationships, still independent of any DBMS | NOT physical — normalisation belongs here, indexing does not |
| **Data Component** | A boundary-drawn grouping of data entities treated as a unit (an ABB or SBB for data) | NOT the same as a data entity — a component groups entities |
| **Application/Data Matrix (CRUD)** | Artifact mapping which applications **C**reate, **R**ead, **U**pdate, **D**elete which data entities | NOT a data flow diagram — it shows *rights and ownership*, not movement |
| **Data Dissemination Diagram** | Shows the relationship between data entities, business services, and application components — how data moves and is provisioned | NOT the CRUD matrix — this one shows *flow and provisioning* |
| **Data Governance** | The framework of ownership, stewardship, quality, and lifecycle rules for data assets | NOT Architecture Governance — a different governance domain, though it is subject to it |

---

## 20. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Data Architecture |
|--------|-----------------------------------|
| **ADM** | First half of Phase C (Information Systems); constrained by Phase B outputs and constrains Phase D infrastructure choices |
| **Architecture Content Framework** | Produces the data sections of the ADD and Architecture Requirements Specification, plus data catalogs, matrices, and diagrams |
| **Content Metamodel** | Populates data entities, data components, and their relationships to business entities (which process uses which entity) |
| **Enterprise Continuum** | Industry data models (HL7 FHIR, ACORD, BIAN, ARTS) sit at **Industry** level and should be evaluated before bespoke modelling |
| **Architecture Repository** | Baseline data models retrieved from the Architecture Landscape; data standards mandated via the SIB |
| **Architecture Governance** | Data ownership, privacy, and retention decisions are governance-controlled; non-compliance may require a dispensation |
| **Capability-Based Planning** | Data readiness frequently gates capability increments — a capability cannot be delivered if its data foundations are absent |

---

## 21. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Model levels (conceptual/logical/physical); which artifact does what | Which data artifact resolves a stated concern — usually ownership, duplication, or migration |
| **Typical stem** | "Which model shows key business data entities without technology detail?" | "Three systems each claim to master customer data. What should the architect produce to resolve this?" |
| **Correct-answer signal** | Conceptual = business entities only; CRUD matrix = create/read/update/delete rights | The **Application/Data (CRUD) matrix** to expose ownership conflicts, then a mastering decision through governance |
| **Distractor style** | Confusing conceptual with logical; calling a CRUD matrix a data flow | Options that pick a technology (MDM product) before establishing ownership |

**Flag:** Practitioner scenarios about **duplicate or conflicting data ownership** almost always resolve to the CRUD matrix — it is the artifact designed to make ownership conflicts visible. Foundation will instead ask you to define what a CRUD matrix *is*.

---

## 22. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Data Architecture vs database design | Architecture is **logical and enterprise-wide**; database design is **physical and system-specific** |
| Conceptual vs Logical vs Physical | Conceptual = **business entities**; Logical = **attributes and keys, DBMS-neutral**; Physical = **platform-specific** |
| Data Entity vs Data Component | Entity = **one meaningful thing**; Component = **a grouping of entities** |
| CRUD matrix vs Data Dissemination diagram | CRUD = **who owns/changes what**; Dissemination = **how data flows and is provisioned** |
| Data Architecture vs Data Governance | Architecture = **structure**; Governance = **ownership, quality and rules** |
| Phase C order | Data and Application are both Phase C; either order is permitted, but **both follow Phase B** |
| Data Migration diagram vs Migration Plan | Data Migration diagram = **Phase C artifact**; Migration Plan = **Phase F deliverable** |
| Master data conflicts | Resolve via **ownership decision through governance**, not by buying a tool |

---

## 23. 30-Second Memory Aid

**Model levels — "C-L-P: Concept, Columns, Cluster":**
> **C**onceptual = business entities · **L**ogical = attributes/keys, no platform · **P**hysical = platform and storage

**Artifact test — "Matrix says WHO, Diagram says HOW it moves."**

```
+======================================================================+
| PHASE C - DATA ARCHITECTURE - ONE BOX                                |
+======================================================================+
| CONCEPTUAL : key business data entities, no technology               |
| LOGICAL    : attributes, keys, relationships, DBMS-neutral           |
| PHYSICAL   : platform-specific  (implementation, not architecture)   |
+======================================================================+
| KEY ARTIFACTS:                                                       |
|   Data Entity / Data Component catalog   -> what data exists         |
|   Application/Data (CRUD) matrix         -> WHO owns and changes it  |
|   Data Entity / Business Function matrix -> who uses it              |
|   Data Dissemination diagram             -> HOW it flows             |
|   Data Security / Data Migration / Data Lifecycle diagrams           |
| OUTPUTS: data sections of ADD + Requirements Spec + Roadmap          |
|          DATA GAP ANALYSIS                                           |
+======================================================================+
| x Data Architecture != database design                               |
| x CRUD matrix != data flow diagram                                   |
| x Ownership conflict -> CRUD matrix + governance, NOT a product      |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap07.html
