# 11 — Phase D: Technology Architecture

> **TOGAF 10 — Consolidated Study Guide** · Foundation & Practitioner
> Source: https://pubs.opengroup.org/togaf-standard/adm/chap10.html
> Also: https://www.opengroup.org/togaf | https://pubs.opengroup.org/togaf-standard/

---

## 1. Definition and Strategic Importance

**Phase D (Technology Architecture)** develops the architecture for the technology infrastructure that hosts, connects, and operates the application components defined in Phase C. It defines the hardware, software platforms, middleware, networking, cloud infrastructure, and operational technology needed to deliver the target application and data architectures.

**Position in the ADM:** Phase D is the THIRD domain phase, following:
- Phase B: Business Architecture (what the business does)
- Phase C-Data: Data Architecture (what data is needed)
- Phase C-App: Application Architecture (what applications manage the data)
- **Phase D: Technology Architecture (what infrastructure runs the applications)**

**Strategic Importance:**
- Translates logical application components (Phase C) into physical, deployable technology stacks
- Defines the Physical Data Model (technology-specific: tables, indexes, partitioning, storage engines) — this is the Phase D deliverable, NOT Phase C
- Determines cloud strategy: public, private, hybrid, multi-cloud
- Establishes infrastructure standards, platforms, and technology standards that become enterprise constraints
- Drives capital expenditure and operational expenditure (CapEx/OpEx) decisions
- Ensures non-functional requirements (performance, availability, scalability, security, disaster recovery) are architecturally satisfied
- Provides the technology baseline for Phase E–H migration and implementation planning

**TOGAF 10 Context:** TOGAF 10 (The Open Group, April 2022) explicitly incorporates cloud-native infrastructure patterns, Infrastructure as Code (IaC), containerisation (Kubernetes), and zero-trust security architecture as valid Phase D patterns.

---

## Official Steps of Phase D (TOGAF 10)

> Step names as given in the TOGAF Standard, 10th Edition (*Architecture Development Method*, C220, 2022). Explanations are summaries in this guide's own words. Learn the step names and their order: Part 1 questions often use them.

| # | Step | What it means |
|---|---|---|
| 1 | **Select Reference Models, Viewpoints, and Tools** | Choose technology reference models, viewpoints and tools. |
| 2 | **Develop Baseline Technology Architecture Description** | Describe the current technology, as far as needed. |
| 3 | **Develop Target Technology Architecture Description** | Describe the required technology architecture. |
| 4 | **Perform Gap Analysis** | Find the gaps between Baseline and Target technology architecture. |
| 5 | **Define Candidate Roadmap Components** | Turn the technology gaps into candidate roadmap components. |
| 6 | **Resolve Impacts Across the Architecture Landscape** | Check effects on other architectures and the wider landscape. |
| 7 | **Conduct Formal Stakeholder Review** | Review the technology architecture with stakeholders. |
| 8 | **Finalize the Technology Architecture** | Complete building blocks, standards and documentation. |
| 9 | **Create/Update the Architecture Definition Document** | Record the technology architecture in the Architecture Definition Document. |

Phase D's approach section in TOGAF 10 includes **emerging technologies**: new technology can be a driver of change, not just an implementation choice.

---

## 2. Where Technology Architecture Fits in the ADM Flow

```
Phase A: Architecture Vision
        |
        v
Phase B: Business Architecture
  (Capabilities, processes, functions)
        |
        v
Phase C-Data: Data Architecture
  (Entities, logical data model, governance)
        |
        v
Phase C-App: Application Architecture
  (Logical application components, interfaces)
        |
        v
Phase D: TECHNOLOGY Architecture       <== YOU ARE HERE
  (Physical infrastructure, platforms, networks)
        |
        v
Phase E: Opportunities and Solutions
  (Implementation candidates, work packages)
        |
        v
Phase F → G → H (Migration, Governance, Change)
```

**Key transition from Phase C to Phase D:**
- Phase C defines LOGICAL application components → Phase D defines PHYSICAL technology components that host them
- Phase C defines the Logical Data Model → Phase D defines the Physical Data Model (tables, indexes, partitioning)
- Phase C defines integration patterns (API, event) → Phase D defines the physical middleware (API gateway products, message broker infrastructure)

---

## 3. Core Technology Architecture Concepts

| Concept | Definition | Exam Significance |
|---|---|---|
| **Technology Component** | A unit of technology infrastructure (server, network switch, database engine, middleware) | Basic unit of Technology Architecture |
| **Physical Application Component** | A specific technology product implementing a logical application (e.g., Oracle Database implementing "Data Store") | Phase D — maps logical (Phase C) to physical |
| **Physical Data Model** | Technology-specific: tables, columns, indexes, partitioning, storage format | Phase D deliverable — NOT Phase C |
| **Technology Platform** | A combination of hardware and software that applications run on (e.g., Kubernetes cluster, AWS EC2) | Defined in Phase D |
| **Infrastructure as Code (IaC)** | Technology infrastructure defined and managed via code (Terraform, Ansible, CloudFormation) | Modern Phase D delivery pattern |
| **Zero-Trust Architecture** | Security model: no implicit trust; verify every access request explicitly | TOGAF 10 security architecture pattern |
| **Containerisation** | Applications packaged in containers (Docker); orchestrated by Kubernetes | Modern Phase D deployment pattern |
| **Technology Standard** | An approved technology product or version for use within the enterprise | Technology Standards Catalogue artifact |
| **Non-Functional Requirement (NFR)** | Performance, availability, scalability, security, disaster recovery requirements | Phase D must satisfy all NFRs from Phase A |
| **Technology Reference Model (TRM)** | TOGAF's reference model for technology infrastructure; part of the Foundation Architecture | Used in Phase D to select technology building blocks |
| **TOGAF TRM** | Two-part model: application platform + communications infrastructure | Informs Phase D technology selection |
| **Recovery Time Objective (RTO)** | Maximum acceptable time for system restoration after failure | NFR that drives resilience architecture |
| **Recovery Point Objective (RPO)** | Maximum acceptable data loss measured in time | NFR that drives backup and replication architecture |
| **Service Level Agreement (SLA)** | Formal agreement on availability, performance, and support | Drives technology architecture decisions |

