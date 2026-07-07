# 06 — Preliminary Phase

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `06_Preliminary_Phase.md` + `Session_03_Preliminary_Phase.md`

---

## 1. Definition

The **Preliminary Phase** is the setup phase that happens **before** the ADM cycle begins. It
establishes the **architecture capability** — the people, processes, principles, governance, and
tools needed to actually do architecture work.

It answers: *"Before we start doing architecture, are WE as an organization ready to do
architecture?"*

**Analogy:** A chef sets up the kitchen — sharpens knives, stocks ingredients, establishes hygiene
rules, assigns roles — *before* cooking. The Preliminary Phase sets up the "EA kitchen" first.

> The Preliminary Phase is **required in every ADM cycle** (existing structures are confirmed and
> updated) — it is not optional, and it is **not** Phase A.

---

## 2. Objectives

1. **Define the enterprise scope** — which units, functions, geographies, time horizons.
2. **Confirm governance and support** — sponsor, Architecture Board membership.
3. **Define Architecture Principles** — the rules guiding all architecture decisions.
4. **Select and tailor TOGAF** — which parts apply; how to integrate other frameworks.
5. **Implement architecture tools & Repository** — make the Repository operational.
6. **Define the architecture capability** — team structure, roles, skills, processes; assess maturity.

---

## 3. Inputs and Outputs

| Inputs | Outputs (Deliverables) |
|--------|------------------------|
| TOGAF Library / Standard | **Architecture Principles** |
| Existing organizational models | **Tailored Architecture Framework (ADM)** |
| Existing frameworks (ITIL, Risk, Agile) | **Architecture Governance Framework** |
| Existing governance structures | **Architecture Capability** (team, roles, tools) |
| Business strategy and drivers | **Operational Architecture Repository** (initial Metamodel + SIB) |
| Business principles | **Organizational Model for Enterprise Architecture** + **Architecture Board** |

---

## 4. Architecture Capability — PPTCG

A mature architecture capability needs all five dimensions:

```
People · Process · Tools · Content · Governance   (PPTCG)
```

Missing any one creates weakness — great people without process → inconsistency; great process
without governance → unenforced architecture. Capability is **assessed** in the Preliminary Phase;
**"capability before ambition"** — scope the first cycle to match the actual maturity level.

---

## 5. Architecture Principles

Architecture Principles are the most important Preliminary output — **fundamental, enduring rules**
that govern all architecture decisions across cycles.

### Anatomy of a Principle

The canonical TOGAF template has **four components** (some formulations add a fifth, **Metrics**,
for measuring compliance):

| Component | Purpose |
|-----------|---------|
| **Name** | Short, memorable statement ("Reuse Before Buy Before Build") |
| **Statement** | What the principle says (the rule) |
| **Rationale** | Why it exists (the business benefit) |
| **Implications** | What it means in practice — *the most important, most under-specified part* |
| *(Metrics — optional)* | How compliance is measured |

**Mnemonic:** *"Neil Says Really Important"* → **N**ame, **S**tatement, **R**ationale,
**I**mplications.

### Example Principles by Domain

- **Business:** Primacy of Principles · Common Use Applications · Business Continuity
- **Data:** Data is an Asset · Data is Accessible · Data Trustee (each entity has an owner)
- **Application:** Technology Independence · Ease of Use
- **Technology:** Requirements-Based Change · Responsive Change Management · Adherence to Standards

---

## 6. Governance Structure Established

```
+----------------------------------------------+
|          ARCHITECTURE BOARD                  |
|  Reviews and approves architectures          |
|  Members: CTO/CDO, Business Leads, Chief     |
|  Architect (chair), Security Architect       |
+----------------------------------------------+
                    |
        Architecture Review Committee (domain reviews)
                    |
        Enterprise Architects (produce/maintain architectures)
```

The **Architecture Board** must be established here (not Phase A) so it can govern from the start —
including approving the Principles and tailored ADM. Membership must include **both architecture
and business stakeholders**.

---

## 7. Tailoring TOGAF — "How, Not What"

Tailoring adapts **how** the ADM is applied, not **what** it fundamentally is.

| Permitted (Tailoring) | NOT Permitted (Non-compliance) |
|-----------------------|--------------------------------|
| Adjust detail per phase | Removing phases entirely |
| Combine phases (e.g., Data+App as one Phase C) | Removing governance |
| Integrate with Agile/ITIL/PRINCE2 | Skipping Requirements Management |
| Adjust governance checkpoints | Abandoning the iterative approach |
| Adapt deliverable templates | — |

---

## 8. Real-World Examples

- **Banking:** Scope = UK operations first; Board = CTO + 4 domain leads + Chief Architect (chair)
  + CISO; principles = Cloud First, API First, Zero Trust; integrated with SAFe PI Planning.
- **Healthcare (NHS Trust):** principles = Patient First, Clinician-led, Open Standards (HL7 FHIR);
  Board includes CNIO + Caldicott Guardian; DPIA integrated into Phase C.
