"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { ParticipantCategory, Registration } from "@/lib/types";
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
  });
  const [sameAsMobile, setSameAsMobile] = useState(false);

  const [activeTab, setActiveTab] = useState<"register" | "login">("register");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showAlreadyRegisteredCta, setShowAlreadyRegisteredCta] = useState(false);
  const [registeredItem, setRegisteredItem] = useState<Registration | null>(null);
  const [whatsappUrl, setWhatsappUrl] = useState<string | undefined>(undefined);

  const [loginData, setLoginData] = useState({
    email: "",
    credential: "",
  });

  const switchTab = (tab: "register" | "login", prefillEmail?: string) => {
    setActiveTab(tab);
    setErrorMsg(null);
    setShowAlreadyRegisteredCta(false);
    if (tab === "login" && prefillEmail) {
      setLoginData((prev) => ({ ...prev, email: prefillEmail }));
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

    setLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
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
      });
      setSameAsMobile(false);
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

            {/* Registration Fee Highlight Card (Slide 4 Left) */}
            <div className="rounded-2xl p-6 bg-gradient-to-r from-purple-950/50 via-slate-900/60 to-cyan-950/50 border border-purple-500/30 shadow-[0_0_25px_rgba(139,92,246,0.2)]">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg bg-purple-900/60 text-purple-300">
                  <Ticket className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono uppercase tracking-wider text-purple-300 font-semibold">
                  Registration Fee
                </span>
              </div>
              <h3 className="text-2xl font-black text-white">
                To Be Announced
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Registration is currently expected to be <strong className="text-cyan-300">FREE</strong> of charge for verified delegates, subject to university confirmation. No payment is required at this stage.
              </p>
            </div>

            {/* Paper & Abstract Submission Notice */}
            <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200 block mb-1">
                Paper &amp; Abstract Submissions:
              </strong>
              Paper and abstract submission arrangements are pending confirmation. Submission portal guidelines and deadlines will be announced shortly.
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
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-9 border border-cyan-500/30 shadow-[0_0_40px_rgba(56,189,248,0.15)] relative overflow-hidden">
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
                  Already submitted your registration? Enter the <strong className="text-white">Email Address</strong> and either your <strong className="text-cyan-300">Mobile Number</strong> or <strong className="text-cyan-300">Delegate ID (NSQC-2026-XXXX)</strong> to download your 1-page pass and access the WhatsApp group QR code.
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
        />
      )}
    </section>
  );
}
