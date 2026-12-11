# 29 — Capability-Based Planning

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — ADM Techniques*
> https://pubs.opengroup.org/togaf-standard/adm-techniques/
> *TOGAF® is a registered trademark of The Open Group.*

---

## 1. Definition

> **Official TOGAF definition:** "Capability-based planning focuses on the planning, engineering, and delivery of strategic business capabilities to the enterprise. It is business-driven and business-led, and combines the requisite efforts of all lines of business to achieve the desired capability."
> — The Open Group, TOGAF Standard, ADM Techniques

A **capability** is *an ability that an organization, person, or system possesses*. Capability-based planning plans change in terms of **what the business will be able to do**, rather than in terms of the systems, projects, or technologies used to do it.

**The problem it solves:** traditional planning organises change around *technology deliverables* (a new platform, a data migration, an upgrade). Business sponsors cannot tell from such a plan what they will be able to do that they cannot do today, and cross-cutting change gets fragmented across silos. Capability-based planning re-expresses the same programme as a sequence of **business abilities delivered in increments**, each with measurable value — which is exactly what a Transition Architecture is designed to carry.

---

## 2. Why It Is Business-Led (and why the exam stresses this)

| Traditional (project/technology-led) | Capability-based (business-led) |
|--------------------------------------|----------------------------------|
| "Deliver the new CRM platform in Q3" | "Be able to resolve a customer complaint in one contact by Q3" |
| Success = system delivered | Success = ability demonstrated and measured |
| Organised by IT silo | Organised horizontally across all lines of business |
| Benefits claimed at the end | Value delivered at each increment |
| Architecture follows procurement | Architecture defines the increments, procurement follows |

The Standard is explicit that capability-based planning is **business-driven and business-led**. Any exam option that has *IT* defining the capability increments, or that measures success by system delivery, is not the intended answer.

---

## 3. Core Concepts

| Concept | Meaning | Exam note |
|---------|---------|-----------|
| **Capability** | An ability an organization, person, or system possesses | Expressed as a **noun phrase** — "Claims Adjudication", not "adjudicate claims" |
| **Capability Increment** | A discrete, deliverable step of a capability, delivering measurable value on its own | Each increment is realised by a **Transition Architecture** |
| **Capability Dimensions** | The aspects that must all be raised for a capability to actually improve — commonly people, process, material/technology, information, and organization | A capability is **not** delivered by technology alone; this is the most-tested nuance |
| **Capability Architecture** | The detailed architecture that delivers one capability increment | One of the three Architecture Landscape levels (Strategic / Segment / **Capability**) |
| **Capability Increment Radar** | Visualisation showing increments and their progression over time | A communication artifact, not a governance instrument |
| **Enterprise Capability Management** | The management discipline that sits above portfolio management and directs capability investment | Architecture *informs* it; it is not owned by architecture |

---

## 4. The Horizontal and Vertical View

Capability-based planning works in two directions at once. Understanding this diagram answers most questions on the topic.

```
+======================================================================+
| CAPABILITY-BASED PLANNING - TWO AXES                                 |
+======================================================================+
|                                                                      |
|  HORIZONTAL: a capability cuts ACROSS lines of business              |
|                                                                      |
|   Capability: "Single View of Customer"                              |
|      +-- Retail Bank      (contributes + consumes)                   |
|      +-- Business Bank    (contributes + consumes)                   |
|      +-- Wealth           (consumes)                                 |
|      +-- Operations       (contributes)                              |
|   -> no single silo can deliver it; planning must be enterprise-wide |
|                                                                      |
|  VERTICAL: a capability is delivered in INCREMENTS over time         |
|                                                                      |
|   BASELINE ---> Increment 1 ---> Increment 2 ---> TARGET             |
|   capability    "unified        "real-time       "predictive         |
|   level 1        customer ID"    360 view"        next-best-action"  |
|                     |                |                 |             |
|                Transition       Transition        Transition         |
|                Architecture 1   Architecture 2    Architecture 3     |
|                     |                |                 |             |
|                each = operable, valuable, measurable                 |
+======================================================================+
```

**The rule that generates exam answers:** every capability increment must be **independently valuable and operable**. A slice that leaves the enterprise unable to work, or that delivers only infrastructure with no business ability, is not a valid increment.

---

## 5. Capability Dimensions — Why Technology Alone Fails

A capability rises only when **all** its dimensions rise together. This is the single most common real-world (and Practitioner-exam) failure.

