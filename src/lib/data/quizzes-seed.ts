import type { QuizQuestionWithAnswer } from "@/types/domain";

export interface ServerQuiz {
  id: string;
  courseId: string;
  title: string;
  description: string;
  timeLimitSeconds: number;
  passingScorePercent: number;
  questions: QuizQuestionWithAnswer[];
}

type RawQ = {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
};

function buildQuiz(
  courseId: string,
  title: string,
  description: string,
  rawQuestions: RawQ[]
): ServerQuiz {
  const quizId = `${courseId}-quiz`;
  return {
    id: quizId,
    courseId,
    title,
    description,
    timeLimitSeconds: 300,
    passingScorePercent: 70,
    questions: rawQuestions.map((q, idx) => {
      const qId = `${quizId}-q${idx + 1}`;
      const options = q.options.map((label, optIdx) => ({
        id: `${qId}-opt${optIdx + 1}`,
        label,
      }));
      return {
        id: qId,
        quizId,
        prompt: q.prompt,
        options,
        correctOptionId: options[q.correctIndex].id,
        explanation: q.explanation,
        orderIndex: idx + 1,
      };
    }),
  };
}

export const QUIZZES_SEED: ServerQuiz[] = [
  buildQuiz(
    "course-01",
    "Cybersecurity Fundamentals Assessment",
    "Test your grasp of the CIA triad, password hygiene, backups, and everyday digital defense.",
    [
      {
        prompt: "Which pillar of the CIA triad ensures that sensitive data cannot be read by unauthorized parties?",
        options: ["Availability", "Confidentiality", "Integrity", "Redundancy"],
        correctIndex: 1,
        explanation: "Confidentiality restricts data access to authorized individuals, typically enforced through encryption and access controls.",
      },
      {
        prompt: "What is the most effective way to prevent credential stuffing across your personal accounts?",
        options: [
          "Changing your single favorite password every 6 months",
          "Using a unique, random passphrase for every site via a password manager plus MFA",
          "Writing passwords in a browser bookmark",
          "Using only lowercase letters so they are easy to remember",
        ],
        correctIndex: 1,
        explanation: "Unique passwords ensure a breach on one website cannot be replayed on others, and MFA blocks unauthorized logins.",
      },
      {
        prompt: "In the 3-2-1 backup strategy, why should at least one copy be offline or immutable?",
        options: [
          "To make downloads faster",
          "So ransomware cannot encrypt your backup alongside your primary files",
          "To reduce cloud storage costs",
          "Because USB drives never fail",
        ],
        correctIndex: 1,
        explanation: "Network-connected backups can be encrypted by ransomware; offline or immutable backups guarantee clean recovery.",
      },
      {
        prompt: "A website shows a browser padlock (HTTPS). What does that tell you?",
        options: [
          "The website is guaranteed to be an official, trustworthy company",
          "The website has zero software vulnerabilities",
          "Traffic between your browser and that domain is encrypted in transit",
          "Your computer is protected from malware downloads",
        ],
        correctIndex: 2,
        explanation: "HTTPS encrypts data in transit, but phishing sites can also obtain valid TLS certificates—always verify the domain name.",
      },
      {
        prompt: "Why is running daily tasks as a Standard User (instead of Administrator) recommended?",
        options: [
          "It speeds up Wi-Fi connections",
          "It limits what accidental malware or scripts can modify system-wide",
          "It disables browser cookies",
          "It replaces the need for software updates",
        ],
        correctIndex: 1,
        explanation: "Applying Least Privilege prevents unknown programs from silently altering system files without elevation.",
      },
    ]
  ),
  buildQuiz(
    "course-02",
    "Malware and Malicious Codes Assessment",
    "Evaluate your ability to identify malware types and apply safe containment and prevention.",
    [
      {
        prompt: "Which malware type disguises itself as legitimate software to trick a user into installing it?",
        options: ["Trojan", "Network Worm", "Firewall", "Salted Hash"],
        correctIndex: 0,
        explanation: "Trojans masquerade as useful utilities (such as fake installers) to deceive users into running them.",
      },
      {
        prompt: "What is the primary goal of an infostealer?",
        options: [
          "Encrypting hard drives and demanding ransom",
          "Harvesting saved passwords, session cookies, and wallet data",
          "Improving CPU cooling",
          "Blocking DNS queries",
        ],
        correctIndex: 1,
        explanation: "Infostealers covertly extract browser credentials and active session tokens.",
      },
      {
        prompt: "If you suspect a laptop has just been infected with ransomware, what is the safest immediate action?",
        options: [
          "Pay the ransom immediately",
          "Disconnect the device from Wi-Fi and Ethernet to stop spread",
          "Email the suspicious file to colleagues to ask if they recognize it",
          "Delete all system logs",
        ],
        correctIndex: 1,
        explanation: "Network isolation prevents ransomware from encrypting shared network drives or spreading to other devices.",
      },
      {
        prompt: "Why should Office macros from untrusted email attachments remain blocked?",
        options: [
          "Macros can run scripts that fetch and execute malicious payloads",
          "Macros disable dark mode",
          "Macros erase monitor calibration",
          "Macros only work on Linux",
        ],
        correctIndex: 0,
        explanation: "Attackers frequently abuse document macros to launch scripts when a user clicks 'Enable Content'.",
      },
      {
        prompt: "How do modern Endpoint Detection and Response (EDR) tools catch unknown malware?",
        options: [
          "By monitoring suspicious process behaviors in addition to file signatures",
          "By blocking all internet access permanently",
          "By disabling the keyboard",
          "By only scanning `.txt` files",
        ],
        correctIndex: 0,
        explanation: "Behavioral monitoring detects malicious actions (like rapid mass file encryption) even for brand-new malware.",
      },
    ]
  ),
  buildQuiz(
    "course-03",
    "Phishing and Social Engineering Assessment",
    "Check your instincts against phishing emails, smishing, vishing, and MFA fatigue.",
    [
      {
        prompt: "You receive an urgent email from 'IT Support' linking to `company-login-verify.example`. What should you do?",
        options: [
          "Click the link and sign in quickly so your account isn't locked",
          "Inspect the domain, do not click, and report it via your official security channel",
          "Reply with your current password for verification",
          "Forward it to personal contacts",
        ],
        correctIndex: 1,
        explanation: "Urgency combined with a lookalike external domain is a classic phishing indicator.",
      },
      {
        prompt: "Someone calls claiming to be from your bank and asks you to read back a 6-digit SMS code. What is this?",
        options: [
          "Standard bank auditing",
          "Vishing (voice phishing) attempting to bypass MFA",
          "End-to-end encryption",
          "Network segmentation",
        ],
        correctIndex: 1,
        explanation: "Legitimate banks and IT teams never ask you to read back one-time MFA codes.",
      },
      {
        prompt: "You receive 8 unexpected MFA push notifications in a row while not trying to log in. What should you do?",
        options: [
          "Tap Approve to make the notifications stop",
          "Deny the prompts, change your password immediately, and notify IT/security",
          "Turn off MFA permanently",
          "Ignore it for a week",
        ],
        correctIndex: 1,
        explanation: "Repeated unsolicited prompts indicate MFA fatigue—an attacker already has your password.",
      },
      {
        prompt: "What is the best safeguard against Business Email Compromise (BEC) wire-transfer requests?",
        options: [
          "Checking if the email signature looks professional",
          "Out-of-band voice verification using a previously known phone number",
          "Replying to the same email thread to ask 'Is this really you?'",
          "Processing urgent requests faster",
        ],
        correctIndex: 1,
        explanation: "If an email account is compromised, replying to it goes to the attacker. Always verify via an independent trusted channel.",
      },
      {
        prompt: "Which email authentication standard lets domain owners instruct mail servers to reject spoofed emails?",
        options: ["DMARC", "CSS", "HTML5", "DHCP"],
        correctIndex: 0,
        explanation: "DMARC builds on SPF and DKIM to tell receiving servers how to handle unauthenticated emails.",
      },
    ]
  ),
];