---

## 4. TOGAF Technology Reference Model (TRM)

The **TOGAF Technology Reference Model (TRM)** is a fundamental reference model in the Foundation Architecture (lowest level of the Enterprise Continuum). It provides a taxonomy and classification of technology infrastructure components.

### 4.1 TRM Structure

The TRM has two primary components:

**1. Application Platform:**
The generic set of services (platform services) that applications use. Categories include:
- Data Interchange Services
- Data Management Services
- Graphics and Imaging Services
- Internationalization Services
- Location and Directory Services
- Network Services
- Operating System Services
- Software Engineering Services
- Transaction Processing Services
- User Interface Services
- Security Services
- System and Network Management Services

**2. Communications Infrastructure:**
The networking infrastructure that connects application platforms:
- Wide Area Networks (WAN)
- Local Area Networks (LAN)
- Telecommunications networks
- Internet connectivity

### 4.2 How TRM Is Used in Phase D

1. Use the TRM taxonomy to classify technology components in the Technology Component Catalogue
2. Map logical application components (Phase C) to TRM platform service categories
3. Select specific technology products for each TRM service category
4. Identify gaps: where TRM services are needed but no approved technology exists

---

## 5. Phase D Activities — Nine-Step Structure

Every domain phase follows the same nine-step universal structure:

| Step | Activity | Key Output |
|---|---|---|
| 1 | Select reference models, viewpoints, tools | TRM identified; technology viewpoints selected |
| 2 | Develop Baseline Technology Architecture | Current-state: Technology Component Catalogue; platform inventory |
| 3 | Develop Target Technology Architecture | Future-state: target platforms, cloud strategy, network architecture |
| 4 | Perform Gap Analysis (REAP) | Technology Component Gap Analysis |
| 5 | Define candidate roadmap components | Infrastructure migration work packages; cloud migration plan |
| 6 | Resolve impacts across the Architecture Landscape | Impacts on application architecture, security, operations |
| 7 | Conduct formal stakeholder review | IT leadership, security, operations; concerns documented |
| 8 | Finalise Technology Architecture | Approved Baseline and Target Technology Architecture descriptions |
| 9 | Create Technology Architecture document (ADD section) | ADD — Technology Architecture section completed |

---

## 6. Inputs and Outputs

### 6.1 Key Inputs to Phase D

| Input | Source |
|---|---|
| Application Architecture Document (baseline + target) | Phase C — Application Architecture |
| Data Architecture Document | Phase C — Data Architecture |
| Business Architecture Document | Phase B |
| Architecture Vision | Phase A |
| Architecture Principles | Preliminary Phase |
| Non-Functional Requirements | Phase A (stakeholder concerns); Phase B/C (refined) |
| Technology Standards Catalogue (current) | Architecture Repository |
| IT Asset Inventory | Enterprise (hardware, software, licences) |
| Vendor roadmaps and product lifecycle data | Vendor relationships |

### 6.2 Key Outputs from Phase D

| Output | Description |
|---|---|
| **Technology Architecture Document (ADD section)** | Primary deliverable: baseline + target + gap analysis |
| **Technology Component Catalogue** | All technology components: hardware, software, middleware, network |
| **Technology Standards Catalogue** | Approved technology products and versions for enterprise use |
| **Physical Data Model** | Technology-specific: tables, indexes, partitioning, storage format |
| **Physical Application Component Catalogue** | Specific product instances implementing logical components (e.g., "Apache Kafka 3.6") |
| **Technology Portfolio Gap Analysis** | REAP applied to technology components |
| **Network Computing Diagram** | Physical network topology: data centres, cloud regions, connectivity |
| **Environments and Locations Diagram** | Where technology components are deployed geographically |
| **Architecture Requirements Specification (updated)** | Technology constraints added |

---

## 7. Key Artifacts

### 7.1 Catalogs

| Catalog | Contents |
|---|---|
| **Technology Component Catalogue** | All technology components: type, product, version, vendor, lifecycle status, owner |
| **Technology Standards Catalogue** | Approved standards: category, product, version, status (strategic/tactical/retiring), review date |
| **Physical Application Component Catalogue** | Logical application components mapped to specific product implementations |

### 7.2 Matrices

| Matrix | Contents |
|---|---|
| **Application / Technology Matrix** | Maps application components to the technology components that host/support them |
| **Technology / Organisation Matrix** | Maps technology components to the business units they serve |

### 7.3 Diagrams

| Diagram | Purpose |
|---|---|
| **Environments and Locations Diagram** | Geographic distribution of technology components; data centres, cloud regions |
| **Platform Decomposition Diagram** | Decomposition of technology platforms into components |
| **Network Computing Diagram** | Physical network topology: LANs, WANs, cloud connectivity, DMZ |
| **Communications Engineering Diagram** | Network protocols, bandwidth, latency, QoS requirements |
| **Physical Data Architecture Diagram** | Physical storage layout, database clusters, replication topology |

---

## 8. Physical Data Model — Phase D Deliverable

One of the most frequently examined distinctions:

| Aspect | Logical Data Model (Phase C) | Physical Data Model (Phase D) |
|---|---|---|
| **Technology** | Technology-INDEPENDENT | Technology-SPECIFIC (Oracle, PostgreSQL, MongoDB, etc.) |
| **Content** | Entities, attributes, relationships, cardinality | Tables, columns, data types, indexes, partitioning, foreign keys |
| **Purpose** | Defines WHAT data is needed | Defines HOW data is stored in a specific technology |
| **Audience** | Business stakeholders + architects | Database administrators + developers |
| **Phase** | Phase C — Data Architecture | Phase D — Technology Architecture |

