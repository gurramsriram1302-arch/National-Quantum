"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { QRCodeSVG } from "qrcode.react";
import {
  CheckCircle2,
  Calendar,
  MapPin,
  Download,
  X,
  User,
  Building,
  Tag,
  MessageCircle,
  ExternalLink,
  Copy,
  Check,
  QrCode,
  Pause,
  AlertTriangle,
} from "lucide-react";
import { Registration } from "@/lib/types";

interface RegistrationSuccessModalProps {
  registration: Registration;
  whatsappGroupUrl?: string;
  onClose: () => void;
}

const DEFAULT_PLACEHOLDER = "https://chat.whatsapp.com/YOUR_GROUP_INVITE_CODE";

export default function RegistrationSuccessModal({
  registration,
  whatsappGroupUrl,
  onClose,
}: RegistrationSuccessModalProps) {
  const resolvedUrl =
    whatsappGroupUrl?.trim() ||
    process.env.NEXT_PUBLIC_WHATSAPP_GROUP_URL?.trim() ||
    DEFAULT_PLACEHOLDER;

  const isWhatsAppConfigured =
    Boolean(resolvedUrl) &&
    !resolvedUrl.includes("YOUR_GROUP_INVITE_CODE") &&
    /^https?:\/\//i.test(resolvedUrl);

  const [countdown, setCountdown] = useState<number>(isWhatsAppConfigured ? 4 : 0);
  const [autoRedirectCancelled, setAutoRedirectCancelled] = useState<boolean>(false);
  const [redirectAttempted, setRedirectAttempted] = useState<boolean>(false);
  const [popupBlocked, setPopupBlocked] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#38bdf8", "#818cf8", "#22c55e", "#ffffff"],
      });
    } catch {
      // ignore confetti failures
    }
  }, []);

  useEffect(() => {
    if (!isWhatsAppConfigured || autoRedirectCancelled || redirectAttempted || countdown <= 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      const next = countdown - 1;
      setCountdown(next);

      if (next === 0) {
        setRedirectAttempted(true);
        // Try opening in a new tab first so the QR/URL modal remains visible if allowed
        const newTab = window.open(resolvedUrl, "_blank", "noopener,noreferrer");
        if (!newTab) {
          setPopupBlocked(true);
          // Navigate in current tab so mobile/strict browsers still reach WhatsApp
          window.location.assign(resolvedUrl);
        }
      }
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [countdown, isWhatsAppConfigured, autoRedirectCancelled, redirectAttempted, resolvedUrl]);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(resolvedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="glass-panel max-w-xl w-full max-h-[92vh] overflow-y-auto rounded-3xl p-5 sm:p-7 border border-cyan-400/50 shadow-[0_0_50px_rgba(56,189,248,0.25)] relative animate-in zoom-in-95 duration-200 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close confirmation modal"
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Header */}
        <div className="flex flex-col items-center text-center mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-cyan-500/30 border border-emerald-400/50 flex items-center justify-center text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.35)] mb-2.5">
            <CheckCircle2 className="w-7 h-7" />
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-white">
            Registration Confirmed!
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Delegate ID:{" "}
            <strong className="text-cyan-300 font-mono">{registration.registrationId}</strong>{" "}
            • {registration.fullName}
          </p>
        </div>

        {/* Option 1: Direct Redirect to WhatsApp Group */}
        <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-emerald-950/60 via-slate-900/80 to-cyan-950/50 border border-emerald-500/40 mb-4">
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-300 block">
                  Step 2 • Join Community
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Join Official Symposium WhatsApp Group
                </h4>
              </div>
            </div>
          </div>

          {/* Live Redirect Status Bar */}
          {isWhatsAppConfigured ? (
            <div className="mb-3">
              {!autoRedirectCancelled && !redirectAttempted && (
                <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-400/30 text-xs text-emerald-200">
                  <span>
                    Redirecting to WhatsApp in{" "}
                    <strong className="font-mono text-white">{countdown}s</strong>...
                  </span>
                  <button
                    type="button"
                    onClick={() => setAutoRedirectCancelled(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-[11px] font-medium transition-colors"
                  >
                    <Pause className="w-3 h-3" />
                    <span>Stay here</span>
                  </button>
                </div>
              )}

              {autoRedirectCancelled && !redirectAttempted && (
                <p className="text-[11px] text-slate-300 px-1">
                  Auto-redirect paused. Use the button, link, or QR code below whenever you&apos;re ready.
                </p>
              )}

              {redirectAttempted && (
                <p className="text-[11px] text-emerald-300 px-1">
                  {popupBlocked
                    ? "Opening WhatsApp... If nothing happened, tap the button or scan the QR code below."
                    : "WhatsApp group opened in a new tab! You can also scan the QR code or copy the link below."}
                </p>
              )}
            </div>
          ) : (
            <div className="mb-3 flex items-start gap-2 px-3 py-2 rounded-xl bg-amber-950/50 border border-amber-500/40 text-[11px] text-amber-200">
              <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <span>
                WhatsApp invite link is not configured yet. Set{" "}
                <code className="font-mono text-amber-100">NEXT_PUBLIC_WHATSAPP_GROUP_URL</code>{" "}
                in <code className="font-mono text-amber-100">.env.local</code> to enable live redirect.
              </span>
            </div>
          )}

          {/* Option 1 Primary CTA */}
          <a
            href={resolvedUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setAutoRedirectCancelled(true)}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Open WhatsApp &amp; Join Group</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          {/* Option 2: Can't find WhatsApp? URL + QR Code */}
          <div className="mt-4 pt-4 border-t border-slate-700/60">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-200 mb-3">
              <QrCode className="w-4 h-4 text-cyan-400" />
              <span>Can&apos;t open WhatsApp here? Scan QR or copy the group URL:</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* Scannable QR Code */}
              <div className="p-2.5 rounded-2xl bg-white shadow-md flex-shrink-0">
                <QRCodeSVG
                  value={resolvedUrl}
                  size={118}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#071426"
                />
              </div>

              {/* Group Link + Copy Button */}
              <div className="flex-1 w-full space-y-2.5 text-center sm:text-left">
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Point your phone camera at the QR code to join directly on mobile, or copy the invite link below:
                </p>

                <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950/80 border border-slate-700/80">
                  <input
                    type="text"
                    readOnly
                    value={resolvedUrl}
                    onClick={(e) => (e.target as HTMLInputElement).select()}
                    aria-label="WhatsApp Group Invite Link"
                    className="flex-1 bg-transparent text-[11px] font-mono text-cyan-300 outline-none truncate"
                  />
                  <button
                    type="button"
                    onClick={handleCopyUrl}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white inline-flex items-center gap-1.5 flex-shrink-0 transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Digital Delegate Pass Card */}
        <div className="rounded-2xl p-4 bg-gradient-to-br from-[#0c1b38] to-[#122247] border border-cyan-500/30 relative overflow-hidden mb-4">
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-700/60">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-400 block">
                Official Delegate Pass
              </span>
              <h4 className="text-xs font-bold text-white">NSQC 2026</h4>
            </div>
            <div className="text-right text-[11px] text-slate-300 flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3 text-cyan-400" />
                28–29 Dec 2026
              </span>
              <span className="hidden sm:inline-flex items-center gap-1">
                <MapPin className="w-3 h-3 text-purple-400" />
                Vignan&apos;s, Vadlamudi
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
            <div className="flex items-center gap-2 text-white font-semibold truncate">
              <User className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
              <span className="truncate">{registration.fullName}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300 truncate">
              <Tag className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
              <span className="truncate">{registration.category}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400 sm:col-span-2 truncate">
              <Building className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <span className="truncate">{registration.institution}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="flex-1 glass-panel text-white text-xs font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors border border-slate-700"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span>Save / Print Pass</span>
          </button>

          <button
            onClick={onClose}
            className="flex-1 quantum-btn-gradient text-white text-xs font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5"
          >
            <span>Done</span>
          </button>
        </div>
      </div>
    </div>
  );
}
