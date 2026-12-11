# 06 — Preliminary Phase

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `06_Preliminary_Phase.md` + `Session_03_Preliminary_Phase.md`
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — Part II: ADM, Chapter 5 (Preliminary Phase)*
> https://pubs.opengroup.org/togaf-standard/adm/chap05.html

---

## 1. Definition

The **Preliminary Phase** is the **setup phase** that occurs **before** the ADM cycle begins. It establishes the **architecture capability** — the people, processes, principles, governance, and tools needed to perform architecture work.

It answers: *"Before we start doing architecture work, are WE as an organization READY to do architecture?"*

**Analogy:** A professional chef sets up the kitchen before cooking — sharpens knives, stocks ingredients, establishes hygiene rules, assigns sous-chef responsibilities, configures the workstations. The Preliminary Phase sets up the "EA kitchen" before any architecture work begins.

> **Critical distinction:** The Preliminary Phase is **required in every ADM cycle** — even when re-entering an ongoing programme, the Preliminary structures are confirmed and updated. It is **NOT optional**, and it is **emphatically NOT Phase A**. Many exam candidates confuse the two.

---

## Official Steps of the Preliminary Phase (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Scope the Enterprise Organizations Impacted** | Decide which parts of the enterprise the architecture capability will serve and who is affected. |
| 2 | **Confirm Governance and Support Frameworks** | Check the existing governance and support arrangements and how the architecture capability will fit into them. |
| 3 | **Define and Establish Enterprise Architecture Team and Organization** | Set up the architecture team, roles and responsibilities. |
| 4 | **Identify and Establish Architecture Principles** | Develop the architecture principles (and confirm the business principles) that will guide decisions. |
| 5 | **Tailor the TOGAF Framework and, if any, Other Selected Architecture Framework(s)** | Adapt the ADM, terminology and content to the organization, and integrate other frameworks in use. |
| 6 | **Develop a Strategy and Implementation Plan for Tools and Techniques** | Choose and plan the tools and techniques that will support architecture work. |

Outputs include the Organizational Model for Enterprise Architecture, the Tailored Architecture Framework, the initial Architecture Repository, the Architecture Principles, the Request for Architecture Work (if produced here) and an architecture governance framework.

---

## 2. Objectives — Six Primary

1. **Define and scope the enterprise** — which organizational units, functions, geographies, and time horizons are in scope for this EA initiative
2. **Confirm governance and support** — secure executive sponsorship; establish the Architecture Board; confirm authority to proceed
3. **Define Architecture Principles** — the fundamental, enduring rules that govern all architecture decisions across all ADM cycles
4. **Select and tailor TOGAF** — which parts of the standard apply; how to integrate with existing frameworks (ITIL, PRINCE2, SAFe, COBIT)
5. **Implement architecture tools and Repository** — make the Architecture Repository operational with all six components
6. **Define the architecture capability** — team structure, roles, skills, processes; assess current maturity (ACMM); plan to grow it

> **Source:** The Open Group, TOGAF Standard 10th Edition, Part II, Section 5.3: "Objectives of the Preliminary Phase" — https://pubs.opengroup.org/togaf-standard/adm/chap05.html#_Toc95135770

---

## 3. Inputs and Outputs — Complete Reference

**Inputs to the Preliminary Phase:**

| Input | Source |
|-------|--------|
| TOGAF Library / Standard | The Open Group publications |
| Existing organizational models (org charts, process models) | Business leaders |
| Existing frameworks in use (ITIL, Risk, Agile, COBIT) | IT and operations leadership |
| Existing governance structures (IT Steering Committee, PMO) | Corporate governance |
| Business strategy and drivers | C-suite, board papers |
| Business and IT principles (if any already exist) | Previous strategy documents |
| Organizational maturity and culture assessment | HR, change management |
| Regulatory and compliance requirements | Legal, Compliance |

**Outputs (Deliverables) of the Preliminary Phase:**