// Quizzes for courses 04-12
const EXTRA_QUIZZES: Array<{
  courseId: string;
  title: string;
  description: string;
  questions: RawQ[];
}> = [
  {
    courseId: "course-04",
    title: "Network Security Assessment",
    description: "Verify your understanding of firewalls, IDS/IPS, segmentation, and secure remote access.",
    questions: [
      { prompt: "What is the key difference between an IDS and an IPS?", options: ["IDS is hardware, IPS is always a browser extension", "IDS passively alerts on suspicious traffic; IPS sits inline and can actively block it", "IPS only works on Wi-Fi", "They are identical"], correctIndex: 1, explanation: "An IPS inspects traffic inline and drops malicious packets, whereas an IDS monitors a copy of traffic and alerts." },
      { prompt: "Why should IoT devices and guest phones be placed on a separate VLAN?", options: ["To increase printer speed", "To limit lateral movement if an untrusted device is compromised", "To disable HTTPS", "To share admin passwords"], correctIndex: 1, explanation: "Network segmentation isolates untrusted devices from sensitive workstations and servers." },
      { prompt: "Which Wi-Fi security standard offers the strongest modern protection?", options: ["WEP", "Open Wi-Fi", "WPA3", "WPS PIN"], correctIndex: 2, explanation: "WPA3 provides modern encryption and resists offline dictionary attacks." },
      { prompt: "What does a VPN primarily protect?", options: ["Traffic in transit between your device and the VPN server", "Your inbox from phishing links", "Your hard drive from malware", "Weak passwords from breaches"], correctIndex: 0, explanation: "A VPN encrypts network traffic in transit across untrusted networks like public Wi-Fi." },
      { prompt: "What is the goal of a DDoS attack?", options: ["Stealing TLS private keys", "Overwhelming a service with traffic so legitimate users cannot access it", "Encrypting local USB drives", "Guessing a single user's PIN"], correctIndex: 1, explanation: "DDoS attacks exhaust bandwidth or server resources to disrupt Availability." },
    ],
  },
  {
    courseId: "course-05",
    title: "Application and Web Security Assessment",
    description: "Assess your knowledge of OWASP Top 10 defenses, secure cookies, and input validation.",
    questions: [
      { prompt: "What is the most reliable defense against SQL Injection?", options: ["Hiding the form with CSS", "Parameterized queries / prepared statements", "Using HTTP instead of HTTPS", "Disabling JavaScript"], correctIndex: 1, explanation: "Parameterized queries separate SQL code from user-supplied data." },
      { prompt: "Why should session cookies be marked `HttpOnly`?", options: ["So JavaScript cannot read the cookie if an XSS flaw occurs", "So cookies load faster", "So users can edit cookies in DevTools", "To disable TLS"], correctIndex: 0, explanation: "`HttpOnly` blocks client-side script access to session cookies." },
      { prompt: "Where must authorization and input validation always be enforced?", options: ["Only in React form components", "On the server for every request", "Only in CSS", "In browser localStorage"], correctIndex: 1, explanation: "Client-side checks improve UX, but attackers can bypass the browser and call APIs directly." },
      { prompt: "Which header helps prevent clickjacking by blocking unauthorized iframe embedding?", options: ["X-Frame-Options: SAMEORIGIN", "Cache-Control: public", "Accept-Language", "Content-Encoding"], correctIndex: 0, explanation: "`X-Frame-Options: SAMEORIGIN` prevents external sites from framing your application." },
      { prompt: "What does Broken Access Control allow an attacker to do?", options: ["Access or modify resources belonging to other users or roles", "Change the site's font", "Speed up DNS resolution", "Bypass TLS 1.3 math"], correctIndex: 0, explanation: "Broken Access Control occurs when server endpoints fail to verify user ownership or role permissions." },
    ],
  },
  {
    courseId: "course-06",
    title: "Cloud Security Assessment",
    description: "Test your understanding of Shared Responsibility, IAM, and cloud posture.",
    questions: [
      { prompt: "Under the Cloud Shared Responsibility Model, who is responsible for configuring storage bucket permissions?", options: ["Always the cloud provider", "The customer", "The internet service provider", "The browser vendor"], correctIndex: 1, explanation: "Customers are responsible for security IN the cloud, including IAM policies and bucket access settings." },
      { prompt: "Why are short-lived OIDC tokens preferred over static API keys in CI/CD?", options: ["They expire quickly and reduce the impact of secret leakage", "They never require authentication", "They bypass encryption", "They disable logging"], correctIndex: 0, explanation: "Short-lived tokens limit exposure windows and eliminate static long-lived secrets." },
      { prompt: "What does PostgreSQL Row Level Security (RLS) enforce?", options: ["Database-level access rules restricting which rows a user can read or modify", "Automatic CSS styling", "Faster image compression", "Client-side routing"], correctIndex: 0, explanation: "RLS enforces least-privilege row access directly in the database engine." },
      { prompt: "Why should a Supabase `service_role` key NEVER be placed in `NEXT_PUBLIC_*` variables?", options: ["It bypasses Row Level Security and would be exposed to every browser visitor", "It breaks Tailwind CSS", "It slows down fonts", "It is too short"], correctIndex: 0, explanation: "Service-role keys grant full administrative database access and must remain strictly server-side." },
      { prompt: "What does CSPM stand for?", options: ["Cloud Security Posture Management", "Central Server Port Monitor", "Cyber System Password Manager", "Client Session Policy Mode"], correctIndex: 0, explanation: "CSPM tools continuously monitor cloud environments for misconfigurations." },
    ],
  },
  {
    courseId: "course-07",
    title: "Identity and Access Management Assessment",
    description: "Evaluate your knowledge of MFA, passkeys, RBAC, and session security.",
    questions: [
      { prompt: "Which MFA method provides built-in protection against lookalike phishing domains?", options: ["SMS codes", "Email codes", "FIDO2 / WebAuthn Passkeys", "Security questions"], correctIndex: 2, explanation: "Passkeys cryptographically bind authentication to the exact legitimate origin." },
      { prompt: "What does RBAC stand for?", options: ["Role-Based Access Control", "Random Binary Auth Check", "Remote Browser Access Cache", "Routing Backup Action Control"], correctIndex: 0, explanation: "RBAC assigns permissions to roles such as Learner, Editor, and Admin." },
      { prompt: "Why is SMS-based 2FA considered weaker than an authenticator app?", options: ["SMS is vulnerable to SIM swapping and telecom interception", "SMS never works abroad", "Authenticator apps require no screen", "SMS uses SHA-256"], correctIndex: 0, explanation: "Attackers can socially engineer mobile carriers to hijack phone numbers." },
      { prompt: "What is Just-In-Time (JIT) access?", options: ["Granting elevated privileges only temporarily when needed", "Sharing one admin password across a team", "Never logging out", "Disabling MFA"], correctIndex: 0, explanation: "JIT minimizes standing administrative privileges." },
      { prompt: "Why is prompt offboarding essential when staff leave an organization?", options: ["To prevent orphaned accounts from being abused", "To save monitor power", "To delete public websites", "To reset Wi-Fi passwords"], correctIndex: 0, explanation: "Deactivating SSO and tokens immediately closes dormant access paths." },
    ],
  },
  {
    courseId: "course-08",
    title: "Security Operations Centre (SOC) Assessment",
    description: "Check your understanding of SIEM correlation, alert triage, and EDR.",
    questions: [
      { prompt: "What is the primary purpose of a SIEM platform?", options: ["Aggregating and correlating logs from across the environment to detect threats", "Replacing all firewalls", "Generating user passwords", "Hosting public marketing pages"], correctIndex: 0, explanation: "SIEMs centralize telemetry and apply correlation rules to surface suspicious activity." },
      { prompt: "What is a False Positive in SOC alerting?", options: ["A real ransomware attack", "An alert triggered by benign, authorized activity", "A broken monitor", "An unpatched server"], correctIndex: 1, explanation: "False positives occur when legitimate activity matches a detection rule." },
      { prompt: "Why must all systems synchronize clocks via NTP?", options: ["So analysts can correlate event timelines accurately across logs", "So dark mode switches on time", "To compress backups", "To speed up CSS"], correctIndex: 0, explanation: "Consistent UTC timestamps are essential for incident reconstruction." },
      { prompt: "What does EDR enable an analyst to do during an active endpoint alert?", options: ["Inspect process telemetry and isolate the host from the network", "Change the user's wallpaper", "Disable TLS", "Skip backups"], correctIndex: 0, explanation: "EDR provides deep endpoint visibility and rapid containment." },
      { prompt: "What is Threat Hunting?", options: ["Proactively searching for undetected threats using hypotheses and telemetry", "Waiting passively for a ransom note", "Turning off alerts", "Sharing IOCs without verification"], correctIndex: 0, explanation: "Threat hunting looks for adversary behaviors that bypassed automated alerts." },
    ],
  },
  {
    courseId: "course-09",
    title: "Cyber Threat Intelligence Assessment",
    description: "Test your knowledge of intelligence levels, TTPs, MITRE ATT&CK, and verification.",
    questions: [
      { prompt: "Which level of threat intelligence focuses on specific hashes, IPs, and domains for blocking?", options: ["Strategic", "Tactical", "Philosophical", "Financial"], correctIndex: 1, explanation: "Tactical intelligence provides concrete indicators for immediate operational defense." },
      { prompt: "Why are TTPs (Tactics, Techniques, and Procedures) more durable than IP addresses?", options: ["Attackers can change IPs in minutes, but changing core techniques is costly", "IPs never change", "TTPs are only used in marketing", "Hashes are permanent for all malware"], correctIndex: 0, explanation: "Behavioral TTP defenses disrupt entire attack methods rather than single disposable indicators." },
      { prompt: "How should an analyst handle an unverified rumor on social media about a breach?", options: ["Publish it immediately as confirmed fact", "Flag it as unverified and seek corroboration from authoritative sources", "Delete all backups", "Ignore all advisories"], correctIndex: 1, explanation: "Responsible intelligence clearly distinguishes verified facts from unverified developing reports." },
      { prompt: "What does MITRE ATT&CK catalog?", options: ["Adversary tactics and techniques observed in real-world intrusions", "Approved laptop brands", "HTML color codes", "ISP pricing"], correctIndex: 0, explanation: "MITRE ATT&CK provides a common taxonomy for adversary behaviors and defenses." },
      { prompt: "What is the final phase of the traditional Intelligence Lifecycle?", options: ["Feedback", "Deletion", "Encryption", "Scanning"], correctIndex: 0, explanation: "Feedback ensures intelligence outputs actually meet defender requirements and improve future cycles." },
    ],
  },
  {
    courseId: "course-10",
    title: "Incident Response Assessment",
    description: "Verify your grasp of NIST IR phases, containment, and post-incident recovery.",
    questions: [
      { prompt: "Which NIST phase occurs BEFORE any security incident happens?", options: ["Eradication", "Preparation", "Recovery", "Post-Incident Activity"], correctIndex: 1, explanation: "Preparation establishes playbooks, tools, contacts, and backups ahead of an incident." },
      { prompt: "Why shouldn't responders immediately wipe a compromised server before investigating?", options: ["Wiping destroys volatile memory and forensic evidence of the root cause", "Wiping takes 5 seconds", "Wiping upgrades the OS", "Wiping rotates passwords automatically"], correctIndex: 0, explanation: "Isolate first and preserve evidence so you know how to close the entry vector." },
      { prompt: "Why are out-of-band communication channels important during a major incident?", options: ["Primary corporate email or chat may be compromised or unavailable", "They use less battery", "They are required for CSS", "They replace backups"], correctIndex: 0, explanation: "Out-of-band channels keep responder coordination confidential and reliable." },
      { prompt: "What is the main purpose of a blameless post-incident review?", options: ["Strengthening systems and processes rather than punishing staff", "Hiding the incident", "Skipping credential rotation", "Assigning blame"], correctIndex: 0, explanation: "Blameless reviews encourage prompt reporting and systemic improvements." },
      { prompt: "What must be done alongside restoring systems during Eradication/Recovery?", options: ["Patch the root cause and rotate potentially exposed credentials", "Leave default passwords unchanged", "Disable logging", "Turn off MFA"], correctIndex: 0, explanation: "Restoring without closing the entry point or rotating secrets risks immediate re-compromise." },
    ],
  },
  {
    courseId: "course-11",
    title: "Data Protection and Encryption Assessment",
    description: "Check your understanding of symmetric/asymmetric crypto, hashing, and secrets hygiene.",
    questions: [
      { prompt: "How should user passwords be stored in a database?", options: ["Plaintext", "Reversible AES encryption", "Salted, slow cryptographic hash (Argon2id or bcrypt)", "Base64 encoding"], correctIndex: 2, explanation: "Passwords must be one-way hashed with unique per-user salts using memory-hard algorithms." },
      { prompt: "What is the purpose of a unique salt when hashing passwords?", options: ["To ensure identical passwords produce different hashes and defeat rainbow tables", "To shorten the password", "To make passwords reversible", "To speed up Wi-Fi"], correctIndex: 0, explanation: "Salts prevent precomputed hash lookup attacks." },
      { prompt: "Which protocol protects data in transit between a browser and web server?", options: ["TLS (HTTPS)", "FTP", "Telnet", "HTTP/1.0"], correctIndex: 0, explanation: "TLS encrypts and authenticates web traffic in transit." },
      { prompt: "Why is Base64 NOT encryption?", options: ["Base64 is a reversible encoding format with no secret key", "Base64 is only for images", "Base64 uses 4096-bit keys", "Base64 is a firewall"], correctIndex: 0, explanation: "Anyone can decode Base64 instantly; it provides zero confidentiality." },
      { prompt: "What does Data Minimization mean?", options: ["Collecting and retaining only the personal data strictly necessary", "Compressing PNG files", "Using smaller fonts", "Deleting all logs"], correctIndex: 0, explanation: "Minimizing collected data reduces privacy risk and breach impact." },
    ],
  },
  {
    courseId: "course-12",
    title: "Emerging Cybersecurity Trends Assessment",
    description: "Test your readiness for AI-assisted threats, supply chain security, and post-quantum crypto.",
    questions: [
      { prompt: "What is Prompt Injection?", options: ["Tricking an LLM into ignoring system instructions or exposing unintended context via crafted input", "Updating a database index", "Installing a browser theme", "Encrypting a USB stick"], correctIndex: 0, explanation: "Prompt injection manipulates AI models through untrusted text inputs." },
      { prompt: "What is the purpose of a Software Bill of Materials (SBOM)?", options: ["Inventorying all third-party packages and dependencies in an application", "Billing cloud customers", "Generating random passwords", "Blocking spam emails"], correctIndex: 0, explanation: "An SBOM lets teams quickly identify whether they use a newly disclosed vulnerable library." },
      { prompt: "What is the 'Harvest Now, Decrypt Later' threat?", options: ["Capturing encrypted traffic today to decrypt later with future quantum computers", "Backing up photos to external drives", "Phishing via SMS", "Scanning open Wi-Fi"], correctIndex: 0, explanation: "Sensitive long-lived data intercepted today motivates adopting post-quantum cryptography." },
      { prompt: "How can organizations defend against deepfake voice/video impersonation?", options: ["Enforcing out-of-band multi-party approval workflows for sensitive requests", "Trusting any video call from a familiar face", "Sharing passwords in chat", "Disabling MFA"], correctIndex: 0, explanation: "Cryptographic identity and out-of-band verification defeat synthetic audio/video spoofing." },
      { prompt: "What is Cyber Resilience?", options: ["The ability to anticipate, withstand, recover from, and adapt to cyber disruptions", "Never connecting to the internet", "Buying a single antivirus tool", "Ignoring software updates"], correctIndex: 0, explanation: "Resilience combines prevention, detection, and tested recovery." },
    ],
  },
];

for (const q of EXTRA_QUIZZES) {
  QUIZZES_SEED.push(buildQuiz(q.courseId, q.title, q.description, q.questions));
}
