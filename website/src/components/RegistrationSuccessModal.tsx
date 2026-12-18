"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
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
  AlertTriangle,
  Clock,
  ShieldAlert,
  IndianRupee,
} from "lucide-react";
import { Registration } from "@/lib/types";
import { VENUE_MAP_URL } from "@/lib/constants";

interface RegistrationSuccessModalProps {
  registration: Registration;
  whatsappGroupUrl?: string;
  registrationEmailSent?: boolean;
  onClose: () => void;
  onOpenAlreadyRegistered?: () => void;
}

const emptySubscribe = () => () => {};

export default function RegistrationSuccessModal({
  registration,
  whatsappGroupUrl,
  registrationEmailSent,
  onClose,
  onOpenAlreadyRegistered,
}: RegistrationSuccessModalProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const isConfirmed = registration.status === "Confirmed";
  const isRejected = registration.status === "Cancelled";
  const resolvedUrl = isConfirmed ? whatsappGroupUrl?.trim() || "" : "";

  const [copied, setCopied] = useState<boolean>(false);

  // Mark document body so Ctrl+P or "Save / Print Pass" prints ONLY the 1-page pass
  useEffect(() => {
    if (!isConfirmed) return;
    document.body.classList.add("has-delegate-pass");
    return () => {
      document.body.classList.remove("has-delegate-pass");
    };
  }, [isConfirmed]);

  useEffect(() => {
    if (!isConfirmed) return;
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
  }, [isConfirmed]);

  const handleCopyUrl = async () => {
    if (!resolvedUrl) return;
    try {
      await navigator.clipboard.writeText(resolvedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  const handlePrint = () => {
    if (!isConfirmed) return;
    document.body.classList.add("has-delegate-pass");
    window.print();
  };

  const printablePass = isConfirmed ? (
    <div id="printable-delegate-pass" className="hidden print:block bg-white text-slate-900">
      <div className="border-2 border-slate-800 rounded-2xl overflow-hidden shadow-none">
        {/* Top Banner */}
        <div className="bg-[#071426] text-white px-6 py-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/vignan-logo.png"
              alt="Vignan University Logo"
              className="w-12 h-12 rounded-lg bg-white p-1 object-contain"
            />
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-sky-300">
                Vignan&apos;s Foundation for Science, Technology &amp; Research
              </p>
              <h1 className="text-base font-extrabold leading-snug text-white">
                National Symposium on Quantum Computing, Applications and Algorithms
              </h1>
            </div>
          </div>

          <div className="text-right flex-shrink-0 border-l border-slate-600 pl-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-sky-300 block">
              Official Delegate Pass
            </span>
            <span className="text-lg font-mono font-black text-white">
              {registration.registrationId}
            </span>
          </div>
        </div>

        {/* Delegate Details Body */}
        <div className="p-5 space-y-4 bg-white">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block">
                Participant Name
              </span>
              <h2 className="text-xl font-bold text-slate-900">{registration.fullName}</h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold uppercase tracking-wider">
              {registration.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5 text-xs">
            <div
              className={`p-3 rounded-xl bg-slate-50 border border-slate-200 ${
                registration.designation ? "" : "col-span-2"
              }`}
            >
              <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5">
                Category
              </span>
              <span className="font-semibold text-slate-900">{registration.category}</span>
            </div>

            {registration.designation && (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5">
                  Designation
                </span>
                <span className="font-semibold text-slate-900">{registration.designation}</span>
              </div>
            )}

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 col-span-2">
              <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5">
                Institution / Organisation
              </span>
              <span className="font-semibold text-slate-900">{registration.institution}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5">
                Department
              </span>
              <span className="font-semibold text-slate-900">{registration.department}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5">
                City &amp; State
              </span>
              <span className="font-semibold text-slate-900">{registration.cityState}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5">
                Email Address
              </span>
              <span className="font-semibold text-slate-900 break-all">{registration.email}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5">
                Mobile / WhatsApp
              </span>
              <span className="font-semibold text-slate-900">
                {registration.mobileNumber}
                {registration.whatsappNumber &&
                registration.whatsappNumber !== registration.mobileNumber
                  ? ` / WA: ${registration.whatsappNumber}`
                  : ""}
              </span>
            </div>

            {registration.utrNumber && (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 col-span-2 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5">
                    Payment Receipt (UTR)
                  </span>
                  <span className="font-mono font-bold text-slate-900">
                    {registration.utrNumber}
                  </span>
                </div>
                {registration.paymentAmount !== undefined && (
                  <div className="text-right">
                    <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5">
                      Fee Paid
                    </span>
                    <span className="font-mono font-bold text-emerald-700">
                      ₹{registration.paymentAmount} ({registration.paymentStatus || "Verified"})
                    </span>
                  </div>
                )}
              </div>
            )}

            {registration.areasOfInterest && (
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 col-span-2">
                <span className="text-[10px] font-mono uppercase text-slate-500 block mb-0.5">
                  Areas of Interest
                </span>
                <span className="font-medium text-slate-800">{registration.areasOfInterest}</span>
              </div>
            )}
          </div>

          {/* Event Schedule, Venue Map & WhatsApp QR Footer */}
          <div className="flex items-center justify-between gap-4 pt-3.5 border-t border-slate-200">
            <div className="space-y-1 text-xs text-slate-700 min-w-0">
              <p className="font-bold text-slate-900 text-sm">Symposium Details</p>
              <p>
                <strong>Dates:</strong> 28–29 December 2026
              </p>
              <p>
                <strong>Venue:</strong> Vignan&apos;s Foundation for Science, Technology &amp;
                Research, Vadlamudi, Guntur, Andhra Pradesh
              </p>
              <p className="break-all">
                <strong>Directions:</strong>{" "}
                <a
                  href={VENUE_MAP_URL}
                  className="text-sky-700 underline font-mono text-[11px]"
                >
                  {VENUE_MAP_URL}
                </a>
              </p>
              <p className="text-[11px] text-slate-500 pt-0.5">
                Please present your Delegate ID (<strong>{registration.registrationId}</strong>) at
                the registration desk during event check-in.
              </p>
            </div>

            <div className="flex items-center gap-2.5 flex-shrink-0">
              <div className="flex flex-col items-center p-2 rounded-xl border border-slate-200 bg-slate-50">
                <QRCodeSVG
                  value={VENUE_MAP_URL}
                  size={78}
                  level="M"
                  bgColor="#ffffff"
                  fgColor="#071426"
                />
                <span className="text-[9px] font-mono uppercase tracking-wider text-slate-600 mt-1">
                  Venue Map
                </span>
              </div>

              {resolvedUrl && (
                <div className="flex flex-col items-center p-2 rounded-xl border border-slate-200 bg-slate-50">
                  <QRCodeSVG
                    value={resolvedUrl}
                    size={78}
                    level="M"
                    bgColor="#ffffff"
                    fgColor="#071426"
                  />
                  <span className="text-[9px] font-mono uppercase tracking-wider text-slate-600 mt-1">
                    WhatsApp Group
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      {isClient && printablePass && createPortal(printablePass, document.body)}

      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b1f4d]/45 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto print:hidden"
        onClick={onClose}
      >
        <div
          className="bg-white max-w-xl w-full max-h-[92vh] overflow-y-auto rounded-3xl p-5 sm:p-7 border border-[#dce6f7] shadow-[0_24px_70px_rgba(11,31,77,0.22)] relative animate-in zoom-in-95 duration-200 my-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close confirmation modal"
            className="absolute top-4 right-4 p-2 rounded-xl text-[#687894] hover:text-[#0b1f4d] hover:bg-[#f4f7ff] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {!isConfirmed ? (
            /* =========================================================
               GATED VIEW: Pending Verification or Rejected (No WhatsApp Access)
               ========================================================= */
            <div className="space-y-5">
              <div className="flex flex-col items-center text-center pt-2">
                <div
                  className={`w-14 h-14 rounded-2xl border flex items-center justify-center mb-3 ${
                    isRejected
                      ? "bg-red-50 border-red-200 text-red-600"
                      : "bg-[#fff6e8] border-[#f5e1bf] text-[#c68b2e]"
                  }`}
                >
                  {isRejected ? (
                    <ShieldAlert className="w-8 h-8" />
                  ) : (
                    <Clock className="w-8 h-8" />
                  )}
                </div>

                <span
                  className={`text-[10px] font-mono uppercase font-bold tracking-widest px-3 py-1 rounded-full border mb-2 ${
                    isRejected
                      ? "bg-red-50 border-red-200 text-red-600"
                      : "bg-[#fff6e8] border-[#f5e1bf] text-[#966312]"
                  }`}
                >
                  {isRejected ? "Verification Rejected" : "Payment Verification Pending"}
                </span>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b1f4d]">
                  {isRejected
                    ? "UTR Verification Failed"
                    : "Registration Submitted!"}
                </h3>
                <p className="text-xs sm:text-sm text-[#687894] mt-1">
                  Delegate ID:{" "}
                  <strong className="text-[#2563eb] font-mono">
                    {registration.registrationId}
                  </strong>{" "}
                  • {registration.fullName}
                </p>
              </div>

              {/* Submitted Payment Summary */}
              <div className="rounded-2xl p-4 bg-[#f7f9ff] border border-[#e5ebf7] space-y-2.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#687894]">Category</span>
                  <span className="font-semibold text-[#0b1f4d]">{registration.category}</span>
                </div>
                {registration.paymentAmount !== undefined && (
                  <div className="flex items-center justify-between">
                    <span className="text-[#687894]">Registration Fee</span>
                    <span className="font-mono font-bold text-[#2563eb] flex items-center gap-0.5">
                      <IndianRupee className="w-3 h-3" />
                      {registration.paymentAmount}
                    </span>
                  </div>
                )}
                {registration.utrNumber && (
                  <div className="flex items-center justify-between">
                    <span className="text-[#687894]">Submitted UTR</span>
                    <span className="font-mono font-bold text-[#0b1f4d]">
                      {registration.utrNumber}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between pt-2 border-t border-[#e5ebf7]">
                  <span className="text-[#687894]">Verification Status</span>
                  <span
                    className={`font-mono font-bold ${
                      isRejected ? "text-red-600" : "text-[#c68b2e]"
                    }`}
                  >
                    {registration.paymentStatus || "Pending Verification"}
                  </span>
                </div>
              </div>

              {registrationEmailSent !== undefined && (
                <div
                  className={`rounded-xl p-3 border text-xs leading-relaxed ${
                    registrationEmailSent
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                      : "bg-amber-50 border-amber-200 text-amber-900"
                  }`}
                  role="status"
                >
                  {registrationEmailSent ? (
                    <p>
                      Registration acknowledgement sent to{" "}
                      <strong className="break-all">{registration.email}</strong>.
                      Please check your inbox or spam folder.
                    </p>
                  ) : (
                    <p>
                      Your registration is saved, but we could not send the acknowledgement to{" "}
                      <strong className="break-all">{registration.email}</strong>. Please check
                      the address and contact the organising team if you do not receive it.
                    </p>
                  )}
                </div>
              )}

              {/* Explanation */}
              <div
                className={`rounded-2xl p-4 border text-xs leading-relaxed ${
                  isRejected
                    ? "bg-red-50 border-red-200 text-red-800"
                    : "bg-[#f1f5ff] border-[#dce6f7] text-[#14264d]"
                }`}
              >
                {isRejected ? (
                  <p>
                    We could not verify your submitted UTR against our bank records. Please contact the symposium coordinators in the{" "}
                    <strong className="text-red-950">Contact</strong> section with your payment proof and Delegate ID (
                    <strong className="font-mono text-red-700">{registration.registrationId}</strong>).
                  </p>
                ) : (
                  <p>
                    Our organising team is verifying your UPI UTR payment manually.{" "}
                    <strong className="text-[#2563eb]">
                      Once an admin confirms your payment
                    </strong>
                    , return to the{" "}
                    {onOpenAlreadyRegistered ? (
                      <button
                        type="button"
                        onClick={onOpenAlreadyRegistered}
                        className="font-bold text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2 cursor-pointer transition-colors"
                      >
                        Already Registered
                      </button>
                    ) : (
                      <strong className="text-[#0b1f4d]">Already Registered</strong>
                    )}{" "}
                    tab (using your email and mobile/WhatsApp/ID) to download your{" "}
                    <strong className="text-[#0b1f4d]">Official Delegate Pass</strong> and join the{" "}
                    <strong className="text-[#177e66]">WhatsApp Group</strong>.
                  </p>
                )}
              </div>

              <button
                onClick={onClose}
                className="w-full btn-royal text-xs sm:text-sm font-bold py-3 px-4 rounded-xl"
              >
                Got It
              </button>
            </div>
          ) : (
            /* =========================================================
               UNLOCKED VIEW: Verified by Admin -> Pass + WhatsApp Access
               ========================================================= */
            <>
              {/* Success Header */}
              <div className="flex flex-col items-center text-center mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#eaf8f3] border border-[#cbead9] flex items-center justify-center text-[#27a78a] mb-2.5">
                  <CheckCircle2 className="w-7 h-7" />
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b1f4d]">
                  Registration Confirmed!
                </h3>
                <p className="text-xs sm:text-sm text-[#687894] mt-1">
                  Delegate ID:{" "}
                  <strong className="text-[#2563eb] font-mono">
                    {registration.registrationId}
                  </strong>{" "}
                  • {registration.fullName}
                </p>
              </div>

              {/* Option 1: Direct Join to WhatsApp Group */}
              <div className="rounded-2xl p-4 sm:p-5 bg-[#eaf8f3] border border-[#cbead9] mb-4">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-white border border-[#cbead9] text-[#27a78a]">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#177e66] block">
                        Payment Verified • Join Community
                      </span>
                      <h4 className="font-display text-sm sm:text-base font-bold text-[#0b1f4d]">
                        Join Official Symposium WhatsApp Group
                      </h4>
                    </div>
                  </div>
                </div>

                {!resolvedUrl && (
                  <div className="mb-3 flex items-start gap-2 px-3 py-2 rounded-xl bg-[#fff6e8] border border-[#f5e1bf] text-[11px] text-[#8f6118]">
                    <AlertTriangle className="w-4 h-4 text-[#c68b2e] flex-shrink-0 mt-0.5" />
                    <span>
                      WhatsApp invite link is not configured yet. Set{" "}
                      <code className="font-mono font-bold">
                        WHATSAPP_GROUP_URL
                      </code>{" "}
                      in <code className="font-mono font-bold">.env</code>.
                    </span>
                  </div>
                )}

                {resolvedUrl && (
                  <a
                    href={resolvedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-xl bg-[#27a78a] hover:bg-[#1e8e74] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Open WhatsApp &amp; Join Group</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                {/* Option 2: Can't find WhatsApp? URL + QR Code */}
                {resolvedUrl && (
                  <div className="mt-4 pt-4 border-t border-[#cbead9]">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0b1f4d] mb-3">
                      <QrCode className="w-4 h-4 text-[#27a78a]" />
                      <span>Can&apos;t open WhatsApp here? Scan QR or copy the group URL:</span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      {/* Scannable QR Code */}
                      <div className="p-2.5 rounded-2xl bg-white border border-[#cbead9] shadow-xs flex-shrink-0">
                        <QRCodeSVG
                          value={resolvedUrl}
                          size={118}
                          level="M"
                          bgColor="#ffffff"
                          fgColor="#0b1f4d"
                        />
                      </div>

                      {/* Group Link + Copy Button */}
                      <div className="flex-1 w-full space-y-2.5 text-center sm:text-left">
                        <p className="text-[11px] text-[#52627e] leading-relaxed">
                          Point your phone camera at the QR code to join directly on mobile, or copy the invite link below:
                        </p>

                        <div className="flex items-center gap-2 p-2 rounded-xl bg-white border border-[#cbead9]">
                          <input
                            type="text"
                            readOnly
                            value={resolvedUrl}
                            onClick={(e) => (e.target as HTMLInputElement).select()}
                            aria-label="WhatsApp Group Invite Link"
                            className="flex-1 bg-transparent text-[11px] font-mono text-[#0b1f4d] outline-none truncate"
                          />
                          <button
                            type="button"
                            onClick={handleCopyUrl}
                            className="px-2.5 py-1.5 rounded-lg bg-[#f4f7ff] hover:bg-[#eaf1ff] border border-[#dce6f7] text-xs font-semibold text-[#0b1f4d] inline-flex items-center gap-1.5 flex-shrink-0 transition-colors"
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#27a78a]" />
                                <span className="text-[#177e66]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-[#2563eb]" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Compact Digital Delegate Pass Card */}
              <div className="rounded-2xl p-4 bg-[#f4f7ff] border border-[#dce6f7] relative overflow-hidden mb-4">
                <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#dce6f7]">
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#2563eb] block">
                      Official Delegate Pass
                    </span>
                    <h4 className="font-display text-xs font-bold text-[#0b1f4d]">NSQC 2026</h4>
                  </div>
                  <div className="text-right text-[11px] text-[#52627e] flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#2563eb]" />
                      28–29 Dec 2026
                    </span>
                    <a
                      href={VENUE_MAP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:inline-flex items-center gap-1 hover:text-[#2563eb] transition-colors"
                    >
                      <MapPin className="w-3 h-3 text-[#7c5cff]" />
                      <span>Vignan&apos;s, Vadlamudi</span>
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="grid grid-cols-1 gap-1.5 text-xs min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[#0b1f4d] font-bold truncate">
                      <User className="w-3.5 h-3.5 text-[#7c5cff] flex-shrink-0" />
                      <span className="truncate">{registration.fullName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#52627e] truncate">
                      <Tag className="w-3.5 h-3.5 text-[#2563eb] flex-shrink-0" />
                      <span className="truncate">{registration.category}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#687894] truncate">
                      <Building className="w-3.5 h-3.5 text-[#687894] flex-shrink-0" />
                      <span className="truncate">{registration.institution}</span>
                    </div>
                    <a
                      href={VENUE_MAP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2 truncate pt-0.5"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#7c5cff] flex-shrink-0" />
                      <span className="truncate">Venue Directions (Google Maps)</span>
                      <ExternalLink className="w-3 h-3 flex-shrink-0" />
                    </a>
                  </div>

                  <div className="flex flex-col items-center flex-shrink-0 p-1.5 rounded-xl bg-white border border-[#dce6f7] shadow-xs">
                    <QRCodeSVG
                      value={VENUE_MAP_URL}
                      size={56}
                      level="M"
                      bgColor="#ffffff"
                      fgColor="#0b1f4d"
                    />
                    <span className="text-[8px] font-mono font-bold uppercase text-[#0b1f4d] mt-0.5">
                      Venue QR
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handlePrint}
                  className="flex-1 btn-secondary-light text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-[#2563eb]" />
                  <span>Save / Print Pass</span>
                </button>

                <button
                  onClick={onClose}
                  className="flex-1 btn-royal text-xs font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5"
                >
                  <span>Done</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
