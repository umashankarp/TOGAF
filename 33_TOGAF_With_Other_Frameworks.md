# 33 — Using TOGAF with Other Frameworks

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — Applying the ADM*; TOGAF Series Guides
> https://pubs.opengroup.org/togaf-standard/
> *TOGAF® is a registered trademark of The Open Group.*

---

## 1. The Governing Principle

> **TOGAF is designed to be used with other frameworks, not instead of them.**

TOGAF is deliberately **tailorable**, and the Preliminary Phase explicitly includes *"tailor TOGAF and, if any, other selected architecture framework(s)"*. An exam option that says an organization must abandon its existing frameworks and adopt TOGAF wholesale is essentially always wrong.

The reason TOGAF combines well is that most other frameworks are a **different kind of thing**:

| Kind of thing | Examples | TOGAF's relationship |
|---------------|----------|---------------------|
| **Method / process** | TOGAF ADM | This is what TOGAF *is* |
| **Ontology / classification** | Zachman | Complements — classifies what the ADM produces |
| **Modelling language / notation** | ArchiMate, UML, BPMN | Complements — expresses ADM outputs |
| **Service management** | ITIL | Complements — runs what the ADM delivers |
| **Governance of enterprise IT** | COBIT | Complements — sits above architecture governance |
| **Project / programme management** | PRINCE2, PMBOK, MSP | Complements — delivers the work packages |
| **Scaled agile delivery** | SAFe, Scrum | Complements — the ADM sets intentional architecture, teams deliver iteratively |
| **Government reference frameworks** | DoDAF, MODAF, NAF, FEAF | Overlap — often mandated; TOGAF supplies the method |

---

## 2. Framework-by-Framework

### 2.1 Zachman Framework

| | |
|---|---|
| **What it is** | An **ontology** — a 6×6 classification matrix (What, How, Where, Who, When, Why × perspective rows) |
| **What it is not** | A process. Zachman does not tell you what to do next |
| **Fit with TOGAF** | **Highly complementary** — Zachman classifies and checks completeness of the artifacts the ADM produces |
| **One-line rule** | **Zachman = taxonomy (what to describe); TOGAF = method (how to get there)** |

### 2.2 ArchiMate

| | |
|---|---|
| **What it is** | An Open Group **modelling language** for enterprise architecture, with business, application, and technology layers |
| **Fit with TOGAF** | Designed to align with the ADM; ArchiMate viewpoints express TOGAF views; both are Open Group standards |
| **Watch out** | ArchiMate is **notation**, not method — adopting it does not give you a process |
| **One-line rule** | **TOGAF says what to produce; ArchiMate gives you a language to draw it in** |

### 2.3 ITIL

| | |
|---|---|
| **What it is** | A **service management** framework for the operational lifecycle of IT services |
| **Fit with TOGAF** | ITIL runs what architecture delivers; strongest overlap at **Phase G and Phase H** |
| **Key distinction** | ITIL change management alters **services in operation**; TOGAF Phase H alters the **architecture** |
| **One-line rule** | **TOGAF builds the target; ITIL operates it** |

### 2.4 COBIT

| | |
|---|---|
| **What it is** | A framework for the **governance and management of enterprise IT** |
| **Fit with TOGAF** | Architecture governance **nests inside** enterprise IT governance; COBIT supplies control objectives, TOGAF supplies architecture-specific mechanisms (board, contracts, compliance, dispensations) |
| **One-line rule** | **COBIT governs enterprise IT; TOGAF governs the architecture within it** |

### 2.5 PRINCE2 / PMBOK / MSP

| | |
|---|---|
| **What they are** | Project and programme management methods |
| **Fit with TOGAF** | They deliver the **work packages** produced in Phase E and sequenced in Phase F; Architecture Contracts bind delivery to the architecture in Phase G |
| **Key distinction** | The ADM is **not** a project management method — it does not manage schedule, cost, or resources |
| **One-line rule** | **TOGAF decides what should be built; PRINCE2/PMBOK manage the building of it** |

### 2.6 SAFe and Agile at Scale

This is the integration most likely to appear in a modern Practitioner scenario.

