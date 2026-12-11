# 18 — Views and Viewpoints

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Source: https://pubs.opengroup.org/togaf-standard/arch-content/chap35.html
> Merged from: `Session_17_Views_Viewpoints.md`

---

## 1. Definition

**Views and Viewpoints** are TOGAF's mechanism for making complex architecture communicable — a way of presenting architecture to different audiences in a form that addresses their specific concerns. Rather than showing one monolithic architecture model to everyone, TOGAF prescribes creating multiple tailored representations (Views), each constructed according to a convention (Viewpoint) designed for a particular set of stakeholder concerns.

**TOGAF 10 Definitions:**
- **Architecture View:** A representation of a system from the perspective of a related set of concerns. A View is what you see — the actual diagram, table, or description produced for a specific audience.
- **Architecture Viewpoint:** A specification of the conventions for constructing and using a View. A Viewpoint is the template or pattern — it defines how to build a View for a particular concern.

**The fundamental relationship:**
```
STAKEHOLDER → has CONCERNS → addressed by VIEWS
                                      │
                              constructed using
                                      │
                                 VIEWPOINTS
```

**Key principle:** The same underlying architecture may be represented through many different Views. The architecture itself does not change — only the representation changes to address different concerns.

---

## 2. The Views and Viewpoints Mechanism

```diagram
{
  "type": "layers",
  "title": "Stakeholders, concerns, viewpoints and views (ISO/IEC/IEEE 42010)",
  "layers": [
    {
      "title": "Stakeholder",
      "text": "An individual, team or organization with interests in the architecture"
    },
    {
      "title": "Concerns",
      "text": "Interests that matter to the stakeholder (cost, security, performance…)"
    },
    {
      "title": "Viewpoint",
      "text": "Conventions for constructing, interpreting and using views — the template",
      "tone": "accent"
    },
    {
      "title": "View",
      "text": "A representation of the system from the perspective of related concerns",
      "tone": "pass"
    }
  ],
  "arrows": [
    "has",
    "are framed by a",
    "governs a"
  ],
  "notes": [
    "A view addresses one or more concerns of its stakeholders, and is always built using exactly one viewpoint."
  ],
  "source": {
    "label": "TOGAF Standard — Architecture Content: Views and Viewpoints",
    "url": "https://pubs.opengroup.org/togaf-standard/arch-content/chap35.html"
  }
}
```


```diagram
{
  "type": "layers",
  "title": "One architecture, many views",
  "layers": [
    {
      "title": "The Architecture",
      "text": "One underlying model / truth",
      "tone": "accent"
    },
    {
      "row": [
        {
          "title": "View A",
          "text": "Executive summary for the CEO"
        },
        {
          "title": "View B",
          "text": "Security architecture for the CISO"
        },
        {
          "title": "View N",
          "text": "Operations view for IT Ops"
        }
      ]
    },
    {
      "row": [
        {
          "title": "Viewpoint A",
          "text": "Template for executive views",
          "tone": "pass"
        },
        {
          "title": "Viewpoint B",
          "text": "Template for security views",
          "tone": "pass"
        },
        {
          "title": "Viewpoint N",
          "text": "Template for operations views",
          "tone": "pass"
        }
      ]
    }
  ],
  "arrows": [
    "represented through multiple",
    "each built using"
  ],
  "notes": [
    "Each Viewpoint defines: who the target stakeholders are · what concerns it addresses · what notation/language to use · what model kinds to include."
  ]
}
```

---

## 3. Core Concepts

| Concept | Description | Exam Significance |
|---------|-------------|-------------------|
| **Architecture View** | Representation of the architecture from the perspective of a specific set of concerns | The actual document/diagram/table shown to stakeholders |
| **Architecture Viewpoint** | Template/specification defining how to construct a View | Reusable; defines notation, model kinds, and target concerns |
| **Concern** | A stakeholder's interest, aspiration, or fear with respect to the system | Views exist to ADDRESS concerns; one View per concern cluster |
| **Model Kind** | A specific modelling technique used within a View (e.g., UML class diagram, ArchiMate, swimlane) | Viewpoints specify which model kinds are appropriate |
| **System of Interest (SoI)** | The architecture being described | The SoI is unchanged; only its representation (Views) changes |
| **Stakeholder** | The person or group whose concerns a View addresses | Different stakeholders = different Views = different Viewpoints |
| **Correspondence** | The relationship between Views — they must not contradict each other | All Views must be internally consistent; they represent one truth |
| **Conformance** | How closely a View adheres to its Viewpoint | A View that deviates from its Viewpoint specification is non-conformant |
| **4+1 View Model** | Kruchten's influential model: Logical, Process, Development, Physical + Scenarios | Referenced in TOGAF as an example Viewpoint catalogue |
| **ISO/IEC/IEEE 42010** | International standard for architecture description; TOGAF aligns to this standard | TOGAF Views/Viewpoints are compliant with ISO 42010 |

---

## 4. TOGAF Standard Viewpoints

TOGAF defines a set of standard Viewpoints aligned to the four architecture domains. Each Viewpoint addresses a specific class of stakeholder concern.

### 4.1 Business Architecture Viewpoints

| Viewpoint | Target Stakeholders | Concerns Addressed | Typical Model Kinds |
|-----------|--------------------|--------------------|---------------------|
| **Organisation Map** | Business Directors, HR | Organisational structure; reporting lines; accountability | Org chart; hierarchy diagram |
| **Business Capability** | C-suite; Strategy team | What the enterprise can do; capability gaps; maturity | Capability heat map; capability map |
| **Value Stream** | Business Analysts; Process Owners | End-to-end value delivery; customer journey; touchpoints | Value stream map; swimlane |
| **Business Function** | Business Architects; Directors | Functions performed; function-to-org mapping | Function decomposition tree |
| **Information Flow** | CIO; Business Analysts; Data Stewards | What information moves between functions and processes | Information flow diagram |
| **Organisation/Actor/Role** | HR; Business Architects | Roles performed by actors within the organisation | Actor catalogue; role matrix |

### 4.2 Data Architecture Viewpoints

| Viewpoint | Target Stakeholders | Concerns Addressed | Typical Model Kinds |
|-----------|--------------------|--------------------|---------------------|
| **Data Entity Relationship** | Data Architects; DBAs; Developers | Entities, attributes, relationships in the data model | ER diagram; UML class diagram |
| **Data Dissemination** | Data Stewards; CIO; Regulators | How data flows from source to consumer | Data flow diagram; lineage diagram |
| **Data Lifecycle** | Data Stewards; DPO; Legal | Create → Store → Use → Archive → Destroy | Lifecycle state diagram |
| **Data Security** | CISO; DPO; Regulators | Data classification; access controls; encryption | Data classification matrix; security view |
| **Data Migration** | Project Managers; DBAs | How data will be migrated from baseline to target | Migration plan diagram; ETL flow |

