# 30 — Risk Management (ADM Technique)

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — ADM Techniques*
> https://pubs.opengroup.org/togaf-standard/adm-techniques/
> *TOGAF® is a registered trademark of The Open Group.*

---

## 1. Definition and Purpose

**Risk management** in TOGAF is the technique for identifying, classifying, assessing, mitigating, and monitoring the risks associated with an architecture engagement and the business transformation it enables.

TOGAF treats risk as **pervasive**: risk is not a phase or a one-off assessment but something identified early (Phase A), carried through every phase, and monitored during implementation (Phase G).

**The problem it solves:** architecture engagements fail for predictable reasons — the enterprise is not ready to absorb the change, the target is technically unreachable, or delivery is dependent on something outside the architect's control. Risk management makes those exposures explicit, quantified, and owned, rather than discovered late.

---

## 2. The Two Levels of Risk — The Most-Tested Concept

TOGAF distinguishes two measurements of the same risk, taken at different points:

| Level | Definition | When assessed |
|-------|-----------|---------------|
| **Initial Level of Risk** | Risk categorisation **prior to** determining and implementing mitigating actions | First assessment |
| **Residual Level of Risk** | Risk categorisation **after** mitigating actions have been applied | After mitigation is agreed |

```
+======================================================================+
| INITIAL RISK  --->  [ MITIGATION ACTIONS ]  --->  RESIDUAL RISK      |
|   (before)                                          (after)          |
|                                                                      |
|   Extremely High  --->  mitigate  --->  Moderate                     |
|                                                                      |
|   The RESIDUAL risk is what governance actually accepts.             |
+======================================================================+
```

> **Exam rule:** if a question asks what the Architecture Board signs off, it is the **residual** risk. Mitigation does not remove risk — it moves it from initial to residual, and someone must accept what remains.

---

## 3. Risk Classification — Effect × Frequency

TOGAF classifies risk in two dimensions and then combines them into a single impact assessment.

**By effect (impact severity):**

| Effect | Meaning |
|--------|---------|
| **Catastrophic** | Critical financial loss resulting in bankruptcy; complete failure of the objective |
| **Critical** | Serious financial loss in more than one line of business; major objective failure |
| **Marginal** | Noticeable financial loss in a line of business; partial objective failure |
| **Negligible** | Minimal impact; objective substantially achieved |

**By frequency (likelihood):**

| Frequency |
|-----------|
| **Frequent** |
| **Likely** |
| **Occasional** |
| **Seldom** |
| **Unlikely** |

**Combined into the risk impact assessment:**

```
+======================================================================+
| RISK IMPACT GRID  (Effect x Frequency)                               |
+==============+===========+==========+==========+=========+==========+
|              | CATASTRO. | CRITICAL | MARGINAL | NEGLIGIBLE          |
+==============+===========+==========+==========+=====================+
| FREQUENT     |     E     |    E     |    H     |     M               |
| LIKELY       |     E     |    H     |    H     |     M               |
| OCCASIONAL   |     H     |    H     |    M     |     L               |
| SELDOM       |     H     |    M     |    L     |     L               |
| UNLIKELY     |     M     |    L     |    L     |     L               |
+==============+===========+==========+==========+=====================+
| E = EXTREMELY HIGH RISK    H = HIGH RISK                             |
| M = MODERATE RISK          L = LOW RISK                              |
+======================================================================+
```

> **Note:** the exact cell values are a worked example rather than a normative table — what the exam tests is that risk is assessed on **two axes (effect and frequency)** and reduced to one of **four levels: Extremely High, High, Moderate, Low**.

---

## 4. The Risk Management Process — Five Activities

| # | Activity | What happens | Where in the ADM |
|---|----------|--------------|-----------------|
| 1 | **Risk classification** | Agree the categories used (e.g. time, cost, scope, contractual, technology, business, information) | Preliminary / Phase A |
| 2 | **Risk identification** | Surface the risks — heavily informed by the Business Transformation Readiness Assessment | Phase A |
| 3 | **Initial risk assessment** | Classify each risk by effect and frequency → **initial level of risk** | Phase A |
| 4 | **Risk mitigation and residual risk assessment** | Identify mitigating actions and re-assess → **residual level of risk** | Phases A–F |
| 5 | **Risk monitoring** | Track risks and mitigation effectiveness through implementation | **Phase G** |

> **Governance point:** risks identified in Phase A are carried in the **Capability Assessment**; mitigation shapes the Phase E/F sequencing; **Phase G monitors** residual risk during delivery. Unacceptable residual risk is escalated to the Architecture Board.

---

## 5. Where Risk Appears in Each ADM Phase