| Dimension | Question it answers | Failure if ignored |
|-----------|--------------------|--------------------|
| **People** | Do we have the skills and numbers? | New system, nobody trained — capability unchanged |
| **Process** | Is the way of working defined and adopted? | Old process forced onto a new tool |
| **Technology / Material** | Do we have the tools and infrastructure? | Manual workaround persists |
| **Information** | Do we have the data, at the right quality? | The 360 view shows contradictory records |
| **Organization** | Are roles, accountabilities, and structures aligned? | No owner, so nothing is decided |

> **Practitioner signal:** when a scenario says "the platform went live but the business outcome did not improve", the answer almost always involves a **non-technology capability dimension** — usually process, skills, or data quality.

---

## 6. Where Capability-Based Planning Sits in the ADM

| Phase | Role of capability-based planning |
|-------|-----------------------------------|
| **Preliminary** | The organization's own **architecture capability** is assessed and planned using the same technique (applied reflexively) |
| **Phase A** | The **Capability Assessment** establishes baseline and target capability, and business capability targets frame the Architecture Vision |
| **Phase B** | The **Business Capability Map** and heat map are produced; capability gaps are identified — the natural home of the technique |
| **Phase C / D** | Data, application, and technology architectures are justified by the capabilities they enable |
| **Phase E** | **Work packages are grouped into capability increments**, each realised by a Transition Architecture — the pivotal phase for this technique |
| **Phase F** | Increments are sequenced and funded according to business value and dependency |
| **Phase G** | Delivery is governed against the capability the increment promised, not merely against technical conformance |
| **Phase H** | Value realisation is monitored — did the capability actually improve? |

---

## 7. Capability Heat Map — The Investment Artifact

A **capability heat map** shades a capability map by a chosen measure so that executives can see where to invest.

```diagram
{
  "type": "columns",
  "title": "Business capability heat map",
  "heading": "Shaded by: gap to target",
  "columns": [
    {
      "title": "Customer Management",
      "chips": [
        {
          "label": "Onboarding",
          "note": "HIGH",
          "tone": "fail"
        },
        {
          "label": "Servicing",
          "note": "MEDIUM",
          "tone": "flag"
        },
        {
          "label": "Complaints",
          "note": "HIGH",
          "tone": "fail"
        },
        {
          "label": "Retention",
          "note": "LOW",
          "tone": "pass"
        }
      ]
    },
    {
      "title": "Product Management",
      "chips": [
        {
          "label": "Design",
          "note": "LOW",
          "tone": "pass"
        },
        {
          "label": "Pricing",
          "note": "HIGH",
          "tone": "fail"
        },
        {
          "label": "Launch",
          "note": "MEDIUM",
          "tone": "flag"
        },
        {
          "label": "Withdrawal",
          "note": "LOW",
          "tone": "pass"
        }
      ]
    }
  ],
  "notes": [
    "Shade by ONE measure, and say which: gap to target | business value | risk | cost | maturity | strategic importance."
  ]
}
```

> **Exam trap:** a heat map must state **what it is shaded by**. An unlabelled heat map is a common distractor — it looks informative but supports no decision.

---

## 8. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Capability-Based Planning |
|--------|-------------------------------------------|
| **ADM** | Runs through Phases A, B, E, F and H; capability increments are the unit of planning |
| **Architecture Content Framework** | Expressed through capability catalogs, capability/organization matrices, and heat map diagrams |
| **Content Metamodel** | Capability is a core business-layer entity, related to value streams, business services, and organization units |
| **Enterprise Continuum** | Industry capability models (BIAN, ACORD, TM Forum, APQC) provide ready-made taxonomies — reuse before building your own |
| **Architecture Repository** | The **Capability Architecture** level of the Architecture Landscape holds the architecture for each increment |
| **Architecture Governance** | Governance gates funding increment by increment — each must deliver before the next is released |
| **Architecture Maturity** | The same technique is applied to the EA function's own capability, using ACMM |

---

## 9. Real-World Examples

| Sector | Capability | Increment 1 | Increment 2 | Increment 3 |
|--------|-----------|-------------|-------------|-------------|
| **Retail bank** | Single View of Customer | Unified customer identifier across channels | Consolidated real-time 360 view | Predictive next-best-action |
| **NHS trust** | Integrated Care Record | Single patient identifier reconciliation | Cross-organization record sharing (read) | Shared care planning (read/write) |
| **Insurer** | Straight-Through Claims | Digital first notification of loss | Automated adjudication for simple claims | Fraud-scored automated settlement |
| **Government (tax)** | Real-Time Compliance | Consolidated taxpayer view | Automated risk scoring | Pre-emptive intervention at filing |
| **Retailer** | Unified Inventory | Single stock ledger | Real-time availability to all channels | Predictive allocation and replenishment |

