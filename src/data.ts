import { Counselor, FAQItem } from "./types";

export const COUNSELORS: Counselor[] = [
  {
    id: "patient",
    name: "Patient EHR Portal",
    title: "Secure Self-Sovereign Identity",
    specialties: ["Decentralized Identity (DID)", "Zero-Knowledge Proofs", "Patient Consent Control"],
    bio: "Empowers patients to own their medical records. Decrypt records on-demand using private keys and authorize instant provider access without exposing raw healthcare data.",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
    availability: ["Direct Integration Ready", "OAuth 2.0 / DID Approved", "HIPAA Compliant Standard"]
  },
  {
    id: "provider",
    name: "Provider Console",
    title: "Automated Smart Contract Clearance",
    specialties: ["GraphQL APIs", "Authorized Referrals", "Interoperable EHR Standard"],
    bio: "Allows hospitals, clinics, and physicians to instantly query validated patient records upon cryptographic approval, removing bureaucratic delay and insurance bottlenecks.",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
    availability: ["Mainnet Release Candidate", "FHIR JSON v4 Standard", "REST / GraphQL Gateway"]
  },
  {
    id: "verification",
    name: "Medical Verification Oracle",
    title: "Consensus Record Anchoring",
    specialties: ["SHA-256 Anchoring", "Consensus Verification", "IPFS Storage Layer"],
    bio: "Ensures no record is manipulated post-issuance. Encrypts and archives clinical summaries into distributed content-addressed IPFS hashes verified on-chain.",
    rating: 5.0,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
    availability: ["Chainlink Node Compliant", "Multi-Sig Approved", "Automated Event Emitting"]
  },
  {
    id: "admin",
    name: "Admin Audit Console",
    title: "Role-Based Access Control (RBAC)",
    specialties: ["EVM Multi-Sig Wallets", "Telemetry & Logs Audit", "Global Compliance Layer"],
    bio: "Provides public health authorities, compliance teams, and network administrators with tamper-proof logs of overall network status and authorized audits.",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
    availability: ["Multi-Sig Secured", "Automated Gas Optimization", "ISO/IEC 27001 Certified"]
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "How does HexaHealth secure Patient Health Information (PHI)?",
    answer: "HexaHealth does not store raw, unencrypted medical data on the public ledger. Raw files are encrypted symmetrically on the client-side, uploaded to decentralized file storage (IPFS), and sealed using a SHA-256 cryptographic hash anchored to the blockchain. Decryption keys are held solely by the patient's authenticated wallet."
  },
  {
    question: "What technology stack is used in the HexaHealth API?",
    answer: "Our backend exposes a secure developer gateway utilizing Express, TypeScript, and a unified GraphQL schema alongside standard REST API endpoints. This allows legacy hospital systems running FHIR (Fast Healthcare Interoperability Resources) v4 to integrate in under an hour."
  },
  {
    question: "How is wallet-based authentication integrated?",
    answer: "HexaHealth uses modern Web3 standards (SIWE - Sign-In with Ethereum). Users prove ownership of their account by signing a cryptographic challenge payload server-side, which instantly resolves access levels without requiring a password."
  },
  {
    question: "How can software engineers and clinics join the MVP program?",
    answer: "You can apply directly via our Developer & Provider Assessment tool on this page, or schedule a custom integration check-in to receive active testnet API keys and a sandbox configuration package."
  }
];

export const QUIZ_QUESTIONS = [
  {
    id: "integration",
    question: "Which electronic health record (EHR) standard does your clinic or system currently run?",
    options: [
      { text: "HL7 FHIR v4 (JSON / REST API modern)", value: "fhir", points: 10 },
      { text: "Legacy HL7 v2 (FTP / flat files)", value: "legacy_hl7", points: 5 },
      { text: "Proprietary database or customized local spreadsheets", value: "custom", points: 3 },
      { text: "No existing digital database, transitioning from physical", value: "paper", points: 4 }
    ]
  },
  {
    id: "auth",
    question: "What authentication mechanism is preferred for your patient-facing portals?",
    options: [
      { text: "Web3 Wallet (Decentralized Identity / SIWE)", value: "wallet", points: 10 },
      { text: "Role-Based Access Control (SAML SSO / Active Directory)", value: "rbac", points: 10 },
      { text: "Basic Username / Password with standard Multi-Factor Auth", value: "basic_mfa", points: 10 },
      { text: "No active authentication, seeking end-to-end guidance", value: "none", points: 10 }
    ]
  },
  {
    id: "scale",
    question: "What is your system's average monthly volume of active health record updates?",
    options: [
      { text: "Fewer than 1,000 requests per month (Low-frequency testing)", value: "low", points: 10 },
      { text: "1,000 to 50,000 requests (Mid-sized clinical clinic)", value: "mid", points: 7 },
      { text: "50,000 to 500,000 requests (Regional medical center)", value: "high", points: 4 },
      { text: "Over 500,000 requests (National health network / enterprise)", value: "enterprise", points: 2 }
    ]
  }
];