| Phase | Risk activity |
|-------|--------------|
| **Preliminary** | Risk classification scheme agreed as part of the governance framework |
| **A** | Risks identified and initially assessed; Business Transformation Readiness Assessment is the primary input; recorded in the Capability Assessment |
| **B / C / D** | Domain-specific risks surfaced as the target architecture is defined |
| **E** | Risks weigh in the **Implementation Factor Assessment and Deduction Matrix**; influence how work packages are grouped |
| **F** | Residual risk is a **prioritisation criterion** alongside business value and dependency |
| **G** | **Risk monitoring** during implementation; risk-driven dispensations may be granted |
| **H** | Risk profile changes may themselves trigger a change request |

---

## 6. Business Transformation Risk vs Architecture Project Risk

| | Business transformation risk | Architecture project risk |
|---|---|---|
| **Concerns** | Whether the enterprise can absorb and sustain the change | Whether the architecture work itself can be completed |
| **Typical examples** | No sponsorship; insufficient funding; culture resists; no capacity to operate the new model | Scope unclear; stakeholders unavailable; baseline undocumented; skills missing |
| **Primary input** | Business Transformation Readiness Assessment | Capability Assessment, Statement of Architecture Work |
| **Owner** | Business sponsor | Architecture engagement lead |

> Practitioner scenarios usually turn on **business transformation risk** — the technically correct architecture that the organization cannot absorb.

---

## 7. Common Mistakes

| # | Mistake | Why it is wrong |
|---|---------|-----------------|
| 1 | Treating risk management as a Phase A one-off | Risk is **pervasive** — identified in A, monitored in G |
| 2 | Confusing initial and residual risk | Initial = before mitigation; residual = after, and residual is what is accepted |
| 3 | Believing mitigation eliminates risk | It **reduces** it; something always remains to be accepted |
| 4 | Assessing on impact only | TOGAF assesses **effect × frequency** |
| 5 | Architect unilaterally accepting risk | Acceptance is a **governance** decision |
| 6 | Ignoring readiness factors | Business transformation risk is the most common cause of failure |
| 7 | Confusing risk with an issue | A risk **may** happen; an issue already has |
| 8 | Leaving risk out of sequencing | Phase F prioritises on value **and risk** and dependency |
| 9 | Confusing the Risk grid with the Gap matrix | Different techniques entirely |
| 10 | No owner per risk | An unowned risk is not managed |

---

## 8. Foundation Exam Questions

**Q1.** In TOGAF, the risk remaining after mitigating actions have been applied is called:
- A) Initial level of risk
- B) **Residual level of risk** ✓
- C) Accepted risk
- D) Marginal risk

**Q2.** TOGAF classifies risk by which two dimensions?
- A) Cost and schedule
- B) **Effect and frequency** ✓
- C) Probability and owner
- D) Scope and quality

**Q3.** Which of the following is NOT one of TOGAF's risk effect categories?
- A) Catastrophic
- B) Critical
- C) Marginal
- D) **Severe** ✓

**Q4.** In which ADM phase is risk primarily **monitored** during implementation?
- A) Phase A
- B) Phase E
- C) **Phase G** ✓
- D) Phase H

**Q5.** Which technique is the primary input to identifying business transformation risk?
- A) Gap analysis
- B) **Business Transformation Readiness Assessment** ✓
- C) Architecture Compliance Review
- D) Capability heat map

**Q6.** The four combined risk impact levels in TOGAF are:
- A) Red, Amber, Green, Blue
- B) **Extremely High, High, Moderate, Low** ✓
- C) Catastrophic, Critical, Marginal, Negligible
- D) Frequent, Likely, Occasional, Seldom

> *Note on D in Q6 and C: those are the frequency and effect scales respectively — they are inputs to the impact level, not the impact level itself. This swap is a favourite distractor.*

---

## 9. Practitioner Scenarios

### Scenario 1 — Residual risk the sponsor will not accept

**Background:** An insurer's target architecture depends on a single cloud region. The architect has assessed the outage risk as Critical/Occasional (High), and mitigation via a second region reduces it to Moderate — but the sponsor says the remaining exposure is still unacceptable and refuses to sign.

**Question:** What should the architect do?

- A) Record the risk as mitigated and proceed, since the mitigation was applied
- B) **Present the residual risk, the cost and architectural implications of further mitigation options, and escalate the acceptance decision to the Architecture Board — the acceptance of residual risk is a governance decision, not the architect's** ✓ (5 points)
- C) Remove the risk from the register as the sponsor disputes it
- D) Redesign the architecture to eliminate all outage risk regardless of cost (0 points)

**Reasoning the assessor expects:** residual risk is precisely what governance must consciously accept, and the architect's job is to make the trade-off visible — options, costs, implications — not to decide acceptance alone. Option A treats mitigation as though it removed the risk. Option D pursues zero risk, which is neither achievable nor proportionate. Option C is a governance failure.

### Scenario 2 — Technically sound, organizationally unready

