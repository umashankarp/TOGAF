# 04 — Enterprise Continuum

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `04_Enterprise_Continuum.md` + `Session_13_Enterprise_Continuum.md`

---

## 1. Definition

The **Enterprise Continuum** is a **classification scheme** that organizes architecture and
solution assets along a spectrum — from very generic, universally applicable assets, to highly
specific assets tailored for a single organization.

In plain English, it is the **filing and retrieval system** for all architecture assets an
organization accumulates. Like a **library classification system** (foundational textbooks →
specialist journals), it organizes assets from generic foundations to organization-specific
solutions and enables the core principle: **"reuse before reinvent."**

---

## 2. Why It Exists

Without the Enterprise Continuum, architects start every architecture from scratch, duplicate
existing industry patterns, and cannot communicate how specific an asset is. With it, architects
know where to look first, systematically specialize generic assets, and catalogue assets for
retrieval.

---

## 3. Two Sides, One Spectrum

The Enterprise Continuum has two parallel, mirrored continua:

```
+================================================================+
||                    ENTERPRISE CONTINUUM                       ||
||  GENERIC <-------------------------------------> SPECIFIC     ||
||                                                               ||
||  ARCHITECTURE CONTINUUM      |     SOLUTIONS CONTINUUM        ||
||  (abstract - WHAT is needed) |     (concrete - WHAT exists)   ||
||                              |                                ||
||  Foundation   Common  Industry Org | Foundation ... Org       ||
||  (TRM,III-RM) Systems              |                          ||
||                              |                                ||
||  Architecture Building Blocks|  Solution Building Blocks      ||
||  (ABBs)                      |  (SBBs)                        ||
+================================================================+
```

- **Left → Right** = increasing specificity to one organization.
- **Right → Left** = increasing reuse potential across organizations.
- The **Architecture Continuum** holds abstract patterns (ABBs); the **Solutions Continuum**
  holds concrete implementations (SBBs).

---

## 4. The Four Levels (Both Sides)

| Level | Architecture Continuum (patterns) | Solutions Continuum (products) |
|-------|-----------------------------------|--------------------------------|
| **1. Foundation** | Universal — TOGAF **TRM**, **III-RM** | OS, networking, TCP/IP |
| **2. Common Systems** | Cross-industry — ISO 27001, OSI, SOA patterns | Databases, web servers, Kafka, cloud platforms |
| **3. Industry** | Sector-specific — **BIAN** (banking), **ACORD** (insurance), **HL7 FHIR** (health), **TM Forum ODA** (telecom), **GS1** (retail) | Temenos, Epic, SAP Retail, Amdocs |
| **4. Organization-Specific** | Tailored to one enterprise | The actual deployed, configured systems |

**Direction rule:** always check Foundation → Common → Industry → Organization, reusing at each
level before going more specific.

---

## 5. How the Two Sides Work Together

```
ARCHITECTURE CONTINUUM (what's needed)   SOLUTIONS CONTINUUM (what exists)
"API Management needed"          --->    "Kong Gateway configured for our security std"
"Authentication Service"         --->    "Azure AD B2C, customized login flow"
"Data Warehouse"                 --->    "Snowflake on AWS eu-west-1 w/ our data model"
```

Architects move **left → right** (ABB → SBB) as a project progresses through the ADM.

---

## 6. TOGAF Reference Models (Foundation Level)

### Technical Reference Model (TRM)
A generic model of the applications and technology any enterprise needs — an **Application
Platform** (what systems do) plus an **External Environment** (what they connect to).

```
+------------------------------------------+
|           APPLICATION PLATFORM           |
|  Data Mgmt | Transaction | Comms | UI |  |
|  Security | Data Interchange             |
+------------------------------------------+
|            EXTERNAL ENVIRONMENT          |
|  Communications Infrastructure           |
+------------------------------------------+
```

### Integrated Information Infrastructure Reference Model (III-RM)
A reference model for the information infrastructure supporting **collaborative, boundaryless
information flow** — focused on integration and interoperability.

---

## 7. Relationship to the ADM and Repository

- **Preliminary:** classify where the organization's assets currently sit.
- **A:** draw on Foundation/Common patterns for the Vision.
- **B/C/D:** use Industry architectures as references; produce organization-specific architectures.
- **E:** identify solutions from the Solutions Continuum; transition ABBs → SBBs.
- **G:** ensure implemented SBBs conform to agreed ABBs.

> **Continuum vs Repository:** The Enterprise Continuum is the **classification model** (HOW to
> organize — like Dewey Decimal). The **Architecture Repository** is the **storage** (WHERE assets
> actually live — the library shelves).

---

