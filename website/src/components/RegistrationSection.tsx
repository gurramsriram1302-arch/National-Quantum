"use client";

import React, { useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  UserPlus,
  Calendar,
  MapPin,
  Ticket,
  Send,
  User,
  Mail,
  Phone,
  Building,
  Layers,
  Briefcase,
  Users,
  Compass,
  Crosshair,
  AlertCircle,
  Loader2,
  LogIn,
  KeyRound,
  ArrowRight,
  MessageCircle,
  QrCode,
  IndianRupee,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Upload,
  Image as ImageIcon,
  X,
} from "lucide-react";
import { ParticipantCategory, Registration } from "@/lib/types";
import {
  PARTICIPANT_FEES,
  getFeeForCategory,
  getUpiConfig,
  buildUpiPaymentUri,
} from "@/lib/constants";
import RegistrationSuccessModal from "./RegistrationSuccessModal";

const PARTICIPANT_CATEGORIES: ParticipantCategory[] = [
  "Students",
  "Research Scholars",
  "Faculty Members",
  "Industry Professionals",
  "Other Participants",
];

const DESIGNATIONS = [
  "Student (UG / B.Tech / B.Sc)",
  "Student (PG / M.Tech / M.Sc)",
  "Research Scholar / PhD Candidate",
  "Postdoctoral Fellow",
  "Assistant Professor",
  "Associate Professor",
  "Professor / Head of Department",
  "Scientist / R&D Researcher",
  "Quantum Hardware Engineer",
  "Software Engineer / Quantum Developer",
  "Industry Executive / Manager",
  "Other",
];

