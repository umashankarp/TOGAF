# 32 — Security Architecture and the ADM

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> **Source:** The Open Group, *TOGAF® Standard, 10th Edition — Applying the ADM*; TOGAF Series Guide, *Integrating Risk and Security within a TOGAF Enterprise Architecture*
> https://pubs.opengroup.org/togaf-standard/
> *TOGAF® is a registered trademark of The Open Group.*

---

## 1. The Single Most Important Fact

> **Security is a cross-cutting concern, not an architecture domain.**

The four architecture domains are **Business, Data, Application, Technology (BDAT)**. Security is **not** a fifth domain — it is a concern addressed **within and across all four**, at every phase of the ADM.

This is tested directly at Foundation ("Which of the following is NOT one of the four architecture domains?" → Security) and indirectly at Practitioner (any option that proposes a separate, parallel "security architecture" disconnected from the ADM is designed to be wrong).

---

## 2. Definition

**Security architecture** is the set of structures, controls, and decisions that protect the enterprise's assets and enable it to manage security risk to an acceptable residual level, expressed through the same architecture domains and ADM phases as all other architecture work.

**The problem it solves:** when security is treated as a late gate — a review before go-live — it can only reject, not shape. Costly rework, unmanaged residual risk, and adversarial relationships follow. Embedding security in every ADM phase means constraints are known while the design is still cheap to change.

---

## 3. Core Security Concepts for the Exam

| Concept | Meaning | Note |
|---------|---------|------|
| **Confidentiality, Integrity, Availability (CIA)** | The classic triad of security objectives | Availability is a security concern, not just an operational one |
| **Authentication** | Establishing who or what a party is | Distinct from authorization |
| **Authorization** | Determining what an authenticated party may do | The pair is a frequent distractor swap |
| **Audit** | Recording what was done, by whom, and when | Enables accountability and non-repudiation |
| **Assurance** | Confidence that controls work as intended | Evidence, not assertion |
| **Asset protection** | Safeguarding the things of value | Assets must first be identified and classified |
| **Administration** | Managing security capability over the lifecycle | Where many designs fail in practice |
| **Security policy** | The enterprise's stated security rules | A **policy**, not a principle and not a requirement |
| **Security domain / trust boundary** | A region under uniform security policy, and the boundary between regions | Boundaries are where controls concentrate |
| **Security classification** | Grading of assets and data by sensitivity | Drives control selection |

---

## 4. Security Through the ADM — Phase by Phase

| Phase | Security activity |
|-------|------------------|
| **Preliminary** | Establish the security policy context, applicable regulation, security principles, and the security architect's role in governance; add security to the tailored framework and metamodel |
| **A — Vision** | Identify security stakeholders and their concerns; capture high-level security requirements and constraints; identify security-related risks in the readiness assessment |
| **B — Business** | Identify assets and their business criticality; determine business security requirements, regulatory obligations, and accountability for data |
| **C — Data** | Data classification, ownership, privacy, retention, sovereignty; where data crosses trust boundaries; the **Data Security diagram** |
| **C — Application** | Application-level access control, segregation of duties, secure interfaces, and inter-application trust |
| **D — Technology** | Platform, network, and infrastructure controls; security services; standards compliance checked against the **SIB** |
| **E — Opportunities & Solutions** | Select SBBs that satisfy the security ABBs; ensure each Transition Architecture is **securable in its own right** |
| **F — Migration Planning** | Sequence so that no transition state leaves an unacceptable exposure; plan control migration alongside functional migration |
| **G — Implementation Governance** | Security compliance review; deviations require a **time-limited dispensation** with remediation; monitor residual security risk |
| **H — Change Management** | Monitor the threat landscape; a material change in threat or regulation may trigger a new ADM cycle |

> **The Phase F point is the one candidates miss:** an intermediate state that is functionally sensible but leaves data exposed is not an acceptable Transition Architecture.

---

## 5. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to security architecture |
|--------|----------------------------------------|
| **ADM** | Security is addressed in **every** phase, not concentrated in one |
| **Architecture Content Framework** | Security appears in domain artifacts (e.g. Data Security diagram) rather than in a separate security deliverable set |
| **Content Metamodel** | Security entities and attributes extend the standard metamodel; classification attaches to data entities |
| **Enterprise Continuum** | Security patterns and standards (ISO 27001, NIST, sector rules) sit at Common Systems and Industry levels — reuse before designing |
| **Architecture Repository** | Mandated security standards live in the **SIB**; security patterns in the **Reference Library** |
| **Architecture Governance** | Security compliance is assessed in Phase G; deviations flow through the dispensation process to the Architecture Board |
| **Risk Management** | Security risk is managed with the standard technique — **initial → mitigation → residual**, with governance accepting the residual |
| **Capability-Based Planning** | Security is a capability with its own increments and dimensions, not a bolt-on |

