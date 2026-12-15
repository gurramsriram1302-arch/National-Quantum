"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Mic,
  Layers,
  GraduationCap,
  Star,
  Users,
  Bell,
  Sparkles,
  CheckCircle2,
  Clock,
  X,
  Send,
  UserCheck,
  Building2,
  Phone,
  Mail,
} from "lucide-react";
import MiniQuantumSphere from "./MiniQuantumSphere";
import PsiProcessorChip from "./PsiProcessorChip";

interface ConfirmedSpeaker {
  id: string;
  name: string;
  designation: string;
  affiliation: string;
  roleLabel: string;
  imageSrc: string;
  accent: "cyan" | "purple";
}

const CONFIRMED_SPEAKERS: ConfirmedSpeaker[] = [
  {
    id: "kapil-kumar-soni",
    name: "Dr. Kapil Kumar Soni",
    designation: "Assistant Professor, Dept. of IT",
    affiliation: "NIT, Raipur",
    roleLabel: "Resource Person",
    imageSrc: "/images/speakers/dr-kapil-kumar-soni.jpg",
    accent: "cyan",
  },
  {
    id: "kumar-gautam",
    name: "Dr. Kumar Gautam",
    designation: "Founder CEO, QRACE and Egreen Quanta",
    affiliation: "RMoC (AIM–NITI Aayog)",
    roleLabel: "Resource Person",
    imageSrc: "/images/speakers/dr-kumar-gautam.png",
    accent: "purple",
  },
];

interface LeadershipMember {
  name: string;
  designation: string;
  imageSrc: string;
}

interface LeadershipGroup {
  id: string;
  title: string;
  members: LeadershipMember[];
  columns: 2 | 3;
}

const LEADERSHIP_GROUPS: LeadershipGroup[] = [
  {
    id: "chief-patrons",
    title: "Chief Patrons",
    columns: 3,
    members: [
      {
        name: "Dr. Lavu Rathaiah",
        designation: "Chairman of Vignan Groups",
        imageSrc: "/images/leadership/lavu-rathaiah.png",
      },
      {
        name: "Sri. Lavu Srikrishna Devarayulu",
        designation: "Vice-Chairman, VFSTR",
        imageSrc: "/images/leadership/lavu-srikrishna-devarayulu.png",
      },
      {
        name: "Dr. Meghana",
        designation: "CEO, VFSTR",
        imageSrc: "/images/leadership/meghana.png",
      },
    ],
  },
  {
    id: "patrons",
    title: "Patrons",
    columns: 3,
    members: [
      {
        name: "Prof. P. Subba Rao",
        designation: "Chancellor, VFSTR",
        imageSrc: "/images/leadership/subba-rao.png",
      },
      {
        name: "Prof. K.V. Krishna Kishore",
        designation: "Vice Chancellor, VFSTR",
        imageSrc: "/images/leadership/krishna-kishore.png",
      },
      {
        name: "Prof. P.M.V Rao",
        designation: "Registrar, VFSTR",
        imageSrc: "/images/leadership/pmv-rao.png",
      },
    ],
  },
  {
    id: "programme-chair",
    title: "Programme Chair",
    columns: 2,
    members: [
      {
        name: "Dr. S.V. Phani Kumar",
        designation: "Professor & HoD, CSE",
        imageSrc: "/images/leadership/phani-kumar.png",
      },
      {
        name: "Dr. S. Deva Kumar",
        designation: "Associate Professor & Deputy HoD, CSE",
        imageSrc: "/images/leadership/deva-kumar.png",
      },
    ],
  },
];

interface Convener {
  id: string;
  role: string;
  name: string;
  designation: string;
  phone: string;
  email: string;
  imageSrc: string;
}

const CONVENERS: Convener[] = [
  {
    id: "veeranjaneyulu",
    role: "Convener",
    name: "Dr J. Veeranjaneyulu",
    designation: "Associate Professor",
    phone: "9492246551",
    email: "jangam.vfstr@gmail.com",
    imageSrc: "/images/leadership/j-veeranjaneyulu.png",
  },
  {
    id: "rajesh",
    role: "Co-Convener",
    name: "Dr T.R.RAJESH",
    designation: "Associate Professor",
    phone: "9676560542",
    email: "trr_cse@vignan.ac.in",
    imageSrc: "/images/leadership/tr-rajesh.png",
  },
  {
    id: "bhaskaru-obulapu",
    role: "Co-Convener",
    name: "Dr BHASKARU OBULAPU",
    designation: "Associate Professor",
    phone: "+91 63015 77419",
    email: "drob_it@vignan.ac.in",
    imageSrc: "/images/leadership/bhaskaru-obulapu.png",
  },
  {
    id: "md-oqail-ahmad",
    role: "Co-Convener",
    name: "Dr MD OQAIL AHMAD",
    designation: "Assistant Professor",
    phone: "1111111111",
    email: "drmoa@vignan.ac.in",
    imageSrc: "/images/leadership/md-oqail-ahmad.png",
  },
  {
    id: "prashant-upadhyay",
    role: "Co-Convener",
    name: "Dr Prashant Upadhyay",
    designation: "Associate Professor",
    phone: "9805406546",
    email: "drpu_cse@vignan.ac.in",
    imageSrc: "/images/leadership/prashant-upadhyay.png",
  },
];

