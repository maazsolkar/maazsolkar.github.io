/**
 * MAAZ SOLKAR - CLOUD OPERATIONS PROFILE
 * Resume page: copy as plain text
 */

(function () {
  'use strict';

  // Plain Text Version of the resume
  const PLAIN_TEXT_RESUME = `MAAZ SOLKAR
DESKTOP SUPPORT ENGINEER L2 | TARGETING CLOUD SUPPORT & CLOUD OPERATIONS ROLES
Pune, India (Open to Mumbai, Hyderabad & Remote) | +91 8007694048 | solkarmaaz9@gmail.com | maazsolkar.github.io | linkedin.com/in/maaz-solkar

PROFESSIONAL SUMMARY:
Microsoft Azure Fundamentals (AZ-900) certified IT infrastructure support professional with 3+ years of enterprise experience administering Windows environments, identity lifecycle, endpoint hardening, and SLA-driven incident resolution (95%+ SLA compliance). Hands-on in Active Directory, Microsoft Intune, Entra ID, Zscaler, CrowdStrike Falcon, Accops HySecure, VMware multi-VM labs, Ubuntu Linux & systemd, and cloud migration/lab workflows across AWS, Azure, and GCP. Immediate joiner targeting Cloud Support Engineer, Cloud Operations Engineer, and Systems & Infrastructure Administrator roles.

TECHNICAL SKILLS:
- Cloud & Migration: AWS (EC2, S3, VPC, IAM, RDS, CloudWatch); Azure (AZ-900: Compute, VNets, Storage, Entra ID, RBAC, Azure Policy, Cost Mgmt); GCP (Cloud Functions, BigQuery, Cloud IAM); bidirectional Google Workspace <-> Entra ID & on-prem server migration support
- Identity & Endpoint: Active Directory (AD DS, OUs, GPO, Kerberos), Microsoft Entra ID, Microsoft Intune (hardening, compliance baselines, app deployment), Microsoft 365, CrowdStrike Falcon (EDR alert triage)
- Linux & Virtualization: Ubuntu, Debian, SSH, systemd (services & timers), VMware (multi-VM lab testing, snapshots, OS validation), Windows Server, Windows 10/11
- Networking & Secure Access: TCP/IP, DNS, VPN, Accops HySecure (ZTNA), Zscaler (Client Connector, ZIA/ZPA policies), LAN/Wi-Fi, static IP configuration
- ITSM, Remote Support & Ops: ServiceNow, SapphireIMS, ManageEngine (Remote Access / Endpoint Mgmt), Microsoft Quick Assist, SLA tracking, patch coordination, software deployment, RCA
- Scripting & Tools: PowerShell, Bash, Python, Linux CLI, Git (post-commit hooks & version control), REST APIs

PROFESSIONAL EXPERIENCE:
- Desktop Support Engineer L2 | Insight Business Machines Pvt Ltd (Jul 2025 - Oct 2026; Mumbai, India)
  * Managed incidents and service requests in ServiceNow and SapphireIMS (10-20 tickets/day, 95%+ SLA compliance), supporting 100+ users remotely via Microsoft Quick Assist across Windows and cloud-connected environments.
  * Executed Microsoft Intune hardening and compliance baselines—including USB/removable-storage controls, application restrictions, sign-in restrictions, and device compliance policies.
  * Configured and supported Zscaler client rollouts and access policies alongside Accops HySecure and enterprise software packaging/deployment.
  * Supported cloud migration and sync workflows between Google Workspace, Microsoft Entra ID, and on-premises servers (identity/domain mapping, cutover readiness, access validation, and post-migration triage).
  * Triaged CrowdStrike endpoint-security alerts and connectivity anomalies, coordinating escalations with Systems Administration and Patch Management teams.
  * Administered Active Directory identity lifecycle (provisioning, deprovisioning, OU maintenance, Group Policy deployment) and performed remote domain joins, static IP, and DNS-cache troubleshooting.

- Desktop Support Engineer | Orient Technologies (Jun 2024 - Jul 2025; Mumbai, India)
  * Delivered enterprise infrastructure and remote support for 80+ users using ManageEngine covering OS imaging, workstation deployment, and Active Directory domain integration.
  * Diagnosed LAN/Wi-Fi connectivity, corporate VPN access, and print-server queue failures; maintained hardware/software asset inventories for compliance tracking.

- Desktop Support Engineer | Real Infotechnologies (Oct 2023 - May 2024; Mumbai, India)
  * Managed employee onboarding/offboarding including workstation provisioning, corporate email access, and VPN credential setup.
  * Troubleshot hybrid/remote VPN connectivity, enterprise applications, and hardware diagnostics (preventive maintenance, RAM/SSD upgrades).

Prior Non-IT Experience: Data Research Analyst (Hybrid Demand ITES, Sep 2019 - Aug 2021); Production Supervisor & Lab Chemist (Aroma Intermediate Pvt Ltd, Jan 2018 - May 2019).

TECHNICAL PROJECTS & LABS:
- Active Directory & Multi-VM Testing Lab | VMware, Windows Server, Ubuntu Linux, DNS, GPO
  * Built isolated multi-VM environments in VMware to test OS builds, software rollouts, and cross-VM connectivity; deployed an AD forest/domain with forward/reverse DNS zones, OUs, security groups, baseline GPOs, Kerberos authentication validation, and recovery snapshots.
- Self-Hosted Linux Server & Automated Monitoring Stack | Ubuntu Linux, systemd, Bash, Git
  * Engineered custom systemd user services and timers to manage local inference servers (llama-server, llama-embed) and automated repository indexing via global Git post-commit hooks; built a 15-second thermal polling timer alerting at 90C CPU/GPU thresholds and a custom llm-status Bash diagnostic utility.
- Serverless Cloud Data Pipelines | Google Cloud Functions, BigQuery, Cloud IAM, Python, REST APIs
  * Built event-driven ETL pipelines (weather data ingestion and IP geolocation audit logging) with payload validation, partitioned BigQuery tables, Cloud Logging, and least-privilege service-account IAM roles.

CERTIFICATIONS & TECHNICAL TRAINING:
- Microsoft Certified: Azure Fundamentals (AZ-900) — 2026. Core topics: cloud concepts (IaaS/PaaS/SaaS, shared responsibility), Azure architecture & core services (compute, networking, storage, Virtual Machines, VNets), identity, access & security (Microsoft Entra ID, RBAC, Zero Trust), and governance/cost management (Azure Policy, resource locks, budgets, SLAs). Verify: https://learn.microsoft.com/api/credentials/share/en-us/MaazSolkar-7051/5BE0D6EB73023EF1?sharingId
- AWS Solutions Architect – Associate Training — Attari Classes (coursework & labs completed; not certified). Covered multi-AZ VPC design, NAT gateways, IAM least privilege, S3 lifecycle, EC2 Auto Scaling, RDS failover, and CloudWatch.

EDUCATION:
- LLB coursework (not completed) | A.K.K. New Law Academy, Pune | 2021 - 2023
- B.E., Chemical Engineering | MGM's Jawaharlal Nehru Engineering College, Aurangabad | 2012 - 2016
- Post Graduate Diploma, Process Engineering | Suvidya Institute of Technology | 2016
- Diploma, Plastic & Polymer Engineering | Institute of Petrochemical Engineering, Lonere | 2009 - 2012
`;

  // Attach Copy Handler
  const copyPlainTextBtn = document.getElementById('copyPlainTextBtn');
  if (copyPlainTextBtn) {
    copyPlainTextBtn.addEventListener('click', () => {
      window.copyToClipboard(PLAIN_TEXT_RESUME, 'Resume text copied to clipboard!');
    });
  }

})();
