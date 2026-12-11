# 04 — Enterprise Continuum

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `04_Enterprise_Continuum.md` + `Session_13_Enterprise_Continuum.md`
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — Part V: Enterprise Continuum & Tools*
> https://pubs.opengroup.org/togaf-standard/arch-tools/

---

## 1. Definition

The **Enterprise Continuum** is TOGAF's **classification scheme** that organizes architecture and solution assets along a spectrum — from very generic, universally applicable assets to highly specific assets tailored for a single organization.

In plain English, it is the **filing and retrieval system** for all architecture assets an organization accumulates. Like a library classification system (foundational textbooks → specialist journals), it organizes assets from generic foundations to organization-specific solutions and enables the core TOGAF principle: **"reuse before reinvent."**

> **Official TOGAF definition:** "The Enterprise Continuum provides a model for structuring a virtual repository and methods for classifying architecture and solution artifacts, both internal and external to the Architecture Repository, as they evolve from generic Foundation Architectures to Organization-Specific Architectures."
— The Open Group, TOGAF Standard, 10th Edition, Part V

---

## 2. Why It Exists — The Business Case for Reuse

**Without the Enterprise Continuum:**
- Architects start every architecture engagement from scratch
- Industry-standard patterns are rediscovered rather than reused
- Teams cannot communicate "how specific" or "how reusable" an asset is
- Organization-specific configurations are mixed with generic patterns in the same folder
- The Solutions Continuum of proven products is ignored when defining new solutions

**With the Enterprise Continuum:**
- Architects know where to look first (Foundation → Common → Industry → Org)
- Generic assets are systematically specialized rather than reinvented
- Assets are cataloged at the right level for retrieval
- Reuse is tracked and governed
- The progression from ABBs (what is needed) to SBBs (what exists) is visible

---

## 3. Two Sides, One Spectrum

```diagram
{
  "type": "layers",
  "title": "The Enterprise Continuum",
  "intro": "Each continuum runs left to right from generic to specific (specialization); moving right to left generalizes assets for future re-use.",
  "layers": [
    {
      "title": "Context and Requirements",
      "text": "Business drivers, constraints and requirements that the architecture must address"
    },
    {
      "title": "Architecture Continuum",
      "tone": "accent",
      "chips": [
        "Foundation Architecture",
        "Common Systems Architectures",
        "Industry Architectures",
        "Organization-Specific Architectures"
      ]
    },
    {
      "title": "Solutions Continuum",
      "tone": "pass",
      "chips": [
        "Foundation Solutions",
        "Common Systems Solutions",
        "Industry Solutions",
        "Organization-Specific Solutions"
      ]
    },
    {
      "title": "Deployed Solutions",
      "text": "What is actually running in the enterprise"
    },
    {
      "row": [
        {
          "title": "Architecture Repository",
          "text": "Enterprise repository holding architecture assets"
        },
        {
          "title": "Requirements Repository",
          "text": "Enterprise repository holding requirements"
        },
        {
          "title": "Solutions Repository",
          "text": "Enterprise repository holding solution assets"
        }
      ]
    }
  ],
  "arrows": [
    "inform",
    "guides and supports",
    "realized as",
    "all held in enterprise repositories"
  ],
  "source": {
    "label": "TOGAF Standard — Architecture Tools / Enterprise Continuum",
    "url": "https://pubs.opengroup.org/togaf-standard/arch-tools/"
  }
}
```


The Enterprise Continuum has two parallel, mirrored halves — both running from generic (left) to specific (right):

```diagram
{
  "type": "table",
  "title": "Enterprise Continuum",
  "intro": "Each row runs from GENERIC (Foundation) to SPECIFIC (Org-Specific).",
  "head": [
    "Level",
    "Architecture Continuum — abstract: what is needed (ABBs)",
    "Solutions Continuum — concrete: what actually exists (SBBs)"
  ],
  "rows": [
    [
      "1. Foundation",
      "TRM, III-RM",
      "OS, TCP/IP stack"
    ],
    [
      "2. Common Systems",
      "ISO, SOA, OSI",
      "Kafka, PostgreSQL"
    ],
    [
      "3. Industry",
      "BIAN, ACORD, HL7, TM Forum",
      "Temenos, Epic, SAP, Amdocs"
    ],
    [
      "4. Org-Specific",
      "Your tailored architecture",
      "Your deployed, configured systems"
    ]
  ]
}
```