| Concern | How TOGAF and Agile reconcile |
|---------|-------------------------------|
| **Pace mismatch** | Use **ADM iteration** and **architecture partitioning** — Strategic architecture moves slowly, Capability architecture moves at delivery speed |
| **"Architecture slows us down"** | Deliver a **minimum viable architecture** — just enough intentional architecture to prevent expensive rework, with detail deferred to teams |
| **Intentional vs emergent** | TOGAF supplies **intentional architecture** (guardrails, standards, roadmap); teams supply **emergent design** within them |
| **Architecture runway** | Transition Architectures and capability increments map naturally onto the runway concept |
| **Governance friction** | Lighten and embed governance — architects in delivery events, standards as automated checks — rather than staged gates |
| **Documentation** | Produce artifacts that answer stakeholder concerns; drop artifacts nobody consumes |

> **Practitioner rule:** in an Agile scenario, the best answer is almost never "apply the full ADM as written" or "abandon architecture governance". It is **partition, iterate, deliver a minimum viable architecture, and embed lightweight governance**.

### 2.7 Government and Defence Frameworks

| Framework | Note |
|-----------|------|
| **DoDAF / MODAF / NAF** | Defence architecture frameworks, strong on viewpoints; often **mandated** — TOGAF supplies the method while the mandated viewpoints supply the required products |
| **FEAF** | US federal enterprise architecture framework; reference-model heavy |
| **Rule** | Where a framework is mandated, **tailor TOGAF to produce the mandated deliverables** — do not argue for replacing the mandate |

### 2.8 Standards TOGAF Explicitly Adopts

| Standard | Role |
|----------|------|
| **ISO/IEC/IEEE 42010** | Architecture description — the source of TOGAF's **view / viewpoint / concern / stakeholder** model |
| **ISO/IEC 27001, NIST** | Security control standards referenced through the SIB |

### 2.9 The Open Group's Own Related Standards

The TOGAF documentation site lists these as **Related Standards** — they are Open Group standards designed to sit alongside TOGAF, and are worth recognising by name:

| Standard | What it covers | Relationship to TOGAF |
|----------|---------------|----------------------|
| **The ArchiMate® 4 Specification** | Enterprise architecture **modelling language** | Expresses TOGAF views and viewpoints in a standard notation |
| **The Open Agile Architecture™ Standard** | Architecting in an **agile** enterprise | Complements TOGAF where delivery is agile at scale |
| **The IT4IT™ Standard** | Reference architecture for **managing the business of IT** (the IT value chain) | Operating model for the IT function the architecture serves |
| **The DPBoK™ Standard** | **Digital Practitioner Body of Knowledge** | Digital practice foundations, individual-practitioner oriented |
| **The Risk Taxonomy (O-RT) Standard** | A standard **taxonomy for risk** | Gives precise vocabulary to TOGAF's risk technique |
| **The Risk Analysis (O-RA) Standard** | A standard **method for risk analysis** | Deepens TOGAF's risk assessment where rigour is required |

> **Note the version:** the current specification is **ArchiMate 4**. Material referring to ArchiMate 3.x is describing an earlier version.
> **Note the pairing:** **O-RT** supplies the *taxonomy* (what the terms mean) and **O-RA** the *analysis method* — they are companions, and the pair is easy to confuse.

---

## 3. Where Integration Decisions Are Made

| Phase | Integration decision |
|-------|---------------------|
| **Preliminary** | **The decisive phase** — tailor TOGAF, select which other frameworks are used, reconcile terminology, tailor the metamodel, and define how governance interoperates |
| **Phase A** | Confirm which framework's deliverables stakeholders expect |
| **B / C / D** | Use adopted notation (e.g. ArchiMate) and adopted reference models |
| **E / F** | Hand work packages to the delivery method (PRINCE2, SAFe) |
| **G** | Architecture Contracts bind whichever delivery method is in use; governance interoperates with COBIT-style controls |
| **H** | Coordinate with ITIL change management so operational and architectural change stay aligned |

> **Exam anchor:** framework integration is a **Preliminary Phase** decision. If a scenario asks where to reconcile TOGAF with an existing framework estate, the answer is Preliminary, not Phase A.

---

## 4. Common Mistakes