### 4.3 Application Architecture Viewpoints

| Viewpoint | Target Stakeholders | Concerns Addressed | Typical Model Kinds |
|-----------|--------------------|--------------------|---------------------|
| **Application Communication** | Solution Architects; Developers | How applications communicate; integration patterns; APIs | Application interaction diagram; sequence diagram |
| **Application/Data Matrix** | CIO; Data Architects; Business Analysts | Which applications create, read, update, delete which data entities (CRUD) | CRUD matrix; app/data grid |
| **Application Migration** | Programme Managers; CIO | Movement of applications from baseline to target | Migration roadmap; portfolio map |
| **Software Engineering** | Development teams; Solution Architects | Software components, modules, dependencies; build structure | Component diagram; package diagram |
| **Enterprise Manageability** | IT Operations; CTO | How applications will be operated, monitored, and managed | Operations view; monitoring diagram |

### 4.4 Technology Architecture Viewpoints

| Viewpoint | Target Stakeholders | Concerns Addressed | Typical Model Kinds |
|-----------|--------------------|--------------------|---------------------|
| **Environments and Locations** | IT Operations; Infrastructure; Business Continuity | Physical locations; data centres; network topology | Network topology diagram; location map |
| **Platform Decomposition** | CTO; Infrastructure Architects | Technology platforms; OS; middleware; cloud services | Platform stack diagram |
| **Processing** | Performance Engineers; IT Operations | Compute, storage, and processing capacity | Capacity model; processing view |
| **Networked Computing / Hardware** | Infrastructure; Security; Operations | Network architecture; hardware; connectivity | Network diagram; hardware diagram |
| **Security Architecture** | CISO; Security Architects; Auditors | Security zones; access controls; encryption; monitoring | Security zone diagram; threat model |

---

## 5. Creating Architecture Views — Step by Step

```
STEP 1: IDENTIFY STAKEHOLDERS AND CONCERNS
   For each stakeholder group:
   - What are their key concerns about the architecture?
   - What decisions must they make based on the architecture?
   - What level of technical detail is appropriate?
        │
STEP 2: SELECT OR DEFINE VIEWPOINTS
   - Does an existing TOGAF standard Viewpoint address this concern?
   - Does an existing industry Viewpoint (4+1, DODAF, MODAF) fit?
   - If not, define a new Viewpoint specifying:
     * Target concerns
     * Target stakeholders
     * Model kinds to use
     * Notation/language
     * Completeness criteria
        │
STEP 3: BUILD THE VIEW
   Using the selected Viewpoint as the template:
   - Select relevant elements from the architecture model
   - Apply the specified notation (ArchiMate, UML, BPMN, etc.)
   - Validate against the Viewpoint specification
   - Ensure no contradictions with other Views (Correspondence)
        │
STEP 4: VALIDATE WITH STAKEHOLDERS
   - Present the View to the target stakeholder group
   - Confirm it addresses their concerns
   - Incorporate feedback
   - Obtain sign-off / acceptance
        │
STEP 5: MAINTAIN CONSISTENCY
   - Ensure the View remains consistent with the underlying architecture
   - When architecture changes, update all affected Views
   - Document correspondence rules between Views
```

---

## 6. View Correspondence — Ensuring Consistency

A critical constraint in TOGAF is that all Views must represent the same underlying architecture — they must be **internally consistent** and must not contradict each other. This is called **correspondence**.

**Example of correspondence:**

If the Business Architecture View shows "Customer Onboarding" as a business capability, then:
- The Data Architecture View must show the data entities required to support "Customer Onboarding" (Customer record, Identity verification data, Account data)
- The Application Architecture View must show the applications that support "Customer Onboarding" (CRM, Identity Verification Service, Account Management System)
- The Technology Architecture View must show the infrastructure supporting those applications (Cloud compute, API gateway, Database cluster)

```
Business View:    Customer Onboarding (Business Capability)
                              │
                    corresponds to
                              │
Data View:        Customer Record + Identity Data + Account Data
                              │
                    corresponds to
                              │
Application View: CRM + Identity Service + Account Mgmt System
                              │
                    corresponds to
                              │
Technology View:  Cloud VMs + API Gateway + PostgreSQL Cluster
```

**Correspondence rules** must be documented and enforced. If a change is made in one View (e.g., the Technology View removes a database cluster), the corresponding Views must be assessed for impact.

---

## 7. ISO/IEC/IEEE 42010 Alignment

TOGAF's Views and Viewpoints mechanism is explicitly aligned to the **ISO/IEC/IEEE 42010:2011 Systems and Software Engineering — Architecture Description** international standard.

| ISO 42010 Concept | TOGAF Equivalent | Description |
|-------------------|-----------------|-------------|
| Architecture Description | Architecture Definition Document | The complete set of architecture artefacts |
| Stakeholder | Stakeholder | As defined in TOGAF Stakeholder Management |
| Concern | Concern | Interests, aspirations, fears of stakeholders |
| Viewpoint | Architecture Viewpoint | Template for constructing a View |
| View | Architecture View | Representation for specific concerns |
| Model | Architecture Model | Specific diagram/table within a View |
| Model Kind | Model Kind | The type of modelling notation/technique used |
| Correspondence | Correspondence | Relationships/constraints between Views |

**Exam point:** TOGAF is aligned to ISO 42010 — this means TOGAF architecture descriptions are internationally standardised in their structure.

---

## 8. Viewpoint Catalogues — Industry Examples

TOGAF does not mandate a single Viewpoint catalogue. It recognises that organisations may use existing industry catalogues or create their own.

### 8.1 Kruchten's 4+1 View Model

One of the most referenced Viewpoint frameworks:

| View | Concerns | Stakeholders | Notation |
|------|----------|-------------|----------|
| **Logical** | Functional decomposition; object model | End users; Analysts | UML class, state, object diagrams |
| **Process** | Concurrency; distribution; process flows | System integrators; Performance engineers | UML activity, sequence diagrams |
| **Development** | Software organisation; modules; layers | Developers; Software managers | UML package, component diagrams |
| **Physical** | System topology; deployment; delivery | Systems engineers; Operations | UML deployment diagram |
| **+1 Scenarios** | Use cases validating the four views | All stakeholders | Use case diagrams; scenarios |

### 8.2 DoDAF (US Department of Defense Architecture Framework)

| View | Description |
|------|-------------|
| **All Views (AV)** | Overview and summary; project management |
| **Capability Views (CV)** | Capability hierarchy; capability dependencies |
| **Operational Views (OV)** | Operational activities; information flows; concepts |
| **Systems Views (SV)** | Systems and services; interfaces |
| **Technical Standards Views (TV)** | Standards profiles; standards forecasts |
| **Project Views (PV)** | Portfolio; programme management |

### 8.3 MODAF (UK MoD Architecture Framework)

