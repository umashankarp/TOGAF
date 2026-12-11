# 05 — Architecture Repository

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `05_Architecture_Repository.md` + `Session_14_Architecture_Repository.md`
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — Part V: Enterprise Continuum & Tools*
> https://pubs.opengroup.org/togaf-standard/arch-tools/

---

## 1. Definition

The **Architecture Repository** is TOGAF's **storage system** for all architecture-related assets — the structured store where everything the architecture function produces or uses is kept, organized, and made accessible.

In plain English, it is the **central filing cabinet, library, and audit record** for all architecture work. It is established in the **Preliminary Phase** and populated through every ADM cycle.

> **Official TOGAF definition:** "The Architecture Repository holds different classes of architectural output at different levels of abstraction, created by the ADM."
— The Open Group, TOGAF Standard, 10th Edition, Part V

> It is **not** just a folder of documents — it is a structured store with **six defined components**, each serving a specific, distinct purpose. Without those components, you have a file share, not an Architecture Repository.

---

## 2. Why It Matters

**Without an Architecture Repository:**
- Architects duplicate work done in previous cycles
- Standards are inconsistently applied (no single source of truth)
- Governance decisions are lost or disputed
- Institutional knowledge leaves when architects leave
- Audit failures — no traceable record of decisions
- Cannot assess compliance without a reference baseline

**With a structured Architecture Repository:**
- Previous architectures are findable and reusable
- Approved standards have a single authoritative location (SIB)
- All governance decisions are formally recorded
- The organization builds cumulative architecture knowledge across ADM cycles
- Phase G compliance reviews have clear reference documents
- Regulatory audits have a complete governance audit trail

---

## 3. The Six Components — MAC-SRG

```diagram
{
  "type": "layers",
  "title": "Architecture Repository — structure",
  "layers": [
    {
      "title": "Architecture Repository",
      "tone": "accent",
      "chips": [
        {
          "label": "Architecture Metamodel",
          "note": "The tailored framework and content metamodel"
        },
        {
          "label": "Architecture Capability",
          "note": "Parameters, structures and processes that support governance of the repository"
        },
        {
          "label": "Architecture Landscape",
          "note": "Architectural view of the building blocks in use or planned"
        },
        {
          "label": "Standards Library (SIB)",
          "note": "Standards that new architectures must comply with"
        },
        {
          "label": "Reference Library",
          "note": "Guidelines, templates, patterns and reference material"
        },
        {
          "label": "Governance Log",
          "note": "Record of governance activity across the enterprise"
        }
      ]
    },
    {
      "row": [
        {
          "title": "Strategic Architectures",
          "text": "Long-term, broad summary view"
        },
        {
          "title": "Segment Architectures",
          "text": "Programme / portfolio level"
        },
        {
          "title": "Capability Architectures",
          "text": "Delivery of a specific capability"
        }
      ]
    },
    {
      "row": [
        {
          "title": "Architecture Requirements Repository",
          "text": "All authorized architecture requirements"
        },
        {
          "title": "Solutions Landscape",
          "text": "The SBBs supporting the Architecture Landscape"
        }
      ]
    }
  ],
  "arrows": [
    "the Architecture Landscape is held at three levels",
    "related repositories"
  ],
  "source": {
    "label": "TOGAF Standard — Architecture Tools / Architecture Repository",
    "url": "https://pubs.opengroup.org/togaf-standard/arch-tools/"
  }
}
```


The Repository has exactly **six components**. Memorize the number and the mnemonic.

**Mnemonic: MAC-SRG** (or *"My Architecture Colleagues Systematically Record Governance"*)