| Deliverable | What It Is |
|-------------|------------|
| **Architecture Principles** | The fundamental, enduring rules governing all architecture decisions |
| **Tailored Architecture Framework** | TOGAF adapted to the organization's context, size, maturity, and existing frameworks |
| **Architecture Governance Framework** | Policies, processes, and structures for governing architecture |
| **Organizational Model for Enterprise Architecture** | Team structure, roles, responsibilities, and reporting lines |
| **Architecture Board** | Constituted and operational, with defined membership and Terms of Reference |
| **Initial Architecture Repository** | Populated with Metamodel, initial SIB, Reference Library seeds |
| **Architecture Capability Assessment** | ACMM level assessment across PPTCG dimensions |
| **Initial Architecture Work Request** | Confirmation that Phase A is authorized to begin |

---

## 4. Architecture Capability — The Five PPTCG Dimensions

A mature architecture capability requires all five dimensions operating together. Missing any one creates a structural weakness:

```
+═══════════════════════════════════════════════════════════════+
║           ARCHITECTURE CAPABILITY — PPTCG DIMENSIONS          ║
+═══════════════════════════════════════════════════════════════+
║                                                               ║
║  PEOPLE    → Architects, analysts, and stakeholders with      ║
║              the right skills and knowledge                   ║
║              Risk without it: great process, no skill to      ║
║              execute; poor-quality architectures              ║
║                                                               ║
║  PROCESS   → Defined, repeatable processes for producing,     ║
║              reviewing, and maintaining architectures         ║
║              Risk without it: inconsistent outputs; no way    ║
║              to improve or audit                              ║
║                                                               ║
║  TOOLS     → Repository, modeling tools (ArchiMate),          ║
║              collaboration platforms                          ║
║  (Technology) Risk without it: architectures in spreadsheets; ║
║              no searchable repository                         ║
║                                                               ║
║  CONTENT   → Reference architectures, standards, templates,   ║
║  (Information) guidelines, viewpoint library                  ║
║              Risk without it: architects reinvent from scratch ║
║                                                               ║
║  GOVERNANCE → Authority, policies, and structures for making  ║
║              and enforcing architecture decisions             ║
║              Risk without it: architectures are advisory,     ║
║              not authoritative; never enforced                ║
║                                                               ║
+═══════════════════════════════════════════════════════════════+
```

> **"Capability before ambition"** — scope the first ADM cycle to match the organization's actual maturity. An ACMM Level 1 organization attempting a Level 5 governance structure will fail; start proportionally.

**Assessment question for each dimension:**

| Dimension | Key Assessment Questions |
|-----------|-------------------------|
| **People** | Do we have qualified Enterprise Architects? Is architecture a recognized career path? Do we have domain architecture skills (Business, Data, App, Technology)? |
| **Process** | Do we have defined ADM-aligned processes? Are they documented and followed? Do we have consistent deliverable templates? |
| **Tools** | Do we have an Architecture Repository? A modeling tool? Version control for architecture? Collaboration for reviews? |
| **Content** | Do we have a Reference Library? A Viewpoint Library? Architecture principles? A populated SIB? |
| **Governance** | Is there an Architecture Board? Do architects have authority to stop non-compliant projects? Are governance processes followed consistently? |

---

## 5. Architecture Principles — Full Anatomy

Architecture Principles are the most important deliverable of the Preliminary Phase — **fundamental, enduring rules** that govern ALL architecture decisions across ALL ADM cycles. They are NOT phase-specific and do NOT expire.

> **Official TOGAF definition:** "Principles are general rules and guidelines, intended to be enduring and seldom amended, that inform and support the way in which an organization sets about fulfilling its mission."
— The Open Group, TOGAF Standard, 10th Edition

### Five-Component Anatomy (NSRIM)