UK Ministry of Defence equivalent of DoDAF. Uses similar viewpoints adapted for defence and national security contexts. TOGAF is often used alongside MODAF in UK government defence programmes.

### 8.4 ArchiMate Viewpoints

The ArchiMate modelling language (an Open Group standard) defines a rich library of standard Viewpoints:

| ArchiMate Viewpoint | Layer | Concern |
|--------------------|-------|---------|
| **Organisation** | Business | Organisational structure |
| **Business Process Cooperation** | Business | Process interactions |
| **Application Cooperation** | Application | Application interactions |
| **Application Usage** | Business + Application | How apps support business |
| **Technology Usage** | Application + Technology | How technology supports apps |
| **Infrastructure** | Technology | Technology platform |
| **Implementation and Deployment** | All layers | Physical deployment |
| **Migration** | All layers | Transition states |
| **Motivation** | Motivation | Goals, drivers, requirements |

---

## 9. Selecting the Right View for Each Stakeholder

One of the most practical skills tested in TOGAF Practitioner exams is the ability to select or design the appropriate View for a given stakeholder concern. The guiding questions are:

1. **Who is the audience?** (Power, role, technical literacy)
2. **What decision must they make?** (Approve budget, sign Architecture Contract, approve design)
3. **What concern does the View address?** (Security, cost, process impact, technology risk)
4. **What level of detail is appropriate?** (Executive = high-level; Technical = detailed)
5. **What notation is appropriate?** (Plain language/diagrams for business; UML/ArchiMate for technical)

**Stakeholder-to-View quick reference:**

| Stakeholder | Appropriate Views | Inappropriate Views |
|-------------|------------------|---------------------|
| CEO / Board | Architecture Vision; Business Capability Map; Benefits View | Technology Platform Decomposition; UML Component Diagram |
| CFO | Cost Model; Benefits Realisation; Investment Roadmap | Data Entity Relationship Diagram; Network Topology |
| CISO | Security Architecture View; Data Classification View; Threat Model | Business Function Decomposition; Value Stream Map |
| Business Director | Value Stream Map; Business Capability; Organisation Map; Process View | Technology Stack Diagram; UML Sequence Diagram |
| Solution Architect | Application Component Diagram; API Interaction View; Deployment Diagram | Organisation Chart; Business Capability Map |
| Infrastructure Team | Network Topology; Platform Decomposition; Environments and Locations | Business Value Stream; Organisation Map |
| Regulator | Compliance View; Data Governance View; Audit Trail; Security View | Internal IT Architecture diagrams; cost models |
| Project Manager | Roadmap; Work Package View; Dependencies View; Milestone Plan | Business Capability Map; Data Entity Model |

---

## 10. Real-World Examples Across Industries

### 10.1 Global Bank — Digital Transformation (Financial Services)

**Context:** Major UK retail bank replacing legacy core banking with cloud-native platform. Multiple stakeholder groups requiring different architectural representations.

**Views created and their purpose:**

| View | Audience | Content | Concern Addressed |
|------|----------|---------|-------------------|
| **Strategic Architecture Vision** | CEO, Board | One-page future state; capability uplift; competitive differentiation | Strategic alignment; ROI justification |
| **Regulatory Compliance View** | FCA, Prudential Regulation Authority (PRA) | Data residency; Consumer Duty controls; operational resilience posture; ORA compliance | Regulatory obligations; supervisory oversight |
| **Core Banking Migration Roadmap** | CFO, Programme Board | Phased migration from COBOL to cloud; cost per phase; benefits realisation timeline | Budget governance; milestone tracking |
| **Security Architecture View** | CISO, Risk Committee | Zero-trust architecture; data encryption; identity management; SOC integration | Cyber risk; FCA cyber resilience requirement |
| **API Architecture View** | CTO, Solution Architects, FinTech Partners | Open Banking API design; PSD3 compliance; rate limiting; developer portal | Technology governance; partner integration |
| **Branch Operations Impact View** | Head of Retail Banking, Branch Managers | Process changes for branch staff; system interactions; training requirements | Change management; operational continuity |

**Key correspondence rule enforced:** The Security Architecture View's zero-trust network segmentation requirements corresponded to the Technology Architecture View's network topology — any change to network topology required a corresponding update to the Security View, reviewed by the CISO.

---

### 10.2 NHS Integrated Care System (Healthcare)

**Context:** NHS ICS building a Shared Care Record (ShCR) platform.

**Clinical vs. Technical View distinction — critical in healthcare:**

| View | Audience | Key Content |
|------|----------|-------------|
| **Clinical Workflow View** | Consultants, GPs, Nursing Leadership | How clinical documentation changes; patient journey through new system; emergency downtime procedure |
| **Patient Data Flow View** | Information Governance, DPO, ICO | How patient identifiable data flows; consent management; pseudonymisation points; data sharing agreements |
| **System Integration View** | CIO, Solution Architects, Integration Team | HL7 FHIR R4 API interfaces between 12 legacy systems and ShCR; integration patterns; error handling |
| **Clinical Safety View** | Medical Director, Clinical Safety Board, CQC | DCB0160 clinical risk controls; hazard log; safety case; mitigation measures |
| **Infrastructure Resilience View** | CTO, IT Operations, Business Continuity Manager | Active-active data centre configuration; RTO/RPO for clinical systems; disaster recovery; NHS N3/HSCN connectivity |

**Challenge:** The Information Governance team initially rejected the System Integration View as "too technical" and the Clinical Safety View as "not showing enough about data privacy." Resolution: Two new Views created specifically for IG — a Data Privacy Impact View (showing data processing activities) and a Consent Architecture View (showing how patient consent is captured, stored, and enforced). Demonstrates that if a View does not address a stakeholder's concern, a new View (or a new Viewpoint) must be defined.

---

### 10.3 National Retailer — Omnichannel Commerce (Retail)

**Context:** Major UK retailer building unified omnichannel commerce platform.

**Business vs. IT stakeholder Views:**

| View | Audience | Key Concern Addressed |
|------|----------|-----------------------|
| **Customer Journey View** | Marketing Director, Customer Experience team | How customers interact across online, mobile, store, and click-and-collect channels |
| **Single Customer Record View** | Chief Data Officer, Data Stewards | How customer data is unified into a Single Customer Record via MDM; data quality governance |
| **Store Operations View** | Head of Stores Operations, Store Managers | How store inventory management changes; handheld device usage; offline capability |
| **Commerce Platform Architecture** | CTO, Solution Architects | Microservices decomposition; API gateway; Salesforce Commerce Cloud integration; order management |
| **Performance Engineering View** | CTO, Infrastructure Team, Head of Digital | CDN configuration; response time SLAs; Black Friday capacity planning; auto-scaling |
| **Supplier Integration View** | Head of Procurement, Supply Chain Director | How supplier systems integrate with new inventory platform; EDI replacement with APIs |