```
+================================================================+
||               ARCHITECTURE REPOSITORY — SIX COMPONENTS        ||
||                                                               ||
||  1. ARCHITECTURE METAMODEL                                    ||
||     "How we describe architecture" — the grammar book         ||
||     Entity types, relationship rules, naming conventions      ||
||                                                               ||
||  2. ARCHITECTURE CAPABILITY                                   ||
||     "Who does the architecture work" — the EA function itself ||
||     Team structure, roles, skills, maturity, processes        ||
||                                                               ||
||  3. ARCHITECTURE LANDSCAPE                                    ||
||     "What architecture currently exists" — the architecture map||
||     Strategic / Segment / Capability × Baseline/Trans/Target  ||
||                                                               ||
||  4. STANDARDS INFORMATION BASE (SIB)                         ||
||     "What technology is approved" — the approved product list  ||
||     Products, versions, protocols; lifecycle statuses         ||
||                                                               ||
||  5. REFERENCE LIBRARY                                         ||
||     "What references do architects use" — the bookshelf       ||
||     Industry architectures, patterns, Viewpoint Library       ||
||                                                               ||
||  6. GOVERNANCE LOG                                            ||
||     "What governance decisions were made" — the court records  ||
||     Compliance assessments, dispensations, contracts, ACRs    ||
||                                                               ||
+================================================================+
```

| # | Component | Contains | Real-World Analogy |
|---|-----------|----------|-------------------|
| 1 | **Architecture Metamodel** | Entity types, relationships, naming rules; implements the Content Metamodel; defines HOW architecture is described | Grammar book + house style guide |
| 2 | **Architecture Capability** | EA team structure, roles, skills register, maturity assessment (ACMM), governance structures, architecture processes | EA function's "HR department" + capability register |
| 3 | **Architecture Landscape** | All architecture partitions (Strategic/Segment/Capability) × all states (Baseline/Transition/Target) | The organization's architecture map — what currently exists |
| 4 | **Standards Information Base (SIB)** | Approved technology products, protocols, versions; lifecycle statuses (Emerging/Current/Retiring/Retired) | Approved vendor/product list — the "shopping list" |
| 5 | **Reference Library** | Industry reference architectures (BIAN, ACORD, HL7), best practice patterns, vendor reference architectures, **Viewpoint Library** | Architecture bookshelf — curated reference material |
| 6 | **Governance Log** | Architecture Board minutes, compliance assessment outcomes, dispensations, signed Architecture Contracts, approved/rejected Change Requests | Court records — the complete governance audit trail |

---

## 4. Architecture Landscape — Detailed

The Architecture Landscape is the most actively used Repository component during ADM cycles. It is the "map of where we are and where we're going."

**Three partition levels:**

```diagram
{
  "type": "nested",
  "levels": [
    {
      "title": "Strategic Architecture",
      "items": [
        "Enterprise-wide view",
        "3–5 year time horizon",
        "Senior leadership–approved",
        "Examples: “Digital Transformation Target 2027”, “Cloud-First Enterprise Architecture 2026–2030”"
      ]
    },
    {
      "title": "Segment Architectures",
      "items": [
        "Major division, business domain, or function",
        "1–3 year horizon",
        "Examples: “Retail Banking”, “Corporate Finance”, “Customer Operations”, “Technology Services”"
      ]
    },
    {
      "title": "Capability Architectures",
      "items": [
        "Specific capability or solution",
        "6–18 month delivery cycles",
        "Examples: “Customer Onboarding”, “Real-Time Payments”, “Data Analytics”"
      ]
    }
  ]
}
```

**Three temporal states** (every partition exists in all three):

| State | Description | Content |
|-------|-------------|---------|
| **Baseline** | Current "as-is" state | Honest, accurate documentation of what currently exists, including technical debt |
| **Transition** | Coherent, deployable intermediate state | A real milestone — must be operationally viable and independently deployable |
| **Target** | Desired future "to-be" state | Aspirational but realistic; drives Gap Analysis and the Architecture Roadmap |

**Landscape interaction with ADM:**
- **Phase A** — consult Strategic Landscape to understand current direction
- **Phases B/C/D** — populate with new baseline and target architectures
- **Phase E** — add Transition Architecture definitions
- **Phase G** — update Landscape when projects deliver (new baseline)
- **Phase H** — update when monitoring reveals drift or changes

---

## 5. Standards Information Base (SIB) — Detailed

The SIB is the single authoritative source for **what technology is approved for use** in the organization. It contains specific, prescriptive standards — products, versions, protocols, APIs — not architecture principles.

**Technology lifecycle in the SIB:**

