import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu,
  X,
  ChevronDown,
  Star,
  ArrowRight,
  Shield,
  Trash2,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  Heart,
  Users,
  Activity,
  TrendingUp,
  BrainCircuit,
  MessageCircleQuestion,
  Database,
  Key,
} from "lucide-react";

// Components
import AssessmentModal from "./components/AssessmentModal";
import BookingModal from "./components/BookingModal";
import BreathingTool from "./components/BreathingTool";
import GratitudeJournal from "./components/GratitudeJournal";

// Data
import { COUNSELORS, FAQS } from "./data";
import { Booking } from "./types";

export default function App() {
  // Modal states
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedCounselorId, setSelectedCounselorId] = useState<
    string | undefined
  >(undefined);

  // Active bookings list loaded from localStorage
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Interactive filters
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("All");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Load bookings from local storage
  useEffect(() => {
    const saved = localStorage.getItem("hexahealth_provisions");
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load local bookings", e);
      }
    }
  }, []);

  const handleBookingSuccess = (newBooking: Booking) => {
    // Add provisioned keys to list
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    const updated = bookings.filter((b) => b.id !== bookingId);
    setBookings(updated);
    localStorage.setItem("hexahealth_provisions", JSON.stringify(updated));
  };

  const openBookingForCounselor = (counselorId: string) => {
    setSelectedCounselorId(counselorId);
    setIsBookingOpen(true);
  };

  // Filter counselors based on user selection with smart broad-matching across specialties, title, and biography
  const filteredCounselors =
    selectedSpecialty === "All"
      ? COUNSELORS
      : COUNSELORS.filter((c) => {
          const query = selectedSpecialty.toLowerCase();
          const matchesSpecialty = c.specialties.some((spec) =>
            spec.toLowerCase().includes(query),
          );
          const matchesTitle = c.title.toLowerCase().includes(query);
          const matchesBio = c.bio.toLowerCase().includes(query);
          return matchesSpecialty || matchesTitle || matchesBio;
        });

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans selection:bg-secondary-fixed/30 selection:text-primary">
      {/* 1. Header & Navigation */}
      <nav className="bg-primary text-on-primary sticky top-0 w-full z-40 transition-all duration-300 border-b border-white/5 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            className="font-display text-xl font-bold text-secondary-fixed flex items-center gap-2 hover:opacity-90 transition-opacity"
            id="nav-logo"
          >
            <div className="w-8 h-8 rounded-lg bg-secondary-fixed/15 flex items-center justify-center text-secondary-fixed">
              <Shield className="w-5 h-5 text-secondary-fixed" />
            </div>
            <span className="tracking-tight">HexaHealth</span>
          </a>

          {/* Desktop Navigation Link Menu */}
          <ul className="hidden lg:flex items-center gap-6 lg:gap-8 font-label text-xs font-semibold uppercase tracking-wider text-on-primary/80">
            <li>
              <a
                href="#"
                className="text-secondary-fixed border-b-2 border-secondary-fixed pb-1 hover:text-secondary-fixed transition-colors"
              >
                Home
              </a>
            </li>
            <li className="relative group py-4">
              <a
                href="#specialists"
                className="hover:text-secondary-fixed transition-colors flex items-center gap-1"
              >
                Platform Node Layers{" "}
                <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover:rotate-180 transition-transform duration-200" />
              </a>
              {/* Dropdown Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-64 bg-primary-container border border-white/10 rounded-xl shadow-2xl py-3 px-2 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                <div className="space-y-1">
                  <a
                    href="#specialists"
                    className="flex flex-col p-2.5 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="text-[11px] font-bold text-secondary-fixed tracking-wide">
                      Patient EHR Portal
                    </span>
                    <span className="text-[9px] text-on-primary/60 normal-case font-normal mt-0.5">
                      Sovereign identity &amp; self-control layers
                    </span>
                  </a>
                  <a
                    href="#specialists"
                    className="flex flex-col p-2.5 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="text-[11px] font-bold text-secondary-fixed tracking-wide">
                      Provider Console
                    </span>
                    <span className="text-[9px] text-on-primary/60 normal-case font-normal mt-0.5">
                      Smart contract medical verification
                    </span>
                  </a>
                  <a
                    href="#specialists"
                    className="flex flex-col p-2.5 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="text-[11px] font-bold text-secondary-fixed tracking-wide">
                      Medical Oracle
                    </span>
                    <span className="text-[9px] text-on-primary/60 normal-case font-normal mt-0.5">
                      Consensus block record anchoring
                    </span>
                  </a>
                  <a
                    href="#specialists"
                    className="flex flex-col p-2.5 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="text-[11px] font-bold text-secondary-fixed tracking-wide">
                      Admin Audit Log
                    </span>
                    <span className="text-[9px] text-on-primary/60 normal-case font-normal mt-0.5">
                      Immutable clinical auditing &amp; RBAC
                    </span>
                  </a>
                </div>
              </div>
            </li>
            <li className="relative group py-4">
              <a
                href="#interactive-oasis"
                className="hover:text-secondary-fixed transition-colors flex items-center gap-1"
              >
                Developer Tools{" "}
                <ChevronDown className="w-3.5 h-3.5 opacity-60 group-hover:rotate-180 transition-transform duration-200" />
              </a>
              {/* Dropdown Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-64 bg-primary-container border border-white/10 rounded-xl shadow-2xl py-3 px-2 hidden group-hover:block animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                <div className="space-y-1">
                  <a
                    href="#interactive-oasis"
                    className="flex flex-col p-2.5 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="text-[11px] font-bold text-secondary-fixed tracking-wide">
                      EHR Record Verifier
                    </span>
                    <span className="text-[9px] text-on-primary/60 normal-case font-normal mt-0.5">
                      Live cryptographic SHA-256 block sealer
                    </span>
                  </a>
                  <a
                    href="#interactive-oasis"
                    className="flex flex-col p-2.5 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="text-[11px] font-bold text-secondary-fixed tracking-wide">
                      Consent Manager
                    </span>
                    <span className="text-[9px] text-on-primary/60 normal-case font-normal mt-0.5">
                      SIWE patient-provider authorization
                    </span>
                  </a>
                  <a
                    href="#interactive-oasis"
                    className="flex flex-col p-2.5 rounded-lg hover:bg-white/5 transition-colors"
                  >
                    <span className="text-[11px] font-bold text-secondary-fixed tracking-wide">
                      Node Key Registry
                    </span>
                    <span className="text-[9px] text-on-primary/60 normal-case font-normal mt-0.5">
                      Live developer key provision dashboard
                    </span>
                  </a>
                </div>
              </div>
            </li>
            <li>
              <a
                href="#faqs"
                className="hover:text-secondary-fixed transition-colors"
              >
                Consensus FAQs
              </a>
            </li>
            <li>
              <a
                href="#footer"
                className="hover:text-secondary-fixed transition-colors"
              >
                Docs &amp; Specs
              </a>
            </li>
          </ul>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="#footer"
              className="hidden lg:block text-on-primary/70 hover:text-secondary-fixed font-label text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Contact Us
            </a>

            <button
              onClick={() => setIsAssessmentOpen(true)}
              className="bg-secondary-fixed text-primary hover:bg-white hover:text-primary active:scale-95 hover:shadow-md transition-all font-label text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3 sm:px-5 py-2 sm:py-2.5 rounded-full whitespace-nowrap"
              id="get-tips-btn"
            >
              <span className="hidden sm:inline">System Assessment</span>
              <span className="inline sm:hidden">Assessment</span>
            </button>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-full hover:bg-white/10 transition-colors text-on-primary"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-primary-container border-t border-white/5 overflow-hidden font-label uppercase text-xs font-semibold tracking-wider"
            >
              <div className="px-4 py-4 space-y-3.5 text-center flex flex-col">
                <a
                  href="#"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-secondary-fixed block py-1.5"
                >
                  Home
                </a>
                <a
                  href="#specialists"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-on-primary/80 hover:text-secondary-fixed block py-1.5"
                >
                  Platform Node Layers
                </a>
                <a
                  href="#interactive-oasis"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-on-primary/80 hover:text-secondary-fixed block py-1.5"
                >
                  Developer Tools
                </a>
                <a
                  href="#faqs"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-on-primary/80 hover:text-secondary-fixed block py-1.5"
                >
                  Consensus FAQs
                </a>
                <a
                  href="#footer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-on-primary/80 hover:text-secondary-fixed block py-1.5"
                >
                  Docs &amp; Specs
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">
        {/* 2. Hero Section */}
        <section className="bg-primary pb-56 md:pb-64 pt-20 md:pt-28 relative hero-curve">
          {/* Ambient blobs */}
          {/* <div className="absolute top-1/4 left-1/3 w-[30vw] h-[30vw] bg-secondary-fixed/5 rounded-full blur-3xl pointer-events-none" /> */}

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 mb-20 sm:mb-28 md:mb-32">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 max-w-4xl mx-auto"
            >
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-on-primary font-bold tracking-tight leading-[1.1]">
                Secure Patient EHR Records
                <br />
                with Medical Blockchain.
              </h1>
              <p className="font-sans text-base sm:text-lg text-on-primary/75 max-w-2xl mx-auto leading-relaxed">
                Decentralized EHR record verification, role-based consensus
                oracle layers, and sovereign patient wallet authentication for
                next-generation clinical networks.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={() => {
                    setSelectedCounselorId(undefined);
                    setIsBookingOpen(true);
                  }}
                  className="w-full sm:w-auto bg-surface hover:bg-secondary-fixed text-primary font-label text-xs font-bold uppercase tracking-wider px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5 shadow-lg active:translate-y-0"
                  id="hero-consultation-btn"
                >
                  Provision API Keys Now
                </button>
                <button
                  onClick={() => setIsAssessmentOpen(true)}
                  className="w-full sm:w-auto border border-white/20 hover:border-secondary-fixed/80 text-on-primary font-label text-xs font-bold uppercase tracking-wider px-8 py-4 rounded-full transition-all"
                >
                  Start MVP Architecture Assessment
                </button>
              </div>
            </motion.div>
          </div>

          {/* Floating Specialty Counselor Cards overlapping the hero bottom */}
          <div className="absolute left-0 right-0 -bottom-28 z-20 overflow-x-auto hide-scrollbar scroll-smooth">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex gap-4 md:gap-6 min-w-max pb-4 justify-start lg:justify-center">
                {COUNSELORS.map((c, idx) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="w-64 sm:w-72 h-87.5 rounded-2xl p-6 relative overflow-hidden shrink-0 group shadow-xl bg-primary-container border border-white/5"
                  >
                    {/* Premium White Title */}
                    <h3 className="font-display text-lg sm:text-xl font-extrabold leading-snug relative z-10 text-white">
                      {idx === 0 && (
                        <>
                          Patient EHR Portal
                          <br />
                          Sovereign Identity
                          <br />
                          &amp; Self Control
                        </>
                      )}
                      {idx === 1 && (
                        <>
                          Provider Console
                          <br />
                          Smart Contract
                          <br />
                          Medical Clearance
                        </>
                      )}
                      {idx === 2 && (
                        <>
                          Medical Oracle
                          <br />
                          Consensus Block
                          <br />
                          Record Anchoring
                        </>
                      )}
                      {idx === 3 && (
                        <>
                          Admin Console
                          <br />
                          Role-Based Log
                          <br />
                          RBAC Audit
                        </>
                      )}
                    </h3>

                    {/* Dynamic Hotlinked Image Overlay */}
                    <img
                      src={c.image}
                      alt={c.name}
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-40 group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />

                    {/* Gradient to darken top/bottom for text contrast */}
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-primary/65 pointer-events-none" />

                    {/* Click Actions with unified premium styling */}
                    <div className="absolute bottom-6 left-6 right-6 z-10">
                      <button
                        onClick={() => openBookingForCounselor(c.id)}
                        className="w-full bg-secondary-fixed hover:bg-secondary-fixed/90 text-primary font-label text-xs font-bold uppercase tracking-wider py-3 px-4 rounded-full transition-all shadow-md active:scale-95 text-center"
                      >
                        Provision Node Keys
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Spacer for absolute cards */}
        <div className="h-36 sm:h-44"></div>

        {/* 3. Importance Section */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl text-primary font-bold tracking-tight">
                Why Blockchain is Critical for Patient Information?
              </h2>
              <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed">
                Interoperable health data is the{" "}
                <span className="bg-secondary-fixed/20 text-primary px-2.5 py-0.5 rounded font-medium">
                  foundation of healthcare safety
                </span>
                . In today's digital era, legacy silos expose records to
                security breaches. HexaHealth secures clinic handoffs with{" "}
                <span className="bg-secondary-fixed/20 text-primary px-2.5 py-0.5 rounded font-medium">
                  tamper-proof cryptographic ledger verification
                </span>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              {/* Left Column Benefits */}
              <div className="space-y-10 order-2 lg:order-1">
                <div className="flex gap-4 items-start group">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center flex-shrink-0 text-primary shadow-sm group-hover:scale-105 transition-transform">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display text-lg font-bold text-primary">
                      Sovereign Consent Control
                    </h4>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                      Patients manage their own data decryption using private
                      wallet keys, permitting temporary record views for
                      designated hospitals or clinical networks.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start group">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center flex-shrink-0 text-primary shadow-sm group-hover:scale-105 transition-transform">
                    <Users className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display text-lg font-bold text-primary">
                      Clinic Interoperability
                    </h4>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                      Bridges legacy hospital databases by outputting standard
                      FHIR JSON formats instantly verified on-chain, removing
                      bureaucratic paper bottlenecks.
                    </p>
                  </div>
                </div>
              </div>

              {/* Center Dynamic Ripple Art */}
              <div className="hidden lg:flex justify-center relative order-1 lg:order-2">
                <div className="w-72 h-72 rounded-full border border-outline-variant/30 flex items-center justify-center animate-[pulse_6s_infinite]">
                  <div className="w-56 h-56 rounded-full border border-outline-variant/60 flex items-center justify-center animate-[pulse_4s_infinite]">
                    <div className="w-36 h-36 rounded-full bg-primary flex flex-col items-center justify-center shadow-2xl relative">
                      <Sparkles className="w-6 h-6 text-secondary-fixed absolute top-5 animate-pulse" />
                      <span className="font-display text-lg text-secondary-fixed font-bold tracking-wider uppercase mt-4">
                        HexaHealth
                      </span>
                      <span className="text-[8px] font-label text-white/50 tracking-widest mt-0.5">
                        TESTNET V1.0
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column Benefits */}
              <div className="space-y-10 order-3">
                <div className="flex gap-4 items-start group">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center flex-shrink-0 text-primary shadow-sm group-hover:scale-105 transition-transform">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display text-lg font-bold text-primary">
                      Immutable Record Audits
                    </h4>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                      Creates secure cryptographic ledger timelines representing
                      complete histories of record reads, modifications, or
                      clinic diagnostics.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start group">
                  <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center flex-shrink-0 text-primary shadow-sm group-hover:scale-105 transition-transform">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display text-lg font-bold text-primary">
                      Reduced Overhead Costs
                    </h4>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                      Smart contract medical clearance pipelines automate
                      patient check-in processes, lowering insurance claims
                      processing and administrative billing transaction costs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. PREMIUM COMPONENT: Interactive Developer Sandbox */}
        <section
          className="py-20 bg-surface-container-low border-y border-outline-variant/20 scroll-mt-20"
          id="interactive-oasis"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <span className="text-xs font-label text-secondary font-bold tracking-wider uppercase">
                  HexaHealth Interactive Developer Sandbox
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-primary font-bold tracking-tight">
                  Self-Sovereign Tools &amp; Live Testnet
                </h2>
                <p className="font-sans text-xs sm:text-sm text-on-surface-variant max-w-2xl leading-relaxed">
                  Experience blockchain-backed healthcare mechanics. Generate
                  dynamic cryptographic SHA-256 block hashes with our Record
                  Verifier, or simulate Patient Wallet SIWE consent connections
                  below.
                </p>
              </div>

              <div className="flex gap-2 bg-surface p-1 rounded-full border border-outline-variant/20 self-start md:self-end">
                <button
                  onClick={() => setIsAssessmentOpen(true)}
                  className="bg-primary text-on-primary hover:bg-secondary-fixed hover:text-primary transition-all px-4 py-1.5 rounded-full font-label text-[10px] font-bold uppercase tracking-wider flex items-center gap-1"
                >
                  <BrainCircuit className="w-3.5 h-3.5" /> Start Node Assessment
                </button>
              </div>
            </div>

            {/* Interactive Bento Grid */}
            <div className="flex flex-col gap-8">
              {/* EHR Verification Tool */}
              <BreathingTool />

              {/* Patient Consent Portal */}
              <GratitudeJournal />
            </div>

            {/* User's Upcoming Consultation Dashboard (localStorage state reactive!) */}
            {bookings.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-surface border border-outline-variant/40 rounded-2xl shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between border-b border-outline-variant/15 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 bg-secondary-fixed rounded-full animate-ping" />
                    <h4 className="font-display text-sm font-bold text-primary uppercase tracking-wider">
                      My Active Developer Node Key Registry
                    </h4>
                  </div>
                  <span className="text-[10px] font-label text-on-surface-variant/60">
                    {bookings.length} LAYER API KEY
                    {bookings.length > 1 ? "S" : ""} PROVISIONED
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className="p-4 bg-surface-container rounded-xl border border-outline-variant/20 flex justify-between items-center gap-4 transition-all hover:bg-surface-container-high"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded bg-primary-container text-secondary-fixed flex items-center justify-center font-display font-bold text-sm">
                          {b.counselorName[0]}
                        </div>
                        <div className="space-y-1">
                          <p className="font-mono font-bold text-xs text-primary">
                            ID: {b.id}
                          </p>
                          <p className="text-[10px] text-on-surface-variant font-semibold">
                            Node:{" "}
                            <span className="text-secondary font-bold">
                              {b.counselorName}
                            </span>
                          </p>
                          <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1">
                            <span className="text-[9px] font-mono text-on-surface-variant/70 flex items-center gap-1">
                              <Database className="w-3 h-3 text-secondary" />
                              {b.date}
                            </span>
                            <span className="text-[9px] font-sans text-on-surface-variant/70 flex items-center gap-1">
                              <Key className="w-3 h-3 text-secondary" />
                              {b.timeSlot}
                            </span>
                          </div>
                          <p className="text-[8px] font-mono text-on-surface-variant/40 break-all leading-tight">
                            Wallet Auth: {b.concern}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleCancelBooking(b.id)}
                        className="p-2 rounded-full hover:bg-red-50 text-on-surface-variant/50 hover:text-error transition-colors flex-shrink-0"
                        title="Revoke Credentials"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* 5. Specialists Catalog Section */}
        <section className="py-20 bg-surface scroll-mt-20" id="specialists">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h2 className="font-display text-3xl text-primary font-bold tracking-tight">
                EHR Node Integration Roster
              </h2>
              <p className="font-sans text-xs sm:text-sm text-on-surface-variant">
                HexaHealth provides modular layers optimized for specific
                hospital system structures and cryptographic validator criteria.
              </p>

              {/* Interactive Tab Specialty Filters */}
              <div className="flex flex-wrap justify-center gap-1.5 pt-4">
                {["All", "Identity", "API", "Oracle", "Admin"].map(
                  (category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedSpecialty(category)}
                      className={`py-1.5 px-4 rounded-full font-label text-xs font-bold transition-all ${
                        selectedSpecialty === category
                          ? "bg-primary text-on-primary shadow-sm"
                          : "bg-surface-container-low text-primary border border-outline-variant/10 hover:bg-surface-container"
                      }`}
                    >
                      {category === "All"
                        ? "All Nodes"
                        : category === "Identity"
                          ? "Identity Modules"
                          : category === "API"
                            ? "Provider APIs"
                            : category === "Oracle"
                              ? "Consensus Oracles"
                              : "RBAC Audit"}
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Counselor Grid */}
            {filteredCounselors.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredCounselors.map((c) => (
                  <motion.div
                    key={c.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-surface rounded-xl overflow-hidden border border-outline-variant/20 shadow-sm flex flex-col hover:shadow-md transition-all group"
                  >
                    {/* Image */}
                    <div className="relative h-44 overflow-hidden bg-primary-container">
                      <img
                        src={c.image}
                        alt={c.name}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] font-bold text-primary flex items-center gap-1 shadow-sm">
                        <Star className="w-3.5 h-3.5 text-secondary stroke-[2.5] fill-secondary" />
                        <span>{c.rating} Specs</span>
                      </div>
                    </div>

                    {/* Info Content */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <div>
                          <h4 className="font-display font-bold text-sm text-primary leading-tight">
                            {c.name}
                          </h4>
                          <p className="text-[11px] font-label text-secondary font-bold tracking-wide mt-0.5 uppercase">
                            {c.title}
                          </p>
                        </div>
                        <p className="font-sans text-[11px] text-on-surface-variant leading-relaxed line-clamp-3">
                          {c.bio}
                        </p>

                        {/* Specialties tags */}
                        <div className="flex flex-wrap gap-1 pt-1">
                          {c.specialties.map((spec) => (
                            <span
                              key={spec}
                              className="bg-surface-container text-on-surface-variant text-[9px] font-medium px-2 py-0.5 rounded"
                            >
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => openBookingForCounselor(c.id)}
                        className="w-full bg-primary text-on-primary hover:bg-secondary-fixed hover:text-primary transition-all py-2 rounded-lg font-label text-xs font-bold flex items-center justify-center gap-1"
                      >
                        Provision API Keys
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md mx-auto text-center p-8 bg-surface-container-lowest rounded-2xl border border-outline-variant/30 shadow-sm space-y-5"
              >
                <div className="w-16 h-16 bg-primary-container text-secondary-fixed rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <Users className="w-8 h-8" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-display text-lg font-bold text-primary">
                    No Nodes Found
                  </h4>
                  <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                    We don't currently have active developer nodes matching{" "}
                    <span className="font-bold text-secondary">
                      "{selectedSpecialty}"
                    </span>{" "}
                    in this category. Let's explore our complete roster of
                    active networks!
                  </p>
                </div>
                <button
                  onClick={() => setSelectedSpecialty("All")}
                  className="bg-primary text-on-primary hover:bg-secondary-fixed hover:text-primary px-5 py-2.5 rounded-full font-label text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Show All Integration Layers
                </button>
              </motion.div>
            )}
          </div>
        </section>

        {/* 6. Impact / Promo Banner Section */}
        <section className="py-20 bg-surface-container-low">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary-container rounded-[24px] p-8 md:p-16 text-center flex flex-col items-center justify-center relative overflow-hidden shadow-md">
              {/* SVG Wave graphic on the right */}
              <svg
                className="absolute right-[-5%] top-0 h-full w-auto opacity-20 pointer-events-none hidden md:block"
                preserveAspectRatio="none"
                viewBox="0 0 200 400"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M120 20 Q160 50 140 100 T180 180 T130 260 T170 340 L190 380"
                  fill="none"
                  stroke="white"
                  strokeLinecap="round"
                  strokeWidth="8"
                />
                <path
                  d="M150 10 Q190 40 170 90 T210 170 T160 250 T200 330 L220 370"
                  fill="none"
                  stroke="white"
                  strokeLinecap="round"
                  strokeWidth="8"
                />
                <path
                  d="M180 0 Q220 30 200 80 T240 160 T190 240 T230 320 L250 360"
                  fill="none"
                  stroke="white"
                  strokeLinecap="round"
                  strokeWidth="8"
                />
              </svg>

              <div className="relative z-10 w-full flex flex-col items-center justify-center space-y-8">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-on-primary font-bold leading-tight">
                  Securely Interfacing clinical Systems
                  <br />
                  with Ethereum ledger Consensus
                </h2>

                {/* Progress Flow Steps */}
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 justify-center items-center md:items-stretch w-full max-w-4xl pt-2">
                  <div className="bg-white/5 border border-white/10 p-5 rounded-xl flex-1 flex flex-col items-center text-center space-y-3">
                    <span className="w-7 h-7 rounded bg-secondary-fixed/20 text-secondary-fixed flex items-center justify-center text-xs font-bold">
                      1
                    </span>
                    <p className="font-sans text-xs text-on-primary/95 leading-relaxed">
                      Struggling with fragmented clinical database security or
                      high-friction sharing logs?
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/10 p-5 rounded-xl flex-1 flex flex-col items-center text-center space-y-3">
                    <span className="w-7 h-7 rounded bg-secondary-fixed/20 text-secondary-fixed flex items-center justify-center text-xs font-bold">
                      2
                    </span>
                    <p className="font-sans text-xs text-on-primary/95 leading-relaxed">
                      Deploy our Patient, Provider, or Audit nodes to
                      immediately unify record permissions.
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/10 p-5 rounded-xl flex-1 flex flex-col items-center text-center space-y-3">
                    <span className="w-7 h-7 rounded bg-secondary-fixed/20 text-secondary-fixed flex items-center justify-center text-xs font-bold">
                      3
                    </span>
                    <p className="font-sans text-xs text-on-primary/95 leading-relaxed">
                      Initiate an architectural audit to instantly provision
                      your local development credentials.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setIsAssessmentOpen(true);
                    }}
                    className="bg-secondary-fixed text-primary hover:bg-white active:scale-95 hover:shadow-lg transition-all font-label text-xs font-bold uppercase tracking-wider px-8 py-3.5 rounded-full"
                    id="promo-get-started-btn"
                  >
                    Start Architecture Audit!
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Interactive Frequently Asked Questions (FAQ) Section */}
        <section
          className="py-20 bg-surface scroll-mt-20 border-t border-outline-variant/10"
          id="faqs"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-1 bg-secondary-fixed/15 text-secondary px-3 py-1 rounded-full text-[10px] font-label font-bold uppercase tracking-wider">
                <MessageCircleQuestion className="w-3.5 h-3.5" /> Protocol FAQ
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-primary font-bold tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="font-sans text-xs text-on-surface-variant">
                Everything you need to know about starting your medical record
                integration with HexaHealth.
              </p>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div
                    key={index}
                    className="bg-surface rounded-xl border border-outline-variant/20 overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      className="w-full px-6 py-4 flex justify-between items-center text-left gap-4"
                    >
                      <span className="font-display text-sm sm:text-base font-semibold text-primary">
                        {faq.question}
                      </span>
                      <span
                        className={`w-6 h-6 rounded-full bg-surface-container flex items-center justify-center flex-shrink-0 text-primary transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-on-surface-variant leading-relaxed border-t border-outline-variant/10 bg-surface-container-lowest">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 8. Footer Section */}
      <footer
        className="bg-primary-container text-on-primary-container border-t border-white/5"
        id="footer"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Info */}
          <div className="space-y-5 lg:pr-6">
            <a
              href="#"
              className="font-display text-xl font-bold text-secondary-fixed flex items-center gap-2"
            >
              <Shield className="w-5 h-5 text-secondary-fixed" />
              <span>HexaHealth</span>
            </a>
            <p className="font-sans text-xs text-on-primary-container/85 leading-relaxed">
              At HexaHealth, we provide production-ready blockchain-based
              cryptographic clinical systems and secure GraphQL API bridges for
              hospital systems, clinical providers, and health networks.
            </p>
            <div className="flex gap-3 pt-1">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-secondary-fixed hover:text-primary transition-all flex items-center justify-center text-on-primary-container"
              >
                <Database className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-secondary-fixed hover:text-primary transition-all flex items-center justify-center text-on-primary-container"
              >
                <Heart className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-secondary-fixed hover:text-primary transition-all flex items-center justify-center text-on-primary-container"
              >
                <Sparkles className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div className="space-y-4">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Developer Products
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-on-primary-container/80">
              <li>
                <a
                  href="#specialists"
                  className="hover:text-secondary-fixed transition-colors"
                >
                  Patient Portal DID SDK
                </a>
              </li>
              <li>
                <a
                  href="#specialists"
                  className="hover:text-secondary-fixed transition-colors"
                >
                  Provider Console Gateway
                </a>
              </li>
              <li>
                <a
                  href="#specialists"
                  className="hover:text-secondary-fixed transition-colors"
                >
                  Consensus Verification Oracles
                </a>
              </li>
              <li>
                <a
                  href="#interactive-oasis"
                  className="hover:text-secondary-fixed transition-colors"
                >
                  Enterprise Compliance Modules
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="space-y-4">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Protocol Resources
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-on-primary-container/80">
              <li>
                <a
                  href="#interactive-oasis"
                  className="hover:text-secondary-fixed transition-colors"
                >
                  Developer Documentation
                </a>
              </li>
              <li>
                <a
                  href="#interactive-oasis"
                  className="hover:text-secondary-fixed transition-colors"
                >
                  EHR Verification Sandbox
                </a>
              </li>
              <li>
                <a
                  href="#interactive-oasis"
                  className="hover:text-secondary-fixed transition-colors"
                >
                  Patient Consent APIs
                </a>
              </li>
              <li>
                <a
                  href="#faqs"
                  className="hover:text-secondary-fixed transition-colors"
                >
                  Network Status &amp; Testnet
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Office Info */}
          <div className="space-y-4">
            <h4 className="font-display text-sm font-bold text-white uppercase tracking-wider">
              Consensus Lab
            </h4>
            <div className="space-y-3 font-sans text-xs text-on-primary-container/80">
              <p className="flex items-start gap-2">
                <MapPin className="w-4.5 h-4.5 text-secondary-fixed flex-shrink-0 mt-0.5" />
                <span>
                  887 Ledger Boulevard, 3rd Floor, Silicon Valley, CA, USA
                </span>
              </p>

              <div className="border-t border-white/10 pt-3 space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="opacity-70">Monday - Friday</span>
                  <span className="text-secondary-fixed font-bold">
                    9:00 AM - 6:00 PM PST
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Saturday</span>
                  <span className="text-secondary-fixed font-bold">
                    10:00 AM - 4:00 PM PST
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70">Sunday</span>
                  <span className="text-error font-bold">Offline</span>
                </div>
              </div>

              <div className="pt-2 space-y-1.5 border-t border-white/10">
                <a
                  href="tel:2505555580"
                  className="flex items-center gap-2 hover:text-secondary-fixed transition-colors"
                >
                  <Phone className="w-4 h-4 text-secondary-fixed" />
                  <span>(250) 555-5580</span>
                </a>
                <a
                  href="mailto:support@hexahealth.io"
                  className="flex items-center gap-2 hover:text-secondary-fixed transition-colors"
                >
                  <Mail className="w-4 h-4 text-secondary-fixed" />
                  <span>support@hexahealth.io</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright block */}
        <div className="border-t border-white/5 py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-on-primary-container/60 font-sans">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
              <p>
                © {new Date().getFullYear()} HexaHealth, Inc. All rights
                reserved.
              </p>
              <span className="hidden md:inline text-white/10">|</span>
              <p>
                Designed &amp; Engineered by{" "}
                <span className="text-secondary-fixed font-semibold">
                  Adnan Abbas
                </span>
              </p>
            </div>
            <div className="flex gap-5">
              <a
                href="#"
                className="hover:text-secondary-fixed transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-secondary-fixed transition-colors"
              >
                Terms of Use
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Assessment/Quiz Modal */}
      <AnimatePresence>
        {isAssessmentOpen && (
          <AssessmentModal
            isOpen={isAssessmentOpen}
            onClose={() => setIsAssessmentOpen(false)}
            onSelectCounselor={(id) => openBookingForCounselor(id)}
          />
        )}
      </AnimatePresence>

      {/* Consultation Booking Modal */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
            selectedCounselorId={selectedCounselorId}
            onBookingSuccess={handleBookingSuccess}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
