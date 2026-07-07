# 11 — Phase D: Technology Architecture

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Merged from: `10_Phase_D_Technology_Architecture.md` + `Session_08_Phase_D_Technology_Architecture.md`

---

## 1. Definition

**Phase D (Technology Architecture)** develops the architecture for the technology infrastructure —
hardware, software platforms, networks, cloud environments, and technology standards — that
support the applications defined in Phase C.

It answers: *"Where does everything run, and what infrastructure is needed to host the applications
and data from Phase C?"*

> Phase D **completes the ADD**: by its end, all four BDAT domains have Baseline + Target + Gap
> Analysis, ready for Phase E. Use the **TRM as a completeness checklist** (a starting point, not a
> prescriptive mandate).

---

## 2. Purpose

1. Describe the **baseline** technology (existing infrastructure, platforms, hosting).
2. Describe the **target** technology (cloud, on-premise, hybrid, edge).
3. Define **technology standards** (approved platforms, versions, protocols).
4. **Map applications to technology** (which app runs on which platform).
5. Address **non-functional requirements** (performance, availability, security, scalability).
6. Align to **technology principles** from the Preliminary Phase.

---

## 3. Core Concepts

### Four Technology Domains

```
COMPUTE   : Servers, cloud, containers (VMs, Kubernetes, serverless)
NETWORK   : LAN, WAN, Internet, VPN, SD-WAN, load balancers, DNS, CDN, API GW
STORAGE   : Block, file, object storage; database servers; data lakes
SECURITY  : Firewalls, IAM, encryption, SIEM, PAM, Zero Trust, PKI, DLP
            (cross-cutting — NOT a standalone layer)
```

### Cloud Deployment Models

| Model | When Used |
|-------|-----------|
| On-Premise | Regulatory mandated; highest control |
| Private Cloud | Data sovereignty; custom security |
| Public Cloud | Cost efficiency; scalability |
| Hybrid Cloud | Gradual migration; regulatory mix |
| Multi-Cloud | Avoid lock-in; best of breed |
| Edge Computing | IoT, real-time, latency-sensitive |

### Non-Functional Requirements (NFRs) → Technology

| NFR | Technology Consideration |
|-----|-------------------------|
| Availability | Redundancy, failover, DR site, uptime SLAs |
| Performance | Load balancing, CDN, caching, indexing |
| Scalability | Auto-scaling, serverless, elastic resources |
| Security | IAM, encryption at rest/in transit, zero trust |
| Compliance | Data residency, audit logging, encryption standards |
| Disaster Recovery | RTO, RPO, backup strategy, geographic redundancy |

---

## 4. Activities and Inputs/Outputs

```
1. Select reference models (TRM, cloud reference architectures)
2. Develop Baseline Technology Architecture (inventory, hosting, network, lifecycle)
3. Develop Target Technology Architecture (hosting/cloud strategy, network, security)
4. Gap Analysis (Technology): retire / provision / migrate
5. Map applications to technology (containers, VMs, serverless, bare metal)
6. Produce artifacts; 7. Architecture Board review
```

| Inputs | Outputs |
|--------|---------|
| Architecture Vision (A), Business (B), Info Systems (C) | ADD — Technology section (**completes the ADD**) |
| Technology Principles (Preliminary) | Architecture Requirements Spec (NFRs) |
| Standards Information Base (SIB) | Technology Gap Analysis |
| TOGAF TRM (Enterprise Continuum) | Updated SIB (new standards) |
| Vendor reference architectures; IT asset inventory | Technology ABBs |

---

## 5. Key Artifacts

| Type | Artifact |
|------|----------|
| **Catalog** | Technology Standards Catalogue; Technology Portfolio Catalogue |
| **Matrix** | Application/Technology Matrix; Technology/Organization Matrix |
| **Diagram** | Environment and Location; Platform Decomposition; Network Computing; Networked Computing/Hardware; Communications Engineering |

### Application → Technology Mapping (the key C→D linkage)

```
APPLICATION (Phase C)      runs on   TECHNOLOGY (Phase D)
Core Banking API           ------>   Azure AKS (Kubernetes)
Customer Portal            ------>   Azure App Service
Analytics Platform         ------>   Azure Synapse Analytics
Core Banking DB            ------>   Azure SQL Managed Instance
Secured via API Management, Private Link, Entra ID, Key Vault
```

---

## 6. Technology Standards and the SIB

Phase D is tightly linked to the **Standards Information Base**. Technology lifecycle statuses:

```
EMERGING  = being evaluated (e.g., WebAssembly)
CURRENT   = approved for use (e.g., AKS, Python 3.11)
RETIRING  = no new projects; migrate away (e.g., CentOS 7)
RETIRED   = forbidden, no exceptions (e.g., Windows Server 2008)
```

---

## 7. Real-World Examples

- **Banking:** baseline = 3 data centers, 480 VMware VMs, perimeter security; target = Azure
  Landing Zone, 80% workloads on Azure, mainframe retained on-prem with Direct Connect, Zero Trust
  (Entra ID + Defender), Azure Virtual WAN.
- **Healthcare:** target = NHS-approved Azure UK regions, encrypted backups, HSCN network, 99.9%
  EPR SLA; UK data residency mandatory; DCB0129 safety standard.
