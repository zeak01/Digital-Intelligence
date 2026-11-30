import type { Course, CourseCategory, Lesson } from "@/types/domain";

export const COURSE_CATEGORIES: CourseCategory[] = [
  {
    id: "cat-foundations",
    slug: "foundations",
    name: "Security Foundations",
    description: "Core cybersecurity principles, threat awareness, and digital hygiene.",
  },
  {
    id: "cat-threats",
    slug: "threats-and-defense",
    name: "Threats & Defense",
    description: "Understanding malware, phishing, social engineering, and defensive controls.",
  },
  {
    id: "cat-infrastructure",
    slug: "infrastructure-and-cloud",
    name: "Infrastructure & Cloud",
    description: "Protecting networks, web applications, cloud workloads, and identities.",
  },
  {
    id: "cat-operations",
    slug: "operations-and-intelligence",
    name: "Operations & Intelligence",
    description: "SOC monitoring, threat intelligence, incident response, and emerging risks.",
  },
];

export const COURSES_SEED: Course[] = [
  {
    id: "course-01",
    slug: "cybersecurity-fundamentals",
    title: "Cybersecurity Fundamentals",
    description:
      "Build a rock-solid foundation in the CIA triad, threat modelling, password hygiene, and everyday digital protection.",
    categoryId: "cat-foundations",
    categoryName: "Security Foundations",
    difficulty: "Beginner",
    estimatedMinutes: 60,
    thumbnailAccent: "from-[#168BFF] to-[#19D3E5]",
    iconName: "ShieldCheck",
    learningObjectives: [
      "Explain Confidentiality, Integrity, and Availability (CIA Triad).",
      "Identify common personal and workplace digital risks.",
      "Apply strong authentication, backup, and update practices.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-01T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-02",
    slug: "malware-and-malicious-codes",
    title: "Malware and Malicious Codes",
    description:
      "Understand how viruses, trojans, ransomware, spyware, and infostealers operate—and how to prevent infection.",
    categoryId: "cat-threats",
    categoryName: "Threats & Defense",
    difficulty: "Beginner",
    estimatedMinutes: 75,
    thumbnailAccent: "from-rose-500 to-orange-500",
    iconName: "Bug",
    learningObjectives: [
      "Distinguish between ransomware, trojans, worms, and spyware.",
      "Recognize common malware delivery vectors such as malicious attachments.",
      "Implement endpoint protection and offline backup strategies.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-03T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-03",
    slug: "phishing-and-social-engineering",
    title: "Phishing and Social Engineering",
    description:
      "Learn to spot deceptive emails, smishing, vishing, pretexting, and impersonation tactics before you click.",
    categoryId: "cat-threats",
    categoryName: "Threats & Defense",
    difficulty: "Beginner",
    estimatedMinutes: 65,
    thumbnailAccent: "from-amber-500 to-orange-500",
    iconName: "MailWarning",
    learningObjectives: [
      "Inspect sender domains, links, and urgency cues in suspicious messages.",
      "Defend against spear phishing, business email compromise, and voice phishing.",
      "Establish out-of-band verification habits for financial or credential requests.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-05T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-04",
    slug: "network-security",
    title: "Network Security",
    description:
      "Explore firewalls, DNS security, VPNs, network segmentation, and intrusion detection to secure modern networks.",
    categoryId: "cat-infrastructure",
    categoryName: "Infrastructure & Cloud",
    difficulty: "Intermediate",
    estimatedMinutes: 90,
    thumbnailAccent: "from-sky-500 to-indigo-600",
    iconName: "Network",
    learningObjectives: [
      "Understand how firewalls, IDS, and IPS protect network perimeters.",
      "Apply network segmentation to limit lateral movement.",
      "Secure Wi-Fi, DNS, and remote access connections.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-08T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-05",
    slug: "application-and-web-security",
    title: "Application and Web Security",
    description:
      "Master defensive web engineering concepts including OWASP Top 10 protections, input validation, and session safety.",
    categoryId: "cat-infrastructure",
    categoryName: "Infrastructure & Cloud",
    difficulty: "Intermediate",
    estimatedMinutes: 95,
    thumbnailAccent: "from-indigo-500 to-purple-600",
    iconName: "Code2",
    learningObjectives: [
      "Understand common web risks like Broken Access Control, Injection, and XSS.",
      "Apply secure HTTP headers, CSRF tokens, and strict input validation.",
      "Recognize why server-side authorization is non-negotiable.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-10T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-06",
    slug: "cloud-security",
    title: "Cloud Security",
    description:
      "Learn the Shared Responsibility Model, cloud IAM hygiene, storage bucket protection, and workload posture management.",
    categoryId: "cat-infrastructure",
    categoryName: "Infrastructure & Cloud",
    difficulty: "Intermediate",
    estimatedMinutes: 85,
    thumbnailAccent: "from-cyan-500 to-blue-600",
    iconName: "Cloud",
    learningObjectives: [
      "Differentiate provider vs. customer duties in IaaS, PaaS, and SaaS.",
      "Prevent misconfigured public storage and overly permissive IAM roles.",
      "Implement cloud logging, encryption, and least-privilege policies.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-12T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-07",
    slug: "identity-and-access-management",
    title: "Identity and Access Management",
    description:
      "Protect digital identities with MFA, passkeys, Zero Trust principles, least privilege, and SSO governance.",
    categoryId: "cat-infrastructure",
    categoryName: "Infrastructure & Cloud",
    difficulty: "Beginner",
    estimatedMinutes: 70,
    thumbnailAccent: "from-emerald-500 to-teal-600",
    iconName: "KeyRound",
    learningObjectives: [
      "Compare SMS OTP, authenticator apps, and phishing-resistant FIDO2 passkeys.",
      "Enforce Role-Based Access Control (RBAC) and least privilege.",
      "Prevent credential stuffing and token replay risks.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-14T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-08",
    slug: "security-operations-centre",
    title: "Security Operations Centre (SOC)",
    description:
      "Step inside a modern SOC to understand SIEM correlation, alert triage, log analysis, and defensive monitoring.",
    categoryId: "cat-operations",
    categoryName: "Operations & Intelligence",
    difficulty: "Intermediate",
    estimatedMinutes: 100,
    thumbnailAccent: "from-blue-600 to-slate-700",
    iconName: "Radar",
    learningObjectives: [
      "Describe Tier 1, Tier 2, and Tier 3 SOC analyst responsibilities.",
      "Understand how SIEM platforms aggregate and correlate telemetry.",
      "Distinguish true positives from false positives during alert triage.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-16T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-09",
    slug: "cyber-threat-intelligence",
    title: "Cyber Threat Intelligence",
    description:
      "Transform raw security data into actionable intelligence using the intelligence lifecycle, IOCs, and MITRE ATT&CK.",
    categoryId: "cat-operations",
    categoryName: "Operations & Intelligence",
    difficulty: "Advanced",
    estimatedMinutes: 110,
    thumbnailAccent: "from-violet-600 to-blue-600",
    iconName: "BrainCircuit",
    learningObjectives: [
      "Differentiate strategic, operational, and tactical threat intelligence.",
      "Evaluate source reliability and separate verified facts from speculation.",
      "Map defensive mitigations to attacker Tactics, Techniques, and Procedures.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-18T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-10",
    slug: "incident-response",
    title: "Incident Response",
    description:
      "Learn the NIST incident response lifecycle: preparation, detection, containment, eradication, recovery, and lessons learned.",
    categoryId: "cat-operations",
    categoryName: "Operations & Intelligence",
    difficulty: "Advanced",
    estimatedMinutes: 105,
    thumbnailAccent: "from-red-600 to-rose-500",
    iconName: "Siren",
    learningObjectives: [
      "Execute structured containment without destroying forensic evidence.",
      "Coordinate communication across technical, legal, and leadership teams.",
      "Conduct blameless post-incident reviews to harden systems.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-20T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-11",
    slug: "data-protection-and-encryption",
    title: "Data Protection and Encryption",
    description:
      "Understand symmetric and asymmetric cryptography, TLS, hashing, key management, and privacy-by-design.",
    categoryId: "cat-foundations",
    categoryName: "Security Foundations",
    difficulty: "Intermediate",
    estimatedMinutes: 80,
    thumbnailAccent: "from-teal-500 to-emerald-600",
    iconName: "Lock",
    learningObjectives: [
      "Explain encryption in transit (TLS) vs. encryption at rest (AES).",
      "Understand why passwords must be salted and hashed rather than encrypted.",
      "Apply data minimization and key rotation best practices.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-22T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
  {
    id: "course-12",
    slug: "emerging-cybersecurity-trends",
    title: "Emerging Cybersecurity Trends",
    description:
      "Examine AI-assisted social engineering, deepfake verification, post-quantum cryptography, and software supply chain resilience.",
    categoryId: "cat-operations",
    categoryName: "Operations & Intelligence",
    difficulty: "Advanced",
    estimatedMinutes: 85,
    thumbnailAccent: "from-[#19D3E5] to-indigo-600",
    iconName: "Sparkles",
    learningObjectives: [
      "Recognize risks from generative AI impersonation and prompt injection.",
      "Understand Software Bill of Materials (SBOM) for supply chain defense.",
      "Prepare for post-quantum cryptographic migration.",
    ],
    lessonCount: 3,
    flashcardCount: 10,
    quizAvailable: true,
    status: "published",
    createdAt: "2026-09-25T10:00:00Z",
    updatedAt: "2026-10-15T10:00:00Z",
  },
];

function createCourseLessons(
  courseId: string,
  courseTitle: string,
  topics: [
    { title: string; summary: string; content: string; example: string; takeaway: string },
    { title: string; summary: string; content: string; example: string; takeaway: string },
    { title: string; summary: string; content: string; example: string; takeaway: string }
  ]
): Lesson[] {
  return topics.map((topic, index) => ({
    id: `${courseId}-lesson-${index + 1}`,
    courseId,
    slug: `lesson-${index + 1}`,
    title: topic.title,
    summary: topic.summary,
    content: topic.content,
    practicalExample: topic.example,
    protectiveTakeaway: topic.takeaway,
    orderIndex: index + 1,
    estimatedMinutes: 15 + index * 5,
  }));
}

export const LESSONS_SEED: Lesson[] = [
  ...createCourseLessons("course-01", "Cybersecurity Fundamentals", [
    {
      title: "The CIA Triad: Confidentiality, Integrity, and Availability",
      summary: "The three foundational pillars behind every cybersecurity control.",
      content:
        "Every security policy and technical safeguard maps back to three core properties: Confidentiality (ensuring only authorized people can read sensitive data), Integrity (ensuring data is not altered without authorization), and Availability (ensuring systems and data remain accessible when needed). Balancing all three prevents security from blocking legitimate work.",
      example:
        "A hospital electronic health record system uses encryption for confidentiality, audit logs for integrity, and redundant backups for availability.",
      takeaway:
        "When evaluating any new tool or account, ask how you protect its confidentiality, verify its integrity, and maintain availability via backups.",
    },
    {
      title: "Everyday Threat Modelling & Attack Surfaces",
      summary: "Identify what you need to protect and where risks enter.",
      content:
        "An attack surface is the sum of all entry points where an unauthorized party could try to enter data or extract information. For individuals, this includes email inboxes, web browsers, mobile apps, and home Wi-Fi routers. Reducing your attack surface means removing unused accounts, disabling unnecessary services, and keeping software patched.",
      example:
        "Deleting dormant shopping accounts with reused passwords shrinks your exposure if one of those third-party retailers suffers a breach.",
      takeaway:
        "Audit your accounts quarterly, close unused profiles, and enable automatic updates on your operating system and browser.",
    },
    {
      title: "Password Hygiene & Multi-Factor Authentication",
      summary: "Why unique passphrases and MFA stop the vast majority of account takeovers.",
      content:
        "Credential stuffing occurs when attackers test leaked username-password pairs from one breach against other websites. Using a password manager to generate unique 14+ character passphrases for every site eliminates this risk. Pairing strong passwords with Multi-Factor Authentication (MFA) adds a second verification layer.",
      example:
        "Even if an attacker obtains your email password from a third-party breach, an authenticator app or hardware security key blocks them from signing in.",
      takeaway:
        "Use a reputable password manager and enable app-based or FIDO2 passkey MFA on email, banking, and cloud accounts.",
    },
  ]),
  ...createCourseLessons("course-02", "Malware and Malicious Codes", [
    {
      title: "Understanding Malware Families",
      summary: "How viruses, worms, trojans, spyware, and ransomware differ.",
      content:
        "Malware (malicious software) is an umbrella term for software designed to disrupt, damage, or gain unauthorized access to systems. Trojans disguise themselves as legitimate utilities; worms self-propagate across networks; spyware covertly harvests keystrokes or browser credentials; and ransomware encrypts files to demand payment.",
      example:
        "A user downloads a 'free PDF converter' from an unverified ad, which silently installs an infostealer that reads saved browser sessions.",
      takeaway:
        "Only install software from official vendor websites or verified app stores, and verify digital signatures when available.",
    },
    {
      title: "Ransomware Lifecycle & Prevention",
      summary: "How ransomware enters organizations and how 3-2-1 backups neutralize extortion.",
      content:
        "Modern ransomware often enters through phishing attachments, exposed remote desktop services, or unpatched VPN appliances. Before encrypting files, attackers may exfiltrate data to pressure victims. The strongest defense combines timely patching, least-privilege user accounts, and immutable offline backups.",
      example:
        "An organization following the 3-2-1 backup rule (3 copies, 2 media types, 1 offsite/offline) restores operations cleanly without paying a ransom.",
      takeaway:
        "Maintain automated, versioned backups disconnected from your primary network and test restoration regularly.",
    },
    {
      title: "Endpoint Protection & Safe Browsing Habits",
      summary: "Layered defenses on laptops, phones, and workstations.",
      content:
        "Endpoint Detection and Response (EDR) and modern antivirus tools monitor process behavior—not just known file signatures—to catch suspicious activity early. Combined with standard non-administrator user accounts for daily work, malware cannot easily modify system-wide settings.",
      example:
        "Running your daily laptop account as a Standard User instead of Administrator prompts for elevation before any unknown installer can alter system files.",
      takeaway:
        "Keep built-in endpoint protection enabled, avoid running macros in untrusted documents, and use standard user privileges daily.",
    },
  ]),
  ...createCourseLessons("course-03", "Phishing and Social Engineering", [
    {
      title: "Anatomy of a Phishing Email",
      summary: "Recognizing spoofed domains, urgency traps, and credential harvesting links.",
      content:
        "Phishing relies on psychological triggers—artificial urgency, fear of account suspension, or enticing rewards—to bypass critical thinking. Attackers frequently register lookalike domains (typosquatting) or use display-name spoofing to impersonate trusted banks, HR teams, or cloud providers.",
      example:
        "An email claiming 'Your payroll account will be locked in 2 hours' links to `payro11-portal.example` instead of your employer's real domain.",
      takeaway:
        "Inspect the actual sender domain and hover over links before clicking; navigate to sensitive portals via your own bookmarks.",
    },
    {
      title: "Smishing, Vishing, and Business Email Compromise",
      summary: "Social engineering beyond the inbox.",
      content:
        "Social engineering spans SMS text messages (smishing), phone calls (vishing), and compromised executive accounts (BEC). Attackers may impersonate IT support asking for an MFA code or a supplier requesting an urgent bank detail change.",
      example:
        "An employee receives a phone call from someone claiming to be IT Helpdesk asking them to read back a 6-digit MFA code—which would grant the caller access.",
      takeaway:
        "Never share MFA codes with anyone. Verify financial or account changes using a known, independent phone number.",
    },
    {
      title: "Building a Verification Culture",
      summary: "Practical habits that protect teams and families.",
      content:
        "Organizations reduce phishing impact by deploying DMARC/SPF/DKIM email authentication, conducting constructive awareness training, and making it easy for staff to report suspicious messages without blame.",
      example:
        "A finance coordinator pauses on an urgent wire request, calls the vendor on their contract number, and prevents a fraudulent transfer.",
      takeaway:
        "Pause whenever a request combines secrecy, urgency, and authority—verify out-of-band.",
    },
  ]),
];

// Generate structured 3-lesson sets for courses 04 through 12 so every course has full interactive lessons
const EXTRA_COURSE_LESSONS: Array<{
  courseId: string;
  topics: [
    { title: string; summary: string; content: string; example: string; takeaway: string },
    { title: string; summary: string; content: string; example: string; takeaway: string },
    { title: string; summary: string; content: string; example: string; takeaway: string }
  ];
}> = [
  {
    courseId: "course-04",
    topics: [
      {
        title: "Firewalls, IDS, and IPS Explained",
        summary: "How perimeter and host controls filter and inspect network traffic.",
        content:
          "Firewalls enforce allow/deny rules based on IP addresses, ports, and application protocols. Intrusion Detection Systems (IDS) passively monitor traffic for suspicious patterns and raise alerts, while Intrusion Prevention Systems (IPS) sit inline to actively block malicious packets.",
        example:
          "A stateful firewall allows outbound HTTPS responses while blocking unsolicited inbound connection attempts to internal database ports.",
        takeaway: "Follow a default-deny inbound firewall posture and expose only required services.",
      },
      {
        title: "Network Segmentation & Zero Trust",
        summary: "Containing breaches by dividing networks into isolated zones.",
        content:
          "Flat networks allow an attacker who compromises one device to scan and reach every other system. Network segmentation separates guest Wi-Fi, IoT devices, corporate workstations, and production servers into distinct VLANs or subnets with strict access rules.",
        example:
          "Placing smart office printers and guest phones on an isolated VLAN prevents them from communicating with payroll servers.",
        takeaway: "Segment untrusted IoT and guest devices away from sensitive workstations and servers.",
      },
      {
        title: "Securing Wi-Fi, DNS, and Remote Access",
        summary: "Protecting data moving across local and public networks.",
        content:
          "Modern Wi-Fi should use WPA3 (or WPA2-AES) with strong passphrases. Encrypted DNS (DoH/DoT) and reputable VPNs protect traffic on untrusted public networks, while Zero Trust Network Access (ZTNA) verifies device posture before granting application access.",
        example:
          "Connecting to airport Wi-Fi with HTTPS websites and a corporate VPN prevents local eavesdropping on session traffic.",
        takeaway: "Avoid unencrypted public portals for sensitive transactions and secure home routers with WPA3 and updated firmware.",
      },
    ],
  },
  {
    courseId: "course-05",
    topics: [
      {
        title: "OWASP Top 10 Defensive Overview",
        summary: "Understanding Broken Access Control, Injection, and XSS.",
        content:
          "Web applications face recurring risks catalogued by OWASP. Broken Access Control occurs when users can access another user's records by changing an ID in a URL. Injection flaws happen when untrusted input is interpreted as code or SQL commands.",
        example:
          "Using parameterized SQL queries ensures a user's search string is treated strictly as data, never as executable SQL.",
        takeaway: "Validate all inputs on the server and enforce authorization checks on every API endpoint.",
      },
      {
        title: "Output Encoding, CSP, and XSS Prevention",
        summary: "Protecting browser sessions from injected scripts.",
        content:
          "Cross-Site Scripting (XSS) occurs when untrusted input is rendered in a browser without proper escaping. Modern frameworks like React escape JSX by default, while Content Security Policy (CSP) headers restrict which scripts can execute.",
        example:
          "Setting `HttpOnly` and `Secure` flags on session cookies ensures client-side JavaScript cannot read authentication tokens.",
        takeaway: "Never render unsanitized HTML from user input and enforce `HttpOnly` cookies plus CSP headers.",
      },
      {
        title: "Secure HTTP Headers & Dependency Hygiene",
        summary: "Hardening web apps in production.",
        content:
          "Security headers such as HSTS, X-Frame-Options, and X-Content-Type-Options instruct browsers to enforce HTTPS and prevent clickjacking or MIME sniffing. Regular dependency auditing catches vulnerable third-party libraries early.",
        example:
          "Running `npm audit` and automated Dependabot checks flags outdated packages with known CVEs before deployment.",
        takeaway: "Automate dependency vulnerability checks and configure defensive HTTP response headers.",
      },
    ],
  },
  {
    courseId: "course-06",
    topics: [
      {
        title: "The Cloud Shared Responsibility Model",
        summary: "Knowing what your cloud provider secures vs. what you must secure.",
        content:
          "Cloud providers secure the physical data centres, hypervisors, and underlying infrastructure ('security OF the cloud'). Customers remain responsible for identity permissions, data encryption, firewall rules, and application configuration ('security IN the cloud').",
        example:
          "AWS or Azure secures the storage hardware, but the customer must ensure an S3 bucket or Blob container is not accidentally set to public read.",
        takeaway: "Always verify storage access policies and never assume the cloud provider secures your application configuration.",
      },
      {
        title: "Cloud IAM & Least Privilege",
        summary: "Preventing privilege escalation in cloud environments.",
        content:
          "Overly broad cloud permissions (such as wildcard `*` actions) turn a single leaked API key into a full account compromise. Use short-lived credentials, role assumption, and scoped IAM policies.",
        example:
          "A read-only analytics service is granted `s3:GetObject` on a single reporting prefix rather than full administrative access.",
        takeaway: "Audit cloud IAM roles regularly and replace long-lived static keys with short-lived tokens.",
      },
      {
        title: "Cloud Logging & Posture Management",
        summary: "Maintaining visibility across dynamic workloads.",
        content:
          "CloudTrail, VPC Flow Logs, and Cloud Security Posture Management (CSPM) tools continuously detect drift—such as newly opened security groups or disabled encryption.",
        example:
          "An automated CSPM alert notifies the security team within minutes if a developer temporarily opens port 22 to `0.0.0.0/0`.",
        takeaway: "Enable immutable cloud audit logs and configure alerts for public exposure changes.",
      },
    ],
  },
  {
    courseId: "course-07",
    topics: [
      {
        title: "Authentication Factors & Phishing-Resistant MFA",
        summary: "Something you know, have, or are—and why FIDO2 leads.",
        content:
          "Authentication factors fall into knowledge (passwords), possession (authenticator apps, security keys), and inherence (biometrics). FIDO2/WebAuthn passkeys bind cryptographic signatures to the exact website origin, making them immune to lookalike phishing sites.",
        example:
          "Even if a user is tricked onto a spoofed login page, a hardware passkey refuses to sign the challenge because the domain does not match.",
        takeaway: "Prefer FIDO2 passkeys or authenticator apps over SMS one-time codes whenever available.",
      },
      {
        title: "RBAC, ABAC, and Principle of Least Privilege",
        summary: "Granting only the access required for the job.",
        content:
          "Role-Based Access Control (RBAC) groups permissions into roles like Learner, Editor, and Administrator. Least privilege ensures users and services hold only the minimum permissions needed for their tasks, reducing blast radius if an account is compromised.",
        example:
          "A content editor can review and publish educational articles without having permission to delete user accounts or alter billing.",
        takeaway: "Separate administrative accounts from everyday user accounts and review role assignments periodically.",
      },
      {
        title: "Single Sign-On (SSO) & Session Lifecycle",
        summary: "Centralizing identity safely with OIDC and SAML.",
        content:
          "SSO lets users authenticate once via a hardened identity provider using OpenID Connect (OIDC) or SAML 2.0, reducing password sprawl. Proper session timeouts and token revocation ensure lost devices can be locked out immediately.",
        example:
          "When an employee leaves an organization, revoking their central SSO identity immediately terminates access across connected SaaS tools.",
        takeaway: "Use centralized SSO with enforced MFA and prompt offboarding workflows.",
      },
    ],
  },
  {
    courseId: "course-08",
    topics: [
      {
        title: "Inside the Security Operations Centre",
        summary: "People, processes, and technology in 24/7 cyber defense.",
        content:
          "A SOC continuously monitors endpoints, networks, and cloud logs to detect and respond to threats. Tier 1 analysts triage incoming alerts, Tier 2 analysts perform deeper investigation and containment, and Tier 3 engineers lead threat hunting.",
        example:
          "A Tier 1 analyst investigates an impossible-travel login alert by checking VPN records and contacting the user to confirm whether they travelled.",
        takeaway: "Clear escalation playbooks and accurate asset inventories are essential for fast SOC triage.",
      },
      {
        title: "SIEM & Log Correlation",
        summary: "Turning millions of raw events into meaningful alerts.",
        content:
          "Security Information and Event Management (SIEM) systems collect logs from firewalls, identity providers, and endpoints, normalizing them into a searchable timeline and triggering correlation rules when suspicious sequences occur.",
        example:
          "A SIEM rule flags 15 failed logins followed by a successful login from an unfamiliar country and an immediate inbox forwarding rule.",
        takeaway: "Centralize authentication, firewall, and endpoint logs with synchronized NTP timestamps.",
      },
      {
        title: "Reducing Alert Fatigue",
        summary: "Tuning detection rules to focus on high-signal threats.",
        content:
          "Excessive false positives cause analysts to miss real incidents. Continuous rule tuning, threat intelligence enrichment, and SOAR automation help teams focus on genuine risks.",
        example:
          "Allowlisting a scheduled vulnerability scanner's IP prevents hundreds of noisy port-scan alerts every Tuesday night.",
        takeaway: "Measure alert precision and tune noisy rules regularly.",
      },
    ],
  },
  {
    courseId: "course-09",
    topics: [
      {
        title: "The Intelligence Lifecycle",
        summary: "Direction, collection, processing, analysis, dissemination, and feedback.",
        content:
          "Cyber Threat Intelligence (CTI) is not just a list of IP addresses—it is analyzed information that supports better security decisions. The intelligence lifecycle ensures analysts gather data aligned with organizational priorities and verify reliability before sharing.",
        example:
          "Before issuing an advisory, an analyst cross-checks an external report against official vendor bulletins and CISA alerts.",
        takeaway: "Distinguish raw indicators from verified, contextualized intelligence.",
      },
      {
        title: "Levels of Threat Intelligence",
        summary: "Strategic, Operational, and Tactical intelligence.",
        content:
          "Strategic intelligence informs leadership on long-term risk trends; operational intelligence tracks campaign methods; tactical intelligence provides Indicators of Compromise (IOCs) like file hashes and malicious domains for immediate blocking.",
        example:
          "A CISO uses strategic intelligence to budget for ransomware resilience, while SOC engineers ingest tactical IOCs into the SIEM.",
        takeaway: "Tailor intelligence outputs to the audience—executives need risk context, defenders need actionable TTPs.",
      },
      {
        title: "MITRE ATT&CK & Defensive Mapping",
        summary: "Understanding adversary behaviours rather than brittle indicators.",
        content:
          "File hashes and IP addresses change quickly, but attacker Tactics, Techniques, and Procedures (TTPs) evolve more slowly. Mapping defenses to frameworks like MITRE ATT&CK highlights detection gaps.",
        example:
          "Instead of blocking only one phishing domain, defenders implement DMARC and MFA to disrupt the broader credential-access technique.",
        takeaway: "Prioritize behavioral detections over static indicators alone.",
      },
    ],
  },
  {
    courseId: "course-10",
    topics: [
      {
        title: "NIST Incident Response Lifecycle",
        summary: "Preparation, Detection & Analysis, Containment/Eradication/Recovery, and Post-Incident.",
        content:
          "Effective incident response starts long before an alert fires. Preparation includes contact trees, offline playbooks, and tested backups. Structured phases prevent panic-driven mistakes during a crisis.",
        example:
          "An incident commander uses a pre-printed contact sheet when corporate email is unavailable during a suspected compromise.",
        takeaway: "Document and rehearse incident response playbooks with tabletop exercises.",
      },
      {
        title: "Containment & Evidence Preservation",
        summary: "Stopping the spread without destroying forensic clues.",
        content:
          "Isolating an affected workstation from the network stops lateral movement while keeping memory and logs intact for investigation. Immediately wiping a machine can erase crucial root-cause evidence.",
        example:
          "Using an EDR 'network isolate' action cuts off external C2 communication while allowing analysts to inspect running processes.",
        takeaway: "Isolate first, collect volatile evidence and logs, then eradicate and rebuild.",
      },
      {
        title: "Recovery & Lessons Learned",
        summary: "Returning safely to operations and hardening against recurrence.",
        content:
          "Before restoring systems, teams verify the root cause is closed (e.g., patching the exploited service and rotating credentials). A blameless post-incident review turns every event into lasting resilience.",
        example:
          "After resolving a misconfigured cloud role, the team adds an automated policy check to block similar configurations in CI/CD.",
        takeaway: "Always rotate affected credentials and update automated controls after recovery.",
      },
    ],
  },
  {
    courseId: "course-11",
    topics: [
      {
        title: "Symmetric vs. Asymmetric Cryptography",
        summary: "How AES, RSA, and Elliptic Curve cryptography work together.",
        content:
          "Symmetric encryption (like AES-256) uses one shared secret key for fast bulk data encryption. Asymmetric encryption (like RSA or ECC) uses a public/private key pair to exchange keys and verify digital signatures safely.",
        example:
          "When you visit an HTTPS website, TLS uses asymmetric cryptography to negotiate a session key, then switches to fast symmetric encryption.",
        takeaway: "Use established, standard algorithms (AES-GCM, TLS 1.3) and never invent custom cryptography.",
      },
      {
        title: "Hashing & Password Storage",
        summary: "Why cryptographic hashes are one-way and require per-user salts.",
        content:
          "A cryptographic hash function (like SHA-256) produces a fixed-length fingerprint, but fast hashes are unsuitable for passwords. Password hashing algorithms like Argon2id or bcrypt add unique random salts and computational work to resist offline cracking.",
        example:
          "Storing Argon2id hashes ensures that even if a database backup is stolen, plaintext passwords cannot be trivially recovered.",
        takeaway: "Never store plaintext or reversibly encrypted passwords; always use salted Argon2id or bcrypt.",
      },
      {
        title: "Key Management & Privacy by Design",
        summary: "Protecting encryption keys and minimizing collected personal data.",
        content:
          "Encryption is only as strong as the protection of its keys. Never hardcode secrets in source code; store them in dedicated secrets managers or KMS, rotate them regularly, and collect only the personal data strictly necessary.",
        example:
          "Moving API keys from committed `.env` files into environment secrets managers prevents accidental leaks in Git history.",
        takeaway: "Keep secrets out of repositories and apply data minimization across forms and databases.",
      },
    ],
  },
  {
    courseId: "course-12",
    topics: [
      {
        title: "AI-Assisted Social Engineering & Deepfakes",
        summary: "Defending against synthetic voice, video, and hyper-personalized phishing.",
        content:
          "Generative AI lowers the barrier for attackers to craft fluent, convincing phishing messages and synthetic voice clones. Verification protocols—such as shared family codewords or corporate callback verification—remain effective defenses.",
        example:
          "An executive video call requesting an urgent transfer is verified through a separate, pre-agreed multi-party approval workflow.",
        takeaway: "Rely on cryptographic identity and out-of-band approval workflows rather than voice or video alone.",
      },
      {
        title: "Software Supply Chain Security & SBOMs",
        summary: "Securing open-source dependencies and build pipelines.",
        content:
          "Modern applications rely on hundreds of third-party packages. A Software Bill of Materials (SBOM) inventories every component so organizations can rapidly identify exposure when a widely used library discloses a vulnerability.",
        example:
          "Generating an automated SBOM during CI builds lets security teams pinpoint affected microservices within minutes of a new CVE.",
        takeaway: "Pin dependency versions, verify package provenance, and maintain an up-to-date SBOM.",
      },
      {
        title: "Post-Quantum Cryptography Readiness",
        summary: "Preparing long-lived data for quantum-era decryption risks.",
        content:
          "Future fault-tolerant quantum computers could break current RSA and ECC public-key algorithms. NIST has standardized post-quantum algorithms (such as ML-KEM and ML-DSA) so organizations can begin crypto-agility planning today.",
        example:
          "Government and financial archives use hybrid key exchange to protect sensitive data against 'harvest now, decrypt later' threats.",
        takeaway: "Inventory where public-key cryptography is used and adopt crypto-agile libraries.",
      },
    ],
  },
];

for (const item of EXTRA_COURSE_LESSONS) {
  LESSONS_SEED.push(...createCourseLessons(item.courseId, "", item.topics));
}