const MAX_RAW_FILE_BYTES = 8 * 1024 * 1024;

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      if (!result) {
        reject(new Error("Empty image data."));
        return;
      }

      const img = new window.Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const maxWidth = 1200;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export default function RegistrationSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileNumber: "",
    whatsappNumber: "",
    institution: "",
    department: "",
    designation: "",
    category: "" as ParticipantCategory | "",
    cityState: "",
    areasOfInterest: "",
    utrNumber: "",
  });
  const [sameAsMobile, setSameAsMobile] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [paymentScreenshot, setPaymentScreenshot] = useState<string>("");
  const [screenshotName, setScreenshotName] = useState<string>("");

  const { upiId, payeeName, isDemo: isDemoUpi } = getUpiConfig();
  const selectedFee = formData.category ? getFeeForCategory(formData.category) : null;
  const upiUri = selectedFee !== null ? buildUpiPaymentUri(selectedFee) : "";

  const [activeTab, setActiveTab] = useState<"register" | "login">("register");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showAlreadyRegisteredCta, setShowAlreadyRegisteredCta] = useState(false);
  const [registeredItem, setRegisteredItem] = useState<Registration | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | undefined>(undefined);

  const formCardRef = useRef<HTMLDivElement | null>(null);

  const [loginData, setLoginData] = useState({
    email: "",
    credential: "",
  });

  const switchTab = (tab: "register" | "login", prefillEmail?: string, shouldScroll = false) => {
    setActiveTab(tab);
    setErrorMsg(null);
    setShowAlreadyRegisteredCta(false);
    if (tab === "login" && prefillEmail) {
      setLoginData((prev) => ({ ...prev, email: prefillEmail }));
    }
    if (shouldScroll) {
      window.setTimeout(() => {
        formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 40);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "mobileNumber" && sameAsMobile) {
        updated.whatsappNumber = value;
      }
      return updated;
    });
    if (name === "whatsappNumber" && sameAsMobile && value !== formData.mobileNumber) {
      setSameAsMobile(false);
      setPaymentScreenshot("");
      setScreenshotName("");
    }
    if (errorMsg) setErrorMsg(null);
  };

  const handleToggleSameAsMobile = () => {
    const next = !sameAsMobile;
    setSameAsMobile(next);
    if (next) {
      setFormData((prev) => ({ ...prev, whatsappNumber: prev.mobileNumber }));
    }
  };

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(upiId);
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleScreenshotChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);

    if (!/^image\/(png|jpeg|jpg|webp)$/i.test(file.type)) {
      setErrorMsg("Please upload a PNG, JPG, or WEBP screenshot of your payment.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_RAW_FILE_BYTES) {
      setErrorMsg("Screenshot file is too large (max 8 MB).");
      e.target.value = "";
      return;
    }

    try {
      const compressed = await compressImageToDataUrl(file);
      setPaymentScreenshot(compressed);
      setScreenshotName(file.name);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Failed to process payment screenshot."
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setShowAlreadyRegisteredCta(false);

    // Client-side validations
    if (!formData.fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!formData.mobileNumber.trim() || formData.mobileNumber.trim().length < 7) {
      setErrorMsg("Please enter a valid mobile number.");
      return;
    }
    if (!formData.whatsappNumber.trim() || formData.whatsappNumber.trim().length < 7) {
      setErrorMsg("Please enter a valid WhatsApp number.");
      return;
    }
    if (!formData.institution.trim()) {
      setErrorMsg("Please enter your institution or organisation.");
      return;
    }
    if (!formData.department.trim()) {
      setErrorMsg("Please specify your department.");
      return;
    }
    if (!formData.designation) {
      setErrorMsg("Please select your designation.");
      return;
    }
    if (!formData.category) {
      setErrorMsg("Please select your participant category.");
      return;
    }
    if (!formData.cityState.trim()) {
      setErrorMsg("Please enter your city and state.");
      return;
    }

    const cleanUtr = formData.utrNumber.replace(/[\s-]/g, "");
    if (
      !/^[A-Za-z0-9]{10,24}$/.test(cleanUtr) ||
      /^(.)\1+$/.test(cleanUtr) ||
      ["1234567890", "123456789012", "0987654321", "9876543210"].includes(cleanUtr)
    ) {
      setErrorMsg("Please complete the UPI payment and enter a valid 12-digit UTR / Transaction ID.");
      return;
    }

    if (!paymentScreenshot) {
      setErrorMsg("Please upload a screenshot of your UPI payment receipt.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, paymentScreenshot }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 409 || data.alreadyRegistered) {
          setShowAlreadyRegisteredCta(true);
        }
        throw new Error(data.error || "Registration failed. Please try again.");
      }

      setRegisteredItem(data.registration);
      setWhatsappUrl(data.whatsappGroupUrl);
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        mobileNumber: "",
        whatsappNumber: "",
        institution: "",
        department: "",
        designation: "",
        category: "",
        cityState: "",
        areasOfInterest: "",
        utrNumber: "",
      });
      setSameAsMobile(false);
      setPaymentScreenshot("");
      setScreenshotName("");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLookupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!loginData.email.trim() || !loginData.email.includes("@")) {
      setErrorMsg("Please enter your registered email address.");
      return;
    }
    if (!loginData.credential.trim() || loginData.credential.trim().length < 4) {
      setErrorMsg("Please enter your registered mobile number or Registration ID.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/register/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to find matching registration.");
      }

      setRegisteredItem(data.registration);
      setWhatsappUrl(data.whatsappGroupUrl);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrorMsg(err.message);
      } else {
        setErrorMsg("Unable to verify registration. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="registration" className="relative py-24 overflow-hidden border-t border-slate-800/40">
      {/* Background ambient light */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-cyan-700/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-purple-700/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Registration Details (Slide 4 Left Layout) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 self-start px-4 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest shadow-[0_0_15px_rgba(56,189,248,0.2)]">
              <span>Symposium 2026</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Registration
            </h2>

            <p className="text-base text-slate-300 leading-relaxed">
              Be a part of the{" "}
              <strong className="text-white">
                National Symposium on Quantum Computing, Applications and Algorithms
              </strong>.
            </p>

            {/* Event Dates and Venue Badges */}
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-cyan-500/20 text-slate-200">
                <Calendar className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <span className="text-sm font-semibold tracking-wide">
                  28–29 December 2026
                </span>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300">
                <MapPin className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                <span className="text-xs sm:text-sm leading-snug">
                  Vignan&apos;s Foundation for Science, Technology &amp; Research, Vadlamudi, Guntur, Andhra Pradesh
                </span>
              </div>
            </div>

            {/* Registration Fee Highlight Card (UPI QR + UTR Verification) */}
            <div className="rounded-2xl p-5 sm:p-6 bg-gradient-to-r from-purple-950/50 via-slate-900/60 to-cyan-950/50 border border-purple-500/30 shadow-[0_0_25px_rgba(139,92,246,0.2)]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-purple-900/60 text-purple-300">
                    <Ticket className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono uppercase tracking-wider text-purple-300 font-semibold">
                    Registration Fee (UPI)
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-950/60 border border-amber-400/40 text-amber-300">
                  Indicative
                </span>
              </div>

              <div className="space-y-1.5 text-xs mb-3">
                {PARTICIPANT_CATEGORIES.map((cat) => (
                  <div
                    key={cat}
                    className="flex items-center justify-between py-1 border-b border-slate-800/70 last:border-b-0"
                  >
                    <span className="text-slate-300">{cat}</span>
                    <span className="font-mono font-bold text-cyan-300">
                      ₹{PARTICIPANT_FEES[cat]}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                Pay via UPI QR inside the form and submit your <strong className="text-slate-200">12-digit UTR</strong>. Once manually verified by our team, log in under{" "}
                <button
                  type="button"
                  onClick={() => switchTab("login", formData.email, true)}
                  className="font-bold text-cyan-300 hover:text-cyan-200 underline underline-offset-2 cursor-pointer transition-colors"
                >
                  Already Registered
                </button>{" "}
                to unlock your Delegate Pass &amp; WhatsApp group.
              </p>
            </div>

            {/* No Paper / Abstract Submission Notice */}
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200 block mb-1">
                Paper &amp; Abstract Submissions:
              </strong>
              There is <strong className="text-slate-200">no paper or abstract submission</strong> for this symposium. Registration is for participant attendance across all technical sessions and talks.
            </div>

            {/* Accommodation Not Provided Notice */}
            <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/35 text-xs text-amber-100/90 leading-relaxed flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-amber-300 block mb-0.5">
                  Accommodation Notice:
                </strong>
                <strong>Accommodation is NOT provided</strong> by the symposium or university. Outstation participants are requested to make their own stay and travel arrangements.
              </div>
            </div>
          </div>

          {/* Right Column: Participant Registration Form (Slide 4 Right Layout) */}
          <div className="lg:col-span-7" ref={formCardRef}>
            <div className="glass-panel scroll-mt-24 rounded-3xl p-6 sm:p-9 border border-cyan-500/30 shadow-[0_0_40px_rgba(56,189,248,0.15)] relative overflow-hidden">
              {/* Form Title & Top Wave Graphic */}
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-cyan-950/70 border border-cyan-400/40 text-cyan-400">
                    {activeTab === "register" ? (
                      <UserPlus className="w-5 h-5" />
                    ) : (
                      <LogIn className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-wide">
                      {activeTab === "register" ? "Participant Registration" : "Already Registered?"}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {activeTab === "register" ? (
                        <>
                          All fields marked with <span className="text-cyan-400">*</span> are mandatory
                        </>
                      ) : (
                        "Sign in with your email and mobile number or Delegate ID to view your pass & WhatsApp group"
                      )}
                    </p>
                  </div>
                </div>

                {/* Animated neon quantum wave */}
                <div
                  className="hidden sm:block flex-shrink-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
                  aria-hidden="true"
                >
                  <svg
                    width="110"
                    height="28"
                    viewBox="0 0 100 28"
                    fill="none"
                    className="drop-shadow-[0_0_8px_rgba(56,189,248,0.55)]"
                  >
                    {/* Secondary subtle harmonic wave */}
                    <g className="animate-quantum-wave-slow opacity-45">
                      <path
                        d="M0 14 C10 6 15 6 25 14 C35 22 40 22 50 14 C60 6 65 6 75 14 C85 22 90 22 100 14 C110 6 115 6 125 14 C135 22 140 22 150 14"
                        stroke="url(#neon-wave-secondary)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </g>

                    {/* Primary continuous oscillating quantum wave */}
                    <g className="animate-quantum-wave">
                      <path
                        d="M0 14 C10 2 15 2 25 14 C35 26 40 26 50 14 C60 2 65 2 75 14 C85 26 90 26 100 14 C110 2 115 2 125 14 C135 26 140 26 150 14"
                        stroke="url(#neon-wave)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </g>

                    <defs>
                      <linearGradient id="neon-wave" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#38bdf8" />
                        <stop offset="0.5" stopColor="#818cf8" />
                        <stop offset="1" stopColor="#c084fc" />
                      </linearGradient>
                      <linearGradient id="neon-wave-secondary" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#c084fc" />
                        <stop offset="1" stopColor="#38bdf8" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* Mode Switcher Tabs: New Registration vs Already Registered Login */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-950/70 border border-slate-800 mb-6">
                <button
                  type="button"
                  onClick={() => switchTab("register")}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                    activeTab === "register"
                      ? "bg-gradient-to-r from-cyan-500/20 to-purple-600/25 text-white border border-cyan-400/40 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <UserPlus className="w-4 h-4 text-cyan-400" />
                  <span>New Registration</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchTab("login")}
                  className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                    activeTab === "login"
                      ? "bg-gradient-to-r from-purple-600/25 to-cyan-500/20 text-white border border-purple-400/40 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <LogIn className="w-4 h-4 text-purple-400" />
                  <span>Already Registered</span>
                </button>
              </div>

              {/* Error Message Box */}
              {errorMsg && (
                <div className="mb-6 p-4 rounded-xl bg-red-950/50 border border-red-500/40 text-red-200 text-xs space-y-2.5">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                  {showAlreadyRegisteredCta && activeTab === "register" && (
                    <button
                      type="button"
                      onClick={() => switchTab("login", formData.email)}
                      className="ml-7 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-200 font-semibold transition-colors"
                    >
                      <span>Access Your Existing Pass &amp; WhatsApp Group</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}

              {activeTab === "register" ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Full Name <span className="text-cyan-400">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Email Address <span className="text-cyan-400">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm placeholder:text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Mobile Number */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Mobile Number <span className="text-cyan-400">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        name="mobileNumber"
                        placeholder="Enter your mobile number"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        required
                        className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  {/* WhatsApp Number */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-semibold text-slate-300">
                        WhatsApp Number <span className="text-cyan-400">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={handleToggleSameAsMobile}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full border transition-colors ${
                          sameAsMobile
                            ? "bg-emerald-500/20 border-emerald-400/50 text-emerald-300"
                            : "bg-slate-900/70 border-slate-700 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40"
                        }`}
                      >
                        {sameAsMobile ? "✓ Same as mobile" : "Same as mobile"}
                      </button>
                    </div>
                    <div className="relative">
                      <MessageCircle className="w-4 h-4 text-emerald-400/70 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        name="whatsappNumber"
                        placeholder="Enter your WhatsApp number"
                        value={formData.whatsappNumber}
                        onChange={handleChange}
                        required
                        className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm placeholder:text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Institution / Organisation */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Institution / Organisation <span className="text-cyan-400">*</span>
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="institution"
                        placeholder="Enter your institution / organisation"
                        value={formData.institution}
                        onChange={handleChange}
                        required
                        className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm placeholder:text-slate-500"
                      />
                    </div>
                  </div>

                  {/* Department */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Department <span className="text-cyan-400">*</span>
                    </label>
                    <div className="relative">
                      <Layers className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="department"
                        placeholder="Enter your department"
                        value={formData.department}
                        onChange={handleChange}
                        required
                        className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm placeholder:text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Designation Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Designation <span className="text-cyan-400">*</span>
                    </label>
                    <div className="relative">
                      <Briefcase className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        required
                        className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm appearance-none bg-[#09152e] cursor-pointer"
                      >
                        <option value="" disabled>Select designation</option>
                        {DESIGNATIONS.map((d) => (
                          <option key={d} value={d} className="bg-[#0b1736] text-white">
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Participant Category Dropdown */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Participant Category <span className="text-cyan-400">*</span>
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm appearance-none bg-[#09152e] cursor-pointer"
                      >
                        <option value="" disabled>Select category</option>
                        {PARTICIPANT_CATEGORIES.map((c) => (
                          <option key={c} value={c} className="bg-[#0b1736] text-white">
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* City & State */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    City &amp; State <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative">
                    <Compass className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="cityState"
                      placeholder="Enter city and state"
                      value={formData.cityState}
                      onChange={handleChange}
                      required
                      className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Areas of Interest (optional) */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Areas of Interest <span className="text-slate-500 font-normal">(optional)</span>
                  </label>
                  <div className="relative">
                    <Crosshair className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                    <textarea
                      name="areasOfInterest"
                      rows={2}
                      placeholder="e.g., quantum algorithms, quantum hardware, QML, QEC, etc."
                      value={formData.areasOfInterest}
                      onChange={handleChange}
                      className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm placeholder:text-slate-500 resize-none"
                    />
                  </div>
                </div>

                {/* Step 2: UPI Payment QR & UTR Verification */}
                <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-slate-900/85 via-[#0b1936]/90 to-purple-950/40 border border-cyan-500/30 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-cyan-950/70 border border-cyan-400/40 text-cyan-300">
                        <QrCode className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300 block">
                          Payment &amp; Verification
                        </span>
                        <h4 className="text-sm font-bold text-white">
                          Scan UPI QR &amp; Enter UTR Number
                        </h4>
                      </div>
                    </div>

                    {selectedFee !== null && (
                      <div className="px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-400/40 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1">
                        <IndianRupee className="w-3.5 h-3.5" />
                        <span>{selectedFee}</span>
                      </div>
                    )}
                  </div>

                  {selectedFee === null ? (
                    <div className="p-4 rounded-xl bg-slate-950/70 border border-dashed border-slate-700 text-center text-xs text-slate-400">
                      Select your <strong className="text-cyan-300">Participant Category</strong> above to generate the UPI payment QR code for your fee amount.
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-center gap-4 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                      {/* Dynamic UPI QR Code */}
                      <div className="p-2.5 rounded-2xl bg-white shadow-md flex-shrink-0 flex flex-col items-center">
                        <QRCodeSVG
                          value={upiUri}
                          size={124}
                          level="M"
                          bgColor="#ffffff"
                          fgColor="#071426"
                        />
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-700 mt-1">
                          ₹{selectedFee} • UPI QR
                        </span>
                      </div>

                      {/* Payee Account Details & Mobile UPI Button */}
                      <div className="flex-1 w-full space-y-2.5 text-center sm:text-left">
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                          <span className="text-xs font-bold text-white">{payeeName}</span>
                          {isDemoUpi && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-950/60 border border-amber-400/40 text-amber-300">
                              Demo Placeholder QR
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-900/90 border border-slate-700/80">
                          <span className="flex-1 text-left text-[11px] font-mono text-cyan-300 truncate">
                            {upiId}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyUpi}
                            className="px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-white inline-flex items-center gap-1 flex-shrink-0"
                          >
                            {copiedUpi ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span className="text-emerald-300">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3 text-cyan-400" />
                                <span>Copy ID</span>
                              </>
                            )}
                          </button>
                        </div>

                        <a
                          href={upiUri}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                        >
                          <span>Pay ₹{selectedFee} via UPI App</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}

                  {/* UTR / Transaction ID Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      12-Digit UTR / UPI Transaction Reference ID <span className="text-cyan-400">*</span>
                    </label>
                    <div className="relative">
                      <ShieldCheck className="w-4 h-4 text-cyan-400/80 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="utrNumber"
                        placeholder="Enter 12-digit UTR after completing payment (e.g. 435112345678)"
                        value={formData.utrNumber}
                        onChange={handleChange}
                        required
                        className="glass-input w-full pl-10 pr-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-mono placeholder:text-slate-500 placeholder:font-sans"
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1.5 leading-relaxed">
                      Your UTR will be verified manually by the organising team. Once approved, log in via{" "}
                      <button
                        type="button"
                        onClick={() => switchTab("login", formData.email, true)}
                        className="font-bold text-cyan-300 hover:text-cyan-200 underline underline-offset-2 cursor-pointer transition-colors"
                      >
                        Already Registered
                      </button>{" "}
                      to unlock your Delegate Pass and WhatsApp group.
                    </p>
                  </div>

                  {/* Payment Screenshot Upload */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Payment Screenshot <span className="text-cyan-400">*</span>
                    </label>

                    {!paymentScreenshot ? (
                      <label className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-cyan-500/40 bg-slate-950/70 hover:bg-slate-900/80 hover:border-cyan-400/70 cursor-pointer transition-all text-center">
                        <div className="p-2 rounded-lg bg-cyan-950/60 text-cyan-300 border border-cyan-400/30">
                          <Upload className="w-4 h-4" />
                        </div>
                        <div className="text-xs text-slate-300">
                          <span className="font-semibold text-cyan-300">Click to upload</span> UPI payment screenshot
                        </div>
                        <span className="text-[10px] font-mono text-slate-500">
                          PNG, JPG or WEBP (GPay / PhonePe / Paytm receipt)
                        </span>
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          onChange={handleScreenshotChange}
                          className="hidden"
                        />
                      </label>
                    ) : (
                      <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-950/80 border border-emerald-500/40">
                        <div className="flex items-center gap-3 min-w-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={paymentScreenshot}
                            alt="Uploaded payment screenshot preview"
                            className="w-12 h-12 rounded-lg object-cover border border-slate-700 flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-emerald-300 flex items-center gap-1">
                              <ImageIcon className="w-3.5 h-3.5 flex-shrink-0" />
                              <span>Screenshot attached</span>
                            </p>
                            <p className="text-[11px] text-slate-400 truncate font-mono">
                              {screenshotName}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setPaymentScreenshot("");
                            setScreenshotName("");
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-900/50 text-slate-400 hover:text-red-300 transition-colors flex-shrink-0"
                          title="Remove screenshot"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full quantum-btn-gradient text-white text-sm sm:text-base font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(124,58,237,0.5)] hover:shadow-[0_0_35px_rgba(56,189,248,0.7)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Processing Registration...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Registration</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
              ) : (
              <form onSubmit={handleLookupSubmit} className="space-y-5">
                <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  Already submitted your registration &amp; UTR? Enter your <strong className="text-white">Email Address</strong> and either your <strong className="text-cyan-300">Mobile / WhatsApp Number</strong> or <strong className="text-cyan-300">Delegate ID (NSQC-2026-XXXX)</strong> to check verification status, download your 1-page pass, and join the WhatsApp group once approved.
                </div>

                {/* Registered Email */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Registered Email Address <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="Enter the email used during registration"
                      value={loginData.email}
                      onChange={(e) => {
                        setLoginData((prev) => ({ ...prev, email: e.target.value }));
                        if (errorMsg) setErrorMsg(null);
                      }}
                      required
                      className="glass-input w-full pl-10 pr-3.5 py-3 rounded-xl text-xs sm:text-sm placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Mobile Number or Registration ID */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Mobile Number or Registration ID <span className="text-cyan-400">*</span>
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="e.g. +91 9876543210 or NSQC-2026-1234"
                      value={loginData.credential}
                      onChange={(e) => {
                        setLoginData((prev) => ({ ...prev, credential: e.target.value }));
                        if (errorMsg) setErrorMsg(null);
                      }}
                      required
                      className="glass-input w-full pl-10 pr-3.5 py-3 rounded-xl text-xs sm:text-sm placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full quantum-btn-gradient text-white text-sm sm:text-base font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(124,58,237,0.5)] hover:shadow-[0_0_35px_rgba(56,189,248,0.7)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Verifying Delegate...</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>Access Delegate Pass &amp; WhatsApp Group</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {registeredItem && (
        <RegistrationSuccessModal
          registration={registeredItem}
          whatsappGroupUrl={whatsappUrl}
          onClose={() => setRegisteredItem(null)}
          onOpenAlreadyRegistered={() => {
            const emailToPrefill = registeredItem.email;
            setRegisteredItem(null);
            switchTab("login", emailToPrefill, true);
          }}
        />
      )}
    </section>
  );
}