Each increment above is **independently useful** — that is what makes it a legitimate capability increment rather than an arbitrary project phase.

---

## 10. Common Mistakes

| # | Mistake | Why it is wrong |
|---|---------|-----------------|
| 1 | Treating a capability as a process | Capability = **what** (stable); process = **how** (changeable) |
| 2 | Letting IT define the capability increments | The technique is **business-driven and business-led** |
| 3 | Increments that deliver only infrastructure | Every increment must deliver **business** value |
| 4 | Ignoring non-technology dimensions | People, process, information, and organization must move too |
| 5 | Capability map with no target levels | Without a target there is no gap and no plan |
| 6 | Heat map with no stated measure | An unlabelled heat map supports no decision |
| 7 | One giant increment | Defeats the purpose — no early value, no learning |
| 8 | Confusing Capability Architecture with Business Capability | One is an architecture level, the other is a business ability |
| 9 | Confusing this with the Phase A Capability Assessment | Assessment = readiness snapshot; planning = the increment sequence |
| 10 | Sequencing by technical convenience | Sequence by **business value, risk, and dependency** |

---

## 11. Foundation Exam Questions

**Q1.** Capability-based planning is BEST described as:
- A) A technique for selecting technology products
- B) **A business-driven, business-led technique focused on the planning, engineering, and delivery of strategic business capabilities** ✓
- C) A method for assessing architecture maturity
- D) A governance process for approving projects

**Q2.** A capability increment is normally realised by:
- A) A work package
- B) **A Transition Architecture** ✓
- C) An Architecture Contract
- D) A dispensation

**Q3.** In which ADM phase are work packages grouped into capability increments?
- A) Phase B
- B) Phase D
- C) **Phase E** ✓
- D) Phase G

**Q4.** Which statement about capability-based planning is TRUE?
- A) It is led by the IT function
- B) It applies only to technology change
- C) **It is business-driven and business-led, and combines the efforts of all lines of business** ✓
- D) It replaces the need for Transition Architectures

**Q5.** A capability is BEST expressed as:
- A) A verb phrase describing an activity
- B) **A noun phrase describing an ability the organization possesses** ✓
- C) The name of a supporting application
- D) A project milestone

**Q6.** A heat map applied to a business capability map is used to:
- A) Show the sequence of ADM phases
- B) **Shade capabilities by a stated measure (such as gap, value, or risk) to direct investment** ✓
- C) Record compliance assessments
- D) Replace the Architecture Roadmap

---

## 12. Practitioner Scenarios

### Scenario 1 — The increment that delivered nothing

**Background:** A retailer completed the first increment of its "Unified Inventory" capability: a single stock ledger was deployed on time and on budget. Six months later, store managers still override availability figures manually and the promised reduction in lost sales has not materialised.

**Question:** What should the architect do?

- A) Accelerate increment 2 to deliver the real-time availability service sooner
- B) **Assess the capability across all of its dimensions — process, people, information quality, and organization — to identify which non-technology dimension blocked realisation, and address it before funding increment 2** ✓ (5 points)
- C) Raise a dispensation to allow the manual overrides to continue
- D) Declare the increment successful, since the ledger was delivered as specified (0 points)

**Reasoning the assessor expects:** the technology dimension moved but the capability did not, which is the definitive symptom of unaddressed capability dimensions — most likely process adoption and data quality (managers override because they do not trust the figures). Option D confuses **system delivery** with **capability delivery** — the exact error capability-based planning exists to prevent. Option A compounds the failure by adding technology to a non-technology problem. Option C normalises the workaround. This is also a Phase H value-realisation trigger.

### Scenario 2 — Competing divisional demands

**Background:** A bank's three divisions each want to fund their own customer data programme. The enterprise architect has mapped all three onto a single "Single View of Customer" capability that cuts across all divisions. Budget exists for roughly one third of the total ask this year.

**Question:** What is the MOST appropriate approach?

- A) Fund the division with the strongest business case and let the others follow later
- B) Split the budget equally across the three divisions to maintain relationships
- C) **Define a shared first capability increment (unified customer identifier) that all three divisions require and that delivers measurable value on its own, sequence remaining increments by business value and dependency, and take it through governance as an enterprise investment** ✓ (5 points)
- D) Defer all work until full funding is available (0 points)