**Physical Data Model design decisions (Phase D):**
- Normalisation vs denormalisation trade-off (performance vs data integrity)
- Indexing strategy (B-tree, hash, full-text, columnar)
- Partitioning strategy (range, list, hash — for large tables)
- Replication topology (primary/replica, multi-primary, geo-replication)
- Storage engine selection (InnoDB, RocksDB, columnar stores)
- Data compression and encryption at rest

---

## 9. Cloud Architecture in Phase D

Modern Technology Architecture must explicitly define the cloud strategy:

### 9.1 Cloud Deployment Models

| Model | Description | Architecture Considerations |
|---|---|---|
| **Public Cloud (IaaS)** | Enterprise manages applications on cloud infrastructure (AWS EC2, Azure VMs, GCP Compute) | Cost model: OpEx; elastic scaling; shared responsibility model |
| **Public Cloud (PaaS)** | Cloud-managed platform: databases, Kubernetes, serverless (AWS RDS, Azure AKS, GCP CloudSQL) | Reduced infrastructure management; vendor lock-in risk |
| **Public Cloud (SaaS)** | Vendor-managed applications (Salesforce, ServiceNow, Workday) | Defined in Phase C-App; Phase D focuses on integration and connectivity |
| **Private Cloud** | Enterprise-managed cloud infrastructure (VMware, OpenStack, Nutanix) | Higher control; higher cost; data sovereignty compliance |
| **Hybrid Cloud** | Combination of public and private; workloads placed based on data sovereignty, latency, cost | Most common enterprise pattern; requires interconnectivity architecture |
| **Multi-Cloud** | Multiple public cloud providers (AWS + Azure + GCP); avoids single vendor dependency | Operational complexity; requires cloud-agnostic architecture principles |

### 9.2 Cloud Architecture Patterns

| Pattern | Description | Phase D Consideration |
|---|---|---|
| **Landing Zone** | Pre-configured, secure cloud environment template | Defines network topology, identity, logging, security baselines |
| **Hub-and-Spoke Network** | Central hub VNet/VPC; workloads in spoke VNets | Controls traffic flow; centralist firewall/security inspection |
| **Containerisation (Kubernetes)** | Applications run as containers; Kubernetes orchestrates | Pod design, namespaces, resource quotas, ingress configuration |
| **Infrastructure as Code (IaC)** | Terraform, Ansible, CloudFormation define infrastructure | Reproducible, auditable, version-controlled infrastructure |
| **Zero-Trust Network** | No implicit trust based on network location; verify every connection | Identity-based access; microsegmentation; TOGAF 10 security pattern |
| **Service Mesh** | Infrastructure layer for microservice communication (Istio, Linkerd) | mTLS encryption, traffic management, observability |

---

## 10. Non-Functional Requirements in Technology Architecture

Phase D must translate NFRs from Phase A into specific technology architecture decisions:

| NFR Category | Example Requirement | Technology Architecture Response |
|---|---|---|
| **Availability** | 99.99% uptime (52 minutes downtime/year) | Active-active clustering; multi-zone deployment; load balancing |
| **Performance** | API response < 200ms at P99 | CDN; caching layer (Redis); database read replicas; horizontal scaling |
| **Scalability** | Handle 10x peak traffic during Christmas | Auto-scaling groups; serverless; elastic cloud deployment |
| **Disaster Recovery** | RTO = 4 hours; RPO = 1 hour | Hot standby in secondary region; continuous replication; automated failover |
| **Security** | All data encrypted in transit and at rest | TLS 1.3; AES-256 encryption; HSM for key management |
| **Compliance** | GDPR data residency: EU data in EU only | EU-only cloud regions; data residency controls; network egress rules |
| **Manageability** | Full observability of all components | Centralised logging (ELK); metrics (Prometheus); tracing (Jaeger) |
| **Interoperability** | Open standards; no vendor lock-in | API-first; open protocols (HTTP, AMQP, gRPC); containerised workloads |

---

## 11. Technology Standards and the Technology Standards Catalogue

The **Technology Standards Catalogue** is a key Phase D artifact that lists approved technology products and their lifecycle status:

| Status | Meaning | Action |
|---|---|---|
| **Strategic** | Preferred choice for new solutions; actively invested | Use for all new projects |
| **Tactical** | Acceptable in the short term; migration plan exists | Use only if strategic option is not feasible; plan migration |
| **Emerging** | Being evaluated; not yet approved for production | Proof of concept only; approval process in progress |
| **Retiring** | Still in use but no new deployments; migration required | Plan migration to strategic alternative; no new workloads |
| **Retired** | No longer used; decommissioned | No use; historical record only |

**Example Technology Standards Catalogue entries:**

| Category | Strategic | Tactical | Retiring |
|---|---|---|---|
| Container Orchestration | Kubernetes (EKS/AKS/GKE) | Docker Swarm | — |
| Relational Database | PostgreSQL 15+, Aurora | MySQL 8.0 | Oracle 11g |
| Message Broker | Apache Kafka 3.x | RabbitMQ 3.x | IBM MQ 9 |
| API Gateway | AWS API Gateway, Kong | Apigee | WSO2 ESB |
| Identity and Access | Azure AD / Entra ID | Okta | LDAP (standalone) |
| Monitoring | Prometheus + Grafana | Datadog | Nagios |

---

## 12. Gap Analysis — REAP for Technology Architecture

REAP applied to technology components:

| REAP Action | Meaning | Example |
|---|---|---|
| **Retain** | Technology component stays in target architecture | Modern Kubernetes cluster meets requirements; retain |
| **Eliminate** | Technology component removed from target | Legacy ESB being decommissioned; eliminate |
| **Acquire/Create** | New technology component required | No current service mesh; acquire Istio |
| **Promote** | Technology used locally elevated to enterprise standard | Departmental Prometheus monitoring → enterprise standard |