- **Insurance:** principles = Reuse Before Buy Before Build, Regulatory Compliance Non-Negotiable,
  Vendor Independence; lightweight 3-member Board, monthly cadence.
- **Government:** principles aligned to GDS; Board includes Cabinet Office rep; aligned to GovS 004.

---

## 9. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Skipping Preliminary, going straight to Phase A | Always do Preliminary first |
| Wrong Architecture Board membership | Include business leaders, not just IT |
| Vague principles | Include Rationale and Implications |
| Over-engineering EA for a small org | Start small; grow with demand |
| No defined scope | Explicitly bound the EA scope |
| Ignoring existing frameworks | Integrate TOGAF with ITIL, Agile, etc. |

---

## 10. Frequently Confused Concepts

1. **Preliminary vs Phase A** — establish capability vs begin architecture development.
2. **Principles (Preliminary) vs Vision (Phase A)** — enduring rules vs cycle-specific target.
3. **Capability vs Maturity** — what you have (PPTCG) vs how well-developed it is (ACMM level).
4. **Architecture Governance vs Corporate Governance** — governs architecture work vs directs the
   whole corporation (must be consistent but distinct).
5. **Tailoring vs Iteration** — adapting the method (Preliminary) vs repeating phases as
   understanding develops.

---

## 11. Foundation Exam Questions

**Q1.** The PRIMARY purpose of the Preliminary Phase is to:
- A) Create the Architecture Vision  B) Perform gap analysis
- C) **Prepare the organization to perform enterprise architecture** ✓  D) Define the target architecture

**Q2.** Which is NOT an output of the Preliminary Phase?
- A) Architecture Principles  B) Tailored Framework  C) **Architecture Definition Document** ✓  D) Governance Framework

**Q3.** Architecture Principles MUST include:
- A) Cost estimates and timelines
- B) **Name, Statement, Rationale, and Implications** ✓
- C) Stakeholder signatures
- D) Technology product names

**Q4.** Tailoring TOGAF means:
- A) Replacing TOGAF with another framework
- B) Selecting only technology phases
- C) **Adapting TOGAF to the organization's context and needs** ✓
- D) Removing governance requirements

**Q5.** When are Architecture Principles defined?
- A) Phase A  B) Phase B  C) **Preliminary Phase** ✓  D) Phase G

**Q6.** The five dimensions of Architecture Capability (PPTCG) are:
- A) Planning, Process, Technology, Compliance, Governance
- B) **People, Process, Tools, Content, Governance** ✓
- C) Principles, Policies, Tools, Constraints, Governance
- D) People, Programme, Tools, Communication, Governance

---

## 12. Practitioner Scenario

**Scenario:** A new Chief Architect at a manufacturer with 14 independent business units is told by
the CTO to "just start designing the target architecture" for a unified platform. What should they
do FIRST?

- A) Begin Phase A immediately across all 14 units
- B) **Complete the Preliminary Phase — define scope, establish governance, agree principles first** ✓
- C) Conduct a gap analysis of all 14 units
- D) Hire 14 architects to work independently

**Why B:** Without agreed scope, an authoritative Architecture Board, principles, and a tailored
framework, any Phase A work would be contested, unaligned, and ungovernable. The correct sequence
is always Preliminary → Phase A. Option D produces 14 uncoordinated architectures.

---

## 13. Interview Questions

1. **What happens in the Preliminary Phase and why does it matter?** — Sets up EA capability
   (scope, principles, governance, team) so architecture work has authority, rules, and direction.
2. **What must a good principle include?** — Name, Statement, Rationale, Implications (± Metrics).
3. **How do you tailor TOGAF?** — Decide phases, deliverables, framework integration, tools —
   without removing governance/iteration.
4. **Who sits on an Architecture Board?** — Business + IT leadership, Chief Architect (chair),
   domain and security architects — with authority to make binding decisions.
5. **How does Preliminary relate to Phase A?** — Preliminary sets up capability; Phase A uses it.

---

## 14. Five-Minute Revision Sheet

```
+======================================================================+
|                  PRELIMINARY PHASE — REVISION SHEET                 |
+======================================================================+
| PURPOSE: Establish EA capability BEFORE Phase A                     |
|   "Are we ready to do architecture?" must be YES first             |
+----------------------------------------------------------------------+
| KEY OUTPUTS: Tailored ADM · Principles · Governance Framework       |
|   · Operational Repository · Architecture Board · Org Model for EA   |
+----------------------------------------------------------------------+
| CAPABILITY = PPTCG (People, Process, Tools, Content, Governance)    |
| PRINCIPLE = Name + Statement + Rationale + Implications (+Metrics)  |
| TAILORING = adapt HOW, preserve WHAT (governance + iteration)       |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Principles defined in PRELIMINARY, not Phase A                  |
|   x Architecture Board established in PRELIMINARY, not Phase A      |
|   x Repository operational in PRELIMINARY, not Phase E              |
|   x Preliminary is NOT optional (required every cycle)             |
|   x Tailoring != removing phases                                   |
+======================================================================+
```