| Component | Purpose | Example |
|-----------|---------|---------|
| **N**ame | Short, memorable label — a clear statement of principle (can be imperative) | "Reuse Before Buy Before Build" |
| **S**tatement | A clear statement of the essential rule (1–3 sentences) | "Existing capability is evaluated and reused before procuring a new solution or building one from scratch" |
| **R**ationale | WHY the principle exists — the business justification | "Reuse reduces total cost of ownership, speeds delivery, and limits technical fragmentation" |
| **I**mplications | WHAT the principle means in practice — the most critical and most under-specified part | "All new projects must demonstrate they checked the Architecture Repository and Solution Catalogue before requesting procurement authority. Deviations require Architecture Board dispensation." |
| **Risk/Metrics** *(optional 5th)* | How compliance is measured; risk if not applied | "Metric: % of solutions reusing existing building blocks (target >70%). Risk: uncontrolled proliferation of duplicate capabilities" |

**Mnemonic:** *"Neil Says Really Important"* → **N**ame, **S**tatement, **R**ationale, **I**mplications

### Hierarchy of Principles

```
ENTERPRISE PRINCIPLES    (highest level — e.g., Primacy of Principles)
      ↓
IT PRINCIPLES           (middle level — e.g., Technology Independence)
      ↓
ARCHITECTURE PRINCIPLES (most specific — e.g., Cloud First, API First)
```

When principles conflict, higher-level principles take precedence.

### Example Principles by Domain

**Business Principles:**
- **Primacy of Principles** — These principles apply to ALL parts of the business; no project is exempt
- **Maximum Benefit to the Enterprise** — Decisions maximize enterprise benefit, not local unit benefit
- **Business Continuity** — Architecture ensures services continue despite disruptions
- **Common Use Applications** — Applications are shared across business units to avoid duplication

**Data Principles:**
- **Data is an Asset** — Data has value and must be managed as a critical enterprise resource
- **Data is Accessible** — Data is accessible to authorized users, when needed, in usable form
- **Data Trustee** — Each data entity has a designated trustee responsible for quality and access
- **Data is Shared** — Data is not owned by individual applications or units
- **Common Vocabulary** — A single, consistent definition exists for each data element

**Application Principles:**
- **Technology Independence** — Applications are independent of specific technology choices
- **Ease of Use** — Applications are intuitive and require minimal training
- **Responsive Change Management** — Changes to applications are made in a timely, controlled manner

**Technology Principles:**
- **Adherence to Standards** — Only approved standards from the SIB are used
- **Cloud First** — Cloud deployment is the default; exceptions require dispensation
- **API First** — All services expose APIs before building user interfaces
- **Zero Trust Security** — No entity is trusted by default; all access is authenticated and authorized
- **Requirements-Based Change** — Changes are driven by business requirements, not vendor pressure

---

## 6. Governance Structure Established in Preliminary

The Architecture Board is established in the Preliminary Phase — before Phase A begins. This is critical: the Board must exist to approve the Statement of Architecture Work in Phase A.

```
CORPORATE GOVERNANCE BOARD / C-SUITE
         |
         ↓ (architecture authority delegated to)
+────────────────────────────────────────────────────────+
│              ARCHITECTURE BOARD                         │
│  Established in Preliminary; governs all ADM phases    │
│                                                         │
│  Membership (mandatory):                               │
│  • Chief Architect (Chair)                             │
│  • CTO and/or CDO                                      │
│  • Senior Business Leader(s) — 1+ per major domain    │
│  • CISO (Security Architecture)                         │
│  • Domain Architects (Business/Data/App/Tech)          │
│                                                         │
│  Responsibilities:                                     │
│  1. Set and maintain architecture policies/principles  │
│  2. Review and approve phase outputs (Architecture    │
│     Vision, ADD, Roadmap)                              │
│  3. Grant dispensations for non-compliance             │
│  4. Oversee Phase G Compliance Reviews                 │
│  5. Resolve architecture disputes                      │
+────────────────────────────────────────────────────────+
         |
         ↓ (architecture work delegated to)
Architecture Review Committees (domain-specific reviews)
         |
         ↓
Enterprise Architects (produce and maintain architectures)
         |
         ↓
Solution Architects (implement architecture in delivery projects)
```