| # | Mistake | Why it is wrong |
|---|---------|-----------------|
| 1 | Treating TOGAF as a replacement for other frameworks | TOGAF is designed to be **used with** them |
| 2 | Treating Zachman as a competing method | Zachman is an **ontology**, not a process |
| 3 | Believing ArchiMate gives you a method | It is a **modelling language** |
| 4 | Confusing ITIL change with Phase H change | Services in operation vs the architecture |
| 5 | Treating the ADM as a project management method | It manages architecture, not schedule and cost |
| 6 | "Agile means no architecture" | Agile needs **intentional architecture** and a runway |
| 7 | Applying full ADM ceremony to an Agile team | Partition and iterate; deliver minimum viable architecture |
| 8 | Abandoning governance for speed | Governance is **lightened and embedded**, never removed |
| 9 | Refusing a mandated government framework | Tailor TOGAF to produce the mandated deliverables |
| 10 | Skipping terminology reconciliation | Two frameworks using "service" differently will wreck the metamodel |

---

## 5. Foundation Exam Questions

**Q1.** The relationship between TOGAF and the Zachman Framework is BEST described as:
- A) Competing methods; an organization must choose one
- B) **Complementary — Zachman provides a classification ontology, TOGAF provides the method** ✓
- C) Zachman is a subset of TOGAF
- D) TOGAF replaced Zachman

**Q2.** ArchiMate is BEST described as:
- A) An architecture development method
- B) **A modelling language for enterprise architecture** ✓
- C) A maturity model
- D) A governance framework

**Q3.** In which phase are decisions made about tailoring TOGAF and integrating other frameworks?
- A) Phase A
- B) **Preliminary Phase** ✓
- C) Phase E
- D) Phase H

**Q4.** ITIL relates to TOGAF most directly by:
- A) Replacing the ADM for service organizations
- B) **Managing the operational lifecycle of the services the architecture delivers, overlapping with Phases G and H** ✓
- C) Providing the Content Metamodel
- D) Defining architecture principles

**Q5.** Which statement about TOGAF and project management methods is TRUE?
- A) The ADM is a project management method
- B) **The ADM defines the work packages that project management methods then deliver** ✓
- C) TOGAF replaces PRINCE2
- D) Project management is out of scope for architecture entirely

**Q6.** A government agency is mandated to use a defence architecture framework. The MOST appropriate approach is to:
- A) Seek an exemption from the mandate
- B) Abandon TOGAF
- C) **Tailor TOGAF in the Preliminary Phase so the ADM produces the mandated deliverables and viewpoints** ✓
- D) Run both frameworks independently in parallel

---

## 6. Practitioner Scenarios

### Scenario 1 — Architecture versus the Agile release train

**Background:** A retailer has adopted SAFe. Delivery teams complain that the architecture function's phase gates block their cadence; the architects complain that teams are making divergent platform choices that will be expensive to unpick.

**Question:** What is the MOST appropriate approach?

- A) Require all teams to pass a full architecture review before each release
- B) **Partition the architecture so strategic and segment levels remain governed while capability-level architecture moves at delivery cadence; define a minimum viable intentional architecture (guardrails, standards, roadmap) inside which teams design freely; embed architects in delivery events and automate standards checks rather than staging gates** ✓ (5 points)
- C) Let teams self-govern and document the architecture retrospectively
- D) Pause delivery until the full target architecture is complete (0 points)

**Reasoning the assessor expects:** both complaints are legitimate, and the resolution is architectural partitioning plus lightweight embedded governance — the mechanism TOGAF provides precisely for multi-speed environments. The best answer preserves **enterprise coherence** (guardrails, standards) and **local autonomy** (teams design within them). Option A entrenches the friction. Option C abandons intentional architecture and guarantees the divergence the architects fear. Option D is the anti-pattern of stopping delivery for architecture.

### Scenario 2 — Framework estate after a merger

**Background:** Two merged organizations arrive with different practice: one uses TOGAF with ArchiMate, the other uses Zachman with a mandated government framework and runs ITIL-based operations. The combined entity needs one coherent architecture practice.

**Question:** What should the architect do first?

- A) Mandate TOGAF and retire the other frameworks
- B) **Use the Preliminary Phase to establish the combined architecture capability — reconcile terminology, decide which frameworks are retained for which purpose, tailor TOGAF and the metamodel accordingly, and define how governance interoperates — before undertaking architecture work** ✓ (5 points)
- C) Begin Phase A on the highest-priority business change and settle framework questions as they arise
- D) Run both practices separately until one proves superior (0 points)