```
EMERGING ──────────────────────────────────────────────────────►
  Under active evaluation; proof-of-concept stage
  Not approved for production use
  Example: new AI/ML platform under evaluation

  ↓ (passes evaluation criteria)

CURRENT ──────────────────────────────────────────────────────►
  Approved and preferred for new development
  Default choice for new projects
  Examples: Python 3.11, Java 17, PostgreSQL 15, Kubernetes 1.28

  ↓ (successor technology approved or support policy changes)

RETIRING ─────────────────────────────────────────────────────►
  Still supported for existing systems
  No new adoption — projects must not choose retiring technology
  Migration away is required by a specified date
  Examples: Python 3.8 (EOL reached), Oracle 12c (successor available)

  ↓ (support withdrawn; migration deadline passed)

RETIRED ──────────────────────────────────────────────────────►
  No longer supported; must be replaced
  Prohibited for any use; existing use is technical debt
  Examples: Python 2.x, Flash Player, Internet Explorer, SSLv3
```

**Real-world SIB examples by category:**

| Category | Emerging | Current | Retiring | Retired |
|----------|---------|---------|---------|---------|
| Languages | Rust for systems | Python 3.11, Java 17, Go | Java 8 | Python 2.x |
| Databases | Vector databases | PostgreSQL 15, MongoDB 7 | Oracle 11g | SQL Server 2012 |
| Cloud | Confidential compute | Azure, AWS, GCP (cloud-first) | On-prem DC (specific sites) | Legacy mainframe (target) |
| Auth | FIDO2/Passkeys | OAuth 2.0 / OIDC | SAML 2.0 (transitional) | WS-Federation |
| Containers | WASM | Kubernetes 1.28, Docker | Docker Swarm | — |

**SIB governance rules:**
- Reviewed and updated by the Architecture Board (typically quarterly)
- All new projects MUST check SIB before technology selection
- Technology selection outside the SIB requires a **Dispensation** from the Architecture Board
- Phase G Compliance Reviews check project technology choices against SIB

---

## 6. Reference Library — Detailed

The Reference Library holds curated, authoritative reference material that architects use as inputs to ADM phases. It is NOT where the organization's OWN architectures are stored (that is the Landscape).

**Contents of the Reference Library:**

| Category | Examples |
|----------|---------|
| **Industry Reference Architectures** | BIAN v12 (banking), ACORD (insurance), HL7 FHIR R4 (healthcare), TM Forum ODA (telecom), GS1 standards (retail) |
| **Vendor Reference Architectures** | AWS Well-Architected Framework, Azure Architecture Center patterns, Google Cloud Architecture Framework |
| **Regulatory Frameworks** | GDPR compliance architecture, PCI-DSS v4, DORA (financial services), HIPAA security rules |
| **Best Practice Patterns** | Microservices patterns (Chris Richardson), Event Sourcing, CQRS, API design guidelines |
| **Open Group Standards** | ArchiMate 3.2 specification, TOGAF reference models (TRM, III-RM), Open API specifications |
| **Analyst Research** | Gartner Magic Quadrant summaries, Forrester Wave reports (as architecture context) |
| **Internal Architecture Patterns** | Organization's own approved patterns and templates |
| **Viewpoint Library** | All defined Architecture Viewpoints available for use (lives WITHIN the Reference Library) |

### The Viewpoint Library

The **Viewpoint Library** is a sub-collection within the Reference Library. It holds all defined architecture viewpoints — the specifications (templates) for how views should be constructed for specific stakeholder concerns.

- **Purpose:** enables architects to reuse proven viewpoint specifications instead of inventing new ones
- **Contents:** viewpoint name, stakeholders it addresses, concerns it covers, notation used, models included
- **Examples:** "Executive Business Overview Viewpoint", "Security Architecture Viewpoint", "Application Communication Viewpoint", "Data Flow Viewpoint"

---

## 7. Governance Log — Detailed

The Governance Log is the **formal audit trail** of all governance activity. It demonstrates due process and enables regulatory compliance in audited environments.

**Contents of the Governance Log:**