## 8. Real-World Examples

- **Banking:** TRM (Foundation) → ISO 27001 (Common) → **BIAN** (Industry) → bank's tailored core
  banking (Org) → mapped to vendor products in the Solutions Continuum.
- **Healthcare:** infra patterns → **HL7 FHIR** → NHS Reference Architecture → Trust-specific
  config → Epic EHR + NHS Spine integration.
- **Retail:** e-commerce patterns → MDM patterns → **GS1** standards → store-format adaptations →
  SAP S/4HANA Retail + Commerce Cloud.
- **Government:** GDS Service Standard → integration patterns → GEA data standards → HMRC/DWP
  specifics → GOV.UK Pay / Notify.

---

## 9. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Jumping to org-specific, skipping industry patterns | Check BIAN/ACORD/HL7 etc. first |
| Confusing Architecture vs Solutions Continuum | Architecture = abstract ABBs; Solutions = concrete SBBs |
| Treating the Continuum as just a repository | It is a classification model; the Repository is the store |
| Not updating the Solutions Continuum | Phases G/H should add new SBBs |
| Ignoring Foundation Architectures | Start from TRM/III-RM |

---

## 10. Foundation Exam Questions

**Q1.** The Enterprise Continuum is BEST described as:
- A) A database of architecture documents
- B) A method for developing architectures
- C) **A classification model for organizing architecture and solution assets from generic to organization-specific** ✓
- D) A catalog of technology standards

**Q2.** The MOST specific end of the Enterprise Continuum is:
- A) Foundation  B) Common Systems  C) Industry  D) **Organization-Specific** ✓

**Q3.** The Architecture Continuum and Solutions Continuum are:
- A) Unrelated  B) **Two mirrored sides of the Enterprise Continuum** ✓  C) Names for the Repository  D) ADM phases

**Q4.** BIAN would be classified at which level?
- A) Foundation  B) Common Systems  C) **Industry** ✓  D) Organization-Specific

**Q5.** Where are the TRM and III-RM found?
- A) Architecture Repository  B) Phase A outputs  C) **Foundation level of the Architecture Continuum** ✓  D) Solution Building Blocks

**Q6.** Where do ABBs sit?
- A) Solutions Continuum  B) **Architecture Continuum** ✓  C) Foundation only  D) Org-specific only

---

## 11. Practitioner Scenario

**Scenario:** An architect at a general insurer (motor, home, life) is starting Phase B and wants
to leverage industry knowledge to avoid reinventing established patterns. Which part of the
Enterprise Continuum should they consult FIRST?

- A) Organization-Specific Architectures
- B) **Industry Architectures — specifically ACORD standards** ✓
- C) Foundation Architectures (TRM)
- D) The Solutions Continuum for vendor products

**Why B:** "Reuse before reinvent" — ACORD is the insurance industry's standard architecture/data
framework (Industry level). Starting at Org-specific misses decades of industry patterns; TRM is
too generic; selecting products (Solutions Continuum) is premature in Phase B.

---

## 12. Interview Questions

1. **What is the Enterprise Continuum and why useful?** — Classification from generic → specific;
   promotes reuse and a shared mental model.
2. **Continuum vs Repository?** — Classification scheme vs actual storage.
3. **Example of moving Architecture → Solutions Continuum?** — ABB "Authentication Service" → SBB
   "Okta configured for zero-trust."
4. **What is the TRM?** — Foundation-level reference model of generic technology capabilities.
5. **Name industry architectures and their level.** — BIAN, ACORD, HL7 FHIR, TM Forum ODA, GS1 —
   all Industry Architecture level.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|              ENTERPRISE CONTINUUM — REVISION SHEET                   |
+======================================================================+
| TWO SIDES:                                                          |
|   Architecture Continuum = abstract patterns (ABBs)                 |
|   Solutions Continuum   = concrete implementations (SBBs)           |
+----------------------------------------------------------------------+
| FOUR LEVELS (each side):                                            |
|   1 Foundation     - universal (TRM, III-RM)                        |
|   2 Common Systems - cross-industry (ISO, OSI, SOA)                 |
|   3 Industry       - sector (BIAN, ACORD, HL7, TM Forum, GS1)       |
|   4 Organization   - your enterprise only                           |
+----------------------------------------------------------------------+
| DIRECTION: Generic -> Specific (reuse before reinvent)              |
| Continuum = HOW to organize · Repository = WHERE it's stored        |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Foundation is NOT org-specific (it's most generic)             |
|   x ABBs in Architecture Continuum; SBBs in Solutions Continuum    |
|   x Enterprise Continuum != Architecture Repository                 |
+======================================================================+
```