interface SpeakerCategoryDetail {
  id: string;
  title: string;
  roleDescription: string;
  criteria: string;
  expectedScope: string;
  icon: React.ComponentType<{ className?: string }>;
  borderGlow: string;
  iconColor: string;
}

const SPEAKER_CATEGORIES: SpeakerCategoryDetail[] = [
  {
    id: "keynote",
    title: "Keynote Speakers",
    roleDescription: "World-renowned pioneers presenting vision addresses on quantum supremacy and national quantum roadmap.",
    criteria: "Distinguished scientists, fellows of national scientific academies (INSA, IEEE, APS), and senior leaders.",
    expectedScope: "Foundational breakthroughs in fault-tolerant quantum computing and scalable qubit systems.",
    icon: Mic,
    borderGlow: "border-cyan-500/30 hover:border-cyan-400",
    iconColor: "text-cyan-400",
  },
  {
    id: "plenary",
    title: "Plenary Speakers",
    roleDescription: "Distinguished senior researchers detailing comprehensive breakthroughs across core quantum themes.",
    criteria: "Professors from premier national/international institutions (IITs, IISc, TIFR, IBM Quantum, etc.).",
    expectedScope: "Deep-dives into quantum error correction, algorithmic lower bounds, and quantum machine learning.",
    icon: Layers,
    borderGlow: "border-purple-500/30 hover:border-purple-400",
    iconColor: "text-purple-400",
  },
  {
    id: "invited",
    title: "Invited Speakers",
    roleDescription: "Leading academics and technical specialists delivering specialized masterclasses and tutorial sessions.",
    criteria: "Active research group leaders and quantum software stack architects.",
    expectedScope: "Hands-on implementation of quantum simulators, circuit optimization, and quantum transpilation.",
    icon: GraduationCap,
    borderGlow: "border-blue-500/30 hover:border-blue-400",
    iconColor: "text-blue-400",
  },
  {
    id: "chief-guest",
    title: "Chief Guest",
    roleDescription: "Eminent dignitary from government and national scientific bodies presiding over the inaugural ceremony.",
    criteria: "Leadership from DST, National Quantum Mission, or MeitY scientific advisory council.",
    expectedScope: "Inaugural address and national policy directions for India's quantum ecosystem.",
    icon: Star,
    borderGlow: "border-amber-500/30 hover:border-amber-400",
    iconColor: "text-amber-400",
  },
  {
    id: "panelists",
    title: "Panelists",
    roleDescription: "Cross-disciplinary leaders debating the commercialization timeline and quantum-ready workforce.",
    criteria: "Industry executives, deep-tech venture partners, and leading quantum startup founders.",
    expectedScope: "Industry-academia roadmaps, quantum workforce development, and commercial use-cases.",
    icon: Users,
    borderGlow: "border-cyan-500/30 hover:border-cyan-400",
    iconColor: "text-cyan-400",
  },
];

