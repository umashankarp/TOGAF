# 31 — Business Scenarios and Business Transformation Readiness

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — ADM Techniques*
> https://pubs.opengroup.org/togaf-standard/adm-techniques/
> *TOGAF® is a registered trademark of The Open Group.*

---

# PART A — BUSINESS SCENARIOS

## 1. Definition

A **Business Scenario** is a TOGAF technique for **discovering and documenting business requirements**, and for articulating an architecture vision that responds to those requirements.

A complete business scenario describes:

| Element | What it captures |
|---------|-----------------|
| **A business process, application, or set of applications** | The area of the business the scenario concerns |
| **The business and technology environment** | The context in which it operates |
| **The people and computing components** ("**actors**") | Who and what executes the scenario — **human actors and computer actors** |
| **The desired outcome of proper execution** | What "good" looks like when the scenario runs correctly |

**The problem it solves:** requirements gathered without business context produce architectures that are technically valid and business-irrelevant. Business scenarios force the *why* and the *who* to be captured alongside the *what*, so the architecture can be traced back to a business problem an executive recognises.

---

## Official Structure of the Business Transformation Readiness Assessment (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Determine Readiness Factors** | Decide which factors matter for this enterprise. The Standard's example draws on the Canadian Government's Business Transformation Enablement Program (BTEP). |
| 2 | **Present Readiness Factors** | Show the factors in a way stakeholders can understand, often as a maturity model. |
| 3 | **Assess Readiness Factors** | For each factor, agree the target (readiness factor vision), rate the current position (readiness factor rating), and record the risks and actions. |
| 4 | **Readiness and Migration Planning** | Feed the results into Phases E and F, so the plan addresses the weaknesses found. |

Note: in TOGAF 10, Business Scenarios are no longer a chapter of the ADM Techniques document. They are covered in a separate TOGAF Series Guide, but remain a recommended technique in Phase A.

---

## 2. The SMART Test

Business scenario requirements must be **SMART**:

| Letter | Meaning | Failure if missing |
|--------|---------|-------------------|
| **S**pecific | Defines what must be done | "Improve customer service" — unactionable |
| **M**easurable | Has clear metrics | Nobody can say whether it was achieved |
| **A**ctionable | Clearly segments the problem and provides a basis for a solution | Too abstract to design against |
| **R**ealistic | The problem can be solved within physical, cost, and time constraints | Architecture promises the impossible |
| **T**ime-bound | States when the requirement must be met | No basis for sequencing or roadmap |

---

## 3. Where Business Scenarios Are Used

```diagram
{
  "type": "layers",
  "title": "Developing a business scenario — the seven steps",
  "layers": [
    {
      "title": "1. Identify, document and rank the problem",
      "tone": "accent"
    },
    {
      "title": "2. Identify the business and technical environment",
      "text": "Document it in scenario models"
    },
    {
      "title": "3. Identify and document desired objectives",
      "text": "The results of handling the problems successfully — SMART"
    },
    {
      "title": "4. Identify the human actors",
      "text": "Their place in the business model"
    },
    {
      "title": "5. Identify the computer actors",
      "text": "The computing elements and their place in the technology model"
    },
    {
      "title": "6. Document roles, responsibilities and measures of success",
      "text": "Per actor; the required scripts per actor and the results of handling the situation"
    },
    {
      "title": "7. Check for fitness-for-purpose and refine",
      "text": "Repeat until the scenario is complete and agreed",
      "tone": "pass"
    }
  ],
  "arrows": [
    null,
    null,
    null,
    null,
    null,
    null
  ],
  "source": {
    "label": "TOGAF Standard — ADM Techniques: Business Scenarios",
    "url": "https://pubs.opengroup.org/togaf-standard/adm-techniques/"
  }
}
```


| Phase | Use |
|-------|-----|
| **Phase A** | **Primary home** — used to discover and document the business requirements that drive the Architecture Vision |
| **Phase B** | May be refined and extended as the Business Architecture is developed |
| **Requirements Management** | Scenario outputs feed the Architecture Requirements Specification and are traced throughout the ADM |
| **Phase H** | Existing scenarios are revisited when the business environment changes |

---

## 4. Business Scenario vs Use Case vs User Story

