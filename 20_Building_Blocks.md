# 20 — Building Blocks (ABBs and SBBs)

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `Session_19_Building_Blocks.md`

---

## 1. Definition

**Building Blocks** are the modular, reusable components from which architectures are assembled — a
*package of functionality defined to meet a business need*. TOGAF defines two types at different
levels of abstraction:

- **Architecture Building Block (ABB)** — describes **WHAT** capability is needed
  (technology-independent).
- **Solution Building Block (SBB)** — describes **HOW** that need is met (a specific, deployable
  implementation).

> **The single most important fact: ABB = WHAT, SBB = HOW.**

---

## 2. ABB vs SBB

| Aspect | ABB | SBB |
|--------|-----|-----|
| Describes | **WHAT** is needed (capability) | **HOW** it's delivered (implementation) |
| Nature | Technology-independent | Specific product/technology/config |
| Lives in | **Architecture Continuum** | **Solutions Continuum** |
| Developed in | Phases **B, C, D** | Phase **E** |
| Example | "Identity & Access Management Capability" | "Azure AD B2C v1.3, configured to standard" |

---

## 3. Where They Live & When They're Built

```
ENTERPRISE CONTINUUM
   Architecture Continuum ----> holds ABBs (WHAT)   [defined in Phases B/C/D]
   Solutions Continuum    ----> holds SBBs (HOW)    [identified in Phase E]

Both run: Foundation (generic) ---> Organisation-Specific (tailored)
```

- **ABBs:** Phase B (business capabilities), Phase C (data + application capabilities), Phase D
  (technology capabilities).
- **SBBs:** Phase E — the shift from "what do we need?" to "how will we deliver it?" via
  **Make / Buy / Reuse**. May be governed via Architecture Contracts in Phase G.

---

## 4. The Many-to-Many Relationship

```
        ABB (WHAT)                 SBB (HOW)
   Identity Management  <----+---->  Azure AD
                             |       Okta
   Access Control      <-----+       ForgeRock
   Audit Logging       <-----+---->  Cloud Platform (one SBB, many ABBs)
```

- **One ABB → many SBBs** (alternative implementations).
- **One SBB → many ABBs** (a platform delivering several capabilities).

This decoupling is what enables **technology independence** and **reuse**.

---

## 5. Building Blocks Span All Four Domains

Not technology-only. Business (Customer Onboarding Capability), Data (Master Data Management), 
Application (integration components), Technology (platform services). Cross-domain Building Blocks
(e.g., a "Security Capability") are often defined at enterprise level and decomposed into
domain-specific implementations.

---

## 6. Real-World Examples

- **Banking:** ABB "Payments Capability" satisfied by SBB "Stripe" or "in-house payment engine" —
  choice changes without altering the ABB.
- **Retail:** one SBB "SAP Commerce Cloud" satisfies ABBs for Catalog, Cart, and Order Management.
- **Healthcare:** ABB "Patient Identity" (WHAT) → SBB "NHS Spine integration" (HOW).

---

## 7. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| SBBs defined in Phase D | SBBs identified in **Phase E** |
| ABBs specify products | ABBs are **technology-independent** |
| One ABB = one SBB | Relationship is **many-to-many** |
| Building Blocks = Technology only | Span **all four BDAT domains** |
| ABBs live in Solutions Continuum | ABBs live in the **Architecture Continuum** |

---

## 8. Frequently Confused Concepts

1. **ABB vs SBB** — WHAT (Architecture Continuum, B/C/D) vs HOW (Solutions Continuum, E).
2. **Architecture vs Solutions Continuum** — requirements side vs implementation side.
3. **Building Block vs Deliverable** — what the architecture is made of vs an ADM output document.
4. **Foundation vs Organisation-Specific** — maximally generic vs tailored to one enterprise.
5. **SBB (Phase E) vs Architecture Contract (Phase G)** — defines the HOW vs governs that the HOW is
   followed.

---

## 9. Foundation Exam Questions

**Q1.** An ABB is **a technology-independent description of WHAT capability is needed** ✓

**Q2.** SBBs are primarily identified in **Phase E** ✓

**Q3.** ABBs reside in the **Architecture Continuum** ✓

**Q4.** The ABB–SBB relationship is **many-to-many** ✓

**Q5.** ABBs are developed during **Phases B, C, and D** ✓

**Q6.** "Customer Data Management Capability" (no technology) is **an ABB** ✓

**Q7.** "SQL Server 2022, configured to standard" is **an SBB** ✓

**Q8.** Building Blocks are relevant to **all four BDAT domains** ✓

**Q9.** Many-to-many supports technology independence by **separating capability (ABB) from
implementation (SBB)** ✓

**Q10.** In Phase E, options for addressing ABBs are **Make / Buy / Reuse** ✓

---

## 10. Practitioner Scenario

**Scenario:** A delivery team wants to lock the "Identity Management" ABB to a single proprietary
product before Phase E. What is the concern and correct approach?

- A) Allow it — early product selection speeds delivery
- B) **Keep the ABB technology-independent; evaluate SBB options (Make/Buy/Reuse) in Phase E so the
  capability requirement stays decoupled from any one vendor** ✓
- C) Delete the ABB and use the product name directly
- D) Move the decision to Phase G

**Why B:** Premature binding destroys technology independence; SBB selection belongs in Phase E.

---

## 11. Interview Questions

1. **ABB vs SBB?** — WHAT (technology-independent capability) vs HOW (deployable implementation).
2. **How do they relate to the Enterprise Continuum?** — ABBs in Architecture Continuum, SBBs in
   Solutions Continuum; both generic→specific.
3. **Why many-to-many?** — Multiple implementations per capability; platforms deliver multiple
   capabilities; supports independence and reuse.
4. **Which phases develop each?** — ABBs in B/C/D; SBBs in E.
5. **Can Building Blocks span domains?** — Yes; all four BDAT domains, and some cut across them.

---

## 12. Five-Minute Revision Sheet

```
+======================================================================+
|                    BUILDING BLOCKS — REVISION SHEET               |
+======================================================================+
| ABB = WHAT (capability, technology-independent)                     |
| SBB = HOW (specific deployable implementation)                      |
+----------------------------------------------------------------------+
| WHERE:  ABBs -> Architecture Continuum                              |
|         SBBs -> Solutions Continuum                                 |
| WHEN:   ABBs -> Phases B, C, D                                      |
|         SBBs -> Phase E (Make / Buy / Reuse)                        |
+----------------------------------------------------------------------+
| RELATIONSHIP: MANY-TO-MANY                                          |
|   one ABB -> many SBBs ; one SBB -> many ABBs                       |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x SBBs in Phase E, NOT Phase D                                 |
|   x ABBs are technology-independent (no products)                |
|   x Many-to-many, NOT one-to-one                                 |
|   x Span ALL four BDAT domains                                   |
|   x ABBs in Architecture Continuum, NOT Solutions                |
+======================================================================+
```