**Key directional rules:**
- **Left → Right** = increasing specificity to one organization; decreasing reuse potential
- **Right → Left** = increasing reuse potential across organizations; decreasing specificity
- **Architecture Continuum holds ABBs** (abstract patterns — the WHAT)
- **Solutions Continuum holds SBBs** (concrete implementations — the HOW)
- **An ABB on the left corresponds to an SBB on the right** at the same level

---

## 4. The Four Levels — Both Sides — Complete Reference

| Level | Architecture Continuum (patterns / ABBs) | Solutions Continuum (products / SBBs) |
|-------|------------------------------------------|---------------------------------------|
| **1. Foundation** | Universal principles applicable to any organization: **TOGAF TRM** (Technical Reference Model), **TOGAF III-RM** (Integrated Information Infrastructure Reference Model) | General-purpose technology products: Operating Systems (Linux, Windows), networking (TCP/IP, HTTP, TLS), basic middleware |
| **2. Common Systems** | Cross-industry patterns: ISO 27001 security architecture, OSI network model, SOA patterns, microservices architecture patterns, event-driven architecture patterns, data mesh patterns | Commodity platforms: relational databases (PostgreSQL, Oracle), messaging systems (Apache Kafka, RabbitMQ), cloud platforms (AWS, Azure, GCP), container orchestration (Kubernetes) |
| **3. Industry** | Sector-specific reference architectures: **BIAN** (Banking Industry Architecture Network — banking), **ACORD** (insurance), **HL7 FHIR** (healthcare), **TM Forum ODA** (telecommunications), **GS1** (retail/supply chain), **ARTS** (retail POS), **IFX** (financial services integration) | Sector-packaged products: Core Banking (Temenos, Finastra), EHR (Epic, Cerner), Insurance Policy Admin (Majesco, Guidewire), ERP Retail (SAP S/4HANA), Telecom BSS/OSS (Amdocs, CSG) |
| **4. Organization-Specific** | Architecture tailored to one enterprise: the bank's specific reference architecture, the hospital's integration architecture, the retailer's omnichannel architecture | The organization's deployed, configured, integrated systems: "Temenos Transact v24 configured for our product set, integrated with our CRM and our Azure landing zone" |

**Direction principle — "Reuse before reinvent":**
```
STEP 1: Check Foundation level — does a universal pattern apply?
STEP 2: Check Common Systems — is there a cross-industry pattern?
STEP 3: Check Industry level — is there a sector-specific reference architecture?
STEP 4: If nothing suitable, extend or specialize to Organization-Specific
```

---

## 5. How the Two Sides Work Together

Architects move **left-to-right** (ABB → SBB) as an ADM cycle progresses from design to delivery:

```
ARCHITECTURE CONTINUUM          SOLUTIONS CONTINUUM
(what's needed)                 (what actually exists/can be procured)

Foundation ABBs:                Foundation SBBs:
"Authentication needed"    →    "OAuth 2.0 / OpenID Connect"

Common Systems ABBs:            Common Systems SBBs:
"API Management Gateway"   →    "Kubernetes + Ingress controller"

Industry ABBs:                  Industry SBBs:
"BIAN Payment Initiation" →     "Finastra Fusion Payments"

Org-Specific ABBs:              Org-Specific SBBs:
"Our Payment Gateway"      →    "Finastra Fusion, customized for
                                 our FX and SWIFT flows on Azure"
```

**Timing:**
- **Phases B/C/D** — work in the Architecture Continuum (defining ABBs)
- **Phase E** — transition to Solutions Continuum (selecting SBBs via make/buy/reuse)
- **Phase G** — verify that deployed SBBs conform to defined ABBs

---

## 6. TOGAF Reference Models — Foundation Level

### 6.1 Technical Reference Model (TRM)

The TRM is a generic taxonomy and model of the **Application Platform services** and external environments that any enterprise needs. It provides a completeness checklist for Phase D (Technology Architecture).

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

