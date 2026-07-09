import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Check, Award, ArrowRight, Sparkles, Server, Wallet, Shield } from "lucide-react";
import { QUIZ_QUESTIONS, COUNSELORS } from "../data";
import { AssessmentResult } from "../types";

interface AssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCounselor: (counselorId: string) => void;
}

export default function AssessmentModal({
  isOpen,
  onClose,
  onSelectCounselor,
}: AssessmentModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, { value: string; points: number }>>({});
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const handleOptionSelect = (questionId: string, value: string, points: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: { value, points } }));
    
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 300);
    } else {
      setTimeout(() => {
        calculateResults();
      }, 300);
    }
  };

  const calculateResults = () => {
    const totalPoints = Object.keys(answers).reduce(
      (sum, key) => sum + (answers[key]?.points || 0),
      0
    );
    
    // Max points is 30 (3 questions * 10 points)
    const scorePercentage = Math.round((totalPoints / 30) * 100);
    
    const integrationChoice = answers["integration"]?.value || "fhir";
    const authChoice = answers["auth"]?.value || "wallet";
    
    let matchedId = "provider"; // Default Provider Console
    let tierText = "Enterprise GraphQL Integration Level";
    let recommendations: string[] = [];

    if (integrationChoice === "fhir" && authChoice === "wallet") {
      matchedId = "patient"; // Patient portal DID
      tierText = "Decentralized DID & Patient Consent Gateway";
      recommendations = [
        "Enable SIWE (Sign-In with Ethereum) directly inside client-facing portals.",
        "Query patient authorization status using our zero-knowledge proof validator API.",
        "Leverage IPFS Content Identifiers (CIDs) to attach immutable, cryptographically sealed record hashes."
      ];
    } else if (integrationChoice === "legacy_hl7" || integrationChoice === "custom") {
      matchedId = "provider"; // Provider console
      tierText = "Hybrid EHR Oracle Translation Client";
      recommendations = [
        "Deploy the HexaHealth FHIR-to-JSON local bridge adapter.",
        "Set up a webhook pipeline to sign health records with a secure institution multi-sig wallet upon checkout.",
        "Establish an authorization smart contract proxy to handle patient-to-clinic referrals on-chain."
      ];
    } else if (authChoice === "rbac") {
      matchedId = "admin"; // Admin audit console
      tierText = "Federated Role-Based Access Control Audit Tier";
      recommendations = [
        "Incorporate HexaHealth Auth Proxy to synchronize existing LDAP/Active Directory roles with cryptographic wallets.",
        "Configure our secure telemetry logging server to emit on-chain audit hashes.",
        "Set up compliance triggers for automated HIPAA validation."
      ];
    } else {
      matchedId = "verification"; // Medical Verification Oracle
      tierText = "Distributed Verification Oracle & Core Engine";
      recommendations = [
        "Interface directly with the HexaHealth blockchain-based medical record verification nodes.",
        "Generate secure SHA-256 integrity hashes for any clinical encounter output.",
        "Run a consensus local test oracle container to preview instant cryptographic verification."
      ];
    }

    setResult({
      resilienceScore: scorePercentage,
      primaryConcern: tierText,
      recommendations,
      matchedCounselorId: matchedId,
    });
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setResult(null);
  };

  const matchedCounselor = result
    ? COUNSELORS.find((c) => c.id === result.matchedCounselorId)
    : null;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-primary/75 backdrop-blur-md"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="relative w-full max-w-2xl bg-surface rounded-xl overflow-hidden shadow-2xl border border-outline-variant/30 flex flex-col max-h-[92vh] sm:max-h-[90vh] z-10"
      >
        {/* Header */}
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4 bg-primary text-on-primary border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-fixed animate-pulse" />
            <h3 className="font-display font-semibold text-sm sm:text-base tracking-tight">HexaHealth MVP Architecture Assessment</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 transition-colors text-on-primary/80 hover:text-on-primary"
            aria-label="Close"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="questions"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-4 sm:space-y-6"
              >
                {/* Progress Indicators */}
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] sm:text-xs font-label text-on-surface-variant font-semibold">
                    <span>EVALUATION PHASE {currentStep + 1} OF {QUIZ_QUESTIONS.length}</span>
                    <span>{Math.round(((currentStep + 1) / QUIZ_QUESTIONS.length) * 100)}% DETECTED</span>
                  </div>
                  <div className="w-full bg-surface-container-high h-1.5 sm:h-2 rounded-full overflow-hidden">
                    <motion.div
                      className="bg-secondary-fixed h-full"
                      initial={{ width: "0%" }}
                      animate={{ width: `${((currentStep + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>

                {/* Question Text */}
                <div className="py-1">
                  <h4 className="font-display text-base sm:text-lg font-bold text-primary leading-snug">
                    {QUIZ_QUESTIONS[currentStep].question}
                  </h4>
                </div>

                {/* Answer Options */}
                <div className="grid gap-2.5 sm:grid-cols-1">
                  {QUIZ_QUESTIONS[currentStep].options.map((opt) => {
                    const isSelected = answers[QUIZ_QUESTIONS[currentStep].id]?.value === opt.value;
                    return (
                      <button
                        key={opt.value}
                        onClick={() =>
                          handleOptionSelect(
                            QUIZ_QUESTIONS[currentStep].id,
                            opt.value,
                            opt.points
                          )
                        }
                        className={`w-full text-left p-3.5 sm:p-4 rounded-lg border transition-all duration-200 flex items-center justify-between group ${
                          isSelected
                            ? "bg-primary-container/20 text-primary border-primary"
                            : "bg-surface-container-low text-primary border-outline-variant/30 hover:border-primary hover:bg-surface-container"
                        }`}
                      >
                        <span className="font-body text-xs sm:text-sm font-medium pr-2">{opt.text}</span>
                        <div
                          className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full border flex items-center justify-center flex-shrink-0 ml-2 sm:ml-4 transition-colors ${
                            isSelected
                              ? "bg-secondary-fixed border-secondary-fixed text-primary"
                              : "border-outline-variant group-hover:border-primary"
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[3]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5 sm:space-y-6"
              >
                {/* Result Hero Banner */}
                <div className="bg-primary text-white p-4 sm:p-6 rounded-xl border border-white/10 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-secondary-fixed/5 rounded-full blur-3xl" />
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-between">
                    <div className="text-center sm:text-left">
                      <span className="text-[9px] sm:text-[10px] font-label text-secondary-fixed font-bold tracking-wider uppercase bg-secondary-fixed/20 px-2 py-0.5 sm:py-1 rounded">
                        Integration Assessment Complete
                      </span>
                      <h4 className="font-display text-base sm:text-lg font-bold mt-2.5 sm:mt-3">Your Recommended API Architecture Tier</h4>
                      <p className="text-[11px] sm:text-xs text-white/85 mt-1 max-w-md">
                        Detected Tier: <span className="text-secondary-fixed font-bold">{result.primaryConcern}</span>
                      </p>
                    </div>
                    {/* Compatibility Rating */}
                    <div className="relative flex-shrink-0 w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center bg-white/5 rounded-full p-2 border border-white/10 shadow-inner">
                      <div className="flex flex-col items-center">
                        <span className="font-display font-extrabold text-lg sm:text-xl text-secondary-fixed leading-none">{result.resilienceScore}%</span>
                        <span className="text-[7px] sm:text-[8px] font-label text-white/60 mt-1 uppercase tracking-wider text-center">
                          EHR Readiness
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                <div className="space-y-2.5">
                  <h5 className="font-display font-bold text-primary text-[11px] sm:text-xs flex items-center gap-1.5 uppercase tracking-wider">
                    <Award className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-secondary" />
                    Recommended Developer Action Items
                  </h5>
                  <div className="bg-surface-container-low p-3.5 sm:p-4 rounded-lg space-y-3 border border-outline-variant/20">
                    {result.recommendations.map((rec, idx) => (
                      <div key={idx} className="flex gap-2.5 sm:gap-3 items-start">
                        <div className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-secondary-fixed text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-[10px] sm:text-xs font-bold font-label">
                          {idx + 1}
                        </div>
                        <p className="font-body text-[11px] sm:text-xs text-on-surface-variant leading-relaxed">
                          {rec}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Match Specialist -> Match Platform Component Node */}
                {matchedCounselor && (
                  <div className="space-y-2.5">
                    <h5 className="font-display font-bold text-primary text-[11px] sm:text-xs flex items-center gap-1.5 uppercase tracking-wider">
                      <Server className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-secondary" />
                      Your Target MVP Component Console
                    </h5>
                    <div className="p-3.5 sm:p-4 rounded-lg bg-surface-container-low border border-outline-variant/30 flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center">
                      <div className="flex gap-3 items-center">
                        <img
                          src={matchedCounselor.image}
                          alt={matchedCounselor.name}
                          className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-cover border border-outline-variant/50 flex-shrink-0"
                        />
                        <div className="space-y-0.5 sm:space-y-1">
                          <div className="flex items-center gap-1.5">
                            <h6 className="font-display font-bold text-primary text-xs sm:text-sm">{matchedCounselor.name}</h6>
                            <span className="bg-primary text-white text-[8px] sm:text-[9px] font-label font-bold px-1.5 py-0.5 rounded whitespace-nowrap">
                              Core Node
                            </span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-label text-secondary font-bold leading-none">
                            {matchedCounselor.title}
                          </p>
                        </div>
                      </div>
                      <p className="font-body text-[11px] sm:text-xs text-on-surface-variant flex-1 leading-relaxed">
                        {matchedCounselor.bio}
                      </p>
                      <button
                        onClick={() => {
                          onSelectCounselor(matchedCounselor.id);
                          onClose();
                        }}
                        className="w-full sm:w-auto bg-primary text-on-primary hover:bg-secondary-fixed hover:text-primary transition-all duration-200 px-4 py-2.5 rounded-full font-label text-xs font-bold flex items-center justify-center gap-1.5 shrink-0"
                      >
                        Request Key
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Footer Controls */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1.5">
                  <button
                    onClick={resetQuiz}
                    className="w-full sm:flex-1 border border-outline-variant/50 hover:bg-surface-container-high text-primary px-4 py-2.5 sm:py-3 rounded-full font-label text-xs font-bold transition-all"
                  >
                    Reset Answers
                  </button>
                  <button
                    onClick={onClose}
                    className="w-full sm:flex-1 bg-secondary-fixed hover:bg-secondary-fixed/90 text-primary px-4 py-2.5 sm:py-3 rounded-full font-label text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5"
                  >
                    Proceed to Docs
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
