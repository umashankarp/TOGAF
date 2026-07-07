# 10 — Phase C: Application Architecture

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `09_Phase_C_Information_Systems.md` (Application portion) + `Session_07_Phase_C_Application_Architecture.md`

---

## 1. Definition

The **Application Architecture** sub-phase of Phase C describes the application systems of the
enterprise — *what applications exist, what services they provide, how they interact,* and how
they support the business capabilities (Phase B) and data requirements (Phase C Data).

It answers: *"Which systems must exist to manage the information and support the business?"*

> Application Architecture is **not** just picking software products. It defines application
> **components** (ABBs — *what* they do), technology-agnostic, and their interfaces.

---

## 2. Core Concepts

| Concept | Meaning |
|---------|---------|
| **Application Component** | A deployable, encapsulated unit of functionality — the building block |
| **Application Service** | A defined unit of functionality exposed to users/other apps |
| **Application Interface** | The explicit connection between components (API, file, event) — must be modeled, not assumed |
| **Application Portfolio** | The complete inventory of all applications |
| **Integration Architecture** | The pattern by which apps exchange data/services |
| **SOA** | Application functionality exposed as discrete, reusable services |
| **Application ABB** | Technology-agnostic application capability; realized by SBBs in Phase E |

---

## 3. Activities (Universal Phase Structure)

```
1. Develop Baseline Application Architecture (as-is): what apps exist, what they
   do, how they interact, which are aging/problematic
2. Develop Target Application Architecture (to-be): needed apps, integration
   patterns (API-first? event-driven? SOA? microservices?), rationalization
3. Gap Analysis (Applications): decommission, build/buy, new/replaced integrations
4. Produce application artifacts; update the ADD
```

---

## 4. Key Artifacts

| Type | Artifact |
|------|----------|
| **Catalog** | Application Portfolio Catalogue; Interface Catalogue |
| **Matrix** | Application/Organization; Application/Function; Application Interaction |
| **Diagram** | Application Communication Diagram; Application/User Location; Process/Application Realization; Application Migration |

### Application Communication Diagram (the key Phase C application artifact)

```
+--------+   API    +----------+   REST   +----------+
| Mobile | ------>  | API      | ------>  | Core     |
| App    |          | Gateway  |          | Banking  |
+--------+          +----------+          +----------+
+--------+        Message Bus (Kafka)          |
| Web    | ------>  +----------+  <-------------+
| Portal |          | Event    | ---> +----------+
+--------+          | Processor|      | Analytics|
                    +----------+      +----------+
```

---

## 5. Integration Patterns

| Pattern | Description | When Used |
|---------|-------------|-----------|
| **Point-to-Point (P2P)** | Direct app-to-app | Legacy; simple; doesn't scale |
| **SOA** | Services via standard contracts | Enterprise integration; stable interfaces |
| **API-First** | REST/GraphQL APIs | Modern web/mobile; microservices |
| **Event-Driven (EDA)** | Publish/subscribe events | Real-time; loose coupling |
| **Microservices** | Small independent services | Cloud-native; fast deployment |
| **ETL/Batch** | Batch extract-transform-load | Data warehousing; reporting |

---

## 6. Data ↔ Application Relationship

```
BUSINESS CAPABILITY (Phase B): "Credit Assessment"
  +-- DATA (C1): entities Customer, Credit Score, Transaction History;
  |             governance: Credit Data Trustee = CRO; standard = FICO/Basel III
  +-- APPLICATION (C2): "Credit Decision Engine" component
                inputs from Core Banking + Credit Bureau API
                outputs to Loan Management + Fraud Detection
                integration: REST API for real-time decisions
```

---

## 7. Real-World Examples

- **Healthcare:** baseline = 34 isolated clinical apps, fax/post referrals; target = unified EPR
  hub, EPMA e-prescribing, all results via **HL7 FHIR** APIs; 34 → 8 apps; 5-year decommissioning
  plan.
- **Retail:** baseline = 3 separate commerce platforms + 3 inventory systems; target = single
  headless commerce platform, single PIM, single OMS, real-time inventory.
