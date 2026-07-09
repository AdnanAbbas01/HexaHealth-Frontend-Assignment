import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Trash2, Shield, Eye, Lock, Key, Award, AlertCircle } from "lucide-react";

interface DecentralizedRecord {
  id: string;
  patientName: string;
  symptom: string;
  consentExpiry: string;
  cid: string;
  walletSign: string;
  timestamp: string;
}

export default function GratitudeJournal() {
  const [walletAddress, setWalletAddress] = useState<string>("");
  const [patientName, setPatientName] = useState("");
  const [symptom, setSymptom] = useState("");
  const [consentExpiry, setConsentExpiry] = useState("24 Hours");
  const [records, setRecords] = useState<DecentralizedRecord[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Load existing records
  useEffect(() => {
    const saved = localStorage.getItem("hexahealth_records");
    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
    const savedWallet = localStorage.getItem("hexahealth_wallet");
    if (savedWallet) {
      setWalletAddress(savedWallet);
    }
  }, []);

  const handleConnectWallet = () => {
    setIsConnecting(true);
    setTimeout(() => {
      const mockWallet = `0x${Math.random().toString(16).substring(2, 10).toUpperCase()}f7596AdC2B92290D23c914b462`;
      setWalletAddress(mockWallet);
      localStorage.setItem("hexahealth_wallet", mockWallet);
      setIsConnecting(false);
    }, 1000);
  };

  const handleDisconnect = () => {
    setWalletAddress("");
    localStorage.removeItem("hexahealth_wallet");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!walletAddress) {
      setError("Please connect your Web3 wallet first to sign this medical record transaction.");
      return;
    }
    if (!patientName.trim() || !symptom.trim()) {
      setError("Please specify patient identity and the clinical symptom log.");
      return;
    }

    setError("");
    const newRecord: DecentralizedRecord = {
      id: "REC-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
      patientName: patientName.trim(),
      symptom: symptom.trim(),
      consentExpiry,
      cid: `Qm${Math.random().toString(36).substring(2, 12).toUpperCase()}YwAPz1gai`,
      walletSign: walletAddress,
      timestamp: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    const updated = [newRecord, ...records];
    setRecords(updated);
    localStorage.setItem("hexahealth_records", JSON.stringify(updated));

    setPatientName("");
    setSymptom("");
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  const handleDelete = (id: string) => {
    const updated = records.filter((r) => r.id !== id);
    setRecords(updated);
    localStorage.setItem("hexahealth_records", JSON.stringify(updated));
  };

  return (
    <div className="bg-surface-container rounded-2xl p-6 border border-outline-variant/30 flex flex-col md:flex-row gap-6">
      {/* Wallet Form (Left) */}
      <div className="flex-1 space-y-4">
        <div className="space-y-1">
          <span className="text-[10px] font-label font-bold text-secondary-fixed bg-primary-container px-2 py-0.5 rounded tracking-wider uppercase">
            Patient EHR Consent Portal
          </span>
          <h4 className="font-display text-lg font-bold text-primary flex items-center gap-1.5 mt-1.5">
            <Shield className="w-4.5 h-4.5 text-secondary" />
            Wallet Authentication & Consent Manager
          </h4>
          <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
            Verify patient control by signing health logs with asymmetric key pairs. Select access constraints that let hospitals read files on-demand without copying raw assets.
          </p>
        </div>

        {/* Connect Wallet Status Banner */}
        <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="space-y-1">
            <p className="text-[10px] font-label text-on-surface-variant font-bold uppercase tracking-wider">
              Web3 Auth Status
            </p>
            {walletAddress ? (
              <p className="font-mono text-xs text-secondary-fixed bg-primary px-2.5 py-1 rounded font-bold break-all">
                Connected: {walletAddress.substring(0, 10)}...{walletAddress.substring(walletAddress.length - 8)}
              </p>
            ) : (
              <p className="text-xs text-on-surface-variant/80">No decentralized identity authenticated.</p>
            )}
          </div>
          {walletAddress ? (
            <button
              onClick={handleDisconnect}
              className="text-[11px] font-label text-error font-bold border border-error/20 hover:bg-error/5 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
            >
              Disconnect Wallet
            </button>
          ) : (
            <button
              onClick={handleConnectWallet}
              disabled={isConnecting}
              className="bg-primary hover:bg-primary/95 text-on-primary text-xs font-label font-bold px-4 py-2.5 rounded-full transition-all flex items-center gap-1.5 shadow-sm active:scale-95 whitespace-nowrap"
            >
              {isConnecting ? (
                <span>Prompting Metamask...</span>
              ) : (
                <>
                  <Key className="w-4 h-4 text-secondary-fixed" />
                  <span>Connect Wallet</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Patient Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="space-y-2.5">
            <div>
              <label className="text-[10px] font-label text-on-surface-variant font-bold uppercase tracking-wider">
                Patient Identity / DID Label
              </label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="e.g. Patient Alice (or anonymous hash label)"
                className="w-full text-xs p-2.5 mt-1 rounded-lg bg-surface-container-low border border-outline-variant/20 focus:outline-none focus:ring-1 focus:ring-secondary text-primary"
              />
            </div>

            <div>
              <label className="text-[10px] font-label text-on-surface-variant font-bold uppercase tracking-wider">
                Authorized Diagnostic Log / Symptom Detail
              </label>
              <input
                type="text"
                value={symptom}
                onChange={(e) => setSymptom(e.target.value)}
                placeholder="e.g. Mild headache, resting heart rate normal. Authorized for review."
                className="w-full text-xs p-2.5 mt-1 rounded-lg bg-surface-container-low border border-outline-variant/20 focus:outline-none focus:ring-1 focus:ring-secondary text-primary"
              />
            </div>

            <div>
              <label className="text-[10px] font-label text-on-surface-variant font-bold uppercase tracking-wider">
                Consent Time-To-Live (TTL)
              </label>
              <select
                value={consentExpiry}
                onChange={(e) => setConsentExpiry(e.target.value)}
                className="w-full text-xs p-2.5 mt-1 rounded-lg bg-surface-container-low border border-outline-variant/20 text-primary focus:outline-none focus:ring-1 focus:ring-secondary"
              >
                <option value="1 Hour (Single Clinic Visit)">1 Hour (Single Clinic Visit)</option>
                <option value="24 Hours (Standard Consult)">24 Hours (Standard Consult)</option>
                <option value="30 Days (Ongoing Therapy)">30 Days (Ongoing Therapy)</option>
                <option value="Permanent Anchor">Permanent Anchor</option>
              </select>
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center gap-1.5 text-[10px] font-label text-error font-semibold"
              >
                <AlertCircle className="w-3.5 h-3.5" />
                <span>{error}</span>
              </motion.div>
            )}

            {success && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center gap-1.5 text-[10px] font-label text-secondary font-semibold"
              >
                <Check className="w-3.5 h-3.5 text-secondary" />
                <span>EHR Record Signed and Archived on IPFS!</span>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            className="w-full bg-primary text-on-primary hover:bg-secondary-fixed hover:text-primary transition-all py-2.5 rounded-lg font-label text-xs font-bold shadow-sm"
          >
            Digitally Sign & Seal Record
          </button>
        </form>
      </div>

      {/* History List (Right) */}
      <div className="w-full md:w-72 flex flex-col border-t md:border-t-0 md:border-l border-outline-variant/30 pt-4 md:pt-0 md:pl-4">
        <h5 className="font-display text-xs font-bold text-primary flex items-center gap-1 mb-3 uppercase tracking-wider">
          <Lock className="w-4 h-4 text-secondary" />
          Active Consent Logs ({records.length})
        </h5>

        <div className="flex-1 overflow-y-auto max-h-[300px] space-y-2.5 pr-1 hide-scrollbar">
          {records.length === 0 ? (
            <div className="text-center py-12 text-on-surface-variant/60">
              <Eye className="w-8 h-8 mx-auto stroke-[1.5] mb-2" />
              <p className="text-[10px] leading-relaxed">No patient records signed yet. Connect your wallet and save a health log to authorize your first consent-backed transaction.</p>
            </div>
          ) : (
            <AnimatePresence>
              {records.map((r) => (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-surface-container-low p-2.5 rounded-lg border border-outline-variant/15 space-y-1.5 relative group text-[10px] leading-snug"
                >
                  <div className="flex justify-between items-center text-[9px] font-label text-on-surface-variant font-bold">
                    <span className="flex items-center gap-1 text-primary">
                      <Shield className="w-3.5 h-3.5 text-secondary" />
                      {r.id}
                    </span>
                    <button
                      onClick={() => handleDelete(r.id)}
                      className="opacity-0 group-hover:opacity-100 p-0.5 rounded text-on-surface-variant/40 hover:text-error transition-all"
                      title="Revoke Consent"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-primary font-bold">Patient: {r.patientName}</p>
                    <p className="text-on-surface-variant">Log: {r.symptom}</p>
                    <p className="text-secondary font-semibold font-label">TTL: {r.consentExpiry}</p>
                  </div>
                  <div className="pt-1.5 border-t border-outline-variant/10 text-[8px] font-mono text-on-surface-variant/75 flex flex-col">
                    <span className="truncate">CID: {r.cid}</span>
                    <span>Signed: {r.timestamp}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}
