# 08 — Phase B: Business Architecture

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `08_Phase_B_Business_Architecture.md` + `Session_05_Phase_B_Business_Architecture.md`

---

## 1. Definition

**Phase B (Business Architecture)** is the first of the three detailed architecture phases
(B, C, D). It translates the high-level Architecture Vision from Phase A into a detailed
description of **how the organization currently operates** and **how it needs to operate** to
achieve the strategy.

It answers: *"What must the business look like — its capabilities, processes, functions, and
structure — to achieve the strategy?"*

> Business Architecture is the **foundation domain**: it drives Data → Application → Technology.
> If Phase B is wrong, everything downstream is wrong.

---

## 2. Purpose

1. Describe the **baseline** (as-is) business architecture.
2. Describe the **target** (to-be) business architecture.
3. Identify the **gaps** between them.
4. Define **business requirements** for Phases C and D.
5. Ground the technical architecture in business reality.

---

## 3. Key Activities (Universal Phase Structure)

```
1. Select reference models & viewpoints (BIAN, ACORD, etc.)
2. Develop Baseline Business Architecture (as-is)
3. Develop Target Business Architecture (to-be)
4. Perform Gap Analysis
5. Define candidate roadmap components
6. Resolve impacts across the ADM
7. Conduct stakeholder review (Architecture Board + business sign-off)
8-9. Finalize; update the Architecture Definition Document (Business)
```

---

## 4. Inputs and Outputs

| Inputs | Outputs |
|--------|---------|
| Architecture Vision (Phase A) | **ADD — Business section** (baseline + target) |
| Architecture Principles (Preliminary) | **Architecture Requirements Specification** |
| Business strategy and goals | **Gap Analysis (Business)** |
| Industry reference models (Enterprise Continuum) | Updated Repository (Landscape) |
| Repository — existing business architectures | Business ABBs identified |

---

## 5. Core Concepts

### Business Capability — *WHAT* the organization can do
Technology-independent and **stable over time** (processes and org structures change more often).
The **Business Capability Map** is the primary artifact — a structured hierarchy.

```
CAPABILITY MAP (Banking)
CUSTOMER MGMT     PRODUCT MGMT     RISK MGMT        OPERATIONS
Acquisition       Product Dev      Credit Risk      Processing
Onboarding        Pricing          Market Risk      Settlement
Retention         Bundling         Operational      Reporting
Servicing                          Compliance       Finance
```

### Business Function vs Business Process vs Value Stream
- **Function** — a grouping of related activities (often an org unit): Finance, HR.
- **Process** — the *sequence* of activities that produces an outcome (*how* work flows).
- **Value Stream / Value Chain** — end-to-end value-adding activities delivering value to a
  customer (crosses org boundaries).

```
PROCESS: [Applies] -> [Identity Verified] -> [Credit Checked] -> [Account Created] -> [Confirmed]
VALUE CHAIN: Inbound Logistics -> Operations -> Outbound Logistics -> Marketing/Sales -> Service
             (supported by: Infrastructure, HR, Technology, Procurement)
```

---

## 6. Key Artifacts

| Type | Artifact |
|------|----------|
| **Catalog** | Business Capability Catalogue; Business Service/Function Catalogue; Location Catalogue |
| **Matrix** | Actor/Role Matrix; Business Process/Service Matrix; Business Interaction Matrix |
| **Diagram** | Business Capability Map; Value Chain Diagram; Organization Decomposition; Business Footprint; Process Flow |

---

## 7. Gap Analysis (Mandatory)

Gap Analysis compares baseline vs target. TOGAF's canonical dispositions use the **REAP** mnemonic;
in practice teams also label gaps New / Retire / Enhance / Transform.

| REAP (canonical) | Practical label | Meaning |
|------------------|-----------------|---------|
| **R**etain | Retain | Exists and stays |
| **E**liminate | Retire | Exists today, not needed in target |
| **A**cquire/Create | New / Build | Does not exist; must be created |
| **P**romote | Enhance / Transform | Exists elsewhere/partially; extend or redesign |

*Example:* Digital Onboarding = New · Identity Verification manual → automated = Transform ·
Mainframe core → cloud-native = Retire+Build · Fraud rules → AI = Transform.

> Gap Analysis is **mandatory in every domain phase** — not optional even with a clear target.

---

## 8. Relationship to Phases C and D

```
PHASE B (Business): what capabilities are needed? -> Business ABBs, requirements
   v
PHASE C (Info Systems): what data & apps support them? -> Data + Application architecture
   v
PHASE D (Technology): where does it run? -> Technology architecture
```

Each business capability maps to one or more applications (C), which run on infrastructure (D).

---

## 9. Real-World Examples