| Record Type | What It Contains |
|-------------|-----------------|
| **Architecture Board Minutes** | Meeting records, decisions made, attendees, date |
| **Architecture Contracts** | Signed agreements between Board and delivery projects; Phase G |
| **Compliance Assessment Outcomes** | Per-project compliance review results (rated with the six TOGAF terms: Irrelevant, Consistent, Compliant, Conformant, Fully Conformant, Non-conformant) |
| **Dispensations** | Board-approved exceptions: reason, time limit, compensating controls, review date |
| **Waivers and Decisions** | All Board decisions on exceptions (even those denied) |
| **Architecture Change Requests (ACRs)** | All formal change requests and their Board disposition |
| **Phase H Decisions** | Decisions on whether to iterate, re-enter at A/E, or stay in Phase H |

**Governance Log access rules:**
- **Full access:** Architecture Board members, Chief Architect
- **Read access (own records):** Delivery project teams
- **Audit access:** External auditors, regulatory bodies (with appropriate authorization)
- **Retention:** As per organizational record-keeping policy (typically 5–10 years for financial services)

---

## 8. Architecture Metamodel — Detailed

The Architecture Metamodel is the **internal grammar** of the Architecture Repository. It defines:

- **Entity types:** what kinds of things are described (Actors, Roles, Applications, Services, Data Entities, Technology Nodes, etc.)
- **Relationship types:** how entities relate (Actor *plays* Role, Application *realizes* Function, Node *hosts* Application Component)
- **Naming conventions:** how entities are named to ensure consistency
- **Classification rules:** how content maps to Content Framework categories (Deliverables, Artifacts, Building Blocks)

**Common Metamodel implementations:**
- **ArchiMate 3.2** — The Open Group's architecture modeling language; most commonly used implementation
- **Sparx EA Metamodel** — Proprietary extension of UML for TOGAF
- **MODAF/DODAF** — Defense-sector metamodels
- **Custom organizational metamodel** — Many large organizations define their own, aligned to TOGAF

---

## 9. ADM Interaction with the Repository

| ADM Phase | Repository Component Interactions |
|-----------|----------------------------------|
| **Preliminary** | **Establish** Metamodel (define entity types) + **Initialize** Architecture Capability (document team, roles, maturity) + **Create** initial SIB |
| **Phase A** | **Consult** Architecture Landscape (understand current strategic direction) + **Consult** SIB (technology context) + **Consult** Reference Library (relevant patterns) |
| **Phase B** | **Consult** Reference Library (industry architectures) + **Store** Business Architecture outputs in Landscape |
| **Phase C** | **Consult** Reference Library (data standards, industry patterns) + **Store** Data and Application Architectures in Landscape |
| **Phase D** | **Consult** SIB (approved technology) + **Consult** Reference Library (TRM, vendor patterns) + **Store** Technology Architecture in Landscape |
| **Phase E** | **Consult** SIB (check proposed SBBs) + **Add** new SBBs to Solutions Continuum |
| **Phase F** | **Store** Migration Plan + Transition Architectures in Landscape |
| **Phase G** | **Record** compliance decisions in Governance Log + **Store** Architecture Contracts + **Update** Landscape (mark projects as compliant/non-compliant) |
| **Phase H** | **Update** Landscape (new Baseline after delivery) + **Update** SIB (if technology changes) + **Record** change decisions in Governance Log |

---

## 10. Repository vs Enterprise Continuum vs Roadmap

| Concept | What It Is | Managed By | Populated In |
|---------|-----------|-----------|--------------|
| **Enterprise Continuum** | Classification model (HOW to organize) | Architecture Capability (Metamodel defines taxonomy) | Ongoing; assets classified as they are created |
| **Architecture Repository** | Storage system (WHERE assets live) | Architecture Board + Chief Architect | Preliminary (setup) then all phases |
| **Architecture Landscape** | WHERE the architecture IS (partitions × states) | Architecture Board | Phases B/C/D (design), G (delivery), H (update) |
| **Architecture Roadmap** | PLAN for getting from Baseline to Target | Delivery teams + Architects | Phase E (initial), F (finalized) |

---

## 11. Real-World Examples