**View conflict resolved:** The Store Operations View and the Single Customer Record View initially showed different data ownership models (store-local vs. centralised). Correspondence check identified the inconsistency — Architecture Board resolved that central MDM is authoritative; store-level view is a read-only projection. Both Views were updated to reflect this decision.

---

### 10.4 UK Government — Digital Services (Public Sector)

**Context:** Government department replacing legacy case management system with cloud-native platform.

**GDS-specific viewpoints used:**

| View | Audience | GDS/CDDO Alignment |
|------|----------|--------------------|
| **Service Design View** | Service Owners, Policy Leads, GDS | Maps to GDS Service Standard Point 1 (understand users); shows citizen journey |
| **Technical Architecture View** | CDDO Technical Architect, Cabinet Office | Cloud Hosting Strategy compliance; GOV.UK PaaS or AWS GovCloud; Government Security Classifications |
| **Data Architecture View** | Data Protection Officer, CDDO Data Standards | GDPR compliance; data.gov.uk data catalogue registration; Open Standards (ODS, CSV, JSON) |
| **Accessibility View** | Service Owner, Accessibility Lead, GDS | WCAG 2.2 AA compliance mapping; assistive technology compatibility; digital inclusion provisions |
| **Security Architecture View** | NCSC, Cabinet Office OCSIA | Cyber Essentials Plus compliance; OFFICIAL classification; PSN connectivity |
| **Spending Review View** | HM Treasury, Departmental Finance | Cost breakdown against Spending Review allocation; CDEL vs RDEL; VfM assessment |

---

## 11. Common Mistakes and Examiner Traps

| Mistake | Correct Understanding | Why It Matters |
|---------|----------------------|----------------|
| Confusing View and Viewpoint | Viewpoint = template (reusable); View = specific instance for stakeholders | Most common Foundation exam error on this topic |
| Believing one View is sufficient for all stakeholders | Different stakeholders MUST have different Views tailored to their concerns | Core purpose of the Views/Viewpoints mechanism |
| Thinking Views change the underlying architecture | Views are REPRESENTATIONS — the architecture itself is unchanged; only the presentation changes | Correspondence principle: all Views represent one truth |
| Creating a View without a Viewpoint | Every View should be constructed using a Viewpoint specification | Without a Viewpoint, the View has no consistency, quality, or completeness criteria |
| Treating TOGAF Viewpoints as mandatory/exhaustive | TOGAF standard Viewpoints are examples; organisations may use 4+1, DoDAF, ArchiMate, or define their own | TOGAF is method-neutral on Viewpoint choice |
| Assuming Views only include diagrams | Views may include diagrams, tables, matrices, textual descriptions, models — whatever best addresses the concern | Flexibility in representation is a feature, not a lack of rigour |
| Forgetting correspondence | Views must be consistent — a change in one View must propagate to corresponding Views | Architecture integrity depends on View correspondence |
| Not updating Views when architecture changes | Views become stale and mislead stakeholders if not maintained | Views have a lifecycle; they must be version-controlled and updated |

---

## 12. Frequently Confused Concepts

| Concept Pair | Distinction | Memory Aid |
|--------------|-------------|------------|
| **View vs Viewpoint** | View = actual representation (the painting); Viewpoint = template for creating it (the frame/canvas specification) | Viewpoint = mould; View = casting from the mould |
| **View vs Architecture Definition Document** | A View addresses one concern/stakeholder group; the ADD is the complete collection of all architecture artefacts | View = chapter; ADD = book |
| **Concern vs Requirement** | Concern = broad interest/fear/aspiration; Requirement = formal, testable, quantified need | Concerns are discovered through stakeholder engagement; requirements are engineered from concerns |
| **Viewpoint vs Notation** | Viewpoint specifies which notation to use (UML, ArchiMate, BPMN); notation is the language | Viewpoint = what to draw and with what; notation = the pencil |
| **Architecture View vs Architecture Model** | A View may contain multiple Models (diagrams, tables); a Model is a specific representation using a specific Model Kind | View = gallery; Model = individual painting |
| **Correspondence vs Consistency** | Correspondence = formal documented relationships between Views; Consistency = all Views represent the same underlying architecture | Correspondence is the mechanism; consistency is the goal |

---

## 13. Foundation Exam Questions (10 Questions)

**Question 1**
In TOGAF, an Architecture View is best defined as:

A) A list of all architecture decisions made during an ADM cycle
B) A representation of a system from the perspective of a related set of concerns
C) The template or specification used to construct a representation of the architecture
D) A diagram showing the complete architecture across all four domains

**Answer: B**
An Architecture View is a representation of the system from the perspective of a specific set of stakeholder concerns. Option A describes a decision log. Option C describes a Viewpoint (the template, not the output). Option D describes an impossible single diagram — no single diagram can show all four architecture domains for all stakeholders.

---

**Question 2**
What is the relationship between an Architecture Viewpoint and an Architecture View?

A) A Viewpoint is produced before a View; otherwise they are interchangeable
B) A View is a specific instance of the architecture; a Viewpoint is a higher-level abstraction
C) A Viewpoint is the specification (template) for constructing a View; a View is the actual representation built using that Viewpoint
D) A Viewpoint addresses technical concerns; a View addresses business concerns

**Answer: C**
A Viewpoint is the reusable specification/template defining how to build a View for a particular set of concerns (what model kinds to use, what notation, what concerns to address). A View is the actual representation built by applying the Viewpoint to the architecture. The Viewpoint is the mould; the View is the cast. Options A, B, and D misrepresent the relationship.

---

**Question 3**
Why does TOGAF use multiple Architecture Views rather than a single comprehensive view?

A) Because producing multiple views reduces the overall workload for the architecture team
B) Because different stakeholders have different concerns that cannot all be addressed by a single representation
C) Because TOGAF regulations require a minimum of four views corresponding to the four architecture domains
D) Because views produced in early ADM phases become obsolete and must be replaced by later views

**Answer: B**
The fundamental reason for multiple Views is that different stakeholders have different concerns — a CEO's concern about strategic alignment cannot be addressed by the same representation that addresses a database administrator's concern about data entity relationships. A single view would either overwhelm some stakeholders with irrelevant detail or under-serve others with insufficient depth. Option A is wrong — multiple views increase workload. Option C is wrong — TOGAF does not mandate a fixed minimum. Option D misunderstands View lifecycle.

---

**Question 4**
The TOGAF Views and Viewpoints mechanism is aligned to which international standard?

A) ISO/IEC 27001 (Information Security Management)
B) ISO/IEC/IEEE 42010 (Architecture Description)
C) ISO 9001 (Quality Management)
D) IEEE 830 (Requirements Specification)

**Answer: B**
TOGAF's Views and Viewpoints mechanism is explicitly aligned to ISO/IEC/IEEE 42010:2011 Systems and Software Engineering — Architecture Description. This international standard defines the concepts of Stakeholder, Concern, Viewpoint, View, and Correspondence that TOGAF implements. ISO 27001 (A) is information security. ISO 9001 (C) is quality management. IEEE 830 (D) is requirements specification.