**TRM platform service categories:**
- **Data Management Services** — database, storage, data access, archival
- **Data Interchange Services** — EDI, data transformation, format conversion
- **User Interface Services** — display, windowing, web rendering
- **Graphics & Imaging Services** — rendering, print, image processing
- **Document Management Services** — content management, version control
- **Security Services** — authentication, authorization, audit
- **Location & Directory Services** — naming, directory lookup
- **Transaction Processing Services** — ACID transactions, messaging
- **Network Services** — connectivity, routing, protocols
- **Operating System Services** — kernel services, process management
- **Communications Services** — protocols, session management

**TRM use in TOGAF:**
- Used as a **completeness checklist in Phase D** — "have I considered all platform service categories?"
- Provides standardized vocabulary for technology capabilities
- Foundation for mapping Applications → Technology platform services

### 6.2 Integrated Information Infrastructure Reference Model (III-RM)

The III-RM addresses **Boundaryless Information Flow** — the concept that information should flow freely across organizational and technical boundaries. It focuses on integration and interoperability.

```
III-RM STRUCTURE:
+────────────────────────────────────────────────────────+
│                  BUSINESS APPLICATIONS                  │
│           (using the shared information infra)          │
+────────────────────────────────────────────────────────+
│           SHARED INFORMATION INFRASTRUCTURE             │
│   Information Services · Brokering · Directory          │
│   Common tools (messaging, workflow, metadata)          │
+────────────────────────────────────────────────────────+
│            PLATFORM INFRASTRUCTURE (from TRM)           │
│   Network, OS, Database, Security, Middleware           │
+────────────────────────────────────────────────────────+

III-RM sits ON TOP OF the TRM (extends it for information integration)
```

**III-RM key concept — Boundaryless Information Flow:**
The Open Group's trademark concept: *"Any authorized person or system can access any information needed, at any time, from any device."* The III-RM provides the reference model to achieve this through:
- Standard information brokering services
- Shared metadata and directory services
- Open APIs and standard protocols
- Information lifecycle management

**III-RM vs TRM:**
- **TRM** = foundation technology platform (what systems run ON)
- **III-RM** = information infrastructure (how information FLOWS between systems)
- III-RM explicitly extends TRM for integration scenarios

---

## 7. Industry Reference Architectures — Sector Detail

| Sector | Standard | Full Name | Coverage |
|--------|----------|-----------|----------|
| **Banking** | BIAN | Banking Industry Architecture Network | Service domains for all banking functions; 350+ service domains; semantic APIs |
| **Insurance** | ACORD | Association for Cooperative Operations Research and Development | Standards for P&C, life, health, reinsurance; data model + messaging |
| **Healthcare** | HL7 FHIR | Fast Healthcare Interoperability Resources (v4.0.1) | Clinical data exchange; RESTful APIs for patient, encounter, observation resources |
| **Telecommunications** | TM Forum ODA | Open Digital Architecture | BSS/OSS components; autonomous networks; cloud-native telco functions |
| **Retail/Supply Chain** | GS1 | Global Standards 1 | Product identification (barcodes, RFID); EDI standards; supply chain visibility |
| **Financial Services** | IFX | Interactive Financial eXchange | Messaging standards for banking transactions |
| **Retail POS** | ARTS | Association for Retail Technology Standards | Point-of-sale architecture; retail data model |
| **Government (UK)** | GDS Service Standard | Government Digital Service | 14 service design standards; common platform components |
| **Government (US)** | FEAF | Federal Enterprise Architecture Framework | US federal EA classification |
| **Defence** | MODAF/DODAF | MoD/DoD Architecture Frameworks | Military capability/systems architecture |

---

## 8. Relationship to the ADM and Repository

| ADM Phase | Enterprise Continuum Usage |
|-----------|---------------------------|
| **Preliminary** | Classify where the organization's existing assets sit on the Continuum; populate Architecture Repository |
| **A** | Draw on Foundation/Common patterns to inform the Architecture Vision |
| **B/C/D** | Consult Industry Architectures as references; produce Organization-Specific architectures (ABBs at org level) |
| **E** | Transition from Architecture Continuum (ABBs) to Solutions Continuum (SBBs) via make/buy/reuse; populate Solutions Continuum with chosen SBBs |
| **G** | Verify that implemented SBBs conform to defined ABBs |
| **H** | Update Solutions Continuum when implementations change; retire superseded SBBs |

