"use client";

import React, { useRef, useState } from "react";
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

const DISPLAYED_FEE_CATEGORIES = ["Students", "Faculty Members"] satisfies ParticipantCategory[];

const DESIGNATIONS = [
  "Student (UG/PG)",
  "Research Scholar / Faculty",
  "Postdoctoral Fellow",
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
  const [registrationEmailSent, setRegistrationEmailSent] = useState<boolean | undefined>(undefined);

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
      setRegistrationEmailSent(Boolean(data.emailSent));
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
      setRegistrationEmailSent(undefined);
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
    <section id="registration" className="relative py-24 overflow-hidden bg-[#f4f7ff] border-t border-[#e5ebf7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Registration Details (Reference 05 / Registration Style) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 self-start text-[10px] font-bold font-display uppercase tracking-[0.16em] text-[#2563eb]">
              <span className="w-6 h-[1px] bg-[#2563eb]" />
              <span>05 / Registration</span>
            </div>

            {/* Heading */}
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#0b1f4d] tracking-[-0.04em] leading-[1.15]">
              Be part of <br />
              <span className="text-[#2563eb]">what&apos;s next.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#687894] leading-relaxed">
              Register for the{" "}
              <strong className="text-[#0b1f4d]">
                National Symposium on Quantum Computing, Applications and Algorithms
              </strong>.
            </p>

            {/* Event Dates and Venue Badges */}
            <div className="flex flex-col gap-3 pt-1">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#e2eaf8] text-[#0b1f4d] shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-[#eef4ff] text-[#2563eb] flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold tracking-wide">
                  28–29 December 2026
                </span>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#e2eaf8] text-[#687894] shadow-xs">
                <div className="w-8 h-8 rounded-lg bg-[#f2efff] text-[#7c5cff] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm leading-snug text-[#14264d]">
                  Vignan&apos;s Foundation for Science, Technology &amp; Research, Vadlamudi, Guntur, Andhra Pradesh
                </span>
              </div>
            </div>

            {/* Registration Fee Highlight Card (UPI QR + UTR Verification) */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white border border-[#dce6f7] shadow-[0_12px_35px_rgba(33,69,130,0.06)]">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-[#f2efff] text-[#7c5cff]">
                    <Ticket className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-display uppercase tracking-wider text-[#0b1f4d] font-bold">
                    Registration Fee (UPI)
                  </span>
                </div>
                <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#fff6e8] border border-[#f5e1bf] text-[#c68b2e]">
                  Indicative
                </span>
              </div>

              <div className="space-y-1.5 text-xs mb-3">
                {DISPLAYED_FEE_CATEGORIES.map((cat) => (
                  <div
                    key={cat}
                    className="flex items-center justify-between py-1.5 border-b border-[#edf1f8] last:border-b-0"
                  >
                    <span className="text-[#52627e] font-medium">{cat}</span>
                    <span className="font-mono font-bold text-[#2563eb]">
                      ₹{PARTICIPANT_FEES[cat]}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-[#687894] leading-relaxed">
                Pay via UPI QR inside the form and submit your <strong className="text-[#0b1f4d]">12-digit UTR</strong>. Once manually verified by our team, log in under{" "}
                <button
                  type="button"
                  onClick={() => switchTab("login", formData.email, true)}
                  className="font-bold text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2 cursor-pointer transition-colors"
                >
                  Already Registered
                </button>{" "}
                to unlock your Delegate Pass &amp; WhatsApp group.
              </p>
            </div>

            {/* No Paper / Abstract Submission Notice */}
            <div className="p-4 rounded-xl bg-white border border-[#e2eaf8] text-xs text-[#687894] leading-relaxed">
              <strong className="text-[#0b1f4d] block mb-1">
                Paper &amp; Abstract Submissions:
              </strong>
              There is <strong className="text-[#0b1f4d]">no paper or abstract submission</strong> for this symposium. Registration is for participant attendance across all technical sessions and talks.
            </div>

            {/* Accommodation Not Provided Notice */}
            <div className="p-4 rounded-xl bg-[#fff8ed] border border-[#f5e1bf] text-xs text-[#7c5313] leading-relaxed flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#c68b2e] mt-0.5 flex-shrink-0" />
              <div>
                <strong className="text-[#966312] block mb-0.5">
                  Accommodation Notice:
                </strong>
                <strong>Accommodation is NOT provided</strong> by the symposium or university. Outstation participants are requested to make their own stay and travel arrangements.
              </div>
            </div>
          </div>

          {/* Right Column: Participant Registration Form */}
          <div className="lg:col-span-7" ref={formCardRef}>
            <div className="bg-white scroll-mt-24 rounded-2xl p-6 sm:p-9 border border-[#e2eaf8] shadow-[0_18px_50px_rgba(39,76,145,0.08)] relative overflow-hidden">
              {/* Form Title & Top Wave Graphic */}
              <div className="flex items-center justify-between pb-5 mb-5 border-b border-[#edf1f8]">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#eef4ff] border border-[#dce6f7] text-[#2563eb]">
                    {activeTab === "register" ? (
                      <UserPlus className="w-5 h-5" />
                    ) : (
                      <LogIn className="w-5 h-5" />
                    )}
                  </div>
                  <div>
                    <span className="text-[9px] font-display font-bold uppercase tracking-[0.14em] text-[#2563eb] block">
                      {activeTab === "register" ? "Your Details" : "Delegate Access"}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#0b1f4d] tracking-tight">
                      {activeTab === "register" ? "Participant Registration" : "Already Registered?"}
                    </h3>
                    <p className="text-xs text-[#687894]">
                      {activeTab === "register" ? (
                        <>
                          All fields marked with <span className="text-[#2563eb] font-bold">*</span> are mandatory
                        </>
                      ) : (
                        "Sign in with your email and mobile number or Delegate ID to view your pass & WhatsApp group"
                      )}
                    </p>
                  </div>
                </div>

                {/* Animated quantum wave */}
                <div
                  className="hidden sm:block flex-shrink-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
                  aria-hidden="true"
                >
                  <svg
                    width="110"
                    height="28"
                    viewBox="0 0 100 28"
                    fill="none"
                  >
                    <g className="animate-quantum-wave-slow opacity-40">
                      <path
                        d="M0 14 C10 6 15 6 25 14 C35 22 40 22 50 14 C60 6 65 6 75 14 C85 22 90 22 100 14 C110 6 115 6 125 14 C135 22 140 22 150 14"
                        stroke="url(#neon-wave-secondary)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </g>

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
                        <stop stopColor="#2563eb" />
                        <stop offset="0.5" stopColor="#7c5cff" />
                        <stop offset="1" stopColor="#26a9c9" />
                      </linearGradient>
                      <linearGradient id="neon-wave-secondary" x1="0" y1="0" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#7c5cff" />
                        <stop offset="1" stopColor="#2563eb" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>

              {/* Mode Switcher Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#f2f6ff] border border-[#dce6f7] mb-6">
                <button
                  type="button"
                  onClick={() => switchTab("register")}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                    activeTab === "register"
                      ? "bg-[#0b1f4d] text-white shadow-sm"
                      : "text-[#52627e] hover:text-[#0b1f4d]"
                  }`}
                >
                  <UserPlus className={`w-4 h-4 ${activeTab === "register" ? "text-[#a9c3ff]" : "text-[#2563eb]"}`} />
                  <span>New Registration</span>
                </button>

                <button
                  type="button"
                  onClick={() => switchTab("login")}
                  className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
                    activeTab === "login"
                      ? "bg-[#0b1f4d] text-white shadow-sm"
                      : "text-[#52627e] hover:text-[#0b1f4d]"
                  }`}
                >
                  <LogIn className={`w-4 h-4 ${activeTab === "login" ? "text-[#a9c3ff]" : "text-[#7c5cff]"}`} />
                  <span>Already Registered</span>
                </button>
              </div>

              {/* Error Message Box */}
              {errorMsg && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs space-y-2.5">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="font-medium">{errorMsg}</span>
                  </div>
                  {showAlreadyRegisteredCta && activeTab === "register" && (
                    <button
                      type="button"
                      onClick={() => switchTab("login", formData.email)}
                      className="ml-7 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#eef4ff] border border-[#dce6f7] text-[#2563eb] font-semibold transition-colors"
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
                    <label className="block text-xs font-bold text-[#536581] mb-1.5">
                      Full Name <span className="text-[#2563eb]">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-xs font-bold text-[#536581] mb-1.5">
                      Email Address <span className="text-[#2563eb]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Mobile Number */}
                  <div>
                    <label className="block text-xs font-bold text-[#536581] mb-1.5">
                      Mobile Number <span className="text-[#2563eb]">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        name="mobileNumber"
                        placeholder="Enter your mobile number"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        required
                        className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* WhatsApp Number */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-bold text-[#536581]">
                        WhatsApp Number <span className="text-[#2563eb]">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={handleToggleSameAsMobile}
                        className={`text-[10px] font-mono px-2 py-0.5 rounded-full border transition-colors ${
                          sameAsMobile
                            ? "bg-[#eaf8f3] border-[#27a78a]/40 text-[#27a78a] font-semibold"
                            : "bg-[#f4f7ff] border-[#dce6f7] text-[#687894] hover:text-[#2563eb] hover:border-[#2563eb]/40"
                        }`}
                      >
                        {sameAsMobile ? "✓ Same as mobile" : "Same as mobile"}
                      </button>
                    </div>
                    <div className="relative">
                      <MessageCircle className="w-4 h-4 text-[#27a78a] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        name="whatsappNumber"
                        placeholder="Enter your WhatsApp number"
                        value={formData.whatsappNumber}
                        onChange={handleChange}
                        required
                        className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Institution / Organisation */}
                  <div>
                    <label className="block text-xs font-bold text-[#536581] mb-1.5">
                      Institution / Organisation <span className="text-[#2563eb]">*</span>
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="institution"
                        placeholder="Enter your institution / organisation"
                        value={formData.institution}
                        onChange={handleChange}
                        required
                        className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* Department */}
                  <div>
                    <label className="block text-xs font-bold text-[#536581] mb-1.5">
                      Department <span className="text-[#2563eb]">*</span>
                    </label>
                    <div className="relative">
                      <Layers className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="department"
                        placeholder="Enter your department"
                        value={formData.department}
                        onChange={handleChange}
                        required
                        className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Designation Dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-[#536581] mb-1.5">
                      Designation <span className="text-[#2563eb]">*</span>
                    </label>
                    <div className="relative">
                      <Briefcase className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        required
                        className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm cursor-pointer"
                      >
                        <option value="" disabled>Select designation</option>
                        {DESIGNATIONS.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Participant Category Dropdown */}
                  <div>
                    <label className="block text-xs font-bold text-[#536581] mb-1.5">
                      Participant Category <span className="text-[#2563eb]">*</span>
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                        className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm cursor-pointer"
                      >
                        <option value="" disabled>Select category</option>
                        {PARTICIPANT_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* City & State */}
                <div>
                  <label className="block text-xs font-bold text-[#536581] mb-1.5">
                    City &amp; State <span className="text-[#2563eb]">*</span>
                  </label>
                  <div className="relative">
                    <Compass className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="cityState"
                      placeholder="Enter city and state"
                      value={formData.cityState}
                      onChange={handleChange}
                      required
                      className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm"
                    />
                  </div>
                </div>

                {/* Areas of Interest (optional) */}
                <div>
                  <label className="block text-xs font-bold text-[#536581] mb-1.5">
                    Areas of Interest <span className="text-[#8491a7] font-normal">(optional)</span>
                  </label>
                  <div className="relative">
                    <Crosshair className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-3.5" />
                    <textarea
                      name="areasOfInterest"
                      rows={2}
                      placeholder="e.g., quantum algorithms, quantum hardware, QML, QEC, etc."
                      value={formData.areasOfInterest}
                      onChange={handleChange}
                      className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm resize-none"
                    />
                  </div>
                </div>

                {/* Step 2: UPI Payment QR & UTR Verification */}
                <div className="rounded-xl p-4 sm:p-5 bg-[#f4f7ff] border border-[#dce6f7] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-white border border-[#dce6f7] text-[#2563eb]">
                        <QrCode className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#2563eb] font-bold block">
                          Payment &amp; Verification
                        </span>
                        <h4 className="font-display text-sm font-bold text-[#0b1f4d]">
                          Scan UPI QR &amp; Enter UTR Number
                        </h4>
                      </div>
                    </div>

                    {selectedFee !== null && (
                      <div className="px-3 py-1 rounded-full bg-[#eaf8f3] border border-[#cbead9] text-[#177e66] text-xs font-mono font-bold flex items-center gap-1">
                        <IndianRupee className="w-3.5 h-3.5" />
                        <span>{selectedFee}</span>
                      </div>
                    )}
                  </div>

                  {selectedFee === null ? (
                    <div className="p-4 rounded-xl bg-white border border-dashed border-[#cbd9f2] text-center text-xs text-[#687894]">
                      Select your <strong className="text-[#2563eb]">Participant Category</strong> above to generate the UPI payment QR code for your fee amount.
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row items-center gap-4 p-3.5 rounded-xl bg-white border border-[#dce6f7]">
                      {/* Official Payment UPI QR Code */}
                      <div className="p-2.5 rounded-xl bg-white border border-[#e5ebf7] shadow-xs flex-shrink-0 flex flex-col items-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/images/payment-qr.png"
                          alt="VFSTR-MISCELLANEOUS Official UPI Payment QR Code"
                          className="w-[124px] h-[124px] object-contain"
                        />
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#0b1f4d] mt-1">
                          ₹{selectedFee} • UPI QR
                        </span>
                      </div>

                      {/* Payee Account Details & Mobile UPI Button */}
                      <div className="flex-1 w-full space-y-2.5 text-center sm:text-left">
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                          <span className="text-xs font-bold text-[#0b1f4d]">{payeeName}</span>
                          {isDemoUpi && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#fff6e8] border border-[#f5e1bf] text-[#c68b2e]">
                              Demo Placeholder QR
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-2 p-2 rounded-lg bg-[#f7f9ff] border border-[#dce6f7]">
                          <span className="flex-1 text-left text-[11px] font-mono text-[#2563eb] font-semibold truncate">
                            {upiId}
                          </span>
                          <button
                            type="button"
                            onClick={handleCopyUpi}
                            className="px-2.5 py-1 rounded-md bg-white hover:bg-[#eef4ff] border border-[#dce6f7] text-[11px] font-semibold text-[#0b1f4d] inline-flex items-center gap-1 flex-shrink-0"
                          >
                            {copiedUpi ? (
                              <>
                                <Check className="w-3 h-3 text-[#27a78a]" />
                                <span className="text-[#27a78a]">Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3 text-[#2563eb]" />
                                <span>Copy ID</span>
                              </>
                            )}
                          </button>
                        </div>

                        <a
                          href={upiUri}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#27a78a] hover:bg-[#1e8e74] text-white text-xs font-semibold transition-colors"
                        >
                          <span>Pay ₹{selectedFee} via UPI App</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}

                  {/* UTR / Transaction ID Input */}
                  <div>
                    <label className="block text-xs font-bold text-[#536581] mb-1.5">
                      12-Digit UTR / UPI Transaction Reference ID <span className="text-[#2563eb]">*</span>
                    </label>
                    <div className="relative">
                      <ShieldCheck className="w-4 h-4 text-[#2563eb] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        name="utrNumber"
                        placeholder="Enter 12-digit UTR after completing payment (e.g. 435112345678)"
                        value={formData.utrNumber}
                        onChange={handleChange}
                        required
                        className="symposium-input w-full pl-10 pr-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-mono placeholder:font-sans"
                      />
                    </div>
                    <p className="text-[11px] text-[#687894] mt-1.5 leading-relaxed">
                      Your UTR will be verified manually by the organising team. Once approved, log in via{" "}
                      <button
                        type="button"
                        onClick={() => switchTab("login", formData.email, true)}
                        className="font-bold text-[#2563eb] hover:text-[#1d4ed8] underline underline-offset-2 cursor-pointer transition-colors"
                      >
                        Already Registered
                      </button>{" "}
                      to unlock your Delegate Pass and WhatsApp group.
                    </p>
                  </div>

                  {/* Payment Screenshot Upload */}
                  <div>
                    <label className="block text-xs font-bold text-[#536581] mb-1.5">
                      Payment Screenshot <span className="text-[#2563eb]">*</span>
                    </label>

                    {!paymentScreenshot ? (
                      <label className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border border-dashed border-[#9db7e8] bg-white hover:bg-[#f8faff] hover:border-[#2563eb] cursor-pointer transition-all text-center">
                        <div className="p-2 rounded-lg bg-[#eef4ff] text-[#2563eb] border border-[#dce6f7]">
                          <Upload className="w-4 h-4" />
                        </div>
                        <div className="text-xs text-[#52627e]">
                          <span className="font-semibold text-[#2563eb]">Click to upload</span> UPI payment screenshot
                        </div>
                        <span className="text-[10px] font-mono text-[#8491a7]">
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
                      <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white border border-[#27a78a]/50">
                        <div className="flex items-center gap-3 min-w-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={paymentScreenshot}
                            alt="Uploaded payment screenshot preview"
                            className="w-12 h-12 rounded-lg object-cover border border-[#dce6f7] flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#177e66] flex items-center gap-1">
                              <ImageIcon className="w-3.5 h-3.5 flex-shrink-0" />
                              <span>Screenshot attached</span>
                            </p>
                            <p className="text-[11px] text-[#687894] truncate font-mono">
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
                          className="p-1.5 rounded-lg bg-[#f4f7ff] hover:bg-red-50 text-[#687894] hover:text-red-600 transition-colors flex-shrink-0"
                          title="Remove screenshot"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-royal text-sm sm:text-base font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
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
                <div className="p-4 rounded-xl bg-[#f4f7ff] border border-[#dce6f7] text-xs text-[#52627e] leading-relaxed">
                  Already submitted your registration &amp; UTR? Enter your <strong className="text-[#0b1f4d]">Email Address</strong> and either your <strong className="text-[#2563eb]">Mobile / WhatsApp Number</strong> or <strong className="text-[#2563eb]">Delegate ID (NSQC-2026-XXXX)</strong> to check verification status, download your 1-page pass, and join the WhatsApp group once approved.
                </div>

                {/* Registered Email */}
                <div>
                  <label className="block text-xs font-bold text-[#536581] mb-1.5">
                    Registered Email Address <span className="text-[#2563eb]">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      placeholder="Enter the email used during registration"
                      value={loginData.email}
                      onChange={(e) => {
                        setLoginData((prev) => ({ ...prev, email: e.target.value }));
                        if (errorMsg) setErrorMsg(null);
                      }}
                      required
                      className="symposium-input w-full pl-10 pr-3.5 py-3 rounded-lg text-xs sm:text-sm"
                    />
                  </div>
                </div>

                {/* Mobile Number or Registration ID */}
                <div>
                  <label className="block text-xs font-bold text-[#536581] mb-1.5">
                    Mobile Number or Registration ID <span className="text-[#2563eb]">*</span>
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="e.g. +91 9876543210 or NSQC-2026-1234"
                      value={loginData.credential}
                      onChange={(e) => {
                        setLoginData((prev) => ({ ...prev, credential: e.target.value }));
                        if (errorMsg) setErrorMsg(null);
                      }}
                      required
                      className="symposium-input w-full pl-10 pr-3.5 py-3 rounded-lg text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-royal text-sm sm:text-base font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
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
          registrationEmailSent={registrationEmailSent}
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