### 12.1 Technology REAP Example — Legacy Data Centre to Cloud Migration

| Technology Component | Baseline Status | REAP Decision | Rationale |
|---|---|---|---|
| On-premise Oracle 11g databases | 47 instances; approaching end-of-life | **Eliminate** | Migrate to cloud-managed PostgreSQL (Aurora) |
| IBM MQ message broker | Enterprise-wide; 120 queues | **Eliminate + Acquire** | Replace with Apache Kafka (cloud-managed MSK) |
| VMware vSphere clusters | 500 VMs; on-premise | **Eliminate** | Migrate workloads to Kubernetes on AWS EKS |
| AWS EKS cluster (pilot) | Running 3 pilot workloads | **Retain + Promote** | Promote to enterprise-wide container platform standard |
| Legacy Nagios monitoring | Inadequate for cloud workloads | **Eliminate** | Replace with Prometheus + Grafana + Alertmanager |
| F5 load balancers (hardware) | On-premise data centre | **Eliminate** | Replace with AWS ALB / NLB (cloud-native) |

---

## 13. Real-World Examples

### 13.1 UK High Street Bank — Cloud Migration

**Context:** A major UK retail bank migrating from two on-premise data centres to a hybrid cloud (AWS primary, on-premise for regulated data requiring data residency).

**Phase D Technology Architecture Actions:**
- **Cloud Strategy:** Hybrid cloud — non-regulated workloads to AWS; regulated customer financial data retained on-premise (FCA data residency guidance)
- **Network Architecture:** AWS Direct Connect (dedicated 10Gbps link); hub-and-spoke VPC design; Transit Gateway for inter-VPC routing; on-premise connected via Direct Connect
- **Container Platform:** AWS EKS as the enterprise container platform (Promoted from pilot); Kubernetes namespaces per business domain
- **Database Architecture:** Oracle 11g (Eliminate) → AWS Aurora PostgreSQL (Acquire); Physical Data Model redesigned for Aurora-specific partitioning and read replica topology
- **Technology Standards:** Updated Technology Standards Catalogue: PostgreSQL Strategic; Oracle Retiring; Kafka Strategic; IBM MQ Retiring
- **Disaster Recovery:** Primary region (eu-west-2 London); DR region (eu-west-1 Ireland); RTO 4 hours; RPO 1 hour; AWS Route 53 health-check failover
- **Security:** Zero-Trust implemented via AWS IAM Identity Center; all inter-service communication mTLS via Istio service mesh; all data encrypted with AWS KMS

### 13.2 NHS England — Cloud-First Health Platform

**Context:** NHS England adopting a cloud-first strategy for the national health data platform.

**Phase D Technology Architecture Actions:**
- **Cloud Provider:** Microsoft Azure (existing NHS agreement; Azure Health Data Services for FHIR)
- **Data Residency:** All NHS patient data in Azure UK South (London) and Azure UK West (Cardiff); no data outside UK borders (UK GDPR; NHS DSP Toolkit requirement)
- **Physical Data Model:** Azure SQL Managed Instance for structured clinical data; Azure Data Lake Storage Gen2 for unstructured health data; Azure Cosmos DB for real-time FHIR resources
- **Containerisation:** Azure Kubernetes Service (AKS); each NHS Trust's integration components as isolated namespaces
- **Security:** NHS Cyber Security Operations Centre integration; Microsoft Defender for Cloud; NHS N3/HSCN network connectivity
- **IaC:** All NHS infrastructure defined in Terraform; stored in GitHub; deployed via GitHub Actions pipeline; peer-reviewed before apply

### 13.3 Global Retailer — E-Commerce Infrastructure

**Context:** A global retailer scaling its e-commerce platform for 40 countries; Black Friday peak = 50x normal traffic.

**Phase D Technology Architecture Actions:**
- **Multi-Cloud:** Primary workloads on AWS; disaster recovery on Azure (avoids single-cloud failure for global operations)
- **Scalability Architecture:** AWS Auto Scaling Groups for application tier; Aurora Serverless v2 for database (scales to zero in off-peak regions); CloudFront CDN for static assets (global edge caching)
- **Physical Data Model:** Product entity → Aurora PostgreSQL with read replicas per region; Order entity → Amazon DynamoDB (high-write throughput); Session data → ElastiCache Redis
- **Network Architecture:** AWS Global Accelerator (global anycast routing); 8 AWS regions; Route 53 latency-based routing to nearest region
- **Black Friday Readiness:** Load testing at 100x peak; pre-warmed Auto Scaling; pre-scaled database read replicas; CDN pre-cache of product images

### 13.4 UK Government HMRC — Tax Digital Infrastructure

**Context:** HMRC digitising all tax services for 30 million taxpayers; Making Tax Digital (MTD) programme.

**Phase D Technology Architecture Actions:**
- **Cloud Strategy:** AWS GovCloud-equivalent UK regions; data classified OFFICIAL-SENSITIVE; follows NCSC Cloud Security Principles
- **Security Architecture:** Zero-Trust; all API calls authenticated via OAuth 2.0 + HMRC Identity; microsegmentation between tax service namespaces
- **Physical Data Model:** Taxpayer entity → PostgreSQL with row-level security (tenant isolation); Tax Record entity → Amazon S3 with S3 Object Lock (WORM — regulatory retention)
- **Technology Standards:** GOV.UK approved technology list; open standards mandate (REST APIs, JSON, OAuth 2.0)
- **Disaster Recovery:** Government Functional Standard GovS 007 (Security); RTO 4 hours (critical tax services); RPO 1 hour; tested quarterly

---

## 14. Technology Architecture and Security

Security architecture is fully embedded in Phase D — not a separate concern:

### 14.1 Security Architecture Patterns (TOGAF 10)

| Pattern | Description | Technology Implementation |
|---|---|---|
| **Zero-Trust** | Never trust; always verify; least-privilege access | Identity-based access; microsegmentation; continuous authentication |
| **Defence in Depth** | Multiple layered security controls | Perimeter firewall → WAF → API Gateway → service mesh mTLS → data encryption |
| **Encryption at Rest** | Data encrypted in storage | AES-256; cloud KMS (AWS KMS, Azure Key Vault); HSM for key protection |
| **Encryption in Transit** | Data encrypted in transmission | TLS 1.3 minimum; mTLS for service-to-service; no HTTP in production |
| **Identity and Access Management** | Centralised identity; RBAC/ABAC | Azure AD / Entra ID; AWS IAM Identity Center; SCIM provisioning |
| **Security Information and Event Management (SIEM)** | Centralised security monitoring | Microsoft Sentinel; Splunk; AWS Security Hub |
| **Data Loss Prevention (DLP)** | Prevent sensitive data exfiltration | Cloud-native DLP; email scanning; endpoint DLP |

---

## 15. Common Mistakes and Examiner Traps

| Mistake | Why It Is Wrong | Correct Answer |
|---|---|---|
| Defining the Physical Data Model in Phase C | Physical models are technology-specific | Physical Data Model is a Phase D deliverable |
| Naming specific technology products in Phase C | Phase C is technology-independent | Specific products (PostgreSQL, Kafka, AWS) belong to Phase D |
| Treating security as a separate architecture track | Security is embedded in Phase D | Technology Architecture includes security architecture (zero-trust, encryption, IAM) |
| Confusing RTO and RPO | Different NFRs | RTO = how long to recover; RPO = how much data loss is acceptable |
| Forgetting NFRs drive technology architecture decisions | Technology choices must satisfy NFRs | Availability, scalability, DR requirements are primary inputs to Phase D |
| Treating cloud strategy as a Phase A decision | Cloud strategy is resolved in Phase D | Phase A may express a cloud preference; Phase D designs the actual cloud architecture |
| Using the TOGAF TRM as a product catalogue | TRM is a taxonomy, not a vendor catalogue | TRM classifies platform service types; Phase D selects specific products |
| Overlooking the Technology Standards Catalogue | Standards constrain technology selection | Only Strategic or Tactical technologies should be used in new solutions |

---

## 16. Foundation Exam Questions (10 Questions)

**Q1.** Which TOGAF phase produces the Physical Data Model?
- A) Phase A: Architecture Vision
- B) Phase C: Data Architecture
- C) Phase D: Technology Architecture
- D) Phase E: Opportunities and Solutions

**Answer: C** — The Physical Data Model (tables, indexes, partitioning, storage format) is a Phase D Technology Architecture deliverable. Phase C produces the Logical Data Model (technology-independent).

---

**Q2.** What does the TOGAF Technology Reference Model (TRM) provide?
- A) A catalogue of approved vendor products
- B) A taxonomy and classification of technology infrastructure services
- C) A roadmap for technology investments
- D) A framework for cloud migration planning

**Answer: B** — The TRM provides a taxonomy and classification of technology infrastructure (platform services and communications infrastructure). It is a reference model, not a vendor catalogue.

---

**Q3.** A technology component is labelled "Retiring" in the Technology Standards Catalogue. What does this mean?
- A) The technology has already been decommissioned
- B) The technology is being evaluated for approval
- C) No new deployments allowed; existing use requires a migration plan
- D) The technology is the preferred choice for all new solutions

**Answer: C** — "Retiring" means the technology is still in use but no new workloads should be added; existing instances must have migration plans to strategic alternatives.

---

**Q4.** In TOGAF, which artifact maps logical application components (Phase C) to the physical technology components that host them (Phase D)?
- A) Application / Data Matrix
- B) Application / Technology Matrix
- C) Technology Standards Catalogue
- D) Physical Data Model

**Answer: B** — The Application / Technology Matrix maps application components to the technology components (infrastructure) that support them. This matrix bridges Phase C and Phase D.

---

**Q5.** What is the Recovery Point Objective (RPO)?
- A) The maximum acceptable time to restore a system after failure
- B) The maximum acceptable data loss measured in time
- C) The target performance level for system response times
- D) The minimum availability percentage required by the SLA

**Answer: B** — RPO defines how much data loss (measured in time) is acceptable. If RPO = 1 hour, the system must be able to recover data to a state no older than 1 hour ago. RTO is the recovery time.

---

**Q6.** Which modern technology architecture pattern aligns with the principle "never trust; always verify; least-privilege access"?
- A) Defence in Depth
- B) Encryption at Rest
- C) Zero-Trust Architecture
- D) Service-Oriented Architecture

**Answer: C** — Zero-Trust Architecture (explicitly referenced in TOGAF 10) is based on the principle of never implicitly trusting any connection based on network location; every access request must be verified.

---

**Q7.** An enterprise Technology Standards Catalogue lists PostgreSQL as "Strategic" and Oracle as "Retiring." A new project team wants to use Oracle for a new database because the developers know it well. What should the architect advise?
- A) Allow it as the team has expertise
- B) The decision requires a business case approved by the Architecture Board (waiver)
- C) Oracle is fine as it is still "Retiring" not "Retired"
- D) Use Oracle for the database layer but PostgreSQL for the application layer

**Answer: B** — Using a Retiring technology for new work violates the Technology Standard. The team must obtain a formal waiver from the Architecture Board (Architecture Governance process), documenting the business justification and an agreed migration plan.

---

**Q8.** Which Phase D artifact documents the approved technology products and their lifecycle status (Strategic, Tactical, Retiring, Retired) for the enterprise?
- A) Technology Component Catalogue
- B) Application / Technology Matrix
- C) Technology Standards Catalogue
- D) Physical Application Component Catalogue