**Background:** A government department's target architecture is well-formed and approved, but the readiness assessment shows low scores on sponsorship, governance, and capacity to execute. Delivery is due to start next month.

**Question:** What is the MOST appropriate action?

- A) Proceed as planned; readiness will improve once delivery demonstrates value
- B) Cancel the programme
- C) **Treat the low readiness factors as business transformation risks, define mitigating actions with owners and timelines, re-sequence the roadmap so early increments build readiness, and take the residual risk to governance before delivery starts** ✓ (5 points)
- D) Escalate to the minister to mandate compliance (0 points)

**Reasoning the assessor expects:** readiness factors are risk inputs, and the correct response converts them into managed risks with mitigation and re-sequencing — the roadmap is an instrument for building readiness, not just for delivering technology. Option A is the classic transformation failure. Option B is disproportionate. Option D substitutes authority for capability, which does not create sponsorship, governance, or capacity.

---

## 10. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Initial vs Residual risk | Initial = **before** mitigation; Residual = **after** — and residual is what gets accepted |
| Mitigation vs elimination | Mitigation **reduces**; risk is never eliminated |
| Effect vs Frequency scales | Effect = **Catastrophic/Critical/Marginal/Negligible**; Frequency = **Frequent/Likely/Occasional/Seldom/Unlikely** |
| Effect scale vs impact level | Impact level = **Extremely High / High / Moderate / Low** |
| Risk vs issue | A risk **might** happen; an issue **has** happened |
| Who accepts risk | **Governance / the Architecture Board** — never the architect alone |
| Where monitored | **Phase G** |
| Transformation vs project risk | Transformation = can the **enterprise absorb it**; project = can the **work be done** |

---

## 11. 30-Second Memory Aid

**Two levels — "Before and After":** Initial (before mitigation) → **Residual** (after mitigation, and the one that gets signed).

**Two axes — "How bad × How often":** Effect × Frequency → one of **E / H / M / L**.

**Five activities — "C-I-A-M-M":** **C**lassify · **I**dentify · **A**ssess (initial) · **M**itigate (→ residual) · **M**onitor.

```
+======================================================================+
| RISK MANAGEMENT - ONE BOX                                            |
+======================================================================+
| PROCESS: Classify -> Identify -> Initial assessment                  |
|          -> Mitigate -> RESIDUAL assessment -> Monitor               |
+======================================================================+
| EFFECT   : Catastrophic | Critical | Marginal | Negligible           |
| FREQUENCY: Frequent | Likely | Occasional | Seldom | Unlikely        |
| IMPACT   : EXTREMELY HIGH | HIGH | MODERATE | LOW                    |
+======================================================================+
| ADM: A = identify + initial assess (Capability Assessment)           |
|      E = Implementation Factor Assessment & Deduction Matrix         |
|      F = prioritise on value + RISK + dependency                     |
|      G = MONITOR residual risk during implementation                 |
+======================================================================+
| x Mitigation does not eliminate risk                                 |
| x The BOARD accepts residual risk, not the architect                 |
+======================================================================+
```

---

## 12. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Initial level of risk** | Risk categorisation prior to determining and implementing mitigating actions | NOT the risk you accept |
| **Residual level of risk** | Risk categorisation after mitigating actions are applied | NOT zero risk |
| **Effect** | Severity of impact if the risk occurs | NOT the same as the combined impact level |
| **Frequency** | Likelihood of occurrence | NOT effect |
| **Risk mitigation** | Actions taken to reduce risk to an acceptable residual level | NOT elimination |
| **Business transformation risk** | Risk that the enterprise cannot absorb or sustain the change | NOT architecture project risk |

---

## 13. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | Initial vs residual; the two classification axes; the four impact levels | What to do with an unacceptable residual risk or an unready organization |
| **Typical stem** | "The risk remaining after mitigation is called…" | "The sponsor will not accept the residual risk. What should the architect do?" |
| **Correct-answer signal** | Residual; effect × frequency; E/H/M/L | Make the trade-off visible and route acceptance through **governance** |
| **Distractor style** | Swapping effect and frequency scales; inventing categories like "Severe" | The architect accepting or dismissing risk alone; pursuing zero risk at any cost |

**Flag:** Foundation tests **vocabulary precision** — the effect scale and the impact scale look similar and are deliberately swapped in distractors. Practitioner tests **who decides**: the architect quantifies and presents; **governance accepts**.

---

> *TOGAF® is a registered trademark of The Open Group.*
> **Back to:** [00_Master_Index.md](00_Master_Index.md) · **Related:** [07](07_Phase_A_Architecture_Vision.md) · [12](12_Phase_E_Opportunities_Solutions.md) · [13](13_Phase_F_Migration_Planning.md) · [25](25_Architecture_Governance.md) · [31](31_Business_Scenarios_Readiness.md)