---

## 6. Common Mistakes

| # | Mistake | Why it is wrong |
|---|---------|-----------------|
| 1 | Calling Security a fifth architecture domain | The domains are **BDAT**; security is cross-cutting |
| 2 | Engaging security only at Phase G | By then it can only reject; embed from the Preliminary Phase |
| 3 | Running a separate security architecture in parallel | It must be integrated into the same ADM and artifacts |
| 4 | Confusing authentication and authorization | Who you are vs what you may do |
| 5 | Treating security policy as an architecture principle | Policy **mandates**; principle **guides** |
| 6 | Permanent security exceptions | Dispensations are **time-limited and conditional** |
| 7 | Ignoring security in Transition Architectures | Every intermediate state must be securable |
| 8 | Assuming compliance equals security | A compliant architecture can still carry unacceptable risk |
| 9 | Architect accepting residual security risk alone | Acceptance is a **governance** decision |
| 10 | Security requirements not traced | They are architecture requirements and must be traceable like any other |

---

## 7. Foundation Exam Questions

**Q1.** In TOGAF, security is BEST described as:
- A) The fifth architecture domain
- B) **A cross-cutting concern addressed across all four architecture domains and all ADM phases** ✓
- C) A Phase G activity only
- D) A component of the Technical Reference Model

**Q2.** Which pair is correctly distinguished?
- A) Authentication determines what a party may do; authorization establishes identity
- B) **Authentication establishes identity; authorization determines what the party may do** ✓
- C) Both terms mean the same thing
- D) Authorization is a subset of audit

**Q3.** Mandated security standards that new architectures must comply with are held in:
- A) The Reference Library
- B) **The Standards Information Base (SIB)** ✓
- C) The Governance Log
- D) The Architecture Metamodel

**Q4.** A project cannot meet a mandated security standard before a fixed regulatory deadline. The correct governance route is:
- A) Permanently exempt the project
- B) **Request a time-limited, conditional dispensation from the Architecture Board, with remediation conditions recorded in the Governance Log** ✓
- C) Allow the architect to approve the deviation
- D) Remove the standard from the SIB

**Q5.** Data classification, ownership, and retention are primarily addressed in:
- A) Phase B
- B) **Phase C (Data Architecture)** ✓
- C) Phase E
- D) Phase H

**Q6.** Acceptance of residual security risk is the responsibility of:
- A) The lead architect
- B) The delivery team
- C) **Governance — the Architecture Board or its delegated authority** ✓
- D) The security vendor

---

## 8. Practitioner Scenarios

### Scenario 1 — Security engaged too late

**Background:** A bank's target architecture completed Phase D and entered Phase E. The security function has now reviewed it for the first time and objects that customer data crosses a trust boundary into a third-party analytics platform without adequate controls. The programme is under deadline pressure.

**Question:** What should the architect do?

- A) Proceed to Phase F and address security during implementation
- B) **Assess the exposure with the security stakeholders, revisit the affected Phase C/D decisions through the Requirements Management process, adjust the architecture or add controls, and take the residual risk to the Architecture Board — while addressing the root cause by engaging security from Phase A in future cycles** ✓ (5 points)
- C) Grant a permanent exception so the deadline is met
- D) Halt the programme until security has reviewed everything (0 points)

**Reasoning the assessor expects:** the finding is a legitimate architecture requirement discovered late, so it flows through Requirements Management back into the affected phases — not into implementation as an afterthought. The residual risk goes to governance for acceptance. The strongest answers also name the systemic fix: security is a Phase A stakeholder. Option C is never correct (no permanent exceptions). Option D is disproportionate and ignores that the exposure is specific and localised.

### Scenario 2 — The insecure intermediate state

**Background:** A health provider's roadmap has three Transition Architectures. Transition 2 temporarily replicates identifiable patient data into a staging environment with weaker controls for four months, purely to simplify the migration sequence.