| | **Business Scenario** | **Use Case** | **User Story** |
|---|---|---|---|
| **Scope** | Business problem in full context | System interaction | Single increment of user value |
| **Captures** | Process, environment, actors (human **and** computer), desired outcome | Actor–system interaction steps | Role, goal, benefit |
| **Owned by** | Architecture / business | Systems analysis | Delivery team |
| **ADM home** | **Phase A** | Phase C onwards | Delivery (post-Phase F) |
| **Purpose** | Discover and document **requirements and drivers** | Specify system behaviour | Plan delivery work |

> **Exam rule:** if the question is about **discovering business requirements with their context**, it is a business scenario. If it is about how an actor interacts with a system, it is a use case.

---

# PART B — BUSINESS TRANSFORMATION READINESS ASSESSMENT

## 5. Definition

The **Business Transformation Readiness Assessment** is the technique for evaluating and quantifying the enterprise's **readiness to undergo the change** the architecture implies. TOGAF's treatment derives from the Canadian Government's Business Transformation Enablement Program (BTEP).

**The problem it solves:** most architecture engagements fail not because the target architecture is wrong, but because the organization cannot absorb it. This technique surfaces that exposure **before** delivery starts, where it is still cheap to address.

---

## 6. The Readiness Factors

TOGAF identifies readiness factors to be assessed. The commonly cited set:

| # | Readiness factor | Question it answers |
|---|-----------------|--------------------|
| 1 | **Vision** | Is there a clear picture of the future state? |
| 2 | **Desire, willingness, resolve** | Does the organization actually want this? |
| 3 | **Need** | Is there a compelling reason to change? |
| 4 | **Business case** | Is the value articulated and credible? |
| 5 | **Funding** | Is money committed, not merely indicated? |
| 6 | **Sponsorship and leadership** | Is there an owner with authority who will spend political capital? |
| 7 | **Governance** | Are decision rights and control in place? |
| 8 | **Accountability** | Is it clear who is answerable for outcomes? |
| 9 | **Workable approach and execution model** | Is there a credible way to do it? |
| 10 | **IT capacity to execute** | Can IT actually deliver this? |
| 11 | **Enterprise capacity to execute** | Can the wider business absorb the disruption? |
| 12 | **Enterprise ability to implement and operate** | Can it be run and sustained afterwards? |

---

## 7. How Each Factor Is Assessed

Each readiness factor is evaluated on three axes, then acted on:

```
+======================================================================+
| READINESS FACTOR ASSESSMENT                                          |
+======================================================================+
| For EACH factor, determine:                                          |
|                                                                      |
|   1. READINESS STATUS      : where are we now?                       |
|                              (e.g. maturity level 1-5, or Low/Med/Hi)|
|   2. DEGREE OF DIFFICULTY  : how hard is it to fix?                  |
|                              (No Action | Easy | Moderate | Difficult)|
|   3. URGENCY / VISION      : how soon must it be fixed?              |
|                              (and what does "ready" look like?)      |
|                                                                      |
| THEN: derive ACTIONS, and feed unresolved exposure into RISK         |
+======================================================================+
```

**Outputs feed directly into:**
- the **risk identification and assessment** technique (see [30](30_Risk_Management.md))
- the **Capability Assessment** (Phase A deliverable)
- the **Implementation Factor Assessment and Deduction Matrix** (Phase E)
- **roadmap sequencing** — early increments can be chosen to build readiness

---

## 8. How These Connect — TOGAF Pillar Map

| Pillar | Relationship |
|--------|-------------|
| **ADM** | Both techniques live primarily in **Phase A**; readiness findings shape Phases E and F sequencing |
| **Architecture Content Framework** | Business scenario outputs become requirements in the Architecture Requirements Specification; readiness findings sit in the Capability Assessment |
| **Content Metamodel** | Scenarios populate motivation entities — drivers, goals, objectives, stakeholders, actors |
| **Enterprise Continuum** | Industry scenario patterns can be reused rather than built from scratch |
| **Architecture Repository** | Completed scenarios and readiness assessments are retained for reuse across engagements |
| **Architecture Governance** | Readiness and residual risk are presented to the board before the Statement of Architecture Work is approved |
| **Capability-Based Planning** | Readiness gaps are themselves capability gaps — often in the people, process, and organization dimensions |

---

## 9. Common Mistakes

