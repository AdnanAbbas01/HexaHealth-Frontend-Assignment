import React, { useState } from "react";
import { motion } from "motion/react";
import { X, Calendar, Clock, Sparkles, CheckCircle2, User, Key, Cpu, Radio } from "lucide-react";
import { COUNSELORS } from "../data";
import { Booking } from "../types";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCounselorId?: string;
  onBookingSuccess: (booking: Booking) => void;
}

export default function BookingModal({
  isOpen,
  onClose,
  selectedCounselorId,
  onBookingSuccess,
}: BookingModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [concern, setConcern] = useState("Provider Console Standard");
  const [counselorId, setCounselorId] = useState(selectedCounselorId || COUNSELORS[0].id);
  const [walletAddress, setWalletAddress] = useState("");
  
  // Networks
  const networks = ["HexaHealth Local Sandbox", "Sepolia Testnet Proxy", "Mainnet Alpha (Whitelisted)"];
  const [selectedNetwork, setSelectedNetwork] = useState(networks[0]);

  // States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Sync selected counselor id if it changes from outside
  React.useEffect(() => {
    if (selectedCounselorId) {
      setCounselorId(selectedCounselorId);
    }
  }, [selectedCounselorId]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Organization or dev name is required";
    if (!email.trim()) {
      newErrors.email = "Developer email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    const chosenCounselor = COUNSELORS.find((c) => c.id === counselorId) || COUNSELORS[0];

    setTimeout(() => {
      const generatedWallet = walletAddress.trim() || `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`;
      const newBooking: Booking = {
        id: "HX-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
        name,
        email,
        concern: generatedWallet, // Store wallet address here
        date: selectedNetwork, // Store selected network here
        timeSlot: concern, // Store Access Role here
        counselorId,
        counselorName: chosenCounselor.name,
        createdAt: new Date().toISOString(),
      };

      // Save to localStorage
      const existing = localStorage.getItem("hexahealth_provisions");
      const provisions = existing ? JSON.parse(existing) : [];
      provisions.push(newBooking);
      localStorage.setItem("hexahealth_provisions", JSON.stringify(provisions));

      setIsSubmitting(false);
      setSuccessBooking(newBooking);
      onBookingSuccess(newBooking);
    }, 1200);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setWalletAddress("");
    setConcern("Provider Console Standard");
    setSuccessBooking(null);
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  const currentCounselor = COUNSELORS.find((c) => c.id === counselorId) || COUNSELORS[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-primary/75 backdrop-blur-md" />

      {/* Modal Content */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="relative w-full max-w-xl bg-surface rounded-xl overflow-hidden shadow-2xl border border-outline-variant/30 flex flex-col max-h-[92vh] z-10"
      >
        {/* Header */}
        <div className="flex justify-between items-center px-4 sm:px-6 py-3 sm:py-4 bg-primary text-on-primary border-b border-white/10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-fixed animate-pulse" />
            <h3 className="font-display font-semibold text-sm sm:text-base tracking-tight">Request MVP Alpha Credentials</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-white/10 transition-colors text-on-primary/80 hover:text-on-primary"
            aria-label="Close"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Scrollable Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
          {!successBooking ? (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Specialist Select */}
              <div className="space-y-2">
                <label className="text-[10px] font-label text-on-surface-variant font-bold tracking-wider uppercase">
                  Target Platform Layer Node
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {COUNSELORS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCounselorId(c.id)}
                      className={`p-2.5 sm:p-3 rounded-lg border text-left flex items-center gap-2.5 transition-all ${
                        counselorId === c.id
                          ? "bg-primary-container/20 text-primary border-primary"
                          : "bg-surface-container-low text-primary border-outline-variant/30 hover:bg-surface-container"
                      }`}
                    >
                      <img
                        src={c.image}
                        alt={c.name}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-cover border border-outline-variant/40 flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-display text-xs font-bold leading-tight truncate">{c.name}</p>
                        <p className="text-[9px] font-label font-medium opacity-80 truncate">{c.title}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Patient Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-label text-on-surface-variant font-bold tracking-wider uppercase">
                    Developer or Clinic Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    placeholder="e.g. Hexa Labs or Dr. Smith"
                    className={`w-full text-sm p-2.5 sm:p-3 rounded-lg bg-surface-container-low border text-primary focus:outline-none focus:ring-1 focus:ring-secondary-fixed ${
                      errors.name ? "border-error" : "border-outline-variant/30"
                    }`}
                  />
                  {errors.name && <p className="text-[10px] font-label text-error">{errors.name}</p>}
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-label text-on-surface-variant font-bold tracking-wider uppercase">
                    Developer Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                    }}
                    placeholder="e.g. engineering@domain.com"
                    className={`w-full text-sm p-2.5 sm:p-3 rounded-lg bg-surface-container-low border text-primary focus:outline-none focus:ring-1 focus:ring-secondary-fixed ${
                      errors.email ? "border-error" : "border-outline-variant/30"
                    }`}
                  />
                  {errors.email && <p className="text-[10px] font-label text-error">{errors.email}</p>}
                </div>
              </div>

              {/* Optional Wallet */}
              <div className="space-y-1">
                <label className="text-[11px] font-label text-on-surface-variant font-bold tracking-wider uppercase flex items-center justify-between">
                  <span>Authorized Web3 Wallet Address (Optional)</span>
                  <span className="text-[9px] text-secondary font-bold">Recommended</span>
                </label>
                <input
                  type="text"
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  placeholder="e.g. 0x71C...B29 (We will auto-generate one if left blank)"
                  className="w-full text-sm font-mono p-2.5 sm:p-3 rounded-lg bg-surface-container-low border border-outline-variant/30 text-primary focus:outline-none focus:ring-1 focus:ring-secondary-fixed"
                />
              </div>

              {/* Sandbox Concern */}
              <div className="space-y-1">
                <label className="text-[11px] font-label text-on-surface-variant font-bold tracking-wider uppercase">
                  Target Integration Protocol
                </label>
                <select
                  value={concern}
                  onChange={(e) => setConcern(e.target.value)}
                  className="w-full text-sm p-2.5 sm:p-3 rounded-lg bg-surface-container-low border border-outline-variant/30 text-primary focus:outline-none focus:ring-1 focus:ring-secondary-fixed"
                >
                  <option value="GraphQL API Sandbox (FHIR v4 JSON)">GraphQL API Sandbox (FHIR v4 JSON)</option>
                  <option value="REST Core Medical Verification endpoints">REST Core Medical Verification endpoints</option>
                  <option value="Decentralized Patient DID Consent Module">Decentralized Patient DID Consent Module</option>
                  <option value="Smart Contract Referral Pipeline (EVM Solidity)">Smart Contract Referral Pipeline (EVM Solidity)</option>
                </select>
              </div>

              {/* Target Networks */}
              <div className="space-y-2">
                <label className="text-[11px] font-label text-on-surface-variant font-bold tracking-wider uppercase flex items-center gap-1">
                  <Radio className="w-3.5 h-3.5 text-secondary animate-pulse" />
                  Target Sandbox Network Environment
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {networks.map((net) => {
                    const isSelected = selectedNetwork === net;
                    return (
                      <button
                        key={net}
                        type="button"
                        onClick={() => setSelectedNetwork(net)}
                        className={`py-2 px-2.5 rounded-lg border text-center transition-all ${
                          isSelected
                            ? "bg-primary-container/20 text-primary border-primary font-bold"
                            : "bg-surface-container-low text-primary border-outline-variant/20 hover:bg-surface-container"
                        }`}
                      >
                        <p className="text-[10px] font-label uppercase tracking-wider leading-tight">
                          {net.split(" ")[0]}
                        </p>
                        <p className="text-[9px] font-sans text-on-surface-variant opacity-80 mt-0.5 leading-none">
                          {net.split(" ").slice(1).join(" ")}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:flex-1 border border-outline-variant/50 hover:bg-surface-container-high text-primary py-2.5 sm:py-3 rounded-full font-label text-xs font-bold transition-all order-2 sm:order-1"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:flex-1 bg-secondary-fixed hover:bg-secondary-fixed/95 text-primary py-2.5 sm:py-3 rounded-full font-label text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 disabled:opacity-50 order-1 sm:order-2"
                >
                  {isSubmitting ? "Generating Keys..." : "Provision Access"}
                </button>
              </div>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 px-4 space-y-6"
            >
              <div className="w-16 h-16 bg-secondary-fixed/20 text-secondary rounded-full flex items-center justify-center mx-auto">
                <Key className="w-8 h-8 stroke-[2]" />
              </div>
              <div className="space-y-2">
                <h4 className="font-display text-lg font-bold text-primary">Developer Alpha Keys Active!</h4>
                <p className="font-body text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">
                  Your cryptographic sandbox credentials for node <span className="text-secondary font-bold font-display">{successBooking.counselorName}</span> have been registered. The configuration payload has been dispatched to <span className="font-semibold text-primary">{successBooking.email}</span>.
                </p>
              </div>

              <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/30 text-left max-w-sm mx-auto space-y-4 font-mono text-[11px] text-primary">
                <div>
                  <p className="text-[9px] font-label text-on-surface-variant font-bold uppercase tracking-wider font-sans">
                    Assigned API Client ID
                  </p>
                  <p className="text-xs font-bold font-mono mt-0.5">{successBooking.id}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[9px] font-label text-on-surface-variant font-bold uppercase tracking-wider font-sans">
                      Target Protocol
                    </p>
                    <p className="text-[10px] truncate font-sans font-bold mt-0.5">{successBooking.timeSlot.split(" ")[0]} API</p>
                  </div>

                  <div>
                    <p className="text-[9px] font-label text-on-surface-variant font-bold uppercase tracking-wider font-sans">
                      Environment Node
                    </p>
                    <p className="text-[10px] font-sans font-bold mt-0.5">{successBooking.date.split(" ")[0]}</p>
                  </div>
                </div>

                <div className="pt-2 border-t border-outline-variant/35">
                  <p className="text-[9px] font-label text-on-surface-variant font-bold uppercase tracking-wider font-sans">
                    Authenticated Wallet Address
                  </p>
                  <p className="text-[10px] break-all text-secondary font-bold">{successBooking.concern}</p>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="w-full max-w-xs bg-primary text-on-primary hover:bg-secondary-fixed hover:text-primary transition-all py-3 rounded-full font-label text-xs font-bold shadow-md"
              >
                Launch Developer Console
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
