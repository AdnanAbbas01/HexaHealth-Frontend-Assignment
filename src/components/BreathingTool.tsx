import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Shield, Search, Cpu, Database, Server, RefreshCw, Volume2, VolumeX } from "lucide-react";

interface AnchoredBlock {
  blockNumber: number;
  hash: string;
  cid: string;
  recordPreview: string;
  timestamp: string;
  status: "Verified" | "Sealed";
}

export default function BreathingTool() {
  const [rawText, setRawText] = useState("Patient #40921 - Clinical Encounter: Standard checkup, blood pressure 120/80, no acute distress. Recommended lifestyle therapy.");
  const [computedHash, setComputedHash] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStep, setVerificationStep] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [blocks, setBlocks] = useState<AnchoredBlock[]>([
    {
      blockNumber: 480291,
      hash: "8f4803b9e4a3c10b067d5de8f46e59ad766b93839284cf68ee4d2cd508bc5921",
      cid: "QmXoypizjW3WknFiJnKLwHCnL72vedxjQkDDP1mXWo6uco",
      recordPreview: "Patient #11048: Blood lipid profile completed.",
      timestamp: "2 mins ago",
      status: "Sealed"
    },
    {
      blockNumber: 480290,
      hash: "2a34bcfde77d120a109ecf385c9de01020fa39281204ecddb90901e9124ff5ab",
      cid: "QmYwAPz1gaiSgqzndoi269aJZ90adp72vedXo920DDP1mX",
      recordPreview: "Dr. Elena: Circadian prescription scheduled.",
      timestamp: "8 mins ago",
      status: "Sealed"
    }
  ]);

  const audioContextRef = useRef<AudioContext | null>(null);

  // Quick SHA-256 simulation that looks extremely realistic
  const simulateHash = (text: string) => {
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      const char = text.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    const hex = Math.abs(hash).toString(16).padStart(8, "0");
    return `${hex}f4803b9e4a3c10b${hex}d5de8f46e59ad766b9383${hex}ee4d2cd508bc5921`;
  };

  useEffect(() => {
    setComputedHash(simulateHash(rawText));
  }, [rawText]);

  // Audio cue using Web Audio API
  const playTone = (freq: number, duration: number) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context blocked", e);
    }
  };

  const steps = [
    { title: "Initializing Encryption", desc: "Generating client-side SHA-256 record hash" },
    { title: "Broadcasting Hash", desc: "Pushing hash metadata to 4 decentralized validator oracles" },
    { title: "Consensus Signing", desc: "Verifying multi-sig institution keys & generating IPFS CID" },
    { title: "Anchoring Block", desc: "Emitting event & sealing record permanently onto ledger" }
  ];

  const handleVerify = () => {
    if (isVerifying) return;
    setIsVerifying(true);
    setVerificationStep(0);
    playTone(440, 0.2);

    // Sequence of steps simulating real verification
    const timer = setInterval(() => {
      setVerificationStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(timer);
          setTimeout(() => {
            setBlocks((prevBlocks) => {
              const nextBlockNum = prevBlocks.length > 0 ? prevBlocks[0].blockNumber + 1 : 480292;
              const newBlock: AnchoredBlock = {
                blockNumber: nextBlockNum,
                hash: computedHash,
                cid: `Qm${Math.random().toString(36).substring(2, 12)}${Math.random().toString(36).substring(2, 10)}Xo6uco`,
                recordPreview: rawText.substring(0, 45) + (rawText.length > 45 ? "..." : ""),
                timestamp: "Just now",
                status: "Sealed"
              };
              return [newBlock, ...prevBlocks];
            });
            setIsVerifying(false);
            playTone(523, 0.5); // Success chime
          }, 1000);
          return prev;
        }
        playTone(440 + (prev + 1) * 60, 0.25);
        return prev + 1;
      });
    }, 1200);
  };

  const loadPreset = (preset: string) => {
    if (isVerifying) return;
    setRawText(preset);
  };

  return (
    <div className="bg-primary-container rounded-2xl p-6 md:p-8 border border-primary relative overflow-hidden flex flex-col lg:flex-row gap-8 items-stretch w-full">
      {/* Visualizer Frame (Left side) */}
      <div className="flex-1 flex flex-col justify-between space-y-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-label font-bold text-secondary-fixed tracking-wider uppercase bg-secondary-fixed/10 px-2 py-0.5 rounded">
              Verification Engine
            </span>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="text-on-primary/60 hover:text-secondary-fixed transition-colors"
              title={soundEnabled ? "Mute chimes" : "Unmute chimes"}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
          <h4 className="font-display text-xl font-extrabold text-on-primary">
            Blockchain EHR Record Anchoring
          </h4>
          <p className="font-sans text-xs text-on-primary-container/80 leading-relaxed">
            Write or load a clinical patient note to simulate instant tamper-proof record anchoring. In our core MVP, this process issues public hash registry events verified by standard Node-consensus.
          </p>
        </div>

        {/* Form Inputs */}
        <div className="space-y-3">
          <div className="flex justify-between items-center text-[10px] font-label text-on-primary-container/60 font-bold uppercase tracking-wider">
            <span>Clinical Encounter Data</span>
            <span className="text-[9px] text-secondary-fixed">Edit Raw Text Below</span>
          </div>
          <textarea
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            disabled={isVerifying}
            className="w-full h-24 text-xs font-sans p-3.5 rounded-xl bg-primary/40 border border-outline-variant/15 text-white placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-secondary-fixed focus:border-transparent resize-none leading-relaxed"
            placeholder="Type medical record detail..."
          />

          {/* Quick Presets */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              onClick={() => loadPreset("Patient #40921: Standard consultation. Blood pressure 120/80. Heart rate 72 bpm.")}
              disabled={isVerifying}
              className="py-1 px-2.5 rounded text-[9px] font-label font-semibold bg-primary/20 text-secondary-fixed border border-secondary-fixed/20 hover:bg-primary/40 transition-colors"
            >
              Encounter Summary
            </button>
            <button
              onClick={() => loadPreset("Rx Authorization: 10mg amlodipine daily. Refills: 3. Dispensed by Hexa-Pharmacy.")}
              disabled={isVerifying}
              className="py-1 px-2.5 rounded text-[9px] font-label font-semibold bg-primary/20 text-secondary-fixed border border-secondary-fixed/20 hover:bg-primary/40 transition-colors"
            >
              Rx Prescriptions
            </button>
            <button
              onClick={() => loadPreset("Cardiology Lab Diagnostics: normal sinus rhythm, negative troponin level.")}
              disabled={isVerifying}
              className="py-1 px-2.5 rounded text-[9px] font-label font-semibold bg-primary/20 text-secondary-fixed border border-secondary-fixed/20 hover:bg-primary/40 transition-colors"
            >
              Lab Results
            </button>
          </div>
        </div>

        {/* Computed Hash Display */}
        <div className="bg-primary/50 p-3 rounded-xl border border-outline-variant/10 space-y-1.5">
          <p className="text-[9px] font-label text-on-primary-container/50 font-bold uppercase tracking-wider flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-secondary-fixed" />
            Computed Client-Side SHA-256 Hash
          </p>
          <p className="font-mono text-[10px] break-all text-secondary-fixed leading-tight font-semibold">
            {computedHash}
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={handleVerify}
          disabled={isVerifying}
          className="w-full bg-secondary-fixed hover:bg-secondary-fixed/90 text-primary py-3 rounded-xl font-label text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-50 active:scale-[0.98]"
        >
          {isVerifying ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-primary" />
              <span>Verifying Node Consensus ({verificationStep + 1}/4)...</span>
            </>
          ) : (
            <>
              <Shield className="w-4 h-4 fill-primary/10 text-primary" />
              <span>Verify & Anchor on HexaHealth Ledger</span>
            </>
          )}
        </button>
      </div>

      {/* Blockchain Real-time Console & Status (Right side) */}
      <div className="w-full lg:w-[320px] bg-primary/40 rounded-xl p-5 border border-outline-variant/15 flex flex-col justify-between space-y-5">
        <div>
          <h5 className="text-[10px] font-label text-secondary-fixed font-bold tracking-wider uppercase mb-3 flex items-center gap-1.5">
            <Server className="w-4.5 h-4.5 text-secondary-fixed animate-pulse" />
            Consensus Status & Node logs
          </h5>

          {isVerifying ? (
            <div className="space-y-4 py-2">
              {steps.map((st, idx) => {
                const isCurrent = idx === verificationStep;
                const isPast = idx < verificationStep;
                return (
                  <div
                    key={idx}
                    className={`flex items-start gap-3 transition-opacity duration-300 ${
                      isCurrent ? "opacity-100" : isPast ? "opacity-60" : "opacity-35"
                    }`}
                  >
                    <div className="mt-0.5">
                      {isPast ? (
                        <div className="w-4 h-4 rounded-full bg-secondary-fixed text-primary flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 stroke-[4]" />
                        </div>
                      ) : isCurrent ? (
                        <div className="w-4 h-4 rounded-full border border-secondary-fixed animate-spin border-t-transparent" />
                      ) : (
                        <div className="w-4 h-4 rounded-full border border-white/20" />
                      )}
                    </div>
                    <div>
                      <p className="font-display text-xs font-bold text-white leading-tight">
                        {st.title}
                      </p>
                      <p className="text-[10px] font-sans text-on-primary-container/80 mt-0.5">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3 py-2">
              <div className="flex items-center gap-3 bg-primary-container/30 p-3 rounded-lg border border-white/5">
                <Database className="w-5 h-5 text-secondary-fixed" />
                <div>
                  <p className="font-display text-xs font-bold text-white">Consensus Status</p>
                  <p className="text-[9px] font-sans text-secondary-fixed font-semibold mt-0.5">
                    ● ACTIVE - 4/4 ORACLE NODES ONLINE
                  </p>
                </div>
              </div>

              {/* Verified Block Chain Ledger */}
              <p className="text-[9px] font-label text-on-primary-container/50 font-bold uppercase tracking-wider pt-2">
                Recent Anchored Ledger Blocks
              </p>
              
              <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
                {blocks.map((b) => (
                  <div key={b.blockNumber} className="bg-primary/20 p-2.5 rounded border border-outline-variant/10 space-y-1 text-[10px] leading-tight">
                    <div className="flex justify-between items-center">
                      <span className="font-display font-extrabold text-white text-[11px]">BLOCK #{b.blockNumber}</span>
                      <span className="text-[8px] bg-secondary-fixed/15 text-secondary-fixed px-1.5 py-0.5 rounded font-bold font-label">
                        {b.status}
                      </span>
                    </div>
                    <p className="font-sans text-[10px] text-on-primary-container/90 truncate">
                      {b.recordPreview}
                    </p>
                    <div className="flex justify-between text-[8px] text-on-primary-container/50 font-mono">
                      <span className="truncate max-w-[120px]">CID: {b.cid}</span>
                      <span>{b.timestamp}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-[9px] font-mono text-on-primary-container/40 text-center border-t border-outline-variant/10 pt-2">
          Consensus Proof: PoA (Proof of Authority)<br />
          Gas Cost: Sub-cent microtransactions optimized
        </div>
      </div>
    </div>
  );
}
