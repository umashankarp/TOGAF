# 05 — Architecture Repository

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `05_Architecture_Repository.md` + `Session_14_Architecture_Repository.md`

---

## 1. Definition

The **Architecture Repository** is TOGAF's **storage system** for all architecture-related assets
— the structured place where everything the architecture function produces or uses is kept,
organized, and made accessible.

In plain English, it is the **central filing cabinet and reference library** for all architecture
work. It is established in the **Preliminary Phase** and grows through every ADM cycle.

> It is **not** just a folder of documents — it is a structured store with **six defined
> components**, each serving a specific purpose.

---

## 2. Why It Matters

Without a Repository: duplicate work, inconsistent standards, lost knowledge when architects
leave, governance gaps, and audit failures. With it: previous work is findable and reusable,
standards are centrally accessible, governance decisions are recorded, and the organization
builds cumulative architecture knowledge.

---

## 3. The Six Components — "MAC-SRG"

Memorize the number: **six**. Mnemonic: **MAC-SRG** (or *"My Cats Love Sitting Right Here"*).

```
+=====================================================+
||             ARCHITECTURE REPOSITORY                ||
||  1. ARCHITECTURE METAMODEL   - how we describe arch ||
||  2. ARCHITECTURE CAPABILITY  - how the EA function  ||
||                                itself is set up      ||
||  3. ARCHITECTURE LANDSCAPE   - what architecture     ||
||                                currently exists       ||
||  4. STANDARDS INFO BASE (SIB)- approved tech standards||
||  5. REFERENCE LIBRARY        - industry refs, patterns,||
||                                Viewpoint Library      ||
||  6. GOVERNANCE LOG           - all governance decisions||
+=====================================================+
```

| # | Component | Holds | Analogy |
|---|-----------|-------|---------|
| 1 | **Architecture Metamodel** | Entity types, relationships, naming rules; implements the Content Framework | The "grammar book" / house style |
| 2 | **Architecture Capability** | Team structure, skills, maturity, governance structures | The EA "HR / capability register" |
| 3 | **Architecture Landscape** | All architecture partitions (Strategic/Segment/Capability) in all states (Baseline/Transition/Target) | The architecture "map" |
| 4 | **Standards Information Base (SIB)** | Approved/prohibited technologies, standards, lifecycle status | The "approved shopping list" |
| 5 | **Reference Library** | Industry refs, vendor patterns, best practice, **Viewpoint Library** | The architecture "bookshelf" |
| 6 | **Governance Log** | Board decisions, compliance assessments, waivers, contracts | The architecture "court records" |

---

## 4. Architecture Landscape — Three Levels

The Landscape aligns directly with **Architecture Partitioning**:

```
STRATEGIC   - enterprise-wide view, 3-5 yr horizon, senior-leadership approved
SEGMENT     - a major division/domain, 1-3 yr (e.g., "Retail Banking Architecture")
CAPABILITY  - a specific capability/project, 6-18 mo (e.g., "Customer Onboarding")
```

Each partition can exist in three temporal states: **Baseline → Transition → Target**.

---

## 5. Standards Information Base (SIB) — Technology Lifecycle

The SIB holds **specific, prescriptive standards** (products, versions, protocols) — not
principles. Technologies are tracked through a lifecycle:

```
EMERGING  -> under evaluation, not yet approved
CURRENT   -> approved for new development
RETIRING  -> supported but no new adoption; migrate away
RETIRED   -> no longer supported; must be replaced
```

*Example:* AWS/Azure/GCP → Current · Python 3.x → Current, Python 2.x → Retired · Oracle 12c →
Retiring · Flash Player → Retired (forbidden).

---

## 6. Reference Library and the Viewpoint Library

The **Reference Library** holds curated external and internal reference material: industry
architectures (BIAN, ACORD, HL7, TM Forum), regulatory frameworks, vendor reference architectures
(AWS Well-Architected), analyst reports, and internal patterns. The **Viewpoint Library** — the
set of defined viewpoints used to produce views — lives *inside* the Reference Library.

---

## 7. Governance Log

The complete audit trail of governance: Architecture Board minutes/decisions, per-project
Compliance Assessments, waivers/dispensations (with justifications), signed Architecture
Contracts, and approved/rejected Change Requests. It demonstrates due diligence in regulated
industries and preserves institutional memory.

---

## 8. Repository vs Enterprise Continuum vs Roadmap

| Concept | What It Is |
|---------|-----------|
| **Enterprise Continuum** | The *classification model* (HOW to organize assets — Dewey Decimal) |
| **Architecture Repository** | The *storage* (WHERE assets live — the library shelves) |
| **Architecture Landscape** | Where the architecture *IS* (partitions + states) |
| **Architecture Roadmap** | The plan for getting from Baseline → Target |