**Reasoning the assessor expects:** the capability is **horizontal** — it cuts across lines of business, so funding it per-division rebuilds the silos the technique exists to dissolve. The correct move identifies the common foundational increment that every division needs, delivers it once, and sequences the rest on value and dependency. Option A is second-best at most: it delivers real value but creates divisional divergence that later increments must undo. Option B spreads the money too thin to complete any increment. Option D forfeits all value.

---

## 13. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Capability vs Process | Capability = **WHAT** (stable, noun); Process = **HOW** (changeable, verb) |
| Capability vs Capability Architecture | Capability = business ability; **Capability Architecture** = an Architecture Landscape level |
| Capability Assessment vs Capability-Based Planning | Assessment = **Phase A readiness snapshot**; planning = the **increment sequence** |
| Capability increment vs work package | Increment = **business ability delivered**; work package = **unit of work** that helps deliver it |
| Increment vs Transition Architecture | The increment is the **value**; the Transition Architecture is the **architecture that carries it** |
| Who leads | **Business-driven and business-led** — never IT-led |
| Technology-only increments | A capability needs **all dimensions** to move |
| Sequencing basis | **Value, risk, dependency** — not technical convenience |

---

## 14. 30-Second Memory Aid

**Definition anchor — "business-driven and business-led."** If an option has IT leading, it is wrong.

**Dimensions — "PPTIO": People · Process · Technology · Information · Organization.**
> Move only the T and the capability does not move.

**Increment test — "Could the business use this on its own, and would anyone notice?"** If no, it is not an increment.

```
+======================================================================+
| CAPABILITY-BASED PLANNING - ONE BOX                                  |
+======================================================================+
| WHAT : planning change as BUSINESS ABILITIES, not technology         |
| WHO  : business-driven and BUSINESS-LED, across all lines of business|
| UNIT : the CAPABILITY INCREMENT                                      |
|         -> each realised by a TRANSITION ARCHITECTURE                |
|         -> each independently operable, valuable, measurable         |
+======================================================================+
| AXES: HORIZONTAL = cuts across lines of business                     |
|       VERTICAL   = delivered in increments over time                 |
| DIMENSIONS: People - Process - Technology - Information - Organization|
+======================================================================+
| ADM: A  = Capability Assessment (baseline/target)                    |
|      B  = Capability Map + HEAT MAP (state what it is shaded by)     |
|      E  = group work packages into CAPABILITY INCREMENTS             |
|      F  = sequence by value + risk + dependency                      |
|      H  = did the capability actually improve?                       |
+======================================================================+
| x Capability != Process    x IT does not lead                        |
| x No technology-only increments                                      |
+======================================================================+
```

---

## 15. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Capability-Based Planning** | Business-driven, business-led planning, engineering, and delivery of strategic business capabilities | NOT a technology roadmap and NOT project portfolio management |
| **Capability** | An ability that an organization, person, or system possesses | NOT a process, function, application, or project |
| **Capability Increment** | A discrete deliverable step of a capability, valuable on its own | NOT a project phase and NOT a release |
| **Capability Dimensions** | The aspects that must all rise for the capability to rise | NOT technology alone |
| **Capability Heat Map** | Capability map shaded by a stated measure to direct investment | NOT meaningful without declaring the measure |
| **Capability Architecture** | Detailed architecture delivering one capability increment | NOT the business capability itself |

---

## 16. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | The definition, and that it is business-led | How to slice, sequence, and fund increments under constraint |
| **Typical stem** | "Capability-based planning is best described as…" | "Budget covers one third of the ask across three divisions. What should the architect do?" |
| **Correct-answer signal** | Business-driven, business-led, delivery of strategic business capabilities | A shared, independently valuable first increment, sequenced by value/risk/dependency, governed enterprise-wide |
| **Distractor style** | Framing it as a technology or portfolio technique | Per-silo funding, technology-only increments, or deferring until fully funded |

**Flag:** Foundation tests the **definition almost verbatim** — learn the official wording. Practitioner tests **slicing judgement**, and the recurring trap is an increment that is technically sensible but delivers no business ability.

---

> *TOGAF® is a registered trademark of The Open Group.*
> **Back to:** [00_Master_Index.md](00_Master_Index.md) · **Related:** [08](08_Phase_B_Business_Architecture.md) · [12](12_Phase_E_Opportunities_Solutions.md) · [22](22_Architecture_Maturity.md) · [27](27_Architecture_Capability.md)