export default function SpeakersSection() {
  const [selectedCategory, setSelectedCategory] = useState<SpeakerCategoryDetail | null>(null);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notified, setNotified] = useState(false);
  const [nomineeName, setNomineeName] = useState("");
  const [nomineeOrg, setNomineeOrg] = useState("");
  const [nominationSent, setNominationSent] = useState(false);

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyEmail || !notifyEmail.includes("@")) return;
    setNotified(true);
    setTimeout(() => {
      setNotifyEmail("");
    }, 4000);
  };

  const handleNominationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomineeName.trim()) return;
    setNominationSent(true);
    setTimeout(() => {
      setNominationSent(false);
      setSelectedCategory(null);
      setNomineeName("");
      setNomineeOrg("");
    }, 2500);
  };

  return (
    <section id="speakers" className="relative py-24 overflow-hidden border-t border-slate-800/40">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/5 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/6 w-[450px] h-[450px] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title Area with Top-Left Sphere & Top-Right |Ψ⟩ Chip from Slide 3 */}
        <div className="relative flex items-center justify-between mb-16">
          {/* Top-Left: Rotating Quantum Sphere */}
          <div className="hidden lg:block absolute -left-6 -top-10 opacity-85 hover:opacity-100 transition-opacity">
            <MiniQuantumSphere size={140} />
          </div>

          {/* Central Section Header */}
          <div className="flex flex-col items-center text-center mx-auto max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-widest mb-4 shadow-[0_0_15px_rgba(56,189,248,0.2)]">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>Speakers &amp; Guests</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Speakers &amp;{" "}
              <span className="font-serif italic bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Guests
              </span>
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
              Eminent experts and thought leaders from academia, research and industry will share insights into the advances and future of quantum computing.
            </p>
          </div>

          {/* Top-Right: Isometric Glowing |Ψ⟩ Chip */}
          <div className="hidden lg:block absolute -right-6 -top-12 opacity-85 hover:opacity-100 transition-opacity">
            <PsiProcessorChip size={150} />
          </div>
        </div>

        {/* Confirmed Resource Persons & Speakers Showcase */}
        <div className="mb-14">
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-7">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-400/35 text-emerald-300 text-xs font-mono uppercase tracking-wider shadow-[0_0_15px_rgba(16,185,129,0.2)]">
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
              <span>Confirmed Resource Persons</span>
            </span>
            <span className="text-xs font-mono text-slate-400">
              • More speakers yet to be announced
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {CONFIRMED_SPEAKERS.map((speaker) => {
              const isCyan = speaker.accent === "cyan";
              return (
                <div
                  key={speaker.id}
                  className={`glass-panel rounded-3xl p-6 flex flex-col items-center text-center border transition-all duration-300 group hover:-translate-y-2 relative overflow-hidden ${
                    isCyan
                      ? "border-cyan-500/35 hover:border-cyan-400 hover:shadow-[0_14px_35px_-5px_rgba(56,189,248,0.35)]"
                      : "border-purple-500/35 hover:border-purple-400 hover:shadow-[0_14px_35px_-5px_rgba(139,92,246,0.35)]"
                  }`}
                >
                  {/* Top animated accent beam on hover */}
                  <div
                    className={`absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent ${
                      isCyan ? "via-cyan-400" : "via-purple-400"
                    } to-transparent opacity-40 group-hover:opacity-100 transition-opacity`}
                  />

                  {/* Role Badge */}
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider mb-5 border ${
                      isCyan
                        ? "bg-cyan-950/60 border-cyan-400/40 text-cyan-300"
                        : "bg-purple-950/60 border-purple-400/40 text-purple-300"
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{speaker.roleLabel}</span>
                  </span>

                  {/* Circular Portrait with Orbiting Quantum Ring */}
                  <div className="relative w-32 h-32 mb-5 flex items-center justify-center">
                    <div
                      className={`absolute -inset-2 rounded-full border border-dashed transition-all duration-500 ${
                        isCyan
                          ? "border-cyan-400/40 group-hover:border-cyan-300"
                          : "border-purple-400/40 group-hover:border-purple-300"
                      } group-hover:animate-[spin_10s_linear_infinite]`}
                    />
                    <div
                      className={`relative w-32 h-32 rounded-full overflow-hidden border-2 bg-slate-900 shadow-lg ${
                        isCyan
                          ? "border-cyan-400/70 shadow-[0_0_25px_rgba(56,189,248,0.25)]"
                          : "border-purple-400/70 shadow-[0_0_25px_rgba(139,92,246,0.25)]"
                      }`}
                    >
                      <Image
                        src={speaker.imageSrc}
                        alt={speaker.name}
                        width={256}
                        height={256}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Speaker Name & Affiliation */}
                  <h3 className="text-lg font-extrabold text-white tracking-tight group-hover:text-cyan-200 transition-colors">
                    {speaker.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-snug">
                    {speaker.designation}
                  </p>
                  <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-900/70 border border-slate-700/70 text-xs font-semibold text-slate-200">
                    <Building2
                      className={`w-3.5 h-3.5 flex-shrink-0 ${
                        isCyan ? "text-cyan-400" : "text-purple-400"
                      }`}
                    />
                    <span>{speaker.affiliation}</span>
                  </div>
                </div>
              );
            })}

            {/* Card 3: More Speakers Yet To Be Announced */}
            <div className="glass-panel rounded-3xl p-6 flex flex-col items-center justify-center text-center border border-dashed border-slate-700/80 hover:border-cyan-500/45 transition-all duration-300 relative overflow-hidden">
              <div className="w-20 h-20 rounded-full bg-slate-900/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 shadow-[0_0_20px_rgba(56,189,248,0.15)]">
                <Users className="w-9 h-9" />
              </div>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/50 border border-cyan-400/30 text-cyan-300 text-[10px] font-mono uppercase tracking-wider mb-3">
                <Clock className="w-3 h-3" />
                <span>Upcoming Lineup</span>
              </span>

              <h3 className="text-base font-bold text-white mb-2">
                More Speakers &amp; Guests
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-[230px]">
                Additional keynote, plenary, and invited resource persons are{" "}
                <strong className="text-cyan-300 font-medium">yet to be announced</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* Symposium leadership */}
        <div className="space-y-7 mb-14">
          {LEADERSHIP_GROUPS.map((group) => (
            <section
              key={group.id}
              aria-labelledby={`${group.id}-heading`}
              className="glass-panel rounded-3xl p-5 sm:p-8 border border-cyan-500/15"
            >
              <div className="flex flex-col items-center mb-6">
                <h3
                  id={`${group.id}-heading`}
                  className="text-xl sm:text-2xl font-bold text-cyan-200 text-center"
                >
                  {group.title}
                </h3>
                <span className="mt-2.5 h-1 w-12 rounded-full bg-cyan-400/80" />
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  group.columns === 3
                    ? "lg:grid-cols-3"
                    : "lg:grid-cols-2 max-w-4xl mx-auto"
                } gap-4 sm:gap-5`}
              >
                {group.members.map((member) => (
                  <article
                    key={member.name}
                    className="glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center border border-slate-700/70 bg-slate-900/35 group"
                  >
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-cyan-300/50 shadow-[0_0_20px_rgba(56,189,248,0.12)] bg-slate-900">
                      <Image
                        src={member.imageSrc}
                        alt={member.name}
                        width={256}
                        height={256}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h4 className="mt-4 text-base sm:text-lg font-bold text-white tracking-tight">
                      {member.name}
                    </h4>
                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                      {member.designation}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section
          aria-labelledby="conveners-heading"
          className="glass-panel rounded-3xl p-5 sm:p-8 mb-14 border border-cyan-500/15"
        >
          <div className="flex flex-col items-center mb-6">
            <h3
              id="conveners-heading"
              className="text-xl sm:text-2xl font-bold text-cyan-200 text-center"
            >
              Convener &amp; Co-Conveners
            </h3>
            <span className="mt-2.5 h-1 w-12 rounded-full bg-cyan-400/80" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {CONVENERS.map((convener) => (
              <article
                key={convener.id}
                className="glass-panel-hover rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center border border-slate-700/70 bg-slate-900/35 group"
              >
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-cyan-300/50 shadow-[0_0_20px_rgba(56,189,248,0.12)] bg-slate-900">
                  <Image
                    src={convener.imageSrc}
                    alt={convener.name}
                    width={256}
                    height={256}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-sm font-bold text-cyan-300">
                  {convener.role}
                </p>
                <h4 className="mt-1 text-base sm:text-lg font-bold text-white tracking-tight">
                  {convener.name}
                </h4>
                <p className="mt-1.5 text-sm text-slate-300">
                  {convener.designation}
                </p>
                <div className="mt-4 flex flex-col items-center gap-2 text-sm text-slate-300">
                  <a
                    href={`tel:${convener.phone.replace(/[^\d+]/g, "")}`}
                    className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                    <span>Phone: {convener.phone}</span>
                  </a>
                  <a
                    href={`mailto:${convener.email}`}
                    className="inline-flex items-center gap-2 hover:text-cyan-300 transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 flex-shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>Email: {convener.email}</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5 Category Cards (Slide 3 layout) with Dynamic Micro-Interactions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {SPEAKER_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                onClick={() => setSelectedCategory(cat)}
                className={`glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col items-center text-center justify-between border ${cat.borderGlow} transition-all duration-300 group cursor-pointer hover:-translate-y-2 hover:shadow-[0_12px_35px_-5px_rgba(56,189,248,0.3)] relative overflow-hidden`}
              >
                {/* Subtle card glow on hover */}
                <div className="absolute -top-10 -right-10 w-28 h-28 bg-cyan-400/10 rounded-full blur-xl group-hover:bg-cyan-400/20 transition-all pointer-events-none" />

                <div className="flex flex-col items-center w-full">
                  {/* Dynamic Icon with Ripple/Pulse */}
                  <div className="relative w-16 h-16 rounded-2xl bg-slate-900/80 border border-slate-700/60 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all shadow-inner">
                    <Icon className={`w-8 h-8 ${cat.iconColor} transition-transform group-hover:rotate-6`} />

                    {/* Orbiting ring spark on hover */}
                    <div className="absolute inset-0 rounded-2xl border border-cyan-400/0 group-hover:border-cyan-400/40 group-hover:animate-ping pointer-events-none" />
                  </div>

                  {/* Category Title */}
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {cat.title}
                  </h3>

                  {/* Role Description */}
                  <p className="text-xs text-slate-400 leading-relaxed mb-6">
                    {cat.roleDescription}
                  </p>
                </div>

                {/* To Be Announced Pill Button (matching Slide 3 exactly) */}
                <div className="w-full pt-2">
                  <div className="w-full py-2.5 px-3 rounded-full bg-gradient-to-r from-cyan-950/60 to-purple-950/60 border border-cyan-400/40 text-cyan-300 text-xs font-mono font-medium tracking-wide flex items-center justify-center gap-1.5 shadow-[0_0_12px_rgba(56,189,248,0.15)] group-hover:border-cyan-300 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all">
                    <Clock className="w-3.5 h-3.5 text-cyan-400" />
                    <span>To Be Announced</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notification Subscription Card */}
        <div className="mt-12 max-w-2xl mx-auto glass-panel rounded-2xl p-6 border border-purple-500/25 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-950/70 border border-purple-400/40 flex items-center justify-center text-purple-300 flex-shrink-0">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                Get Notified When Speakers Are Announced
              </h4>
              <p className="text-xs text-slate-400">
                Official guest confirmations will be announced shortly.
              </p>
            </div>
          </div>

          {notified ? (
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono py-2 px-3 rounded-full bg-cyan-950/60 border border-cyan-500/40">
              <CheckCircle2 className="w-4 h-4" />
              <span>Notification preference saved!</span>
            </div>
          ) : (
            <form onSubmit={handleNotifySubmit} className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="email"
                placeholder="Enter email address"
                value={notifyEmail}
                onChange={(e) => setNotifyEmail(e.target.value)}
                required
                className="glass-input text-xs px-3.5 py-2 rounded-full w-full sm:w-48 placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="quantum-btn-gradient text-white text-xs font-semibold px-4 py-2 rounded-full whitespace-nowrap"
              >
                Notify Me
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Speaker Category Details & Nomination Modal */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
          <div
            className="glass-panel max-w-lg w-full rounded-3xl p-6 sm:p-8 border border-cyan-400/50 shadow-2xl relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCategory(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3.5 mb-5">
              <div className="p-3 rounded-2xl bg-slate-900 border border-slate-700 text-cyan-400">
                <selectedCategory.icon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                  Speaker Track Category
                </span>
                <h3 className="text-xl font-bold text-white">
                  {selectedCategory.title}
                </h3>
              </div>
            </div>

            <div className="space-y-3.5 text-xs text-slate-300 mb-6">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <strong className="text-white block mb-1">Role Description:</strong>
                <p className="text-slate-300 leading-relaxed">{selectedCategory.roleDescription}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <strong className="text-cyan-300 block mb-1">Target Research Scope:</strong>
                <p className="text-slate-300 leading-relaxed">{selectedCategory.expectedScope}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <strong className="text-purple-300 block mb-1">Profile Criteria:</strong>
                <p className="text-slate-300 leading-relaxed">{selectedCategory.criteria}</p>
              </div>
            </div>

            {/* Nomination / Speaker Recommendation Form */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-950/30 to-purple-950/30 border border-cyan-500/25">
              <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-cyan-400" />
                <span>Suggest a Speaker for this Category</span>
              </h4>

              {nominationSent ? (
                <div className="text-emerald-300 text-xs flex items-center gap-2 py-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Recommendation forwarded to Organising Committee!</span>
                </div>
              ) : (
                <form onSubmit={handleNominationSubmit} className="space-y-2.5">
                  <input
                    type="text"
                    placeholder="Speaker full name"
                    value={nomineeName}
                    onChange={(e) => setNomineeName(e.target.value)}
                    required
                    className="glass-input w-full px-3 py-2 rounded-xl text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Institution / Affiliation"
                    value={nomineeOrg}
                    onChange={(e) => setNomineeOrg(e.target.value)}
                    className="glass-input w-full px-3 py-2 rounded-xl text-xs"
                  />
                  <button
                    type="submit"
                    className="quantum-btn-gradient text-white text-xs font-bold py-2 px-4 rounded-xl flex items-center gap-1.5 w-full justify-center"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit Recommendation</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
