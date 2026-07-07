# 09 — Phase C: Data Architecture

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `09_Phase_C_Information_Systems.md` (Data portion) + `Session_06_Phase_C_Data_Architecture.md`

---

## 1. Definition

**Phase C (Information Systems Architecture)** develops the detailed architecture for the **data**
and **applications** that support the business capabilities defined in Phase B. It has two
sub-phases — **Data Architecture** and **Application Architecture**. This file covers the
**Data Architecture** sub-phase.

**Data Architecture** describes the structure and interaction of the enterprise's major data
types and sources — *what data exists, how it is structured, how it flows, and how it is governed.*

It answers: *"What information must exist to support the business designed in Phase B?"*

> **Order rule:** develop the **logical (technology-agnostic) model first, then the physical**.
> Logical drives physical — never the reverse.

---

## 2. Where Data Fits in Phase C

```
PHASE C: INFORMATION SYSTEMS ARCHITECTURE
+-- C1: DATA ARCHITECTURE  <-- THIS FILE
|      What data entities exist? How structured/governed? How does it flow?
+-- C2: APPLICATION ARCHITECTURE
       What applications exist? What do they do? How do they interact?
```

Usually done data-first, then applications, but they can overlap. Data Architecture **bridges
Business (Phase B) to Application (Phase C2)**: business entities become data entities, which
drive application data requirements.

---

## 3. Core Concepts

| Concept | Meaning |
|---------|---------|
| **Data Entity** | A thing the enterprise stores information about (Customer, Product, Order) — the fundamental unit |
| **Data Component** | A data store/service that manages data entities |
| **Logical Data Model** | Technology-agnostic entities, attributes, relationships |
| **Physical Data Model** | Technology-specific tables, schemas, file formats |
| **Data Flow** | Movement of data between processes/systems/units |
| **Data Lifecycle** | Create → use → share → archive → **dispose** (don't forget disposal) |
| **Master Data** | Shared data about key entities used across systems (MDM) |
| **Canonical Data Model** | Enterprise-wide authoritative model that reduces integration complexity |
| **Data Governance** | Policies/standards controlling how data is managed, protected, disposed |
| **Data Quality** | Accuracy, completeness, consistency, timeliness, fitness for purpose |

---

## 4. Activities (Universal Phase Structure)

```
1. Develop Baseline Data Architecture (as-is): what entities, where stored,
   how they flow, who owns them, what quality problems exist
2. Develop Target Data Architecture (to-be): needed entities, governance,
   master data strategy, integration patterns
3. Gap Analysis (Data): missing entities, duplicate stores, quality gaps,
   missing governance
4. Produce Data Architecture artifacts; update the ADD
```

---

## 5. Key Artifacts

| Type | Artifact |
|------|----------|
| **Catalog** | Data Entity Catalogue; Data Component Catalogue |
| **Matrix** | Data Entity/Business Function Matrix; Data Entity/Data Component Matrix |
| **Diagram** | Conceptual Data Diagram; Logical Data Diagram (ER-style); Data Dissemination Diagram; Data Migration Diagram; Data Security Diagram |

---

## 6. Data Governance

A critical output — every data entity gets a **Data Trustee** (business owner) and a **Steward** (IT).

```
DATA ENTITY        DATA TRUSTEE (BUSINESS)         STEWARD (IT)
Customer           Head of Marketing               CRM Database Admin
Product            Head of Product Management      MDM Platform Owner
Employee           Head of HR                      HR System Admin
Policy (Insurance) Chief Underwriting Officer      Policy System DBA
Financial Account  CFO                             Finance System Owner
```

---

## 7. Real-World Examples

- **Banking:** baseline = customer data in 12 systems, no MDM; target = single Customer Data
  Platform as master, GDPR-compliant governance with named trustees; 47-entity catalogue; Data
  Dissemination Diagram (CDM → downstream via API).
- **Insurance:** baseline = policy data in 7 legacy systems, no cross-policy view; target =
  Enterprise Data Platform with single customer view, **ACORD** data model as standard, automated
  quality monitoring.
- **Government:** baseline = citizen data siloed per department; target = Citizen Attribute Service
  (single identity), consent-based departmental APIs, transparency portal.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Physical model before logical | Always logical first |
| Treating Data Architecture as just DB design | It's governance, flow, lifecycle, quality too |
| No data governance defined | Every entity needs a trustee |
| Forgetting the disposal stage | Model the full lifecycle including disposal |
| Duplicate data stores unaddressed | Identify and rationalize in gap analysis |
| Product names creeping in | Use data components (ABBs), not products |

---

## 9. Frequently Confused Concepts

1. **Logical vs Physical data model** — tech-agnostic vs tech-specific.
2. **Data Entity vs Data Component** — the thing vs the store that holds it.
3. **Data governance vs data migration** — ongoing standard vs one-off project task.
4. **Master data vs transactional data** — shared reference truth vs event records.
5. **Data Trustee vs Steward** — business owner vs IT custodian.

---

## 10. Foundation Exam Questions

**Q1.** Phase C covers:
- A) Business processes/org structure  B) Technology hosting  C) **Data and Application architectures** ✓  D) Migration planning

