# 03 — Architecture Content Framework

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `03_Architecture_Content_Framework.md` + `Session_15_Architecture_Content_Framework.md`

---

## 1. Definition

The **Architecture Content Framework** is TOGAF's structured model for categorizing and
organizing everything architects produce during the ADM. It answers:

> *"When the ADM runs, what exactly does it create — and how do all those outputs relate?"*

Think of it as a **filing system for an architect's work products**. Without it, teams produce
inconsistent, disconnected outputs; with it, every work product has a defined home and clear
relationships. The framework is underpinned by the **Architecture Content Metamodel**, which
defines the detailed relationships between specific content types.

---

## 2. The Three-Layer Structure

```
+========================================================+
||               ARCHITECTURE CONTENT FRAMEWORK          ||
||                                                       ||
||  LAYER 3: DELIVERABLES                                ||
||  (Contractually agreed, reviewed, signed-off outputs) ||
||   Architecture Vision · ADD · Statement of Arch Work  ||
||   · Architecture Contract                             ||
||                       |                               ||
||  LAYER 2: ARTIFACTS                                   ||
||  (Granular work products within deliverables)         ||
||   Catalogs · Matrices · Diagrams                      ||
||                       |                               ||
||  LAYER 1: BUILDING BLOCKS                             ||
||  (Reusable capability components)                     ||
||   Architecture Building Blocks (ABBs)                 ||
||   Solution Building Blocks (SBBs)                     ||
+========================================================+
```

- **Deliverables** *contain* Artifacts.
- **Artifacts** *describe/reference* Building Blocks.
- **Building Blocks** are the reusable components architectures are made of.

---

## 3. Deliverables

A **Deliverable** is a work product **formally agreed** between architect and sponsor, produced
and signed off at the end of a phase. It is the "invoice from a contractor" — agreed upfront.

| ADM Phase | Key Deliverable(s) |
|-----------|-------------------|
| Preliminary | Architecture Principles, Tailored ADM |
| A | Architecture Vision, Statement of Architecture Work |
| B | Business Architecture (ADD), Architecture Requirements Spec |
| C | Data Architecture, Application Architecture (ADD) |
| D | Technology Architecture (ADD) |
| E | Architecture Roadmap (initial), Solution Building Blocks |
| F | Implementation & Migration Plan, Transition Architecture |
| G | Architecture Contract, Architecture Compliance Report |
| H | Updated ADDs, Change Requests |

### The Architecture Definition Document (ADD)

The ADD is the primary container deliverable in Phases B–D:

```
ARCHITECTURE DEFINITION DOCUMENT
+-- 1. BASELINE (As-Is)     : Business / Data / Application / Technology
+-- 2. TARGET (To-Be)       : Business / Data / Application / Technology
+-- 3. GAP ANALYSIS         : what's missing, what changes, what stays
+-- 4. ARCHITECTURE VIEWS   : Executive / Business / Technical / Security
```

---

## 4. Artifacts — Three Types

An **Artifact** is a specific work product within a deliverable. If a deliverable is a finished
house, artifacts are the drawings, floor plans, and wiring diagrams inside it.

```
+------------------+  +------------------+  +------------------+
|    CATALOGS      |  |    MATRICES      |  |    DIAGRAMS      |
| Lists of things  |  | Relationships    |  | Visual pictures  |
|                  |  | between things   |  |                  |
| Technology Std   |  | Actor/Role       |  | Value Chain      |
| App Portfolio    |  | App/Tech         |  | Process Flow     |
| Data Entities    |  | Data/App         |  | Network          |
| Business Services|  | Gap Analysis     |  | Capability Map   |
+------------------+  +------------------+  +------------------+
```

- **Catalog** = list of things (e.g., Application Portfolio Catalogue).
- **Matrix** = relationships between things (e.g., Gap Analysis Matrix, RACI).
- **Diagram** = visual representation (e.g., Application Communication Diagram).

**Artifacts by domain (examples):**

| Domain | Catalog | Matrix | Diagram |
|--------|---------|--------|---------|
| Business | Business Capability | Actor/Role | Value Chain |
| Data | Data Entity | Data Entity/Function | Logical Data |
| Application | Application Portfolio | Application/Organization | App Communication |
| Technology | Technology Standards | Application/Technology | Network Computing |

---

## 5. Building Blocks (ABB vs SBB)

A **Building Block** is a reusable, replaceable component of business or technology capability —
like a LEGO brick: defined interfaces, interchangeable, some generic, some specific.

| Type | Name | Defines | Example |
|------|------|---------|---------|
| **ABB** | Architecture Building Block | *WHAT* capability is needed | "Authentication Service" |
| **SBB** | Solution Building Block | *HOW* it is implemented (a product) | "Okta Identity Platform v19" |

```
ABSTRACT                       CONCRETE
  ABB      --- realized by --->  SBB
"Authentication Service"        "Azure Active Directory"
"Data Warehouse"                "Snowflake on AWS"
"API Gateway"                   "Kong Gateway 3.4"
```