---

## 9. ADM Interaction

| Phase | Repository Interaction |
|-------|----------------------|
| Preliminary | Establish structure; populate Metamodel + Capability |
| A | Consult Landscape; check SIB |
| B–D | Store outputs in Landscape; consult Reference Library |
| E | Identify SBBs; check SIB for approved products |
| F | Store Migration Plan in Landscape |
| G | Record compliance decisions in Governance Log |
| H | Update Landscape; update SIB if standards change |

---

## 10. Real-World Examples

- **Banking:** ArchiMate metamodel; Board of 8 architects; segment architectures for
  Retail/Corporate/Investment; SIB (Oracle → Retiring, Java 17 → Current); Reference Library
  (BIAN v12, PCI-DSS, SWIFT); Governance Log (47 contracts, 3 waivers).
- **Healthcare:** SIB (NHS-approved systems, DCB0129/0160); Reference Library (HL7 FHIR v4,
  SNOMED-CT); Governance Log (IG Toolkit assessments).
- **Government (HMRC):** metamodel aligned to UK Government Data Model; 120-person EA team;
  SIB (Public Cloud First); Governance Log (Cabinet Office spend controls).

---

## 11. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Repository as just a SharePoint folder | Implement the 6-component taxonomy |
| SIB not maintained | Review quarterly; keep lifecycle statuses current |
| Governance Log out of date | Log every Board decision immediately |
| No Reference Library curation | Appoint a curator |
| Landscape at wrong granularity | Match Strategic/Segment/Capability to use cases |
| Forgetting there are six components | Memorize MAC-SRG |

---

## 12. Foundation Exam Questions

**Q1.** How many components does the Architecture Repository have?
- A) 4  B) 5  C) **6** ✓  D) 8

**Q2.** Which component records all governance decisions and compliance assessments?
- A) Landscape  B) SIB  C) Reference Library  D) **Governance Log** ✓

**Q3.** Which component lists technology products approved for new projects?
- A) Metamodel  B) Capability  C) **Standards Information Base** ✓  D) Reference Library

**Q4.** The Architecture Landscape contains architectures at which three levels?
- A) Business, Data, Application
- B) **Strategic, Segment, Capability** ✓
- C) Foundation, Common, Industry
- D) Current, Transition, Target

**Q5.** Which component defines the rules and vocabulary for describing architecture?
- A) Capability  B) Governance Log  C) **Architecture Metamodel** ✓  D) Reference Library

**Q6.** Where are Viewpoints stored?
- A) Solutions Continuum  B) SIB  C) **Reference Library (Viewpoint Library within it)** ✓  D) Landscape

---

## 13. Practitioner Scenario

**Scenario:** A payments project asks whether it may use Python 3.11 and MongoDB 7.0, and what
governance steps apply. Which TWO Repository components are PRIMARILY consulted?

- A) Metamodel and Capability
- B) **Standards Information Base and Governance Log** ✓
- C) Reference Library and Landscape
- D) Landscape and Capability

**Why B:** The **SIB** answers "are these approved?" (Current / Emerging / Retiring / Retired);
the **Governance Log** provides precedent — were similar choices approved before, and under what
conditions or waivers?

---

## 14. Interview Questions

1. **Name the six Repository components.** — MAC-SRG: Metamodel, Capability, Landscape, SIB,
   Reference Library, Governance Log.
2. **Repository vs Enterprise Continuum?** — Storage vs classification model.
3. **What is the SIB and its lifecycle statuses?** — Approved/prohibited tech; Emerging, Current,
   Retiring, Retired.
4. **Why is the Governance Log important?** — Audit trail + institutional memory.
5. **How would you populate a new Repository?** — Preliminary defines Metamodel/Capability; ADM
   phases populate Landscape, SIB, Reference Library, and Log.

---

## 15. Five-Minute Revision Sheet

```
+======================================================================+
|              ARCHITECTURE REPOSITORY — REVISION SHEET               |
+======================================================================+
| SIX COMPONENTS (MAC-SRG):                                           |
|   Metamodel · Architecture Capability · Architecture Landscape      |
|   Standards Information Base · Reference Library · Governance Log    |
+----------------------------------------------------------------------+
| Landscape = WHERE arch IS (Strategic/Segment/Capability x           |
|             Baseline/Transition/Target)                             |
| SIB = approved tech standards (Emerging->Current->Retiring->Retired)|
| Reference Library = reusable assets + Viewpoint Library             |
| Governance Log = audit trail of governance decisions               |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Viewpoints live in Reference Library (not Solutions Continuum)  |
|   x SIB holds standards, not principles                            |
|   x Repository != Enterprise Continuum                             |
+======================================================================+
```