| # | Mistake | Why it is wrong |
|---|---------|-----------------|
| 1 | Treating a business scenario as a use case | Scenarios capture **business context and drivers**, not system interaction |
| 2 | Omitting computer actors | TOGAF scenarios include **human and computer** actors |
| 3 | Requirements that are not SMART | Unmeasurable requirements cannot be governed or verified |
| 4 | Skipping readiness assessment because the architecture is sound | Technical soundness does not create organizational capacity |
| 5 | Assessing readiness once and filing it | Readiness changes; it informs sequencing throughout |
| 6 | Treating readiness findings as commentary | They are **risk inputs** with owners and actions |
| 7 | Confusing readiness with maturity | Readiness = ability to absorb **this change**; maturity = general practice capability |
| 8 | Business scenarios written by IT alone | They must be developed **with business stakeholders** |
| 9 | Confusing Capability Assessment with readiness assessment | Readiness feeds the Capability Assessment; they are not the same artifact |
| 10 | Ignoring "ability to operate" | Many programmes deliver something the business cannot run |

---

## 10. Foundation Exam Questions

**Q1.** A TOGAF Business Scenario captures all of the following EXCEPT:
- A) The business process or application area
- B) The human and computer actors
- C) The desired outcome of proper execution
- D) **The detailed physical database design** ✓

**Q2.** Business scenario requirements should be:
- A) Comprehensive, Documented, Approved
- B) **Specific, Measurable, Actionable, Realistic, Time-bound (SMART)** ✓
- C) Fast, Cheap, Reliable
- D) Strategic, Managed, Audited

**Q3.** In which ADM phase are Business Scenarios primarily used?
- A) Preliminary Phase
- B) **Phase A** ✓
- C) Phase D
- D) Phase G

**Q4.** The Business Transformation Readiness Assessment is used to:
- A) Assess the maturity of the architecture practice
- B) **Evaluate and quantify the organization's readiness to undergo the change** ✓
- C) Measure compliance of implementation projects
- D) Classify architecture assets on the Enterprise Continuum

**Q5.** Which of the following is a readiness factor in the Business Transformation Readiness Assessment?
- A) Number of applications in the portfolio
- B) **Sponsorship and leadership** ✓
- C) Technical Reference Model coverage
- D) Number of dispensations granted

**Q6.** Findings from the Business Transformation Readiness Assessment feed most directly into:
- A) The Technical Reference Model
- B) **Risk identification and assessment, and the Capability Assessment** ✓
- C) The Standards Information Base
- D) The Architecture Metamodel

---

## 11. Practitioner Scenarios

### Scenario 1 — Requirements without context

**Background:** A retailer's sponsor hands the architect a list of 60 technical requirements produced by an internal IT working group. The architect cannot trace any of them to a business driver, and several conflict.

**Question:** What should the architect do?

- A) Prioritise the list by technical dependency and proceed
- B) **Run Business Scenarios with the affected business stakeholders to establish the business processes, environment, actors, and desired outcomes — deriving SMART requirements traceable to business drivers, and using them to resolve the conflicts** ✓ (5 points)
- C) Ask the working group to rank their own requirements
- D) Escalate to the sponsor to force the group to agree (0 points)

**Reasoning the assessor expects:** the defect is missing business context and traceability, which is precisely what the business scenario technique supplies. Conflicts between requirements are usually resolved by reference to the business outcome they serve, not by negotiating between their authors. Option C keeps the decision inside the group that produced the problem; option A designs against an untraceable list; option D applies authority without evidence.

### Scenario 2 — Willing sponsor, unready enterprise

**Background:** A healthcare provider has strong executive sponsorship and clear funding for a new integrated care record. Readiness assessment shows high scores on vision, need, funding, and sponsorship — but very low scores on **enterprise capacity to execute** and **ability to implement and operate**, because clinical staff are already at capacity.

**Question:** What is the MOST appropriate architectural response?

- A) Proceed — sponsorship and funding are the decisive factors
- B) **Treat the two low factors as business transformation risks with mitigating actions and owners, and re-sequence the roadmap so early increments minimise clinical disruption and build operating capability, presenting the residual risk to governance** ✓ (5 points)
- C) Reduce the scope of the target architecture until the low factors become irrelevant
- D) Recommend delaying the programme until clinical capacity improves (0 points)

**Reasoning the assessor expects:** readiness factors are not advisory — low capacity to execute and to operate are the two factors most predictive of failure, and they are addressed by **sequencing and mitigation**, not by ignoring them or abandoning the target. Option A is the classic error of mistaking sponsorship for capacity. Option C sacrifices the business outcome. Option D forfeits value indefinitely for a condition that will not self-correct.