> **Critical distinction — Continuum vs Repository:**
> - **Enterprise Continuum** = the *classification model* (HOW to organize — like the Dewey Decimal System)
> - **Architecture Repository** = the *storage* (WHERE assets actually live — the library shelves)
> - These are two distinct concepts. The Continuum tells you what *category* an asset belongs to; the Repository is where you *store* it.

---

## 9. Real-World Examples

| Industry | Foundation | Common Systems | Industry | Organization-Specific |
|----------|-----------|----------------|----------|----------------------|
| **Banking** | TRM, III-RM | ISO 27001, SOA patterns | BIAN v12 service domains | Bank's tailored core banking reference architecture + Temenos Transact on Azure |
| **Healthcare** | TRM | HL7 v2 (legacy), cloud patterns | HL7 FHIR R4, SNOMED-CT | NHS Trust integration architecture + Epic EHR + NHS Spine API gateway |
| **Retail** | TRM | MDM patterns, e-commerce patterns | GS1 barcoding/EDI, ARTS POS | Retailer's omnichannel architecture + SAP S/4HANA + Salesforce Commerce |
| **Telecom** | TRM, III-RM | Cloud-native, microservices | TM Forum ODA, ETSI NFV | Operator's 5G core + Amdocs BSS + Azure Telco cloud |
| **Insurance** | TRM | SOA, event-driven architecture | ACORD data model | Insurer's claims architecture + Guidewire ClaimCenter + AWS |

---

## 10. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Jumping to org-specific, skipping industry patterns | Check Foundation → Common → Industry levels first |
| Confusing Architecture Continuum with Solutions Continuum | Architecture = abstract ABBs (WHAT needed); Solutions = concrete SBBs (WHAT exists) |
| Treating the Continuum as just a file repository | It is a classification scheme; the Architecture Repository is the actual store |
| Not updating the Solutions Continuum after Phase G | Phases G/H should add deployed SBBs as verified solutions |
| Ignoring Foundation Architectures (TRM, III-RM) | Start from TRM in Phase D; use III-RM for integration scenarios |
| Thinking "Foundation" means most advanced | Foundation = most GENERIC (applicable everywhere); it is at the LEFT (least specific) |
| Treating the Continuum as a one-time exercise | It grows with every ADM cycle as new assets are created and classified |

---

## 11. Frequently Confused Concepts

1. **Architecture Continuum vs Solutions Continuum** — Architecture = abstract capability patterns (ABBs); Solutions = concrete products and configurations (SBBs). Both run from Foundation → Org-Specific.
2. **Foundation level = most generic, not most advanced** — The Foundation level (TRM, III-RM) applies universally; Organization-Specific is the most specialized (and least reusable by others).
3. **Enterprise Continuum vs Architecture Repository** — Continuum = classification model (how to organize); Repository = storage (where assets live). An asset can be classified by the Continuum and stored in the Repository.
4. **TRM vs III-RM** — TRM = technology platform taxonomy (what technology does); III-RM = information integration reference model (how information flows). III-RM explicitly sits on top of TRM.
5. **Industry Architecture level vs Enterprise Continuum** — Industry Architecture (BIAN, ACORD, HL7) sits at the *third level* of the Continuum — not Foundation, not Organization-Specific.

---

## 12. Foundation Exam Questions

**Q1.** The Enterprise Continuum is BEST described as:
- A) A database of architecture documents in the Architecture Repository
- B) A method for developing architectures step-by-step
- C) **A classification model for organizing architecture and solution assets on a spectrum from generic to organization-specific** ✓
- D) A catalog of technology standards approved for use

**Q2.** The MOST specific end of the Enterprise Continuum is:
- A) Foundation Architecture
- B) Common Systems Architecture
- C) Industry Architecture
- D) **Organization-Specific Architecture** ✓