---

**Question 5**
An architect creates a Technology Architecture View showing a database cluster in Location A. The corresponding Data Architecture View shows the same database as being in Location B. Which TOGAF principle is being violated?

A) Separation of Concerns
B) Architecture View Correspondence
C) Stakeholder Engagement
D) Requirements Traceability

**Answer: B**
This violates **Architecture View Correspondence** — the principle that all Views must represent the same underlying architecture and must not contradict each other. Both Views represent the same database cluster; they must agree on its location. The inconsistency indicates the Views have diverged from a single underlying architectural truth. Option A is a design principle, not directly relevant. Options C and D are separate TOGAF concerns.

---

**Question 6**
A senior government minister requires a briefing on the architecture of a new digital welfare platform. Which Architecture View would be MOST appropriate?

A) A detailed UML component diagram showing all application modules and their interfaces
B) A technology platform decomposition diagram showing compute, storage, and network layers
C) A high-level Architecture Vision or Service Design View showing citizen outcomes, capability uplift, and strategic benefits
D) A data entity relationship diagram showing the full data model for the welfare platform

**Answer: C**
A senior government minister is a high-power, business/political stakeholder. Their concerns are strategic outcomes, citizen impact, political risk, and high-level feasibility — NOT technical implementation detail. A high-level Architecture Vision or Service Design View addresses these concerns. Options A, B, and D are technical views appropriate for IT architects, infrastructure teams, and data architects respectively — far too detailed for a ministerial briefing.

---

**Question 7**
Which of the following statements about Architecture Viewpoints is CORRECT?

A) TOGAF mandates the use of its own standard Viewpoints; organisations may not define custom Viewpoints
B) A Viewpoint can only be used once to produce a single View
C) Viewpoints are reusable specifications that can be used across multiple architecture projects to produce consistent Views
D) Viewpoints are only used in Phase A and Phase B; later phases use direct documentation

**Answer: C**
Viewpoints are reusable specifications — once defined, the same Viewpoint can be used in multiple ADM cycles and across multiple architecture projects to produce consistent, comparable Views. This is a key efficiency benefit. Option A is wrong — TOGAF supports custom Viewpoints and third-party catalogues (4+1, ArchiMate, DoDAF). Option B is wrong — a Viewpoint can be used many times. Option D is wrong — Viewpoints are used throughout the ADM.

---

**Question 8**
A stakeholder informs the architect that the Architecture View they have been given does not address their specific concern about data privacy. What should the architect do?

A) Explain that the existing Views are sufficient and no further Views will be produced
B) Add a footnote to the existing View addressing data privacy
C) Assess whether an existing Viewpoint can be used to create a new View that addresses the data privacy concern, or define a new Viewpoint if necessary
D) Refer the stakeholder to the Architecture Definition Document to find the relevant information themselves

**Answer: C**
If a stakeholder's concern is not addressed by existing Views, the architect must either use an existing Viewpoint to create a new View targeting that concern, or define a new Viewpoint if no suitable one exists. The purpose of Views is precisely to address stakeholder concerns — if a concern is unaddressed, a new View is warranted. Options A and D are dismissive and violate TOGAF stakeholder engagement principles. Option B is a workaround that undermines View integrity.

---

**Question 9**
Kruchten's "4+1 View Model" includes which set of Views?

A) Business, Data, Application, Technology, plus Governance
B) Logical, Process, Development, Physical, plus Scenarios
C) Strategic, Operational, Tactical, Technical, plus Implementation
D) Current State, Target State, Transition State, Gap Analysis, plus Roadmap

**Answer: B**
Kruchten's 4+1 View Model consists of: Logical (functional decomposition), Process (concurrency/distribution), Development (software organisation), Physical (deployment topology), plus Scenarios (use cases that validate the four views). This is a widely recognised Viewpoint catalogue referenced in TOGAF. Options A, C, and D are not the 4+1 model.

---

**Question 10**
Which statement BEST describes the relationship between an Architecture View and the underlying architecture?

A) Each Architecture View represents a different version of the architecture tailored to different stakeholders
B) Architecture Views replace the underlying architecture model — they are the architecture
C) Architecture Views are representations of the same underlying architecture from different perspectives; the architecture itself does not change
D) The underlying architecture is derived from combining all the Architecture Views together

**Answer: C**
All Architecture Views represent the SAME underlying architecture from different perspectives — like different maps of the same territory. The territory (architecture) does not change; only the representation changes to address different concerns. Option A wrongly implies different versions. Option B incorrectly reverses the relationship. Option D is wrong — Views are derived FROM the architecture, not the reverse.

---

## 14. Practitioner Scenario Questions

---

### Practitioner Scenario 1 — FinancialServices Plc: Designing Views for a Complex Stakeholder Landscape

**Background:**
FinancialServices Plc is a large diversified financial services group undertaking a major architecture programme to modernise its insurance, investment, and banking operations onto a shared digital platform. The architecture programme is in Phase A — Architecture Vision.

The Chief Architect has identified the following key stakeholders and their concerns:

| Stakeholder | Role | Key Concerns |
|-------------|------|-------------|
| Group CEO | Ultimate executive authority | Strategic positioning; competitive differentiation; shareholder value; delivery risk |
| Group CFO | Financial governance | £350M investment; 5-year ROI; cost per business unit; financial risk |
| Group CRO | Risk oversight | Operational risk; cyber risk; regulatory risk; model risk (for investment algorithms) |
| FCA / PRA | Dual regulators | Consumer Duty; SIMR accountability; Operational Resilience (SS1/21); GDPR |
| Head of Insurance Operations | Insurance business line | Claims processing workflow impact; agent system changes; policy data migration |
| Head of Digital | Digital channel owner | Customer experience; mobile app performance; API architecture; open banking |
| CISO | Information security | Zero-trust; data classification; encryption; third-party risk |
| Group Data Officer | Data governance | Single data truth; MDM; BCBS 239 data lineage; regulatory reporting data quality |
| Programme Director | Delivery governance | Work packages; dependencies; timeline; resource plan |
| IT Infrastructure Lead | Infrastructure delivery | Cloud migration scope; network architecture; datacentre consolidation |

**Questions:**

**(a)** For each of the following stakeholders, identify the most appropriate Architecture View type and justify your choice: (i) Group CEO, (ii) FCA/PRA, (iii) Head of Insurance Operations, (iv) IT Infrastructure Lead. (8 marks)

**(b)** The Group CRO and the CISO both have concerns about security — but they are different concerns. Explain why a single "Security View" may not be sufficient, and describe what Views should be created for each. (6 marks)

**(c)** The Group Data Officer raises a concern that the proposed Architecture Vision does not address data lineage for regulatory reporting (BCBS 239). The current Views do not cover this. What is the TOGAF-compliant response? (4 marks)