- **Retail:** target = AWS (eu-west-1 primary, eu-west-2 DR), ECS Fargate microservices, Aurora
  multi-AZ, CloudFront CDN, Route 53 failover, AWS WAF.
- **Government:** target = G-Cloud for non-sensitive, Crown Hosting for OFFICIAL-SENSITIVE, UK data
  residency, Cyber Essentials+, NCSC Cloud Security Principles.

---

## 8. Common Mistakes

| Mistake | Correct Approach |
|---------|-----------------|
| Starting Phase D before Phase C | Always B → C → D in sequence |
| Choosing products too early | Define ABBs first; map to SBBs in Phase E |
| Ignoring NFRs | Explicitly address availability, performance, security, scalability |
| Not consulting the SIB | SIB is mandatory reference before selection |
| No disaster recovery | DR is always part of the target |
| Treating Technology as most important domain | Business is the foundation domain |

---

## 9. Frequently Confused Concepts

1. **ABB vs SBB** — technology-agnostic capability (D) vs specific product (E).
2. **Phase C vs Phase D** — logical systems vs the platform they run on.
3. **TRM as checklist vs mandate** — a completeness guide, not prescriptive.
4. **Security as cross-cutting vs a layer** — it wraps all domains.
5. **Architecture (Phase D) vs infrastructure project** — target/standards vs implementation.

---

## 10. Foundation Exam Questions

**Q1.** Phase D primarily addresses:
- A) Business process redesign  B) Application rationalization  C) **Technology infrastructure, platforms, and hosting** ✓  D) Data governance

**Q2.** Which is a Phase D artifact?
- A) Business Capability Map  B) Data Entity Catalogue  C) **Network Computing Diagram** ✓  D) Application Portfolio Catalogue

**Q3.** Phase D uses the SIB primarily to:
- A) Identify capabilities
- B) Define data governance
- C) **Check which technology products are approved and their lifecycle status** ✓
- D) Plan application migrations

**Q4.** The Application/Technology Matrix shows:
- A) Which users access apps
- B) **Which applications run on which technology platforms** ✓
- C) Which entities belong to which apps
- D) Which processes use which capabilities

**Q5.** Which model is used as a completeness checklist in Phase D?
- A) III-RM  B) ACMM  C) **TRM** ✓  D) Business Capability Map

**Q6.** After Phase D, the architect proceeds to:
- A) Phase C  B) Phase B  C) Phase G  D) **Phase E** ✓

---

## 11. Practitioner Scenario

**Scenario:** Completing Phase D for a bank. Infra team proposes all-Azure; CISO demands Zero Trust;
CFO caps cloud cost; IT Ops says the mainframe (50M txn/day) cannot move. THREE most important
architectural decisions?

- A) **Hybrid: Azure for new workloads, mainframe retained on-prem with Direct Connect** ✓
- B) Immediately decommission the mainframe
- C) **Implement Zero Trust (Entra ID, conditional access, private endpoints)** ✓
- D) Pick the cheapest VM sizes
- E) **Define NFRs for mainframe integration (latency, throughput, availability)** ✓

**Why A, C, E:** "Cloud-first" ≠ "cloud-only"; the mainframe constraint dictates hybrid. Zero Trust
is a mandatory security requirement. Integration NFRs drive the design. B is a Phase E/F decision;
D is an implementation detail.

---

## 12. Interview Questions

1. **What does Phase D produce and how does it relate to Phase C?** — Technology architecture
   mapping Phase C apps to where they run.
2. **Which NFRs does Phase D address?** — Availability, performance, scalability, security,
   compliance, disaster recovery.
3. **How does cloud factor into a modern Phase D?** — Defines cloud strategy using provider
   reference architectures; IaC and auto-scaling patterns.
4. **What is the Technology Standards Catalogue?** — SIB catalog of approved/prohibited technologies
   with lifecycle status.
5. **Phase D vs an IT infrastructure project?** — Architecture (target/standards/principles) vs
   implementation.

---

## 13. Five-Minute Revision Sheet

```
+======================================================================+
|            PHASE D: TECHNOLOGY ARCHITECTURE — REVISION SHEET        |
+======================================================================+
| PURPOSE: Baseline + Target Technology Architecture + Gap Analysis    |
|   COMPLETES the ADD across all four BDAT domains                    |
+----------------------------------------------------------------------+
| DOMAINS: Compute · Network · Storage · Security (cross-cutting)      |
| CLOUD: On-prem / Private / Public / Hybrid / Multi / Edge            |
| NFRs: availability · performance · scalability · security · DR      |
+----------------------------------------------------------------------+
| USE THE TRM AS A COMPLETENESS CHECKLIST (starting point, not mandate)|
| SIB lifecycle: Emerging -> Current -> Retiring -> Retired            |
+----------------------------------------------------------------------+
| EXAM TRAPS:                                                          |
|   x Technology is NOT the most important domain (Business is)      |
|   x TRM is a starting point, not prescriptive                     |
|   x Security is cross-cutting, not a standalone layer             |
|   x Define ABBs first; map to SBBs (products) in Phase E          |
+======================================================================+
```