> **Key rule:** An Architecture Board with ONLY IT/technology architects cannot enforce Business Architecture decisions and lacks business authority. Business membership is mandatory, not optional.

---

## 7. Tailoring TOGAF — Rules and Scope

Tailoring means adapting **how** TOGAF is applied, not **what** TOGAF fundamentally is. It is done in the Preliminary Phase and documented in the Tailored Architecture Framework deliverable.

**PERMITTED tailoring:**

| What You Can Tailor | How |
|--------------------|-----|
| Level of phase detail | Light-touch for small organizations; full detail for large enterprises |
| Deliverable formats | Adapt templates to organizational standards |
| Governance frequency | Monthly Board for active programmes; quarterly for steady-state |
| Framework integration | Define how TOGAF connects with ITIL (service review → Phase H), PRINCE2 (project mandate → Architecture Contract), SAFe (architecture sprint = Phase A+B) |
| Phase sequencing | Combine Phase C Data + Application into a single workstream |
| Deliverable naming | Rename "Statement of Architecture Work" to "Architecture Project Charter" for familiarity |

**NOT PERMITTED — these invalidate TOGAF compliance:**

| What You Cannot Remove | Why |
|------------------------|-----|
| Requirements Management | Must be continuous; removing it breaks traceability |
| Architecture governance | Removing the Board means no authority to enforce architecture |
| Phase iteration | Must be able to return to earlier phases when needed |
| Gap Analysis in B/C/D | Mandatory in every domain phase; no gap analysis = no roadmap |
| Baseline documentation | Cannot perform gap analysis without a baseline |

**Integration with other frameworks (Preliminary deliverable):**

| Framework | Integration Point in TOGAF |
|-----------|--------------------------|
| **ITIL v4** | Service Review processes → Phase H input; Change Advisory Board aligns with Architecture Board |
| **PRINCE2** | Project Mandate references Architecture Contract; Stage Gates = Compliance Reviews |
| **SAFe** | Program Increment Planning = Phase A+B overview sprint; Architecture Runway = Phase E backlog |
| **COBIT 2019** | IT governance alignment; COBIT controls map to Architecture Governance |
| **ISO 27001** | Security requirements captured in Phase C/D; SIB holds approved security technology |

---

## 8. Architecture Maturity Assessment in Preliminary

The ACMM (Architecture Capability Maturity Model) levels 0–5 are assessed in the Preliminary Phase across all PPTCG dimensions:

| ACMM Level | Description | Typical Preliminary Finding |
|-----------|-------------|----------------------------|
| **0 — None** | No EA practice exists | Start from scratch; no Architecture Board; no principles |
| **1 — Initial** | Ad-hoc, project-by-project architecture | Some architects; no consistent process or governance |
| **2 — Defined** | Documented processes; basic governance | Architecture Board established; principles defined; inconsistent follow-through |
| **3 — Managed** | Measured and monitored | Metrics tracked; Repository actively maintained; compliance reviews conducted |
| **4 — Quantitatively Managed** | Data-driven architecture decisions | All projects assessed against SIB; formal Architecture Contracts |
| **5 — Optimizing** | Continuous improvement culture | Architecture community of practice; external benchmarking; industry contribution |

**"Capability before ambition" principle:** If the organization is at ACMM Level 1, the first ADM cycle should target Level 2 maturity — not attempt full Level 4 governance immediately. Scope governance to what can realistically be enforced.

---

## 9. Real-World Examples

**Banking (Large UK Retail Bank):**
- Scope: UK retail and commercial banking operations; 3-year horizon
- Architecture Board: CTO (sponsor), CDO, Head of Retail Banking, Head of Payments, Chief Architect (chair), CISO
- Principles: Cloud First; API First; Reuse Before Buy Before Build; Zero Trust Security; Data as an Asset; Regulatory Compliance Non-Negotiable
- Tailoring: Integrated with SAFe (PI Planning = quarterly architecture review); Architecture Contract terms aligned to PRINCE2 Stage Gate
- Tools: Sparx Enterprise Architect + ArchiMate 3.2; Azure DevOps for governance log
- ACMM Assessment: Current Level 2; target Level 3 in 12 months