**Banking — Barclays-style large bank:**
- **Metamodel:** ArchiMate 3.2 profile in Sparx Enterprise Architect
- **Capability:** 85-person EA team; ACMM Level 3; grouped by domain (Business/Data/App/Tech)
- **Landscape:** Strategic (3-year digital strategy); 6 Segment architectures (Retail, Corporate, Investment, Markets, Technology, Operations); 40+ Capability architectures
- **SIB:** 200+ technology entries; Oracle → Retiring; Java 17 + Python 3.11 → Current; blockchain → Emerging
- **Reference Library:** BIAN v12 service domains; PCI-DSS v4; AWS Well-Architected; internal API design standards; Viewpoint Library with 15 approved viewpoints
- **Governance Log:** 120 signed Architecture Contracts; 47 compliance assessments; 8 active dispensations

**Healthcare — NHS Trust:**
- **Metamodel:** Custom TOGAF/ArchiMate profile aligned to NHS Information Model
- **Capability:** 12-person EA team; ACMM Level 2; Clinical Informatics Lead as Architecture Board chair
- **Landscape:** Strategic (NHS Digital strategy); Segment (Clinical Systems, Patient Administration, Digital Health); Capability (Patient Portal, Electronic Prescribing, EPR replacement)
- **SIB:** NHS-approved systems; HL7 FHIR R4 → Current; DICOM 3.0 → Current; HL7 v2.x → Retiring
- **Reference Library:** HL7 FHIR R4 spec; NHS API specification; DCB0129/0160 clinical safety standards; SNOMED-CT
- **Governance Log:** DSPT compliance assessments; IG Toolkit records; Data Processing Agreements

---

## 12. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Repository as just a SharePoint folder | Implement all six components with explicit structure |
| SIB not maintained (stale standards) | Review quarterly; trigger updates when technology changes |
| Governance Log incomplete or out of date | Log every Board decision immediately after meeting |
| Reference Library not curated (everything dumped in) | Appoint a Reference Library curator; remove outdated content |
| Architecture Landscape at wrong granularity | Match Strategic/Segment/Capability to organizational governance levels |
| Forgetting the six components | Memorize MAC-SRG; missing any one is an incomplete Repository |
| Confusing Landscape with Roadmap | Landscape = where architecture IS; Roadmap = plan to get to Target |
| Storing industry reference architectures in the Landscape | Industry references (BIAN, ACORD) go in the Reference Library, not the Landscape |

---

## 13. Frequently Confused Concepts

1. **Architecture Landscape vs Architecture Roadmap** — Landscape = the current map (what architecture IS now and what it needs to be); Roadmap = the plan for getting there (work packages, sequencing, timelines).
2. **SIB vs Reference Library** — SIB = approved/prohibited technology products with lifecycle statuses; Reference Library = reference material architects consult (industry architectures, patterns, regulatory frameworks).
3. **Architecture Repository vs Enterprise Continuum** — Repository = physical storage; Continuum = classification scheme. These are distinct but complementary.
4. **Governance Log vs Architecture Contract** — Governance Log = the complete audit trail of all governance decisions; Architecture Contract = one specific document in the Governance Log.
5. **Reference Library vs Viewpoint Library** — Viewpoint Library is a sub-collection WITHIN the Reference Library. Not separate — nested.

---

## 14. Foundation Exam Questions

**Q1.** How many components does the Architecture Repository have?
- A) 4
- B) 5
- C) **6** ✓
- D) 8

**Q2.** Which Repository component records all governance decisions and compliance assessments?
- A) Architecture Landscape
- B) Standards Information Base
- C) Reference Library
- D) **Governance Log** ✓

**Q3.** Which Repository component lists technology products approved for new projects?
- A) Architecture Metamodel
- B) Architecture Capability
- C) **Standards Information Base (SIB)** ✓
- D) Reference Library

**Q4.** The Architecture Landscape contains architectures at which three levels?
- A) Business, Data, Application
- B) **Strategic, Segment, Capability** ✓
- C) Foundation, Common, Industry
- D) Current, Transition, Target