**Answer: C** — The Technology Standards Catalogue is the definitive register of approved technology products and their lifecycle status. The Technology Component Catalogue lists actual instances of technology components deployed.

---

**Q9.** A new application requires 99.99% availability (approximately 52 minutes downtime per year). Which technology architecture pattern most directly satisfies this requirement?
- A) Encryption at rest and in transit
- B) Active-active clustering across multiple availability zones
- C) Infrastructure as Code (IaC) for repeatable deployments
- D) Single-region deployment with automated backups

**Answer: B** — 99.99% availability requires active-active clustering across multiple availability zones so that the failure of any single zone does not cause service interruption. Single-region deployment cannot achieve this target.

---

**Q10.** The TOGAF TRM is classified within the Enterprise Continuum at which level?
- A) Industry Architecture
- B) Organisation-Specific Architecture
- C) Foundation Architecture
- D) Solution Architecture

**Answer: C** — The TOGAF TRM sits at the Foundation Architecture level of the Enterprise Continuum — the most generic, reusable level applicable to any enterprise. Industry-specific reference models sit at the Industry Architecture level.

---

## 17. Practitioner Scenario Questions

### Scenario 1: Financial Services Firm — Core Banking Modernisation

**Background:** A mid-size UK retail bank is replacing its 30-year-old mainframe core banking system (IBM z/OS, COBOL applications, DB2 databases) with a modern cloud-native core banking platform. The bank processes 2 million transactions per day. Regulatory constraints include FCA data residency requirements (customer financial data must remain in the UK), PCI-DSS (cardholder data), and BCBS 239 (risk data lineage). The Architecture Board has approved Phase C Application Architecture (microservices target; Apache Kafka for events; cloud-native core banking SaaS).

**Question 1:** The CTO proposes moving all workloads to a single US-headquartered public cloud provider (AWS us-east-1 region) to minimise cost and operational complexity. The EA team raises concerns. What are the technology architecture constraints that must be addressed, and how should the Phase D Technology Architecture respond?

**Model Answer:** The CTO's proposal violates multiple regulatory constraints that must be reflected in Phase D Technology Architecture:

**Regulatory constraints identified:**
1. **FCA Data Residency:** FCA guidelines require UK retail banks to maintain customer financial data in the UK and demonstrate data residency. Processing in us-east-1 (Virginia, USA) violates this. The Patriot Act also creates US government access risk.
2. **UK GDPR:** Post-Brexit, UK GDPR restricts transfer of UK personal data to countries without an adequacy decision or appropriate safeguards.
3. **PCI-DSS:** Cardholder data has strict access and encryption requirements; geographic location must be documented.

**Phase D Technology Architecture response:**
1. **Cloud Architecture Decision:** Hybrid cloud — AWS eu-west-2 (London) as primary region for all customer financial data and core banking; AWS eu-west-1 (Ireland) as DR region (both UK/EU adequacy)
2. **Data Residency Controls:** AWS Resource Control Policies preventing data from leaving eu-west-2; S3 bucket policies enforcing region restriction; CloudTrail logging all data access
3. **Network Architecture:** No data traversal to us-east-1; all global management plane access via AWS Control Tower with data plane isolation
4. **Physical Data Model:** Core banking database on Amazon Aurora PostgreSQL (eu-west-2); replication to eu-west-1 for DR; no replication to us-east-1
5. **Disaster Recovery:** RTO 4 hours (FCA operational resilience); RPO 1 hour; automated failover to eu-west-1; annual DR test documented
6. **Compliance Evidence:** Architecture Decision Record (ADR) documenting FCA, UK GDPR, and PCI-DSS compliance rationale; reviewed by Legal and Compliance

**Question 2:** The legacy core banking system uses DB2 with a 30-year-old physical schema (denormalised, EBCDIC character encoding, packed decimal numeric fields). The target is Aurora PostgreSQL. How should Phase D Technology Architecture address the Physical Data Model transition?

**Model Answer:** This is a Physical Data Model redesign — a core Phase D activity:

**Phase D Physical Data Model actions:**

1. **Schema Assessment:** Reverse-engineer the existing DB2 Physical Data Model: catalogue all 847 tables, identify packed decimal fields (DB2-specific), EBCDIC encoding, and 30-year accumulated denormalisation
2. **Logical Data Model reference (Phase C input):** Use the Phase C-Data Logical Data Model as the target — entities, attributes, relationships defined in Phase C are the "should be" state
3. **Physical Data Model redesign for Aurora PostgreSQL:**
   - Convert EBCDIC → UTF-8 encoding
   - Convert packed decimal → PostgreSQL NUMERIC type
   - Normalise where Phase C logical model differs from legacy physical schema
   - Design PostgreSQL indexes to match DB2 index coverage (B-tree, partial indexes)
   - Design partitioning: Transaction table → range partition by date; Account table → hash partition by account_id
4. **Data Migration Architecture:** Phase D designs the physical migration pipeline: DB2 export → transformation (AWS DMS + custom COBOL-to-SQL conversion) → PostgreSQL import; parallel-run validation
5. **Performance validation:** Physical Data Model must satisfy NFRs: 2 million transactions/day → benchmark Aurora capacity; read replica topology for reporting workloads

---

### Scenario 2: NHS England — National Cloud Platform

**Background:** NHS England is designing a national cloud platform (the "NHS Cloud") to host all NHS digital services. The platform must serve 200+ NHS trusts, support 1.3 million NHS staff, and handle patient data for 56 million patients. Data must remain in the UK. The platform must achieve 99.9% availability. Annual peak: NHS 111 and A&E during winter crises.

**Question 1:** NHS England must choose between a single-cloud (Azure only) and multi-cloud (Azure primary + AWS secondary) strategy. What are the technology architecture trade-offs, and what framework should the Architecture Board use to decide?