**Question:** What is the MOST appropriate response?

- A) Accept it — it is temporary and simplifies delivery
- B) **Re-sequence the transitions so no intermediate state creates unacceptable exposure, or add compensating controls to Transition 2 so it is securable; assess the residual risk and obtain governance acceptance before proceeding** ✓ (5 points)
- C) Document it as a known issue and continue
- D) Escalate to the regulator for permission (0 points)

**Reasoning the assessor expects:** every Transition Architecture must be a **coherent, operable, and securable** state in its own right — "temporary" does not suspend that requirement, and four months of weakened controls over identifiable health data is a material exposure. The remedy is architectural: re-sequence or compensate, then govern the residual. Option A misunderstands what a Transition Architecture is. Option C records the problem without managing it. Option D outsources an internal architecture decision.

---

## 9. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Security as a domain | The domains are **BDAT** — security is **cross-cutting** |
| Authentication vs Authorization | **Who you are** vs **what you may do** |
| Security policy vs principle | Policy **mandates**; principle **guides** |
| Security standard location | Mandated standards → **SIB**; patterns → **Reference Library** |
| Dispensation for security | **Time-limited and conditional**, never permanent |
| Where security starts | **Preliminary / Phase A**, not Phase G |
| Compliance vs security | Compliant is not automatically secure |
| Who accepts residual risk | **Governance**, not the architect |

---

## 10. 30-Second Memory Aid

**Domain rule — "BDAT, and security runs through all four."**

**The pair — "AuthN = who; AuthZ = what."**

**Every phase test — "What could go wrong here, and who accepts it?"**

```
+======================================================================+
| SECURITY AND THE ADM - ONE BOX                                       |
+======================================================================+
| SECURITY IS A CROSS-CUTTING CONCERN - NOT A FIFTH DOMAIN             |
+======================================================================+
| PRELIM : security policy context, regulation, principles, roles      |
| A      : security stakeholders + concerns + high-level requirements  |
| B      : assets, criticality, regulatory obligations, accountability |
| C-DATA : classification, ownership, privacy, retention, sovereignty  |
| C-APP  : access control, segregation of duties, secure interfaces    |
| D      : platform/network controls; check against the SIB            |
| E      : SBBs satisfy security ABBs; each transition SECURABLE       |
| F      : sequence so no interim state is unacceptably exposed        |
| G      : compliance review; TIME-LIMITED dispensations; monitor      |
| H      : threat + regulatory change may trigger a new cycle          |
+======================================================================+
| CIA: Confidentiality - Integrity - Availability                      |
| AuthN (who) != AuthZ (what)                                          |
| RESIDUAL security risk is accepted by GOVERNANCE                     |
+======================================================================+
```

---

## 11. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Security architecture** | Structures and controls protecting assets, integrated across all domains and phases | NOT a fifth architecture domain; NOT a parallel process |
| **Authentication** | Establishing identity | NOT authorization |
| **Authorization** | Determining permitted actions | NOT authentication |
| **Security policy** | Mandated enterprise security rules | NOT an architecture principle |
| **Trust boundary** | Border between security domains under different policy | NOT a network boundary necessarily |
| **Security dispensation** | Time-limited, conditional permission to deviate | NOT a permanent exemption |

---

## 12. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | That security is cross-cutting; term precision; where standards live | What to do about a security finding under delivery pressure |
| **Typical stem** | "Which is NOT one of the four architecture domains?" | "Customer data crosses a trust boundary to a third party. What should the architect do?" |
| **Correct-answer signal** | Security is cross-cutting across BDAT and all phases | Route through Requirements Management and governance; time-limited dispensation if needed |
| **Distractor style** | Listing Security as a domain; swapping authN/authZ | Permanent exceptions, silent acceptance, or halting everything |

**Flag:** "Security is not a domain" is among the highest-frequency Foundation facts in the whole syllabus. At Practitioner level the recurring shape is **security discovered late** — and the expected answer always combines an architectural fix, a governed residual-risk decision, and (in the best answers) engaging security earlier next cycle.

---

> *TOGAF® is a registered trademark of The Open Group.*
> **Back to:** [00_Master_Index.md](00_Master_Index.md) · **Related:** [09](09_Phase_C_Data_Architecture.md) · [14](14_Phase_G_Implementation_Governance.md) · [25](25_Architecture_Governance.md) · [30](30_Risk_Management.md)