**Healthcare (NHS Trust):**
- Scope: Clinical and administrative systems across 3 hospital sites
- Architecture Board: Chief Information Officer (sponsor), Chief Nursing Information Officer, Caldicott Guardian (for data), Chief Architect (chair)
- Principles: Patient First; Clinician-Led Design; Open Standards (HL7 FHIR); Information Governance Compliant; Clinical Safety Non-Negotiable (DCB0129)
- Tailoring: Lightweight — 4 phases combined into 2-phase cycles; governance focused on Clinical Safety Standards
- ACMM Assessment: Level 1; starting with targeted Segment Architecture (EPR replacement)

**Government (HMRC):**
- Scope: Tax administration services; all digital channels; 5-year transformation
- Architecture Board: Digital Director (sponsor), CDO, Service Owners, Chief Architect (chair)
- Principles: GDS Service Standard alignment; Public Cloud First; Data-Driven; API Economy; Open Source Preferred; Interoperable with Crown Deps
- Tailoring: Aligned to Cabinet Office Spend Controls; Portfolio Management Office integration; Architecture Contract referenced in business case approval
- ACMM Assessment: Level 3; targeting Level 4 with Portfolio Architecture integration

---

## 10. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Skipping Preliminary and going straight to Phase A | Always complete Preliminary first; Phase A requires Principles and a Board |
| Architecture Board with only IT/technology architects | Include business leaders; without them, business architecture decisions cannot be enforced |
| Writing vague principles without Rationale and Implications | Every principle MUST have Name, Statement, Rationale, AND Implications |
| Treating Preliminary as a one-time setup | Confirm and update Preliminary structures at the start of each new ADM cycle |
| Over-engineering EA capability for a small organization | Start proportionally; grow ACMM level over multiple cycles |
| No defined EA scope | Explicitly bound the scope (which units, geographies, time horizons) |
| Ignoring existing frameworks | Integrate TOGAF with ITIL, Agile, PRINCE2 — document the integration in Tailored Framework |
| Principles written at architectural level only | Principles should span enterprise, IT, and technology levels |

---

## 11. Frequently Confused Concepts

1. **Preliminary Phase vs Phase A** — Preliminary establishes the EA capability (the "kitchen"); Phase A begins a specific ADM cycle (the "cooking"). Principles are defined in Preliminary; the Architecture Vision is produced in Phase A.
2. **Architecture Principles vs Architecture Vision** — Principles are enduring rules for all cycles (Preliminary); Vision is the specific target for this cycle (Phase A). Principles inform the Vision; the Vision does not redefine Principles.
3. **Architecture Capability vs Architecture Maturity** — Capability is what you HAVE (PPTCG dimensions); maturity is HOW WELL DEVELOPED it is (ACMM level 0–5). Both are assessed in Preliminary.
4. **Architecture Governance vs Corporate Governance** — Architecture Governance governs architecture work (distinct domain); Corporate Governance governs the whole corporation. Architecture Governance must be consistent with, but is not subordinate to, Corporate Governance.
5. **Tailoring vs Non-compliance** — Tailoring adapts HOW TOGAF is applied (permitted and required); removing core elements (governance, Requirements Management, Gap Analysis) is non-compliance (not tailoring).

---

## 12. Foundation Exam Questions

**Q1.** The PRIMARY purpose of the Preliminary Phase is to:
- A) Create the Architecture Vision for the organization
- B) Perform gap analysis across all four BDAT domains
- C) **Prepare the organization to perform enterprise architecture work** ✓
- D) Define the target architecture for the current ADM cycle

**Q2.** Which is NOT an output of the Preliminary Phase?
- A) Architecture Principles
- B) Tailored Architecture Framework
- C) **Architecture Definition Document (ADD)** ✓
- D) Architecture Governance Framework