A good building block has: a **defined boundary**, **published interfaces**,
**interoperability**, and **replaceability**. ABBs appear in Phases B–D; SBBs emerge in Phase E.

---

## 6. Relationship Between Layers

```
DELIVERABLE: Architecture Definition Document (Phase B)
  +-- ARTIFACT: Business Capability Catalogue   -> each capability is an ABB
  +-- ARTIFACT: Value Chain Diagram             -> business services as ABBs
  +-- ARTIFACT: Business Process/Service Matrix  -> shows ABB relationships
```

---

## 7. Real-World Examples

- **Banking (Phase D ADD):** Technology Standards Catalogue + Application/Technology Matrix +
  Network Computing Diagram. ABB "Core Banking Platform" → SBB "Temenos Transact".
- **Healthcare (Phase C ADD):** Data Entity Catalogue (Patient, Encounter, Prescription) +
  Logical Data Diagram + App Communication Diagram. ABB "Patient Identity Service" → SBB "NHS PDS".
- **Retail (Phase E Roadmap):** Application Portfolio Catalogue + Project Context Diagram.
  ABB "Order Management" → SBB "IBM Sterling OMS".
- **Government (Phase G):** Architecture Compliance Assessment matrix + per-service Gap Analysis.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Confusing deliverables and artifacts | A deliverable *contains* artifacts; artifacts are never standalone contractual items |
| Producing artifacts nobody asked for | Tailor content to agreed viewpoints |
| Missing ABB vs SBB difference | ABBs in B–D; SBBs emerge in Phase E |
| Too many catalogs, too few diagrams | Balance all three artifact types per audience |
| No building-block reuse | Store and share building blocks in the Repository |
| Treating Content Framework as the Repository | They are different structures |

---

## 9. Foundation Exam Questions

**Q1.** Which BEST describes a Deliverable?
- A) A catalog of technology standards
- B) A diagram of application interactions
- C) **A work product contractually agreed and reviewed at the end of an ADM phase** ✓
- D) A reusable component of architecture

**Q2.** Which is an example of an Artifact?
- A) Architecture Vision  B) Statement of Architecture Work  C) **Application Communication Diagram** ✓  D) Architecture Contract

**Q3.** Main difference between an ABB and an SBB?
- A) ABBs for business, SBBs for technology
- B) **ABBs define what capability is needed; SBBs define how it is implemented with a specific product** ✓
- C) ABBs in Phase A; SBBs in Phase B
- D) No meaningful difference

**Q4.** Which is NOT an artifact type?
- A) Catalog  B) Matrix  C) Diagram  D) **Deliverable** ✓

**Q5.** The ADD is PRIMARILY produced during which phases?
- A) Preliminary, A  B) **B, C, D** ✓  C) E, F  D) G, H

**Q6.** A Gap Analysis Matrix is which artifact type?
- A) Catalogue  B) Diagram  C) **Matrix** ✓  D) Deliverable

---

## 10. Practitioner Scenario

**Scenario:** An architect must document, for a logistics CTO, which applications run on which
servers, which apps are being decommissioned, and which are being introduced (Phase C work).
Which artifacts BEST address this?

- A) Business Capability Catalogue and Value Chain Diagram
- B) **Application Portfolio Catalogue and Application/Technology Matrix** ✓
- C) Data Entity Catalogue and Conceptual Data Diagram
- D) Statement of Architecture Work and Architecture Contract

**Why B:** The Application Portfolio Catalogue lists current/planned applications (including
decommissioning status); the Application/Technology Matrix maps applications to the servers and
technology they run on.

---

## 11. Interview Questions

1. **Difference between a deliverable and an artifact?** — Deliverables are formally signed off;
   artifacts are granular components (catalogs/matrices/diagrams) within them.
2. **Name the three artifact types.** — Catalog (list), Matrix (relationships), Diagram (visual).
3. **What is the ADD and when is it produced?** — Container deliverable for B–D holding baseline,
   target, gap analysis, and views.
4. **ABB vs SBB with an example?** — "Authentication Service" (ABB) → "Okta" (SBB).
5. **Content Framework vs Content Metamodel?** — Framework = overall structure of outputs;
   Metamodel = detailed relationships between content types.

---

## 12. Five-Minute Revision Sheet

```
+======================================================================+
|           ARCHITECTURE CONTENT FRAMEWORK — REVISION SHEET            |
+======================================================================+
| THREE WORK-PRODUCT TYPES:                                            |
|   Deliverable  = formally signed off (Vision, ADD, SoAW, Contract)  |
|   Artifact     = granular product (Catalog / Matrix / Diagram)      |
|   Building Block = reusable capability (ABB = what / SBB = how)      |
+----------------------------------------------------------------------+
| THREE ARTIFACT TYPES:                                                |
|   Catalog = list · Matrix = relationships · Diagram = visual         |
+----------------------------------------------------------------------+
| ADD (Phases B-D) = Baseline + Target + Gap Analysis + Views          |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Artifact != Deliverable (artifacts are components)              |
|   x Building blocks span all BDAT, not only IT                     |
|   x Content Framework != Architecture Repository                    |
+======================================================================+
```