**Reasoning the assessor expects:** this is a **capability** problem, and framework integration and tailoring are explicitly Preliminary Phase activities. The frameworks are largely complementary — an ontology, a notation, a service management framework, a mandate — so the answer retains what each does well rather than declaring a winner. Option A discards a mandate the organization may be legally bound to. Option C guarantees inconsistent output. Option D institutionalises the split the merger exists to remove.

---

## 7. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| TOGAF vs Zachman | **Method** vs **ontology** — complementary, never competing |
| TOGAF vs ArchiMate | **Method** vs **modelling language** |
| TOGAF vs ITIL | **Build the target** vs **operate the services** |
| TOGAF vs COBIT | Architecture governance **nests inside** enterprise IT governance |
| ADM vs PRINCE2/PMBOK | ADM defines **what**; PM methods deliver **it** |
| Phase H vs ITIL change | Architecture change vs operational service change |
| TOGAF vs Agile | Agile needs **intentional architecture**; use partitioning and iteration |
| Where integration is decided | **Preliminary Phase** |

---

## 8. 30-Second Memory Aid

**The four-word classifier — ask "what kind of thing is it?"**
> **Method** (TOGAF) · **Ontology** (Zachman) · **Notation** (ArchiMate) · **Operations** (ITIL) · **Governance** (COBIT) · **Delivery** (PRINCE2, SAFe)

**Agile answer template — "Partition · Iterate · Minimum viable architecture · Embedded governance."**

```
+======================================================================+
| TOGAF WITH OTHER FRAMEWORKS - ONE BOX                                |
+======================================================================+
| TOGAF IS DESIGNED TO BE USED *WITH* OTHER FRAMEWORKS                 |
| Integration + tailoring decided in the PRELIMINARY PHASE             |
+======================================================================+
| ZACHMAN  : ontology / classification   -> what to describe           |
| ARCHIMATE: modelling language          -> how to draw it             |
| ITIL     : service management          -> how to run it (G/H)        |
| COBIT    : enterprise IT governance    -> architecture nests inside  |
| PRINCE2  : project management          -> delivers the work packages |
| SAFe     : scaled agile delivery       -> intentional architecture + |
|                                           emergent design            |
| DoDAF/NAF: mandated viewpoints         -> tailor ADM to produce them |
| 42010    : architecture description    -> view/viewpoint/concern     |
+======================================================================+
| x TOGAF does NOT replace them   x The ADM is NOT a PM method         |
| x Agile does NOT mean no architecture                                |
+======================================================================+
```

---

## 9. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Zachman Framework** | An ontology classifying architecture descriptions across interrogatives and perspectives | NOT a method or process |
| **ArchiMate** | An Open Group modelling language for EA | NOT a method; NOT a repository |
| **ITIL** | Service management framework for operating IT services | NOT an architecture framework |
| **COBIT** | Framework for governance and management of enterprise IT | NOT architecture-specific |
| **Intentional architecture** | The deliberate guardrails, standards, and roadmap set at enterprise level | NOT detailed up-front design of everything |
| **Minimum viable architecture** | Just enough intentional architecture to avoid expensive rework | NOT an excuse for no architecture |

---

## 10. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | What each framework *is*, and that TOGAF complements rather than replaces | How to run architecture in a multi-framework or Agile environment |
| **Typical stem** | "The relationship between TOGAF and Zachman is best described as…" | "Agile teams say architecture blocks their cadence. What should the architect do?" |
| **Correct-answer signal** | Complementary; different kinds of thing; tailoring in Preliminary | Partition, iterate, minimum viable architecture, embedded governance |
| **Distractor style** | Framing them as competitors; calling ArchiMate a method | "Apply the full ADM" or "drop governance" — both extremes are wrong |

**Flag:** Foundation tests **categorisation** (method vs ontology vs notation). Practitioner nearly always tests **Agile reconciliation**, and both extreme options — full ceremony and no governance — are deliberately offered as traps.

---

> *TOGAF® is a registered trademark of The Open Group.*
> **Back to:** [00_Master_Index.md](00_Master_Index.md) · **Related:** [01](01_TOGAF_Overview.md) · [06](06_Preliminary_Phase.md) · [18](18_Views_Viewpoints.md) · [23](23_ADM_Iteration_Partitioning.md) · [25](25_Architecture_Governance.md)