**Q3.** The Architecture Continuum and Solutions Continuum are:
- A) Unrelated to each other
- B) **Two parallel halves of the Enterprise Continuum — one for abstract patterns (ABBs), one for concrete implementations (SBBs)** ✓
- C) Different names for the Architecture Repository
- D) Phases E and F of the ADM

**Q4.** BIAN (Banking Industry Architecture Network) would be classified at which level of the Enterprise Continuum?
- A) Foundation Architecture
- B) Common Systems Architecture
- C) **Industry Architecture** ✓
- D) Organization-Specific Architecture

**Q5.** Where are the TRM and III-RM found on the Enterprise Continuum?
- A) Organization-Specific Architecture level
- B) Industry Architecture level
- C) **Foundation Architecture level of the Architecture Continuum** ✓
- D) Solutions Continuum, Common Systems level

**Q6.** Architecture Building Blocks (ABBs) are associated with which part of the Enterprise Continuum?
- A) Solutions Continuum
- B) **Architecture Continuum** ✓
- C) Foundation Architectures only
- D) Organization-Specific Architectures only

**Q7.** An architect selects "Temenos Transact" as the Core Banking Platform. Where does this sit on the Enterprise Continuum?
- A) Architecture Continuum, Industry level
- B) Architecture Continuum, Foundation level
- C) **Solutions Continuum, Industry level (becoming Org-Specific once configured and deployed)** ✓
- D) Solutions Continuum, Foundation level

**Q8.** What is the primary principle the Enterprise Continuum supports?
- A) Technology independence in architecture
- B) Separation of Architecture and Solutions
- C) **Reuse before reinvent — always classify and check existing assets before creating new ones** ✓
- D) Vendor neutrality in architecture selection

**Q9.** Which of the following correctly describes the III-RM?
- A) A database technology reference model
- B) A governance model for information systems
- C) **A Foundation-level reference model for Boundaryless Information Flow and integration, which sits on top of the TRM** ✓
- D) An industry-specific architecture for information management companies

**Q10.** When an architect completes Phase D and moves into Phase E, which direction do they move in the Enterprise Continuum?
- A) From Organization-Specific to Foundation (right to left)
- B) From Solutions Continuum to Architecture Continuum
- C) **From Architecture Continuum (ABBs defined in design) to Solutions Continuum (SBBs selected in Phase E)** ✓
- D) No movement — the Continuum is only relevant in Phases B/C/D

---

## 13. Practitioner Scenario

**Scenario:** An architect at a general insurer (motor, home, life) is starting Phase B and wants to leverage industry knowledge to avoid reinventing established patterns. They have access to ACORD standards. Which part of the Enterprise Continuum should they consult FIRST?

- A) Organization-Specific Architectures (their own past architectures)
- B) **Industry Architectures — specifically ACORD standards, which provide the sector-specific reference model for insurance** ✓
- C) Foundation Architectures (TRM) to identify technology needs
- D) The Solutions Continuum to find vendor products to use

**Why B:** The "reuse before reinvent" principle directs architects to check from Foundation → Common → Industry before creating organization-specific architecture. ACORD provides established insurance data models, service definitions, and messaging standards that should be adopted before any bespoke design. Starting at Org-Specific misses decades of industry investment; TRM is too generic at this stage (Phase B is Business Architecture); selecting products (Solutions Continuum) is premature in Phase B.

---

## 14. Interview Questions

1. **What is the Enterprise Continuum and why is it useful?** — A classification scheme organizing assets from generic (Foundation) to specific (Organization); promotes "reuse before reinvent" and provides a shared mental model for asset classification.
2. **What is the difference between the Architecture Continuum and the Solutions Continuum?** — Architecture Continuum holds abstract capability patterns (ABBs — WHAT is needed); Solutions Continuum holds concrete implementations (SBBs — WHAT actually exists). Both run Foundation → Organization-Specific.
3. **What is the Enterprise Continuum vs the Architecture Repository?** — Continuum = classification model (how to categorize); Repository = physical storage (where assets live). An asset has a Continuum classification AND a Repository location.
4. **What industry architectures exist at the Industry level?** — BIAN (banking), ACORD (insurance), HL7 FHIR (healthcare), TM Forum ODA (telecom), GS1 (retail/supply chain).
5. **What are the TRM and III-RM?** — TRM: Foundation-level technology platform taxonomy (completeness checklist for Phase D). III-RM: Foundation-level reference model for Boundaryless Information Flow, extending TRM for integration scenarios.