- **Banking (Open Banking):** baseline = closed proprietary systems, manual onboarding; target =
  Open APIs (PSD2), product-led org; gaps = API data sharing (New), consent management (New),
  onboarding (Transform).
- **Healthcare (ICB):** baseline = 8 Trusts, fax referrals; target = integrated pathways; gaps =
  shared care record (New), cross-org clinical governance (New).
- **Retail:** baseline = separate online/physical; target = unified commerce; gaps = unified OMS
  (New), single customer view (New), real-time inventory (Enhance).
- **Insurance:** baseline = manual claims (28 days); target = STP (2 days); gaps = automated triage
  (New), rules engine (New).

---

## 10. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Jumping to application/tech design in Phase B | Keep Phase B strictly business |
| No baseline documentation | Always document current state |
| Capability map at wrong level | Aim for 3–5 hierarchy levels |
| Ignoring organizational implications | Model org structure, roles, governance |
| No stakeholder validation | Validate with business owners |
| Missing regulatory constraints | Document the regulatory environment in the baseline |

---

## 11. Foundation Exam Questions

**Q1.** A Business Capability is BEST described as:
- A) A specific process producing an outcome
- B) The IT delivery org unit
- C) **What the organization can do, independent of how it does it** ✓
- D) A technology system

**Q2.** The ADD (Business section) contains:
- A) Technology standards
- B) Application portfolio + integration
- C) **Baseline and target business architecture + gap analysis** ✓
- D) Implementation roadmap and timelines

**Q3.** Which is a CATALOG artifact?
- A) Value Chain Diagram  B) Organization Decomposition  C) **Business Capability Catalogue** ✓  D) Actor/Role Matrix

**Q4.** Gap Analysis in Phase B identifies:
- A) Products to buy  B) Project teams  C) **Differences between baseline and target business architectures** ✓  D) Network requirements

**Q5.** Which phase directly uses Phase B outputs as primary input?
- A) Phase A  B) **Phase C** ✓  C) Phase E  D) Phase G

**Q6.** Why is Business Architecture the "foundation" domain?
- A) It is developed first
- B) **Its requirements drive Data, Application, and Technology decisions** ✓
- C) It is most technically complex
- D) The Board approves it first

---

## 12. Practitioner Scenario

**Scenario:** Leading Phase B for an "AI-first" retail bank. The CDO insists on choosing AI tools;
Head of Operations says processes are "too complex to document"; Head of Compliance requires SR
11-7 (model risk) adherence. What are the architect's THREE most important actions?

- A) Select AI tools (CDO)
- B) **Document the baseline processes even if complex (with Operations' input)** ✓
- C) **Define target business capabilities without specifying technology** ✓
- D) **Incorporate SR 11-7 as a constraint in the target architecture** ✓
- E) Begin Phase D for AI infrastructure

**Why B, C, D:** Baseline must be documented (at capability level if needed); AI tool selection is
Phase D/E (technology independence); SR 11-7 is a regulatory constraint spanning baseline and
target. Options A and E are premature technology decisions.

---

## 13. Interview Questions

1. **What is a Business Capability Map and why important?** — Hierarchical, technology-independent
   catalog of what the org can do; the stable anchor for all architecture.
2. **Capability vs process?** — What (stable) vs how (changes).
3. **What is gap analysis in Phase B?** — Compare baseline vs target; classify Retain/Eliminate/
   Create/Promote.
4. **How does Phase B drive Phase C?** — Capabilities map to applications; processes drive data
   requirements; requirements become Phase C inputs.
5. **Is organizational change a Phase B concern?** — Yes — structures, roles, responsibilities are
   modeled in Business Architecture.

---

## 14. Five-Minute Revision Sheet

```
+======================================================================+
|            PHASE B: BUSINESS ARCHITECTURE — REVISION SHEET          |
+======================================================================+
| PURPOSE: Baseline + Target Business Architecture + Gap Analysis     |
|   Foundation domain -> drives Data, Application, Technology         |
+----------------------------------------------------------------------+
| CONCEPTS: Capability (what, stable) · Function (grouping) ·          |
|   Process (how) · Value Stream (end-to-end value)                   |
| TECHNIQUES: Capability Map · Value Stream · Process Models ·         |
|   Org Charts · Actor/Role Models                                    |
+----------------------------------------------------------------------+
| OUTPUT: ADD Business section + Gap Analysis (REAP dispositions)      |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Phase B does NOT produce the Roadmap (Phase E does)            |
|   x Business Architecture is NOT just IT (broadest domain)         |
|   x Gap Analysis is MANDATORY, not optional                       |
|   x ADD is initiated here, completed through C and D              |
+======================================================================+
```