**Q3.** Architecture Principles MUST include which of the following components?
- A) Cost estimates and implementation timelines
- B) **Name, Statement, Rationale, and Implications** ✓
- C) Stakeholder signatures and approval dates
- D) Specific technology product names and versions

**Q4.** Tailoring TOGAF means:
- A) Replacing TOGAF with another enterprise architecture framework
- B) Selecting only the technology-related phases and skipping business phases
- C) **Adapting TOGAF to the organization's specific context, needs, and existing frameworks** ✓
- D) Removing governance requirements to accelerate delivery

**Q5.** When are Architecture Principles defined?
- A) Phase A — Architecture Vision
- B) Phase B — Business Architecture
- C) **Preliminary Phase** ✓
- D) Phase G — Implementation Governance

**Q6.** The five dimensions of Architecture Capability (PPTCG) are:
- A) Planning, Process, Technology, Compliance, Governance
- B) **People, Process, Tools, Content, Governance** ✓
- C) Principles, Policies, Tools, Constraints, Governance
- D) People, Programme, Tools, Communication, Governance

**Q7.** The Architecture Board is established during which phase?
- A) Phase A — Architecture Vision
- B) Phase B — Business Architecture
- C) **Preliminary Phase** ✓
- D) Phase G — Implementation Governance

**Q8.** Which ADM phase uses the Architecture Principles defined in the Preliminary Phase?
- A) Only Phase A
- B) Only Phase G
- C) Only Phases B, C, and D
- D) **All subsequent ADM phases — Principles are enduring across all cycles** ✓

**Q9.** An architect is asked to start the second ADM cycle. Does the Preliminary Phase apply?
- A) No — Preliminary is only done once when setting up the EA function
- B) No — The second cycle begins directly at Phase A
- C) **Yes — Preliminary structures are confirmed and updated at the start of each cycle** ✓
- D) Only if the Architecture Board has changed

**Q10.** "Capability before ambition" in TOGAF Preliminary means:
- A) Only senior architects should define architecture principles
- B) Business capabilities must be modeled before technical capabilities
- C) **Scope the first ADM cycle to match the organization's actual EA maturity level** ✓
- D) Governance capability takes priority over delivery capability

---

## 13. Practitioner Scenario

**Scenario:** A new Chief Architect at a manufacturer with 14 independent business units is told by the CTO to "just start designing the target architecture" for a unified platform. Existing EA governance is non-existent. What should they do FIRST?

- A) Begin Phase A immediately across all 14 business units to gather their Vision inputs
- B) **Complete the Preliminary Phase — define scope, secure sponsorship, constitute the Architecture Board, agree principles, tailor the framework, and establish the Architecture Repository before commencing any ADM cycle** ✓
- C) Conduct a gap analysis of all 14 business units simultaneously
- D) Hire 14 individual architects, one per business unit, to work independently

**Why B:** Without agreed scope (which units are in scope?), an authoritative Architecture Board (who can approve architecture decisions across 14 units?), agreed Principles (what rules apply to all?), a tailored framework (which deliverables will we produce?), and an Architecture Repository, any Phase A work would be contested, unaligned with other units, and completely ungovernable. Option D produces 14 uncoordinated architectures — the exact problem EA is meant to solve. The correct sequence is ALWAYS Preliminary → Phase A.

---

## 14. Interview Questions