**Q5.** Which Repository component defines the rules and vocabulary for describing architecture (entity types, relationships, naming)?
- A) Architecture Capability
- B) **Architecture Metamodel** ✓
- C) Reference Library
- D) Governance Log

**Q6.** Where are Architecture Viewpoints (templates for producing views) stored?
- A) Solutions Continuum
- B) Standards Information Base
- C) **Reference Library (specifically the Viewpoint Library within it)** ✓
- D) Architecture Landscape

**Q7.** A technology product in the SIB marked "Retiring" means:
- A) The product has been decommissioned and must not be used at all
- B) **Existing use is supported, but no new adoption is permitted; projects must plan migration away** ✓
- C) The product is under evaluation and not yet approved
- D) The product is the current preferred choice for new development

**Q8.** The Architecture Repository is established in which ADM phase?
- A) Phase A — Architecture Vision
- B) Phase E — Opportunities & Solutions
- C) **Preliminary Phase** ✓
- D) Phase G — Implementation Governance

**Q9.** A dispensation granted by the Architecture Board should be recorded in which component?
- A) Standards Information Base
- B) Architecture Landscape
- C) Reference Library
- D) **Governance Log** ✓

**Q10.** Which statement about the Architecture Landscape is TRUE?
- A) It contains only the Target Architecture
- B) It holds reference architectures (BIAN, ACORD, HL7)
- C) **It holds Strategic, Segment, and Capability architectures in Baseline, Transition, and Target states** ✓
- D) It is the same as the Enterprise Continuum

---

## 15. Practitioner Scenario

**Scenario:** A payments project proposes to use Python 3.11 and MongoDB 7.0, and asks the Architecture team (1) whether these are approved and (2) what governance steps apply. Which TWO Repository components are PRIMARILY consulted?

- A) Architecture Metamodel and Architecture Capability
- B) **Standards Information Base (SIB) and Governance Log** ✓
- C) Reference Library and Architecture Landscape
- D) Architecture Landscape and Architecture Capability

**Why B:** The **SIB** answers "are Python 3.11 and MongoDB 7.0 approved?" by showing their lifecycle status (Current, Emerging, Retiring, or Retired). The **Governance Log** provides precedent — were similar technology choices approved before, and under what conditions or dispensations? If the technology is not in the SIB, the Governance Log would show whether comparable requests led to a dispensation or were rejected.

---

## 16. Interview Questions

1. **Name and describe all six Repository components.** — MAC-SRG: Metamodel (entity types and grammar), Architecture Capability (EA function structure), Architecture Landscape (what architecture exists — Strategic/Segment/Capability × Baseline/Transition/Target), Standards Information Base (approved technology lifecycle), Reference Library (reference material + Viewpoint Library), Governance Log (complete audit trail of decisions).
2. **Architecture Repository vs Enterprise Continuum?** — Repository is the physical storage system; Continuum is the classification model. An asset has a Continuum classification AND a Repository location.
3. **What is the SIB and what are its lifecycle statuses?** — The approved/prohibited technology list: Emerging (under evaluation), Current (approved for new use), Retiring (no new adoption; migrate away), Retired (decommissioned; prohibited).
4. **Why is the Governance Log important?** — Formal audit trail of all governance decisions; enables regulatory compliance, resolves disputes, preserves institutional knowledge, evidences due process.
5. **How would you populate a new Architecture Repository for a new EA function?** — Preliminary: define Metamodel and Architecture Capability; Phase A: consult and populate Landscape; Phases B/C/D: populate Landscape with domain architectures; Phase D: establish SIB; Reference Library: curate ongoing; Governance Log: start recording immediately.

---

## 17. Five-Minute Revision Sheet