- **Telecom:** baseline = monolithic vendor BSS, 18-month release cycle; target = microservices
  BSS, cloud-native, weekly releases, **TM Forum Open APIs**.
- **Manufacturing:** baseline = SAP ERP separate from OT (SCADA/MES/PLC); target = OT/IT
  integration platform, IoT data platform, real-time quality data to ERP.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Designing apps before data | Data architecture before/alongside applications |
| No application portfolio audit | Do a full portfolio review |
| Missing integration patterns | Define integration standards in Phase C |
| Technology/product names in Phase C | Use application components (ABBs), not products |
| Interfaces assumed, not modeled | Explicitly model every interface |

---

## 9. Frequently Confused Concepts

1. **Application Component vs Service** — the deployable unit vs the exposed functionality.
2. **Application Architecture vs product selection** — ABBs (what) vs SBBs/products (Phase E).
3. **P2P vs SOA vs microservices** — coupling and scalability trade-offs.
4. **Application ABB vs SBB** — abstract capability (C) vs concrete implementation (E).
5. **Phase C vs Phase D** — apps/data (logical systems) vs technology platform they run on.

---

## 10. Foundation Exam Questions

**Q1.** Phase C covers:
- A) Business processes  B) Technology hosting  C) **Data and Application architectures** ✓  D) Migration planning

**Q2.** The Application Communication Diagram primarily shows:
- A) Which users access which apps
- B) **How applications exchange data and interact** ✓
- C) How apps deploy on infrastructure
- D) Which processes apps support

**Q3.** An Application Component is:
- A) A technology product
- B) **A deployable, encapsulated unit of application functionality** ✓
- C) A data entity
- D) A business capability

**Q4.** In Phase C, application interfaces should be:
- A) Assumed based on convention
- B) **Explicitly modeled** ✓
- C) Deferred to Phase G
- D) Defined by vendors only

**Q5.** Phase C outputs are primarily inputs to:
- A) Phase B  B) Phase A  C) **Phase D** ✓  D) Phase G

---

## 11. Practitioner Scenario

**Scenario:** A bank's target application architecture must support real-time fraud detection,
mobile-first customer journeys, and third-party fintech access. Which integration approach best
fits the target?

- A) Point-to-point connections between all systems
- B) **API-first for external/mobile access plus event-driven (streaming) for real-time fraud detection** ✓
- C) Nightly ETL batch only
- D) A single monolithic application

**Why B:** Mobile-first and fintech access demand APIs; real-time fraud demands event streaming.
P2P doesn't scale, batch is too slow, and a monolith undermines agility.

---

## 12. Interview Questions

1. **Application Component vs Application Service?** — Deployable unit vs the exposed functionality
   consumed by users/apps.
2. **How keep Phase C out of Phase D territory?** — Describe application components as ABBs
   ("Authentication Service"), not products ("Okta").
3. **Which integration patterns and when?** — API-first (real-time interactions), event-driven
   (loose coupling/analytics), ETL (batch warehouse feeds) — chosen by latency, coupling, volume.
4. **Why explicitly model interfaces?** — Hidden integrations cause failures; interfaces are where
   most integration risk and cost live.
5. **What is application rationalization?** — Reducing portfolio redundancy (e.g., 34 → 8 apps) by
   consolidating overlapping systems.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|           PHASE C: APPLICATION ARCHITECTURE — REVISION SHEET        |
+======================================================================+
| PURPOSE: Baseline + Target Application Architecture + Gap Analysis   |
| DRIVEN BY: business services (Phase B) + data requirements (C Data)  |
+----------------------------------------------------------------------+
| CONCEPTS: App Component · App Service · Interface (model it!) ·      |
|   Application Portfolio · Integration Architecture · SOA            |
| PATTERNS: P2P · SOA · API-first · Event-driven · Microservices · ETL |
+----------------------------------------------------------------------+
| ARTIFACTS: Application Portfolio Catalogue · Interface Catalogue ·   |
|   Application Communication Diagram · Application Migration          |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Phase C = Data AND Application (not application only)          |
|   x Not just picking software products (use ABBs)                 |
|   x Interfaces must be explicitly modeled                         |
+======================================================================+
```