---

**Model Answer:**

**(a) Appropriate Architecture Views (8 marks):**

**(i) Group CEO:**
**View:** Strategic Architecture Vision View — a high-level, narrative-rich, visually compelling one to two page representation showing:
- Current state (pain points; competitive disadvantage)
- Target state (differentiated capabilities; market positioning)
- High-level capability uplift (what the business will be able to do that it cannot do today)
- Benefit summary (customer outcomes; cost efficiency; revenue opportunity)
- Timeline (3 horizons: 0–1 year, 1–3 years, 3–5 years)

**Justification:** The CEO's concerns are strategic and competitive — not technical. They need to understand WHY this architecture matters and WHAT it delivers, in business language. UML diagrams, data models, or network topologies are entirely inappropriate for this audience.

**(ii) FCA / PRA (Dual regulators):**
**View:** Regulatory Compliance Architecture View — specifically addressing:
- Consumer Duty: how the architecture demonstrates good customer outcomes across all products
- Operational Resilience (SS1/21): important business services mapping; impact tolerances; self-assessment evidence
- SIMR accountability map: which Senior Manager is accountable for which architectural component/system
- GDPR: data residency; personal data processing activities; consent architecture
- Notification/reporting: how the firm will report architecture changes to regulators

**Justification:** Regulators (High Power / Low Interest) must be Managed Closely. Their concern is not business strategy or cost — it is whether the architecture meets their supervisory requirements. A regulatory-specific View using their own terminology and referencing their published frameworks (SS1/21, Consumer Duty, GDPR) is essential.

**(iii) Head of Insurance Operations:**
**View:** Business Operations Impact View (or Insurance Operations Architecture View) — showing:
- Current claims processing workflow vs. target workflow (before/after comparison)
- Which systems the insurance operations team currently uses and what changes
- Policy data migration approach: what data migrates, when, with what validation
- Change impact on insurance agents: new system interactions; training requirements
- Transition period: how claims will be processed during migration (parallel running)

**Justification:** The Head of Insurance Operations' concern is operational continuity — will their team be able to do their jobs during and after the transition? This is a business process and change management concern. A high-level strategic view would miss the detail they need; a technical infrastructure view would be irrelevant.

**(iv) IT Infrastructure Lead:**
**View:** Technology Infrastructure Architecture View — showing:
- Current vs. target data centre configuration
- Cloud migration scope (which workloads to which cloud regions)
- Network topology (on-premises to cloud connectivity; ExpressRoute / Direct Connect)
- Datacentre consolidation sequence (which DC is decommissioned when)
- Infrastructure NFRs: compute capacity; storage; network bandwidth; latency
- Dependency map: which infrastructure components support which applications

**Justification:** The Infrastructure Lead's concerns are entirely technical — capacity, connectivity, migration sequencing, and infrastructure dependencies. Business capability maps or strategic vision slides are irrelevant. Detailed technical architecture diagrams using standard infrastructure notation are appropriate.

**(b) CRO vs CISO — why one Security View is insufficient (6 marks):**

The Group CRO and CISO both care about security, but their concerns are fundamentally different:

**Group CRO's security concern:** Risk governance — is the overall risk posture acceptable? How do security risks affect the firm's risk appetite? What is the financial exposure from a cyber breach? How do security risks affect regulatory obligations (PRA Operational Resilience)?

**CISO's security concern:** Security architecture — is the technical security design sound? Are the right controls in place? Is zero-trust implemented correctly? Are third-party risks managed? Is there adequate monitoring (SOC/SIEM)?

**Views required:**

**For Group CRO — Security Risk View:**
- Key security risks with probability and impact ratings
- How security risks map to the firm's risk appetite framework
- Operational resilience status: can critical services recover within impact tolerances following a cyber attack?
- Regulatory exposure: which security gaps create regulatory risk?
- Treatment plan: investment required to reduce risk to appetite
- Residual risk: accepted risks with Board-level sign-off

**For CISO — Security Architecture View:**
- Zero-trust network architecture: identity perimeter; micro-segmentation; least-privilege access
- Data classification scheme: how data is classified and the controls applied at each level
- Encryption architecture: data at rest (AES-256); data in transit (TLS 1.3); key management (HSM)
- Identity and Access Management: MFA; PAM; SSO; RBAC
- Third-party risk: vendor security assessment process; API security controls
- Security operations: SOC integration; SIEM; SOAR; incident response

The two Views must be consistent (Correspondence) — the CRO's risk assessment must align to the CISO's technical controls — but they serve entirely different purposes and audiences.

**(c) TOGAF-compliant response to unaddressed data lineage concern (4 marks):**

The Group Data Officer's concern about BCBS 239 data lineage for regulatory reporting is a legitimate stakeholder concern that is currently not addressed by any existing View. Under TOGAF principles, an unaddressed concern requires action:

**Step 1:** Formally document the concern in the Stakeholder Engagement Plan — the Group Data Officer's BCBS 239 data lineage concern is added as a formally registered concern.

**Step 2:** Assess whether an existing Viewpoint can be used — the TOGAF Data Architecture Viewpoints include a "Data Dissemination" Viewpoint that addresses data flows and lineage. This can be adapted.

**Step 3:** Create a new View — a **Regulatory Data Lineage View** using the Data Dissemination Viewpoint, showing:
- Source data systems → transformations → regulatory reports
- Data quality controls and checkpoints
- BCBS 239 compliance attributes: accuracy, completeness, timeliness
- Data ownership and stewardship accountability

**Step 4:** Validate the new View with the Group Data Officer — confirm it addresses their concern.

**Step 5:** Check correspondence — the Regulatory Data Lineage View must be consistent with the Data Architecture View and the Application Architecture View (which applications process the regulatory reporting data).

This response demonstrates that when a stakeholder concern is not addressed, the TOGAF process does not dismiss the concern — it responds by creating or adapting architecture artefacts (Views) to address it.

---

### Practitioner Scenario 2 — NHS Digital Programme: Viewpoint Selection and View Correspondence

**Background:**
NHS England is commissioning a new National Population Health Management (PHM) Platform to enable integrated care across England's 42 Integrated Care Systems. The platform will aggregate anonymised patient data from GP systems, hospital systems, and community care to identify at-risk populations and enable proactive care interventions.

The architecture programme is in Phase B — Business Architecture. The following Views have been produced so far:

- **View 1:** Population Health Management Capability Map (Business Architecture View)
- **View 2:** Clinical Data Flow Diagram (Data Architecture View)
- **View 3:** Integration Architecture View (Application Architecture View)

A correspondence review has identified the following potential inconsistency: View 1 includes a capability "Real-Time Patient Risk Stratification" requiring data from GP systems within 30 minutes of a consultation. However, View 2 shows GP data flowing via overnight batch extract (24-hour cycle).

**Questions:**