1. **What happens in the Preliminary Phase and why does it matter?** — Sets up the EA capability (scope, Architecture Principles, Architecture Board, tailored framework, Architecture Repository) so that all subsequent ADM cycles have authority, consistent rules, governance, and direction. Without Preliminary, architecture work is advisory, uncoordinated, and ungovernable.
2. **What must a good Architecture Principle include and why?** — Name (memorable label), Statement (the rule), Rationale (the WHY — business justification), and Implications (HOW it affects decisions in practice). Implications are the most important and most often missing — without them, the principle cannot be applied consistently.
3. **How do you tailor TOGAF and what cannot be removed?** — Tailor by deciding phases, deliverable formats, governance frequency, and framework integration. Cannot remove: Requirements Management (continuous traceability), Architecture Board (governance authority), Gap Analysis in B/C/D (mandatory for roadmap), or iteration capability.
4. **Who should sit on an Architecture Board?** — Business leaders (at least 1 per major domain), CTO/CDO, CISO, Chief Architect (chair), domain architects. Business membership is mandatory — an all-architect board cannot enforce Business Architecture decisions.
5. **How does the Preliminary Phase relate to Phase A?** — Preliminary sets up the EA kitchen (capability, governance, principles); Phase A starts cooking (begins a specific architecture development cycle). Phase A REQUIRES the outputs of Preliminary to proceed.

---

## 15. Five-Minute Revision Sheet

```
+======================================================================+
|                  PRELIMINARY PHASE — REVISION SHEET                 |
+======================================================================+
| PURPOSE: Establish EA capability BEFORE starting Phase A            |
|   "Are we READY to do architecture?" must be YES first             |
|   Required at the start of every ADM cycle (confirm + update)       |
+----------------------------------------------------------------------+
| KEY OUTPUTS:                                                        |
|   • Architecture Principles (NSRIM: Name/Statement/Rationale/       |
|     Implications/Risk-Metrics)                                      |
|   • Tailored Architecture Framework (TOGAF adapted to org)         |
|   • Architecture Governance Framework                               |
|   • Architecture Board (constituted with BUSINESS + IT members)    |
|   • Organizational Model for EA (team, roles, reporting)           |
|   • Initial Architecture Repository (all 6 components set up)       |
|   • Architecture Capability Assessment (ACMM level across PPTCG)   |
+----------------------------------------------------------------------+
| CAPABILITY = PPTCG (People, Process, Tools, Content, Governance)    |
| PRINCIPLE ANATOMY = Name + Statement + Rationale + Implications     |
| TAILORING = adapt HOW, preserve WHAT (governance + RM + iteration)  |
| "CAPABILITY BEFORE AMBITION" = scope to match actual ACMM level    |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Principles DEFINED in PRELIMINARY, not Phase A                  |
|   x Architecture Board ESTABLISHED in PRELIMINARY, not Phase A     |
|   x Repository OPERATIONAL from PRELIMINARY, not Phase E           |
|   x Preliminary is NOT optional (required every cycle)              |
|   x Tailoring ≠ removing phases or governance                       |
|   x Board MUST include business stakeholders, not just IT          |
+======================================================================+

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap05.html
```

---

## 16. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Preliminary Phase** | The phase that prepares the organization to **do** architecture — establishing the Architecture Capability, principles, governance, and tailored framework | NOT the start of a specific architecture project — that is Phase A |
| **Architecture Capability** | The organizational ability to perform and govern EA work (people, process, technology, culture, governance) | NOT a business capability; NOT a tool purchase |
| **Organizational Model for Enterprise Architecture** | Defines the scope, roles, responsibilities, budget, and governance structure of the EA function | NOT an org chart of the whole business — it covers the *architecture* function |
| **Tailored Architecture Framework** | TOGAF adapted to the organization — terminology, phases used, deliverables required, tools selected | NOT TOGAF applied unchanged — tailoring is expected, not optional |
| **Architecture Principles** | General rules and guidelines documented with a **four-part template**: Name, Statement, Rationale, Implications | NOT requirements (project-specific) and NOT policies (compliance rules) |
| **Architecture Governance Framework** | The structures and processes by which architecture is controlled — board, contracts, compliance, dispensations | NOT corporate governance or IT governance, though it nests under them |
| **Request for Architecture Work** | The document that **triggers** an ADM cycle — output of the Preliminary Phase, input to Phase A | NOT the Statement of Architecture Work — that is the agreed scope produced *in* Phase A |
| **Business Principles, Goals and Drivers** | Restated in the Preliminary Phase to anchor architecture work to business intent | NOT created by the architect — they are *restated* from existing business strategy |

---