**Model Answer:** This is a technology architecture strategy decision with significant long-term implications. The Architecture Board should evaluate against Architecture Principles and NFRs:

**Single-cloud (Azure only) — arguments:**
- Simplified operations: one cloud skills set, one control plane, one billing relationship
- Existing NHS Microsoft agreement (existing volume pricing); Azure Health Data Services (FHIR-native)
- Lower complexity: no cross-cloud networking, identity federation, or data synchronisation
- Faster time to value: fewer architectural moving parts

**Multi-cloud (Azure + AWS) — arguments:**
- Vendor independence: avoids Microsoft lock-in; negotiating leverage; no single vendor dependency
- Resilience: a Azure-wide outage (rare but has occurred) would not take down all NHS services
- Best-of-breed: use Azure for health data (FHIR); AWS for analytics (Redshift); avoids compromise
- Regulatory: NCSC Cloud Security Principles do not mandate single-cloud

**Architecture Principles framework:**
- If NHS has a principle "Avoid vendor lock-in" → multi-cloud aligned
- If NHS has a principle "Operational simplicity" → single-cloud aligned
- NFR: 99.9% availability (8.7 hours downtime/year) — achievable with single-cloud multi-region; multi-cloud adds complexity without meaningfully improving availability at this target (99.9% is achievable with active-active in two Azure UK regions)

**Recommended Phase D position:** Single-cloud (Azure) with multi-region (UK South + UK West) for 99.9% availability. Multi-cloud is not justified at 99.9% target; the operational complexity cost exceeds the resilience benefit. Revisit if target becomes 99.99% or if vendor relationship deteriorates.

**Question 2:** The NHS Cyber Security Operations Centre (CSOC) mandates Zero-Trust Architecture for all NHS Cloud workloads. How does this translate into specific Phase D Technology Architecture decisions?

**Model Answer:** Zero-Trust is a security architecture principle that must be implemented through specific Phase D technology choices:

**Zero-Trust principle → Technology Architecture decisions:**

1. **Identity-based access (not network-based):** Every NHS staff member and service must authenticate; network location (being inside the NHS network) does NOT grant access
   - Technology: Microsoft Entra ID (Azure AD) for all NHS staff identity; service accounts use Managed Identities (no passwords); Conditional Access Policies
   
2. **Microsegmentation:** No implicit east-west trust between NHS Trust workloads
   - Technology: Azure Virtual Network isolation per NHS Trust; Azure Firewall between segments; Network Security Groups with deny-by-default rules

3. **Device compliance:** Only compliant, managed devices can access NHS data
   - Technology: Microsoft Intune device management; Conditional Access: block non-compliant devices

4. **All traffic encrypted (mTLS):** No cleartext traffic between services, even inside the NHS Cloud
   - Technology: Istio service mesh on AKS; mTLS enforced between all microservices; TLS 1.3 minimum for all external-facing APIs

5. **Continuous monitoring and anomaly detection:**
   - Technology: Microsoft Sentinel SIEM; Defender for Cloud; Azure Monitor; all logs forwarded to NHS CSOC

6. **Just-In-Time privileged access:** No standing privileged access for administrators
   - Technology: Azure Privileged Identity Management (PIM); just-in-time activation with approval workflow; all privileged sessions recorded

---

## 18. Five-Minute Revision Sheet

```
+========================================================================+
|      PHASE D: TECHNOLOGY ARCHITECTURE — COMPLETE REVISION SHEET        |
|   Source: https://pubs.opengroup.org/togaf-standard/adm/chap10.html   |
+========================================================================+
| POSITION IN ADM:                                                       |
|  After Phase C (App Architecture) → Before Phase E                    |
|                                                                        |
| KEY PHASE D DELIVERABLE (exam trap):                                   |
|  Physical Data Model = Phase D (NOT Phase C)                           |
|  Physical Application Components (specific products) = Phase D         |
|                                                                        |
| TOGAF TRM — TWO PARTS:                                                 |
|  Application Platform (platform services taxonomy)                     |
|  Communications Infrastructure (networking)                            |
|                                                                        |
| TECHNOLOGY STANDARDS CATALOGUE — 5 STATUSES:                           |
|  Strategic | Tactical | Emerging | Retiring | Retired                  |
|  New solutions: use Strategic only (waiver needed for others)          |
|                                                                        |
| NFRs DRIVE PHASE D DECISIONS:                                          |
|  RTO = recovery TIME objective (how long to recover)                   |
|  RPO = recovery POINT objective (how much data loss acceptable)        |
|  99.99% availability = active-active multi-zone architecture           |
|                                                                        |
| REAP FOR TECHNOLOGY COMPONENTS:                                        |
|  R = Retain | E = Eliminate | A = Acquire/Create | P = Promote          |
|                                                                        |
| CLOUD MODELS: IaaS | PaaS | SaaS | Private | Hybrid | Multi-Cloud      |
|                                                                        |
| SECURITY IN PHASE D (TOGAF 10):                                        |
|  Zero-Trust | Defence in Depth | Encryption (rest + transit)           |
|  IAM | SIEM | Data Loss Prevention | Microsegmentation                 |
|                                                                        |
| NINE-STEP STRUCTURE (same as all domain phases):                       |
|  1.Select refs → 2.Baseline → 3.Target → 4.REAP gap → 5.Roadmap →    |
|  6.Impacts → 7.Review → 8.Finalise → 9.ADD section                    |
+========================================================================+
```

---

*Source: The Open Group TOGAF Standard, 10th Edition — https://www.opengroup.org/togaf*
*Phase D Technology Architecture: https://pubs.opengroup.org/togaf-standard/adm/chap10.html*
*TOGAF Technology Reference Model: https://pubs.opengroup.org/togaf-standard/arch-tools/chap06.html*

---

## 19. Key Terms — Definition vs What It Is NOT