---

## 15. Five-Minute Revision Sheet

```
+======================================================================+
|              ENTERPRISE CONTINUUM — REVISION SHEET                   |
+======================================================================+
| TWO SIDES (parallel, mirrored):                                     |
|   Architecture Continuum = abstract patterns (ABBs — WHAT needed)   |
|   Solutions Continuum    = concrete implementations (SBBs — HOW)    |
+----------------------------------------------------------------------+
| FOUR LEVELS (each side — generic to specific):                      |
|   1. Foundation       - universal (TRM, III-RM)                     |
|   2. Common Systems   - cross-industry (ISO 27001, SOA, Kafka)      |
|   3. Industry         - sector (BIAN, ACORD, HL7 FHIR, TM Forum ODA,|
|                         GS1, ARTS, IFX)                             |
|   4. Organization     - your enterprise only                        |
+----------------------------------------------------------------------+
| REFERENCE MODELS AT FOUNDATION LEVEL:                               |
|   TRM = technology platform taxonomy (Phase D completeness check)    |
|   III-RM = Boundaryless Information Flow (sits ON TOP of TRM)       |
+----------------------------------------------------------------------+
| ADM PHASES:                                                         |
|   B/C/D = Architecture Continuum (define ABBs)                      |
|   E     = translate to Solutions Continuum (select SBBs)            |
|   G     = verify SBBs conform to ABBs                               |
+----------------------------------------------------------------------+
| CONTINUUM vs REPOSITORY:                                            |
|   Continuum = HOW to classify (Dewey Decimal)                       |
|   Repository = WHERE it's stored (library shelves)                  |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Foundation = MOST GENERIC (not most advanced or specific)      |
|   x ABBs in Architecture Continuum; SBBs in Solutions Continuum     |
|   x Enterprise Continuum != Architecture Repository                 |
|   x "Reuse before reinvent" = Foundation→Common→Industry→Org order  |
+======================================================================+

SOURCE: https://pubs.opengroup.org/togaf-standard/arch-tools/
```

---

## 16. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Enterprise Continuum** | "A model for structuring a virtual repository and methods for classifying architecture and solution artifacts as they evolve from generic Foundation Architectures to Organization-Specific Architectures" | NOT the Architecture Repository — the Continuum **classifies**, the Repository **stores** |
| **Architecture Continuum** | The half of the Continuum holding **abstract** assets — ABBs, patterns, reference models (the *WHAT*) | NOT where products live — no vendor names belong here |
| **Solutions Continuum** | The half holding **concrete, implementable** assets — SBBs, products, configured systems (the *HOW*) | NOT a separate continuum from a different framework — it is the mirror half of the same spectrum |
| **Foundation Architecture** | The **most generic** level — universally applicable building blocks and services (where TRM and III-RM sit) | NOT the "most important" or "most mature" level — generic means *least specific*, not *best* |
| **Common Systems Architecture** | Cross-industry but not universal assets (e.g. security, network management, SOA patterns) | NOT industry-specific — if it only applies to banking, it is Industry level |
| **Industry Architecture** | Sector-specific reference assets (BIAN, ACORD, HL7 FHIR, TM Forum, ARTS) | NOT your own organization's architecture, even if it is in your industry |
| **Organization-Specific Architecture** | The **most specific** level — architectures built for and used by one enterprise | NOT automatically the best answer to "where should I start looking?" — reuse works left to right |
| **Reuse before reinvent** | The governing principle: check Foundation → Common → Industry before creating Organization-Specific assets | NOT "always use the generic asset" — it means *check* generic first, then specialise |

---