**Q2.** Which is a DATA architecture artifact?
- A) Application Communication Diagram  B) **Logical Data Diagram** ✓  C) Application Portfolio Catalogue  D) Actor/Role Matrix

**Q3.** A Data Entity Catalogue is:
- A) A data-flow diagram
- B) A matrix of app-to-data ownership
- C) **A catalog listing all data entities the organization manages** ✓
- D) A governance ownership document

**Q4.** Correct model development order is:
- A) Physical, then logical
- B) **Logical (technology-agnostic) first, then physical** ✓
- C) Either, they are independent
- D) Physical only

**Q5.** Data Architecture must address the full data lifecycle, which includes:
- A) Only creation and use
- B) **Create, use, share, archive, and dispose** ✓
- C) Only storage
- D) Only governance

---

## 11. Practitioner Scenario

**Scenario:** In Phase C, patient medication data exists in 5 systems (EPR, pharmacy, community
nursing, mental health, GP) with different formats. The Clinical Lead wants "a single medication
record per patient." Which TWO artifacts should the architect create FIRST?

- A) **A Data Entity Catalogue defining "Medication" as the primary entity** ✓
- B) An Application Communication Diagram of the 5 systems
- C) **A Data Dissemination Diagram showing how the master record flows** ✓
- D) A Technology Standards Catalogue
- E) An Architecture Contract with the pharmacy vendor

**Why A & C:** First define the Medication entity (attributes, relationships), then show how the
master record should disseminate. B is application work (comes after data model); D and E are
premature (Phase D / Phase G).

---

## 12. Interview Questions

1. **What is a Data Entity and why important?** — A type of data the org manages; the stable
   anchor for information architecture (apps change, entities persist).
2. **Logical vs physical data model?** — Tech-agnostic relationships vs storage-specific
   implementation; logical drives physical.
3. **What is master data and why govern it?** — Shared reference data used across systems; must be
   consistent, hence MDM governance.
4. **What is a canonical data model?** — An enterprise authoritative model that gives systems a
   common data language and cuts integration complexity.
5. **How does Phase C data gap analysis differ from Phase B?** — Same technique, different subject:
   missing/duplicate data entities and quality gaps vs missing capabilities.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|              PHASE C: DATA ARCHITECTURE — REVISION SHEET            |
+======================================================================+
| PURPOSE: Baseline + Target Data Architecture + Gap Analysis         |
| SCOPE: what data exists · how it flows · how it is governed         |
+----------------------------------------------------------------------+
| CONCEPTS: Data Entity · Logical vs Physical Model · Data Flow ·      |
|   Data Lifecycle (incl. DISPOSAL) · Master Data · Canonical Model   |
| GOVERNANCE: Data Trustee (business) + Steward (IT) per entity        |
+----------------------------------------------------------------------+
| ARTIFACTS: Data Entity Catalogue · Conceptual/Logical Data Diagram · |
|   Data Dissemination · Data Security · Data Migration                |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Physical before logical = WRONG (logical first)               |
|   x Data Architecture is NOT just database design                 |
|   x Lifecycle must include DISPOSAL, not just use                 |
|   x Bridges Business (B) to Application (C2)                       |
+======================================================================+
```