## 17. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to the Preliminary Phase |
|--------|----------------------------------------|
| **ADM** | The phase **before** the cycle proper; it makes every later phase possible and is revisited when the capability itself must change |
| **Architecture Content Framework** | The Preliminary Phase decides **which** deliverables and artifacts the organization will actually require (tailoring) |
| **Content Metamodel** | Tailored here — the organization decides which metamodel extensions (governance, motivation, data, services) it will adopt |
| **Enterprise Continuum** | Initialised here — the organization decides how it will classify assets |
| **Architecture Repository** | **Initially populated** here — the Repository is stood up with the tailored metamodel, initial SIB, and reference material |
| **Architecture Governance** | Established here — the **Architecture Board is constituted in the Preliminary Phase**, not in Phase G |
| **Capability-Based Planning** | The maturity assessment (PPTCG / ACMM) run here identifies the architecture capability increments needed |

---

## 18. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | What is established in Preliminary vs Phase A; where principles and the board come from | How to stand up or repair an architecture capability in a described organization |
| **Typical stem** | "In which phase are Architecture Principles defined?" | "A firm has architects but no consistent standards, no board, and inconsistent deliverables. What should be done first?" |
| **Correct-answer signal** | "Preliminary Phase" for capability, principles, board, tailoring, initial Repository | Establish/repair the **capability and governance first** — before producing more architecture |
| **Distractor style** | Attributing principles or the board to Phase A or Phase G | Options that start designing a target architecture while the capability gap is the real problem |

**Flag:** This is the highest-yield Preliminary/Phase A boundary in both papers. Foundation: *which phase owns it*. Practitioner: *the organization is not ready — go back and build the capability*. When a Practitioner scenario describes governance chaos, the answer is usually Preliminary work, even if the project is nominally mid-ADM.

---

## 19. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Preliminary vs Phase A | Preliminary prepares the **organization**; Phase A prepares the **project** |
| Where principles are defined | **Preliminary Phase** — Phase A *applies* and validates them, it does not create them |
| Where the Architecture Board is set up | **Preliminary Phase** — Phase G *uses* it |
| Request for Architecture Work vs Statement of Architecture Work | Request = **trigger** (out of Preliminary); Statement = **agreed scope** (out of Phase A) |
| Principles vs requirements vs policies | Principle = enduring rule; Requirement = project-specific need; Policy = compliance obligation |
| Tailoring as optional | TOGAF **must** be tailored — "use TOGAF exactly as published" is a wrong answer |
| Business principles origin | **Restated**, not invented, by the architect |
| Preliminary as one-off | It is **revisited** whenever the capability, principles, or governance need to change |

---

## 20. 30-Second Memory Aid

**What Preliminary produces — "P-R-I-G-O":**
> **P**rinciples · **R**epository (initial) · **I**nitial tailored framework · **G**overnance (Board) · **O**rganizational Model

**One-line test:** *"Am I setting up the machine, or running the machine?"* Setting up = **Preliminary**. Running = **Phase A onward**.

```
+======================================================================+
| PRELIMINARY PHASE - ONE BOX                                          |
+======================================================================+
| QUESTION IT ANSWERS: "Are we able to do architecture at all?"        |
+======================================================================+
| ESTABLISHES:                                                         |
|   - Architecture CAPABILITY (People/Process/Technology/Culture/Gov)  |
|   - Architecture PRINCIPLES (Name/Statement/Rationale/Implications - |
|                              the 4-part TOGAF template)              |
|   - ARCHITECTURE BOARD + governance framework                        |
|   - TAILORED framework + tools + tailored metamodel                  |
|   - INITIAL Architecture Repository                                  |
|   - Organizational Model for EA                                      |
| TRIGGERS: Request for Architecture Work  -> feeds Phase A            |
+======================================================================+
| x Principles are NOT defined in Phase A                              |
| x Board is NOT created in Phase G                                    |
| x Prelim = set up the MACHINE; Phase A = run it for ONE project      |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap04.html