## 17. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to the Enterprise Continuum |
|--------|------------------------------------------|
| **ADM** | Phases B/C/D populate the **Architecture Continuum** with ABBs; Phase E moves across to the **Solutions Continuum** to select SBBs; Phase G verifies SBBs conform to ABBs |
| **Architecture Content Framework** | Supplies the deliverables and artifacts that the Continuum then classifies |
| **Content Metamodel** | Defines the entity types of the assets being classified; the Continuum says *how generic* each instance is |
| **Architecture Repository** | The Continuum is the **classification scheme applied to** the Repository's contents — Dewey Decimal (Continuum) vs the library shelves (Repository) |
| **Architecture Governance** | The Architecture Board decides what is promoted up the Continuum (e.g. an Organization-Specific asset generalised into a reusable standard) |
| **Reference Models** | TRM and III-RM sit at the **Foundation Architecture** level of the Architecture Continuum |
| **Capability-Based Planning** | Industry-level capability models (e.g. BIAN) give ready-made capability taxonomies, avoiding a bespoke build in Phase B |

---

## 18. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | The four levels in order; which half holds ABBs vs SBBs; where TRM/III-RM sit | Where an architect should **look first** for reusable assets in a given scenario |
| **Typical stem** | "The MOST specific end of the Enterprise Continuum is…" | "An insurer is starting Phase B and has access to ACORD standards. Which part of the Continuum should they consult first?" |
| **Correct-answer signal** | Exact level names and ordering | Applies *reuse before reinvent* — consult the most specific **existing external** asset that fits, before building bespoke |
| **Distractor style** | Reversing generic/specific; putting ABBs in the Solutions Continuum | Options that jump straight to vendor selection, or straight to bespoke organization-specific design |

**Flag:** Foundation tests the **map**; Practitioner tests **navigation of the map**. A Practitioner question naming an industry standard (ACORD, BIAN, HL7) is nearly always signalling that **Industry Architecture** is the intended answer.

---

## 19. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Enterprise Continuum vs Architecture Repository | Continuum = **how you classify**; Repository = **where it is stored** |
| Architecture Continuum vs Solutions Continuum | Architecture = **ABBs / WHAT**; Solutions = **SBBs / HOW** |
| Foundation = "best" | Foundation = **most generic**, not most advanced, mature, or important |
| Common Systems vs Industry | Common Systems crosses **industries**; Industry is confined to **one sector** |
| Where TRM/III-RM sit | **Foundation** level of the **Architecture** Continuum — always |
| Direction of reuse | Search **generic → specific** (left to right); build **specific** only when nothing fits |
| Continuum vs Landscape | Continuum classifies **by generality**; Architecture Landscape organises **by level of detail** (Strategic/Segment/Capability) |
| Vendor product placement | A product is a **SBB in the Solutions Continuum**, at Industry or Organization-Specific level once configured |

---

## 20. 30-Second Memory Aid

**Levels — "FCIO" (like a job title, most generic first):**
> **F**oundation → **C**ommon Systems → **I**ndustry → **O**rganization-Specific

**Two halves — "A before S, WHAT before HOW":**
> **A**rchitecture Continuum (ABB / WHAT) → **S**olutions Continuum (SBB / HOW)

**Analogy:** the Continuum is the **Dewey Decimal system**; the Repository is the **library building**. You classify with one and store in the other.

```diagram
{
  "type": "table",
  "title": "Enterprise Continuum — one box",
  "intro": "Columns run from GENERIC (left) to SPECIFIC (right).",
  "head": [
    "",
    "Foundation",
    "Common Systems",
    "Industry",
    "Organization-Specific"
  ],
  "rows": [
    [
      "Architecture Continuum (ABBs — WHAT)",
      "TRM, III-RM",
      "Common systems architectures",
      "BIAN, ACORD",
      "Organization-specific architectures"
    ],
    [
      "Solutions Continuum (SBBs — HOW)",
      "Foundation solutions",
      "Common systems solutions",
      "Industry products",
      "Organization-specific deployments"
    ]
  ],
  "notes": [
    "Rule: reuse before reinventing — search from left to right.",
    "In the ADM, Phases B, C and D work on the Architecture side; Phase E crosses to the Solutions side.",
    "Exam traps: the Continuum is not the Repository · Foundation is the most GENERIC level."
  ]
}
```

SOURCE: https://pubs.opengroup.org/togaf-standard/arch-tools/