---

## 12. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Business Scenario vs use case | Scenario = **business context and drivers**; use case = **actor–system interaction** |
| Business Scenario vs Architecture Vision | Scenario is the **technique**; the Vision is the **deliverable** it informs |
| Actors in a scenario | Include **both human and computer** actors |
| SMART | Specific, Measurable, **Actionable**, Realistic, Time-bound |
| Readiness vs maturity | Readiness = can we absorb **this change**; maturity = general **practice capability** |
| Readiness vs Capability Assessment | Readiness **feeds** the Capability Assessment |
| Where readiness findings go | Into **risk**, the Capability Assessment, and **roadmap sequencing** |
| Sponsorship vs capacity | Strong sponsorship does **not** create capacity to execute or operate |

---

## 13. 30-Second Memory Aid

**Business scenario contents — "P-E-A-O":**
> **P**rocess · **E**nvironment · **A**ctors (human *and* computer) · **O**utcome desired

**Requirements test — SMART.**

**Readiness — the four that sink programmes:** sponsorship, governance, **capacity to execute**, **ability to operate**.

```
+======================================================================+
| BUSINESS SCENARIOS + READINESS - ONE BOX                             |
+======================================================================+
| BUSINESS SCENARIO (Phase A) - discover + document requirements       |
|   captures: PROCESS - ENVIRONMENT - ACTORS (human+computer) - OUTCOME|
|   requirements must be SMART                                         |
|   != use case (system interaction)  != user story (delivery unit)    |
+======================================================================+
| BUSINESS TRANSFORMATION READINESS ASSESSMENT (Phase A)               |
|   factors incl: vision - desire - need - business case - funding     |
|                 SPONSORSHIP - GOVERNANCE - accountability            |
|                 approach - IT capacity - ENTERPRISE CAPACITY         |
|                 - ABILITY TO IMPLEMENT AND OPERATE                   |
|   each scored: readiness status | difficulty to fix | urgency        |
|   feeds -> RISK + Capability Assessment + roadmap SEQUENCING         |
+======================================================================+
| x Technically sound != organizationally ready                        |
| x Sponsorship != capacity                                            |
+======================================================================+
```

---

## 14. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Business Scenario** | Technique to discover and document business requirements, capturing process, environment, actors, and desired outcome | NOT a use case, user story, or test scenario |
| **Actor** *(in a scenario)* | A person **or computing component** that executes the scenario | NOT humans only |
| **SMART** | Specific, Measurable, Actionable, Realistic, Time-bound | NOT "Achievable" — TOGAF's A is **Actionable** |
| **Business Transformation Readiness Assessment** | Technique to evaluate and quantify readiness to undergo change | NOT an architecture maturity assessment |
| **Readiness factor** | One dimension of organizational readiness, scored for status, difficulty, and urgency | NOT a risk in itself — it is a **risk input** |
| **Capability Assessment** | Phase A deliverable recording business, IT, and architecture capability and readiness | NOT the readiness assessment itself |

---

## 15. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | What a business scenario captures; SMART; readiness factor names | What to do about missing context, or about low readiness before delivery |
| **Typical stem** | "A Business Scenario captures all of the following EXCEPT…" | "Readiness is low on capacity to execute. What should the architect do?" |
| **Correct-answer signal** | Process, environment, actors (human and computer), desired outcome; SMART | Convert readiness gaps into **managed risks** and **re-sequence** to build readiness |
| **Distractor style** | Adding design detail to scenario contents; "Achievable" instead of "Actionable" | Proceeding on sponsorship alone; cancelling; or reducing scope to dodge the issue |

**Flag:** Foundation tests the **SMART acronym and scenario contents** almost verbatim — note TOGAF's **A is Actionable**, not Achievable, which is the standard distractor. Practitioner nearly always tests readiness as the cause of an otherwise-sound architecture failing, with re-sequencing as the remedy.

---

> *TOGAF® is a registered trademark of The Open Group.*
> **Back to:** [00_Master_Index.md](00_Master_Index.md) · **Related:** [07](07_Phase_A_Architecture_Vision.md) · [16](16_Requirements_Management.md) · [29](29_Capability_Based_Planning.md) · [30](30_Risk_Management.md)