**(a)** Explain what the identified inconsistency represents in TOGAF terms, and describe the process for resolving it. (6 marks)

**(b)** An information governance specialist from NHS England raises a concern that none of the three Views address patient consent management for data sharing across ICS boundaries. What should the Architect do? (6 marks)

**(c)** The PHM Programme Director asks whether a single "Architecture View" covering all three domains (Business, Data, Application) can be produced for the NHS England Board meeting. Advise the Programme Director. (6 marks)

---

**Model Answer:**

**(a) Inconsistency — TOGAF terms and resolution (6 marks):**

**In TOGAF terms:** This is a **View Correspondence violation**. Views 1 and 2 represent the same underlying architecture but contain contradictory information: View 1 implies near-real-time data flow (≤30 minutes); View 2 shows a 24-hour batch cycle. Both Views cannot be simultaneously correct — one must be wrong, or the underlying architecture has not been resolved.

**Process for resolution:**

**Step 1: Identify which View reflects the agreed architectural intent.** Is "Real-Time Patient Risk Stratification" (≤30 minutes) a confirmed business requirement? If so, the 24-hour batch cycle in View 2 is incorrect and must change. If the ≤30-minute capability was aspirational and has not been formally agreed, View 1 must be updated.

**Step 2: Raise an Architecture Issue.** The inconsistency must be formally logged — it represents an unresolved architecture decision.

**Step 3: Architecture decision — choose and justify one approach:**
- Option A: Near-real-time streaming (e.g., HL7 FHIR subscriptions or EMIS/SystmOne API polling). Requires architectural investment; higher cost; may conflict with GP system constraints.
- Option B: Retain batch; adjust the "Real-Time Risk Stratification" capability to "Daily Risk Stratification." Reduces cost; may not meet clinical need.
- Option C: Hybrid — streaming for high-acuity alerts; batch for population analytics.

**Step 4: Update both Views to reflect the agreed decision** — View 1 (Business Capability) and View 2 (Data Flow) must show a consistent data latency. If Option C is chosen, both Views must reflect the hybrid approach.

**Step 5: Document a Correspondence Rule:** "The data latency stated in the Business Capability View for Population Health capabilities must correspond to the data flow frequency shown in the Data Architecture View. Any change to either View requires a joint review."

**(b) Patient consent management concern — unaddressed stakeholder concern (6 marks):**

**TOGAF assessment:** This is a valid, unaddressed stakeholder concern. Under TOGAF, every stakeholder concern must be addressed by an appropriate Architecture View. The information governance specialist is a high-stakes stakeholder — patient consent management is a GDPR, NHS Data Security and Protection (DSP) Toolkit, and National Data Opt-Out compliance requirement. Its absence from the current Views is a significant gap.

**Action:**

1. **Document the concern** formally in the Stakeholder Engagement Plan.

2. **Assess whether existing Views can be augmented:** View 2 (Clinical Data Flow) could be extended to show consent checkpoints — but this risks making View 2 too complex and diluting its primary purpose (data flow for clinical use cases). A separate, dedicated View is preferable.

3. **Define a new Viewpoint if necessary:** "Patient Consent Architecture Viewpoint" — addressing concerns about consent capture, storage, enforcement, audit, and data subject rights. This is likely a new Viewpoint (no standard TOGAF Viewpoint addresses NHS National Data Opt-Out specifically).

4. **Create a Patient Consent and Data Governance View** showing:
   - How patient consent/opt-out status is captured and stored (NHS Spine integration)
   - How National Data Opt-Out (NDOO) is enforced before data enters the PHM Platform
   - How consent preferences flow through the integration layer to data consumers
   - How Data Subject Access Requests (DSARs) are handled
   - GDPR lawful basis for processing (public task, Article 9 health data conditions)
   - Data Sharing Agreements between ICBs and NHS England

5. **Validate with information governance specialist and NHS England's Caldicott Guardian** — they are the data protection authority for NHS patient data.

6. **Check correspondence** — the new Consent View must be consistent with View 2 (Data Flow) and View 3 (Integration Architecture).

**(c) Advice to Programme Director — combined view for NHS England Board (6 marks):**

**The Programme Director's request is understandable but architecturally problematic.** Producing a single Architecture View covering Business, Data, and Application domains for a Board audience would result in one of two outcomes:

1. **Overloaded and incomprehensible** — combining three architecture domains into one diagram produces a "spider diagram" that no Board member can interpret. It would fail to address any stakeholder concern effectively.

2. **Oversimplified to the point of being misleading** — stripping three domains into a single high-level picture risks omitting critical architectural information, giving Board members a false sense of understanding.

**TOGAF recommendation:**
Rather than a single combined View, provide the NHS England Board with a **curated, Board-appropriate Architecture Package** containing:

- **One-page Architecture Vision** — NHS England's strategic question: "What will this platform enable that we cannot do today?" Answer in plain language with clinical outcomes, population health impact, and national benefit. No technical diagrams.
- **Benefits Realisation View** — what benefits are delivered, when, and how measured. Relevant to Board's accountability for NHS resource stewardship.
- **High-level Roadmap View** — three horizons; major milestones; investment phases. Relevant to Board's programme governance role.
- **Risk View** — top five architecture risks with mitigations. Relevant to Board's risk governance responsibility.

The detailed Business Architecture, Data Architecture, and Application Architecture Views are appropriate for the programme's technical governance bodies (Technical Design Authority, Programme Board) — NOT the NHS England Board.

**The principle:** Match the View to the concern. A Board's concern is governance, accountability, strategic benefit, and risk — not system integration architecture.

---

## 15. Revision Sheet — Views and Viewpoints