```
+======================================================================+
|              ARCHITECTURE REPOSITORY — REVISION SHEET               |
+======================================================================+
| SIX COMPONENTS (MAC-SRG):                                           |
|   1. Metamodel        = entity types, rules, grammar                |
|   2. Architecture Capability = EA team, roles, maturity             |
|   3. Architecture Landscape  = all partitions × all states          |
|   4. Standards Information Base (SIB) = approved technology         |
|   5. Reference Library = industry refs + Viewpoint Library          |
|   6. Governance Log   = complete audit trail                        |
+----------------------------------------------------------------------+
| ARCHITECTURE LANDSCAPE:                                             |
|   Levels:  Strategic  /  Segment  /  Capability                    |
|   States:  Baseline   /  Transition  /  Target                     |
|   (3 levels × 3 states = 9 possible partition-state combinations)  |
+----------------------------------------------------------------------+
| SIB LIFECYCLE:                                                      |
|   Emerging → Current → Retiring → Retired                          |
|   Retired = prohibited; Retiring = no new adoption                 |
+----------------------------------------------------------------------+
| REFERENCE LIBRARY includes the VIEWPOINT LIBRARY                   |
| GOVERNANCE LOG = audit trail for Contracts, Compliance,            |
|   Dispensations, Change Requests, Board decisions                  |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Viewpoints in Reference Library (NOT Solutions Continuum)       |
|   x SIB holds specific PRODUCTS/VERSIONS, not principles           |
|   x Repository ≠ Enterprise Continuum (storage vs classification)   |
|   x Repository established in PRELIMINARY (not Phase A)            |
|   x Industry architectures (BIAN, HL7) go in Reference Library     |
|     NOT in the Architecture Landscape                               |
+======================================================================+

SOURCE: https://pubs.opengroup.org/togaf-standard/arch-tools/
```

---

## 18. Key Terms — Definition vs What It Is NOT

> **⚠ UNRESOLVED — verify before relying on the component list.**
> The Standard consistently says **six classes of architectural information**, but the *membership* of those six appears to differ between editions, and this guide uses the older list.
>
> | | List used in this guide (TOGAF 9.1-era) | List indicated for TOGAF 10 *(Architecture Content, chap07)* |
> |---|---|---|
> | 1 | Architecture Metamodel | Architecture Metamodel |
> | 2 | Architecture Capability | Architecture Capability |
> | 3 | Architecture Landscape | Architecture Landscape |
> | 4 | **Standards Information Base (SIB)** | **Standards Library** *(apparent rename)* |
> | 5 | **Reference Library** | **Architecture Requirements Repository** |
> | 6 | **Governance Log** | **Solutions Landscape** |
>
> TOGAF 9.2 also describes the **Architecture Requirements Repository** and **Solutions Landscape**, so all eight terms are live concepts — the open question is which six are enumerated as *the* classes in the 10th Edition, and whether "SIB" is now "Standards Library".
>
> **To resolve:** read https://pubs.opengroup.org/togaf-standard/architecture-content/chap07.html (Open Group login required). Until then, know **all eight terms and what each does** — that protects you whichever list a question uses. The definitions below are unaffected.

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Architecture Repository** | The holding area for all architecture-related output — models, patterns, standards, decisions, and governance records — across the enterprise | NOT the Enterprise Continuum (that is the classification applied to it) and NOT a document folder |
| **Architecture Metamodel** | The Repository component describing the **organizationally tailored** application of the Content Metamodel — the schema in use | NOT the architecture content itself — it is the shape the content must take |
| **Architecture Landscape** | The **live** architectural representation of assets in operation, held at three levels of granularity | NOT a historical archive — it represents what exists and is planned, not what was discarded |
| **Reference Library** | Guidelines, templates, patterns, and reference architectures available for reuse | NOT the Standards Information Base — reference material is *available*, standards are *mandated* |
| **Standards Information Base (SIB)** | The **mandated** standards with which new architectures must comply | NOT optional guidance — the SIB is compulsory, which is exactly what separates it from the Reference Library |
| **Governance Log** | The record of governance activity — decisions, compliance assessments, dispensations, Architecture Contracts | NOT a project issue log — it records *architecture governance* decisions specifically |
| **Architecture Capability** *(Repository component)* | The parameters, structures, and processes supporting governance of the Repository itself | NOT the same as the enterprise-wide Architecture Capability established in the Preliminary Phase, though it supports it |
| **Architecture Landscape — three levels** | **Strategic** (broad, long-term), **Segment** (detailed, one business area), **Capability** (detailed, one capability increment) | NOT the same as the Enterprise Continuum's four levels — different axis entirely |