| Term | Exam-Accurate Definition | Common Confusion — What It Is NOT |
|------|--------------------------|-----------------------------------|
| **Technology Architecture** | The phase describing the logical software and hardware capabilities required to support business, data, and application services — including infrastructure, middleware, networks, and standards | NOT procurement and NOT a vendor shortlist — Phase D still works in **logical** technology components |
| **Technology Component** | An encapsulation of technology infrastructure representing a class of technology product | NOT a specific product version — "relational DBMS" is a component, "PostgreSQL 16" is a product |
| **Technology Standard** | A mandated technology choice recorded in the Standards Information Base | NOT a guideline — standards **bind**, guidelines advise |
| **Technology Portfolio Catalog** | Inventory of technology components and versions in scope | NOT the SIB — the catalog describes what exists, the SIB mandates what is allowed |
| **Environments and Locations Diagram** | Shows which applications and technologies run in which environments and physical locations | NOT a network diagram, though the two are often confused |
| **Platform Decomposition Diagram** | Shows the technology platform supporting the architecture, decomposed into components | NOT the TRM — the TRM is a generic taxonomy used to *check* completeness |
| **Technical Reference Model (TRM)** | A Foundation-level taxonomy of generic platform services | NOT mandatory in TOGAF 10 core — moved out of the Standard's fundamental content, retained as supporting material |
| **Technology Gap Analysis** | Comparison of baseline and target technology to identify what is new, retained, replaced, or retired | NOT the consolidated roadmap — consolidation happens in Phase E |

---

## 20. How It Connects — TOGAF Pillar Map

| Pillar | Relationship to Technology Architecture |
|--------|------------------------------------------|
| **ADM** | The last architecture-definition phase; completes the **Architecture Definition Document**, after which Phase E begins solution work |
| **Architecture Content Framework** | Produces the technology sections of the ADD and Architecture Requirements Specification, plus technology catalogs, matrices, and diagrams |
| **Content Metamodel** | Populates technology components (platform services, nodes) and their support relationships to application components |
| **Enterprise Continuum** | The **TRM sits at Foundation level**; Common Systems patterns (security, network management) are checked before bespoke design |
| **Architecture Repository** | The **SIB is the binding constraint** in Phase D — proposed technology must comply or obtain a dispensation |
| **Architecture Governance** | Deviation from mandated standards triggers a **dispensation** request to the Architecture Board — time-limited, never permanent |
| **Capability-Based Planning** | Technology increments are sequenced to enable capability increments, not the reverse |

---

## 21. Foundation vs Practitioner — How This Topic Is Tested

| Dimension | Foundation (Part 1) | Practitioner (Part 2) |
|-----------|---------------------|------------------------|
| **What is asked** | What Phase D covers; TRM position; where standards live | What to do when a project's technology choice breaches the standards baseline |
| **Typical stem** | "In which phase is the Technology Architecture developed?" | "A delivery team has selected a database not in the SIB, and the deadline is fixed. What should the architect do?" |
| **Correct-answer signal** | Phase D = logical technology; ADD completed at end of D | Assess against the SIB, then seek a **time-limited dispensation** with remediation conditions — not silent acceptance, not blanket refusal |
| **Distractor style** | Confusing Phase D with Phase E product selection | Options that permanently waive the standard, or that block delivery with no governance route |

**Flag:** Dispensations are the classic Phase D/G crossover. Foundation asks *what a dispensation is*; Practitioner asks *whether to grant one and on what terms*. The best Practitioner answer is nearly always **conditional and time-boxed**, with the deviation recorded in the Governance Log.

---

## 22. Exam Traps — One-Line Discriminators

| Confusion | One-Line Rule |
|-----------|---------------|
| Phase D vs Phase E | D defines **logical technology (ABBs)**; E selects **products (SBBs)** |
| Technology component vs product | Component = **class of technology**; product = **named implementation** |
| SIB vs Technology Portfolio Catalog | SIB = **what is mandated**; catalog = **what is deployed** |
| TRM in TOGAF 9 vs TOGAF 10 | TOGAF 10 moved the TRM **out of core fundamental content** into supporting material |
| Dispensation vs exemption | A dispensation is **time-limited and conditional** — it is never permanent |
| Technology Architecture vs infrastructure delivery | Architecture = **what capability is needed**; delivery = **building it** |
| Where the ADD is completed | The Architecture Definition Document is complete at the **end of Phase D** |
| Environments/Locations vs Platform Decomposition | Locations = **where it runs**; Platform Decomposition = **what it is made of** |

---

## 23. 30-Second Memory Aid

**Phase D one-liner — "Logical technology, not the invoice."**

**Standards decision tree — "Comply → or Dispense (time-boxed) → or Redesign."**

```
+======================================================================+
| PHASE D - TECHNOLOGY ARCHITECTURE - ONE BOX                          |
+======================================================================+
| SCOPE : platform services, infrastructure, middleware, networks      |
|         LOGICAL technology components  (still ABBs, not products)    |
+======================================================================+
| KEY ARTIFACTS:                                                       |
|   Technology Portfolio Catalog       -> what technology exists       |
|   Technology/Application Matrix      -> what supports what           |
|   Environments & Locations Diagram   -> where it runs                |
|   Platform Decomposition Diagram     -> what the platform is made of |
| CHECK AGAINST: Standards Information Base (SIB)  = MANDATORY         |
|                TRM = Foundation-level completeness taxonomy          |
| OUTPUTS: technology sections of ADD  -> ADD IS NOW COMPLETE          |
|          TECHNOLOGY GAP ANALYSIS                                     |
+======================================================================+
| x Products are selected in PHASE E, not D                            |
| x Dispensations are TIME-LIMITED, never permanent                    |
| x TOGAF 10: TRM moved out of core content                            |
+======================================================================+
```

SOURCE: https://pubs.opengroup.org/togaf-standard/adm/chap08.html