```
╔══════════════════════════════════════════════════════════════════════════╗
║             VIEWS AND VIEWPOINTS — TOGAF 10 REVISION SHEET              ║
╠══════════════════════════════════════════════════════════════════════════╣
║ SOURCE: https://pubs.opengroup.org/togaf-standard/arch-content/chap35.html║
╠══════════════════════════════════════════════════════════════════════════╣
║ CORE DEFINITIONS                                                         ║
║  Architecture VIEW    = Representation for a specific set of concerns   ║
║                         (the actual diagram/table/description)          ║
║  Architecture VIEWPOINT = Template/specification for constructing Views ║
║                           (the mould; reusable)                         ║
║  VIEWPOINT is the mould; VIEW is the cast                               ║
╠══════════════════════════════════════════════════════════════════════════╣
║ FUNDAMENTAL PRINCIPLE                                                    ║
║  Multiple Views; ONE underlying architecture                             ║
║  Views REPRESENT the architecture — they do not CHANGE it               ║
║  All Views must be CONSISTENT (Correspondence principle)                ║
╠══════════════════════════════════════════════════════════════════════════╣
║ WHY MULTIPLE VIEWS?                                                      ║
║  Different stakeholders = different concerns = different Views           ║
║  CEO needs strategic vision; CISO needs security architecture           ║
║  One view CANNOT address all concerns simultaneously                    ║
╠══════════════════════════════════════════════════════════════════════════╣
║ STANDARD VIEWPOINT CATALOGUES                                            ║
║  TOGAF standard Viewpoints (Business, Data, App, Technology)            ║
║  4+1 Model: Logical, Process, Development, Physical + Scenarios         ║
║  ArchiMate Viewpoints (Open Group standard)                              ║
║  DoDAF (US DoD); MODAF (UK MoD)                                         ║
╠══════════════════════════════════════════════════════════════════════════╣
║ ISO/IEC/IEEE 42010 ALIGNMENT                                             ║
║  TOGAF Views/Viewpoints are compliant with ISO 42010                    ║
║  International standard for architecture description                    ║
╠══════════════════════════════════════════════════════════════════════════╣
║ CRITICAL EXAM POINTS                                                     ║
║  View ≠ Viewpoint — never confuse these                                 ║
║  Unaddressed concern → create new View (or new Viewpoint)               ║
║  Inconsistent Views → Correspondence violation → must resolve           ║
║  Views are maintained throughout ADM — not produced once                ║
╠══════════════════════════════════════════════════════════════════════════╣
║ COMMON TRAPS                                                             ║
║  "One view for all stakeholders" — WRONG; different concerns = diff View║
║  "Views change the architecture" — WRONG; Views represent one truth     ║
║  "TOGAF mandates its own Viewpoints" — WRONG; any catalogue permitted   ║
║  "Views are only diagrams" — WRONG; tables, matrices, text all valid    ║
╚══════════════════════════════════════════════════════════════════════════╝
```

---

*Last updated: 2025 | TOGAF 10 | Source: https://pubs.opengroup.org/togaf-standard/arch-content/chap35.html*

---

## 16. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **View** | "A representation of a system from the perspective of a related set of concerns" — **what you actually see** | NOT the viewpoint — the view is the *result*, the viewpoint is the *specification* |
| **Viewpoint** | "A specification of the conventions for constructing and using a view" — **the template or lens** | NOT the picture — a viewpoint exists independently of any system and can be reused |
| **Concern** | An interest in a system relevant to one or more of its stakeholders | NOT a requirement, and not owned by the architect — concerns belong to stakeholders |
| **ISO/IEC/IEEE 42010** | The architecture description standard TOGAF aligns with for views, viewpoints, and concerns | NOT a TOGAF invention — TOGAF adopts it, which is itself an exam fact |
| **Architecture Description** | The collection of artifacts that document an architecture, organised as views | NOT a single document — it is the whole set of views |
| **View library** | The set of reusable viewpoints an organization maintains | NOT the Architecture Landscape — the landscape holds architectures, not the lenses |
| **Stakeholder-driven view selection** | Views are chosen because stakeholders have concerns, not because the tool can draw them | NOT "produce every view TOGAF lists" — that is the classic anti-pattern |
| **Model kind** *(42010 term)* | The conventions for one type of model used within a view | NOT the model itself |

---

## 17. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Views and Viewpoints |
|--------|---------------------------------------|
| **ADM** | Viewpoints are selected in **Phase A** (with stakeholders); views are created in **Phases B, C, and D** as the architecture is developed |
| **Architecture Content Framework** | Views are realised as catalogs, matrices, and diagrams — the artifact types are *how* views get expressed |
| **Content Metamodel** | Supplies the entities and relationships a viewpoint tells you to render |
| **Enterprise Continuum** | Reusable viewpoints from reference models and industry architectures avoid designing lenses from scratch |
| **Architecture Repository** | Reusable viewpoints are held in the **Reference Library**; the resulting views form part of the Architecture Landscape |
| **Architecture Governance** | Views are the evidence base for compliance review — the board reads views, not raw models |
| **Stakeholder Management** | The **source of demand** — no stakeholder concern, no reason for the view |

---

## 18. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | The view/viewpoint distinction, and the 42010 link | Which view to produce for a named stakeholder with a named concern |
| **Typical stem** | "Which of the following best describes a viewpoint?" | "The CISO is concerned about where customer data crosses trust boundaries. What should the architect produce?" |
| **Correct-answer signal** | Viewpoint = specification/conventions; View = representation addressing concerns | The view that **directly addresses that concern** — targeted, not comprehensive |
| **Distractor style** | Reversing the two definitions (the single most common TOGAF error) | Producing a full architecture pack, or a view that answers a neighbouring concern |

**Flag:** Foundation asks you to **define**; Practitioner asks you to **select**. In Practitioner scenarios the trap is volume — an option offering "a complete set of views covering all domains" scores poorly against one that produces the specific view the stakeholder's concern demands.

---

## 19. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| View vs Viewpoint | **Viewpoint = the lens; View = the photograph taken through it** |
| Viewpoint vs artifact | Viewpoint = **conventions**; artifact (catalog/matrix/diagram) = **the rendered output** |
| Concern vs requirement | Concern = stakeholder's **area of interest**; requirement = **testable need** |
| Who owns concerns | **Stakeholders** own concerns; architects address them |
| Which phase selects viewpoints | Selected in **Phase A**; views produced in **B/C/D** |
| Reuse | **Viewpoints** are reusable across engagements; **views** are specific to one architecture |
| "Produce all TOGAF views" | Views exist to answer concerns — completeness for its own sake is an anti-pattern |
| TOGAF vs 42010 | TOGAF **adopts** ISO/IEC/IEEE 42010 for architecture description |

---

## 20. 30-Second Memory Aid

**The camera analogy (works for every question on this topic):**
> **Viewpoint = the lens** (a specification you can reuse on any subject)
> **View = the photograph** (what that lens produced, for this architecture)
> **Concern = why you took the photo** (the stakeholder's interest)

**Alphabetical anchor: "Viewpoint comes before View" — you must choose the lens before you get the picture.**

```
+======================================================================+
| VIEWS AND VIEWPOINTS - ONE BOX                                       |
+======================================================================+
|  STAKEHOLDER  --has-->  CONCERN                                      |
|       |                    |                                         |
|       |              selects                                         |
|       v                    v                                         |
|  VIEWPOINT  = conventions for constructing a view   (the LENS)       |
|       |                                                              |
|       | applied to the architecture                                  |
|       v                                                              |
|  VIEW       = representation addressing those concerns (the PHOTO)   |
|       |                                                              |
|       | expressed as                                                 |
|       v                                                              |
|  ARTIFACTS  = catalog / matrix / diagram                             |
+======================================================================+
| STANDARD: ISO/IEC/IEEE 42010 (TOGAF adopts it)                       |
| PHASE   : viewpoints chosen in A - views built in B/C/D              |
+======================================================================+
| x Do NOT reverse view and viewpoint - most common TOGAF error        |
| x No concern -> no view. Never produce views for completeness.       |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap03.html