---

## 19. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to the Architecture Repository |
|--------|---------------------------------------------|
| **ADM** | Every phase reads the Repository at entry (reuse) and writes to it at exit (new assets); Phase H keeps it current |
| **Architecture Content Framework** | Defines the form of the deliverables and artifacts the Repository holds |
| **Content Metamodel** | Instantiated as the Repository's **Architecture Metamodel** component |
| **Enterprise Continuum** | The classification scheme applied to Repository contents so assets can be located and reused |
| **Architecture Governance** | The **Governance Log** lives inside the Repository; the Architecture Board's decisions, contracts and dispensations are recorded there |
| **Building Blocks** | Approved SBBs and mandated standards are held in the **SIB**; reusable ABBs and patterns in the **Reference Library** |
| **Capability-Based Planning** | The **Capability Architecture** level of the Architecture Landscape holds the architecture for each capability increment being delivered |

---

## 20. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Name and count the six components; which component holds what | Which component the architect should consult or update in a given situation |
| **Typical stem** | "Which Repository component holds the mandated standards?" | "A project proposes a technology not on the approved list. Which Repository component is consulted, and what is recorded where?" |
| **Correct-answer signal** | Exact component names | Consults the **SIB** for the mandate, and records the outcome (dispensation or compliance) in the **Governance Log** |
| **Distractor style** | Swapping SIB and Reference Library; inventing components ("Solutions Repository") | Options that update the architecture without recording the governance decision |

**Flag:** The SIB/Reference Library distinction is tested at **both** levels but differently — Foundation asks which is which; Practitioner asks which one **binds** the project. Mandated (SIB) always beats advisory (Reference Library) when a scenario turns on compliance.

---

## 21. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Repository vs Enterprise Continuum | Repository = **where stored**; Continuum = **how classified** |
| SIB vs Reference Library | SIB = **must comply**; Reference Library = **may reuse** |
| Architecture Metamodel vs Content Metamodel | Content Metamodel = the TOGAF **standard schema**; Architecture Metamodel = **your tailored instance** of it in the Repository |
| Governance Log vs Architecture Contract | Contract = the **agreement**; Governance Log = the **record** that the agreement and its outcomes exist |
| Architecture Landscape vs Continuum levels | Landscape = Strategic/Segment/Capability (**granularity**); Continuum = Foundation→Org-Specific (**generality**) |
| Landscape vs Baseline Architecture | Landscape = **all** current and planned assets enterprise-wide; Baseline = the as-is scope of **one** ADM cycle |
| "The Repository is a tool" | It is a **logical structure** — a tool may implement it, but the exam answer is the structure |
| Number of components | **Six** — Metamodel, Landscape, Reference Library, SIB, Governance Log, Architecture Capability |

---

## 22. 30-Second Memory Aid

**Six components — "My Large Reference Store Governs Capability":**
> **M**etamodel · **L**andscape · **R**eference Library · **S**IB · **G**overnance Log · **C**apability

**The binding distinction — "SIB = Shall, Library = Should."**

**Landscape levels — "S-S-C, wide to narrow":** **S**trategic (enterprise, long-term) → **S**egment (one business area) → **C**apability (one increment).

```
+======================================================================+
| ARCHITECTURE REPOSITORY - SIX COMPONENTS                             |
+======================================================================+
| 1 ARCHITECTURE METAMODEL  : the tailored schema (how we model)       |
| 2 ARCHITECTURE LANDSCAPE  : live assets, 3 levels                    |
|      Strategic -> Segment -> Capability   (wide -> narrow)           |
| 3 REFERENCE LIBRARY       : patterns/templates you MAY reuse         |
| 4 STANDARDS INFO BASE     : standards you MUST comply with  <- SIB   |
| 5 GOVERNANCE LOG          : decisions, compliance, dispensations     |
| 6 ARCHITECTURE CAPABILITY : processes governing the Repository       |
+======================================================================+
| SIB = SHALL (mandated)      |  REFERENCE LIBRARY = SHOULD (advisory) |
| REPOSITORY = where stored   |  CONTINUUM = how classified            |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/arch-tools/
