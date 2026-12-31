/**
 * MAAZ SOLKAR - CLOUD OPERATIONS PROFILE
 * ATS Resume Tools & Interactive Keyword Analyzer
 */

(function () {
  'use strict';

  // Core Cloud & Infrastructure Keywords from Maaz Solkar's Profile
  const PROFILE_KEYWORDS = [
    { name: 'AWS', regex: /\b(aws|amazon web services|ec2|s3|vpc|iam|rds|cloudwatch)\b/i, category: 'Cloud' },
    { name: 'Azure (AZ-900)', regex: /\b(azure|az-900|vnets|azure policy|zero trust)\b/i, category: 'Cloud' },
    { name: 'Google Cloud (GCP)', regex: /\b(gcp|google cloud|cloud functions|bigquery|cloud logging|google workspace)\b/i, category: 'Cloud' },
    { name: 'Cloud Migration', regex: /\b(migration|cutover|sync|bidirectional)\b/i, category: 'Cloud' },
    { name: 'Cloud Support Engineer', regex: /\b(cloud support engineer|cloud support)\b/i, category: 'Role' },
    { name: 'Cloud Operations', regex: /\b(cloud operations|cloud ops)\b/i, category: 'Role' },
    { name: 'System Administrator', regex: /\b(system administrator|sysadmin|systems? (&|and) infrastructure)\b/i, category: 'Role' },
    { name: 'Active Directory & GPO', regex: /\b(active directory|ad ds|gpo|group policy|domain join|kerberos)\b/i, category: 'Identity' },
    { name: 'Microsoft Entra ID & Intune', regex: /\b(entra id|intune|hardening|compliance|microsoft 365|m365)\b/i, category: 'Endpoint' },
    { name: 'CrowdStrike Falcon (EDR)', regex: /\b(crowdstrike|edr|endpoint security)\b/i, category: 'Security' },
    { name: 'Zscaler (ZIA/ZPA)', regex: /\b(zscaler|zia|zpa|client connector)\b/i, category: 'Network' },
    { name: 'Accops HySecure (ZTNA)', regex: /\b(accops|hysecure|ztna)\b/i, category: 'Network' },
    { name: 'Linux & systemd', regex: /\b(linux|ubuntu|debian|systemd|ssh|journalctl)\b/i, category: 'Systems' },
    { name: 'VMware & Virtualization', regex: /\b(vmware|virtualization|multi-vm|snapshot)\b/i, category: 'Systems' },
    { name: 'Windows Server & OS', regex: /\b(windows server|windows 10|windows 11)\b/i, category: 'Systems' },
    { name: 'TCP/IP, DNS & VPN', regex: /\b(tcp\/ip|dns|vpn|lan|wi-fi|static ip|networking)\b/i, category: 'Network' },
    { name: 'ServiceNow', regex: /\bservicenow\b/i, category: 'ITSM' },
    { name: 'SapphireIMS', regex: /\bsapphireims\b/i, category: 'ITSM' },
    { name: 'ManageEngine & Quick Assist', regex: /\b(manageengine|quick assist|remote support)\b/i, category: 'ITSM' },
    { name: 'SLA & RCA', regex: /\b(sla|incident|patch|rca|root[- ]cause)\b/i, category: 'Operations' },
    { name: 'PowerShell & Bash', regex: /\b(powershell|bash|shell)\b/i, category: 'Scripting' },
    { name: 'Python, Git & REST APIs', regex: /\b(python|git|hooks|rest api)\b/i, category: 'Scripting' }
  ];

  // Plain Text Version of the ATS Resume
  const ATS_PLAIN_TEXT_RESUME = `MAAZ SOLKAR
CLOUD SUPPORT ENGINEER | CLOUD OPERATIONS ENGINEER | SYSTEMS & INFRASTRUCTURE ADMINISTRATOR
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
- Desktop Support Engineer L2 | Insight Business Machines Pvt Ltd (Jul 2025 - Oct 2026)
  * Managed incidents and service requests in ServiceNow and SapphireIMS (10-20 tickets/day, 95%+ SLA compliance), supporting 100+ users remotely via Microsoft Quick Assist across Windows and cloud-connected environments.
  * Executed Microsoft Intune hardening and compliance baselines—including USB/removable-storage controls, application restrictions, sign-in restrictions, and device compliance policies.
  * Configured and supported Zscaler client rollouts and access policies alongside Accops HySecure and enterprise software packaging/deployment.
  * Supported cloud migration and sync workflows between Google Workspace, Microsoft Entra ID, and on-premises servers (identity/domain mapping, cutover readiness, access validation, and post-migration triage).
  * Triaged CrowdStrike endpoint-security alerts and connectivity anomalies, coordinating escalations with Systems Administration and Patch Management teams.
  * Administered Active Directory identity lifecycle (provisioning, deprovisioning, OU maintenance, Group Policy deployment) and performed remote domain joins, static IP, and DNS-cache troubleshooting.

- Desktop Support Engineer | Orient Technologies (Jun 2024 - Jul 2025)
  * Delivered enterprise infrastructure and remote support for 80+ users using ManageEngine covering OS imaging, workstation deployment, and Active Directory domain integration.
  * Diagnosed LAN/Wi-Fi connectivity, corporate VPN access, and print-server queue failures; maintained hardware/software asset inventories for compliance tracking.

- Desktop Support Engineer | Real Infotechnologies (Oct 2023 - May 2024)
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
- Microsoft Certified: Azure Fundamentals (AZ-900) — 2026. Core topics: cloud concepts (IaaS/PaaS/SaaS, shared responsibility), Azure architecture & core services (compute, networking, storage, Virtual Machines, VNets), identity, access & security (Microsoft Entra ID, RBAC, Zero Trust), and governance/cost management (Azure Policy, resource locks, budgets, SLAs).
- AWS Solutions Architect – Associate Training — Attari Classes (coursework & labs completed; not certified). Covered multi-AZ VPC design, NAT gateways, IAM least privilege, S3 lifecycle, EC2 Auto Scaling, RDS failover, and CloudWatch.

EDUCATION:
- B.E., Chemical Engineering | MGM's Jawaharlal Nehru Engineering College, Aurangabad | 2012 - 2016
- Post Graduate Diploma, Process Engineering | Suvidya Institute of Technology | 2016
- Diploma, Plastic & Polymer Engineering | Institute of Petrochemical Engineering, Lonere | 2009 - 2012
`;

  // Attach Copy Handler
  const copyPlainTextBtn = document.getElementById('copyPlainTextBtn');
  if (copyPlainTextBtn) {
    copyPlainTextBtn.addEventListener('click', () => {
      window.copyToClipboard(ATS_PLAIN_TEXT_RESUME, 'ATS Plain Text Resume copied to clipboard!');
    });
  }

  // Interactive ATS Job Description Matcher
  const analyzeBtn = document.getElementById('analyzeJobBtn');
  const jobTextarea = document.getElementById('jobDescriptionInput');
  const resultsContainer = document.getElementById('matcherResults');

  if (analyzeBtn && jobTextarea && resultsContainer) {
    analyzeBtn.addEventListener('click', () => {
      const text = jobTextarea.value.trim();
      if (!text) {
        window.showToast('Please paste a job description first.', 'error');
        return;
      }

      let matched = [];
      let missing = [];

      PROFILE_KEYWORDS.forEach(kw => {
        if (kw.regex.test(text)) {
          matched.push(kw.name);
        } else {
          missing.push(kw.name);
        }
      });

      // Calculate honest match score across Maaz's core cloud/IT keyword set
      const matchPercent = PROFILE_KEYWORDS.length > 0
        ? Math.round((matched.length / PROFILE_KEYWORDS.length) * 100)
        : 0;
      const tierLabel = matched.length === 0
        ? 'No cloud/IT keywords detected — paste a technical job description.'
        : `${matched.length} of ${PROFILE_KEYWORDS.length} core cloud &amp; infrastructure competencies matched.`;

      resultsContainer.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; margin-bottom: 6px;">
          <div>
            <h4 style="font-size: 1.08rem; margin-bottom: 3px; color: var(--text-primary);">ATS Keyword Match Breakdown</h4>
            <p style="font-size: 0.87rem; margin: 0; color: var(--text-secondary);">${tierLabel}</p>
          </div>
          <div class="mono-num" style="font-size: 1.35rem; font-weight: 700; color: var(--text-accent); background: var(--color-primary-light); padding: 6px 16px; border-radius: var(--radius-sm); border: 1px solid var(--border-accent);">
            ${matchPercent}% Coverage
          </div>
        </div>

        <div class="matcher-bar-track" role="progressbar" aria-valuenow="${matchPercent}" aria-valuemin="0" aria-valuemax="100" aria-label="Keyword match coverage">
          <div class="matcher-bar-fill" style="width: ${matchPercent}%;"></div>
        </div>

        <div style="margin-bottom: 14px;">
          <strong style="font-size: 0.88rem; color: var(--text-primary); display: block; margin-bottom: 8px;">Matched Keywords Found in Job Description (${matched.length}):</strong>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${matched.length > 0 ? matched.map(m => `<span class="badge badge-success">${m}</span>`).join('') : '<span style="font-size: 0.85rem; color: var(--text-muted);">No direct matches found in pasted text.</span>'}
          </div>
        </div>

        <div>
          <strong style="font-size: 0.88rem; color: var(--text-primary); display: block; margin-bottom: 8px;">Additional Core Strengths Not Listed in This JD:</strong>
          <div style="display: flex; flex-wrap: wrap; gap: 6px;">
            ${missing.slice(0, 10).map(m => `<span class="badge">${m}</span>`).join('')}
          </div>
        </div>
      `;
      resultsContainer.classList.add('active');
      window.showToast(`Analyzed: ${matched.length} keywords matched (${matchPercent}% coverage)`, matched.length > 0 ? 'success' : 'info');
    });
  }

})();