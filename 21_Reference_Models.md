# 21 — Reference Models (TRM and III-RM)

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `Session_20_Reference_Models.md`

---

## 1. Definition

TOGAF provides two **Foundation Architecture** reference models — the most generic, universally
applicable patterns, valid for any enterprise in any industry (left end of the Enterprise
Continuum):

- **Technical Reference Model (TRM)** — the technology **platform** taxonomy.
- **Integrated Information Infrastructure Reference Model (III-RM)** — the information
  **integration** model enabling **Boundaryless Information Flow**.

> **Key relationship: the III-RM sits ON TOP of the TRM** — complementary, not competing.

---

## 2. Technical Reference Model (TRM)

Describes a generic technology platform in three layers:

```
+-------------------------------------------+
|          BUSINESS APPLICATIONS            |  top: user-facing capabilities
+-------------------------------------------+
|          APPLICATION SOFTWARE             |  middle: business applications
+-------------------------------------------+
|   [ Application Platform Interface (API) ] |  <- boundary
+-------------------------------------------+
|          APPLICATION PLATFORM             |  bottom: OS, network, storage,
|   (infrastructure / OS / network /        |  data mgmt, transaction, security
|    data mgmt / security services)         |
+-------------------------------------------+
|   [ Communications Infrastructure IF ]     |  <- network boundary
+-------------------------------------------+
```

- **Application Platform Interface (API)** — the conceptual boundary between platform and
  application (NOT REST/SOAP — a defined interface boundary).
- **Primary Phase D use: a COMPLETENESS CHECKLIST** — compare your Technology Architecture against
  the TRM taxonomy to find omitted components. It is **not** a vendor selection guide.

---

## 3. Integrated Information Infrastructure Reference Model (III-RM)

Addresses **Boundaryless Information Flow** — seamless information sharing across organizational,
geographic, and technology boundaries. Three layers:

```
+-------------------------------------------+
|          BUSINESS APPLICATIONS            |  generate & consume information
+-------------------------------------------+
|   SHARED INFORMATION INFRASTRUCTURE       |  middleware, integration, messaging,
|          (middleware)                     |  data exchange
+-------------------------------------------+
|          PLATFORM INFRASTRUCTURE          |  technical foundation (~ TRM's platform)
+-------------------------------------------+
```

Primary use: **Phase C** information integration architecture.

---

## 4. How They Relate

```
     III-RM  (information integration layer)
        |  sits ON TOP of
     TRM     (technology platform)
```

- TRM = the platform; III-RM = the integration layer running on that platform.
- III-RM's *Platform Infrastructure* ≈ TRM's *Application Platform*.
- Both are Foundation Architecture → customized into Common Systems → Industry-Specific →
  Organisation-Specific.

---

## 5. Boundaryless Information Flow

The III-RM's mission: information flows freely across boundaries — **not** "everything accessible to
everyone" (access control, security, privacy still apply). The Shared Information Infrastructure
layer decouples information producers from consumers.

---

## 6. Real-World Examples

- **Banking:** Phase D architect checks the platform design against the TRM → discovers missing
  network-management and monitoring services.
- **Insurance:** III-RM guides an integration bus so claims, policy, and CRM systems share data
  (Boundaryless Information Flow) rather than point-to-point custom code.
- **Government:** TRM customized into an Organisation-Specific technology reference for a department.

---

## 7. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| III-RM is an alternative to TRM | Complementary — **III-RM sits on top of TRM** |
| TRM = vendor selection guide | TRM = **completeness checklist** |
| Boundaryless Info Flow = TRM | It's the **III-RM** |
| TRM/III-RM are Organisation-Specific | Both are **Foundation Architecture** |
| III-RM middle layer = Application Software | It's the **Shared Information Infrastructure** |

---

## 8. Frequently Confused Concepts

1. **TRM vs III-RM** — technology platform vs information integration.
2. **TRM Application Platform vs III-RM Platform Infrastructure** — same underlying foundation,
   different framing.
3. **Foundation vs Common Systems Architecture** — most generic vs cross-industry level.
4. **TRM API vs REST/SOAP** — a conceptual interface boundary vs a protocol.
5. **Completeness checklist vs selection guide** — what categories to address vs which products to
   buy.

---

## 9. Foundation Exam Questions

**Q1.** Primary Phase D use of the TRM: **a completeness checklist** ✓

**Q2.** The III-RM addresses **Boundaryless Information Flow** ✓

**Q3.** Relationship: **complementary — III-RM sits on top of the TRM** ✓

**Q4.** Both sit at the **Foundation Architecture** level ✓

**Q5.** The III-RM's middle layer is **Shared Information Infrastructure** ✓

**Q6.** Boundaryless Information Flow is **the vision that information flows freely across boundaries,
addressed by the III-RM** ✓

**Q7.** The TRM's API is **the interface boundary between Application Platform and Application
Software** ✓

**Q8.** In Phase D the TRM is used **as a completeness checklist against its taxonomy** ✓

**Q9.** Both are Foundation Architecture because **they are the most generic, universally applicable
patterns** ✓

**Q10.** For designing the information integration layer, consult the **III-RM** ✓

---

## 10. Practitioner Scenario

**Scenario:** A Phase D Technology Architecture looks complete for compute and storage but the
programme keeps hitting integration failures where systems can't share data. Which model addresses
each concern?

- A) Use the TRM for both
- B) **Use the TRM as a completeness checklist for the platform (compute/storage/network/security),
  and the III-RM for the information integration layer enabling Boundaryless Information Flow** ✓
- C) Replace the TRM with the III-RM
- D) Neither applies at Phase D

**Why B:** Platform completeness is a TRM concern; cross-system information sharing is the III-RM's
purpose, and the III-RM runs on top of the TRM.

---

## 11. Interview Questions

1. **What is the TRM and its Phase D use?** — Foundation technology-platform taxonomy used as a
   completeness checklist.
2. **What challenge does the III-RM address?** — Boundaryless Information Flow via shared information
   infrastructure.
3. **How do TRM and III-RM relate?** — Complementary; III-RM sits on top of the TRM.
4. **What is Boundaryless Information Flow?** — Information flows freely across boundaries (with
   security still applying).
5. **Why Foundation Architecture?** — Most generic, universally applicable starting points.

---

## 12. Five-Minute Revision Sheet

```
+======================================================================+
|            REFERENCE MODELS (TRM & III-RM) — REVISION SHEET       |
+======================================================================+
| BOTH = Foundation Architecture (most generic; any enterprise)       |
+----------------------------------------------------------------------+
| TRM (Technical Reference Model):                                    |
|   Purpose: technology platform taxonomy                            |
|   Phase D use: COMPLETENESS CHECKLIST                              |
|   Layers: Application Platform / Application Software / Business Apps|
+----------------------------------------------------------------------+
| III-RM (Integrated Info Infrastructure RM):                        |
|   Purpose: BOUNDARYLESS INFORMATION FLOW                           |
|   Phase C use: information integration architecture                |
|   Layers: Business Apps / Shared Info Infrastructure / Platform Infra|
+----------------------------------------------------------------------+
| KEY: III-RM sits ON TOP of the TRM (complementary)                 |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x III-RM is NOT an alternative to TRM (complementary)          |
|   x TRM = completeness checklist, NOT vendor selection           |
|   x Boundaryless Info Flow = III-RM, not TRM                      |
|   x Both are Foundation, not Organisation-Specific               |
+======================================================================+
```
