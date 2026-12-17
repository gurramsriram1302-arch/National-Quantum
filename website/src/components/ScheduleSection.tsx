"use client";

import React, { useState } from "react";
import {
  Calendar,
  Clock,
  Coffee,
  Utensils,
  Presentation,
  Award,
  AlertCircle,
  Download,
  Filter,
  Search,
  MapPin,
  User,
  X,
  Sparkles,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { ScheduleItem } from "@/lib/types";
import HeroQuantumWave from "./HeroQuantumWave";

const DAY_1_SCHEDULE: ScheduleItem[] = [
  {
    id: "d1-1",
    day: 1,
    date: "28 December 2026",
    time: "09:00 – 10:00",
    title: "Inaugural Session",
    type: "inaugural",
    speaker: "Dignitaries, Vice-Chancellor & Guest of Honour",
    venue: "Main Auditorium, Vignan's Campus",
    notes: "Lighting of the lamp, presidential address, symposium roadmap presentation, and release of symposium proceedings souvenir."
  },
  {
    id: "d1-2",
    day: 1,
    date: "28 December 2026",
    time: "10:00 – 11:00",
    title: "Keynote 1",
    type: "keynote",
    speaker: "To Be Announced (Quantum Computing Frontiers)",
    venue: "Main Auditorium",
    notes: "Foundations of Quantum Speedup, Algorithmic Complexity, and Realizable Quantum Hardware Roadmaps."
  },
  {
    id: "d1-3",
    day: 1,
    date: "28 December 2026",
    time: "11:00 – 11:20",
    title: "Tea Break",
    type: "break",
    isBreak: true,
    highlightColor: "cyan",
    venue: "Symposium Foyer",
    notes: "Morning networking high tea, poster viewing, and delegate interactions."
  },
  {
    id: "d1-4",
    day: 1,
    date: "28 December 2026",
    time: "11:20 – 12:50",
    title: "Plenary 1",
    type: "plenary",
    speaker: "To Be Announced",
    venue: "Main Auditorium",
    notes: "Fault-Tolerant Architectures, Quantum Error Correction Codes, and Physical Qubit Scaling."
  },
  {
    id: "d1-5",
    day: 1,
    date: "28 December 2026",
    time: "12:50 – 13:45",
    title: "Lunch Break",
    type: "break",
    isBreak: true,
    highlightColor: "purple",
    venue: "Banquet Hall",
    notes: "Complimentary scientific networking luncheon for delegates and faculty."
  },
  {
    id: "d1-6",
    day: 1,
    date: "28 December 2026",
    time: "13:45 – 15:15",
    title: "Technical Session TS-1",
    type: "paper-session",
    venue: "Parallel Halls A & B",
    notes: "Expert technical sessions: Quantum Algorithms & Hardware Platforms."
  },
  {
    id: "d1-7",
    day: 1,
    date: "28 December 2026",
    time: "15:15 – 15:35",
    title: "Tea Break",
    type: "break",
    isBreak: true,
    highlightColor: "cyan",
    venue: "Symposium Foyer",
    notes: "Afternoon high tea and scientific poster interactions."
  },
  {
    id: "d1-8",
    day: 1,
    date: "28 December 2026",
    time: "15:35 – 16:35",
    title: "Invited Talk Session I",
    type: "invited-talk",
    speaker: "To Be Announced",
    venue: "Hall A",
    notes: "Practical implementation of quantum simulators, circuit synthesis, and compilers."
  },
];

const DAY_2_SCHEDULE: ScheduleItem[] = [
  {
    id: "d2-1",
    day: 2,
    date: "29 December 2026",
    time: "09:00 – 10:00",
    title: "Keynote 2",
    type: "keynote",
    speaker: "To Be Announced",
    venue: "Main Auditorium",
    notes: "Quantum Machine Learning: Variational Quantum Circuits, Synergies, and Algorithmic Bounds."
  },
  {
    id: "d2-2",
    day: 2,
    date: "29 December 2026",
    time: "10:00 – 10:45",
    title: "Plenary 3",
    type: "plenary",
    speaker: "To Be Announced",
    venue: "Main Auditorium",
    notes: "Quantum Communications, Quantum Key Distribution (QKD), and Post-Quantum Cryptography Transitions."
  },
  {
    id: "d2-3",
    day: 2,
    date: "29 December 2026",
    time: "10:45 – 11:05",
    title: "Tea Break",
    type: "break",
    isBreak: true,
    highlightColor: "cyan",
    venue: "Symposium Foyer",
    notes: "Morning tea and informal discussions."
  },
  {
    id: "d2-4",
    day: 2,
    date: "29 December 2026",
    time: "11:05 – 12:35",
    title: "Technical Session TS-2",
    type: "paper-session",
    venue: "Parallel Halls A & B",
    notes: "Technical talks & demonstrations: Quantum Applications, Chemistry Simulations & QML."
  },
  {
    id: "d2-5",
    day: 2,
    date: "29 December 2026",
    time: "12:35 – 13:20",
    title: "Plenary 4",
    type: "plenary",
    speaker: "To Be Announced",
    venue: "Main Auditorium",
    notes: "Industrial Applications: Quantum Chemistry, Optimization, and Materials Modeling."
  },
  {
    id: "d2-6",
    day: 2,
    date: "29 December 2026",
    time: "13:20 – 14:15",
    title: "Lunch Break",
    type: "break",
    isBreak: true,
    highlightColor: "purple",
    venue: "Banquet Hall",
    notes: "Delegates networking luncheon."
  },
  {
    id: "d2-7",
    day: 2,
    date: "29 December 2026",
    time: "14:15 – 15:45",
    title: "Technical Session TS-3 & Panel Discussion",
    type: "panel",
    venue: "Main Auditorium",
    notes: "Special technical talks followed by panel discussion on 'The Quantum Leap: Academia & Industry Roadmap'."
  },
  {
    id: "d2-8",
    day: 2,
    date: "29 December 2026",
    time: "15:45 – 16:15",
    title: "Valedictory Session",
    type: "valedictory",
    venue: "Main Auditorium",
    notes: "Symposium concluding remarks, feedback collection, and distribution of participation certificates."
  },
];

export default function ScheduleSection() {
  const [activeDay, setActiveDay] = useState<1 | 2>(1);
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSession, setSelectedSession] = useState<ScheduleItem | null>(null);

  const filterItems = (items: ScheduleItem[]) => {
    return items.filter((item) => {
      // Type filter
      if (filterType === "keynote" && !(item.type === "keynote" || item.type === "plenary")) return false;
      if (filterType === "papers" && item.type !== "paper-session") return false;
      if (filterType === "breaks" && !item.isBreak) return false;

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          item.title.toLowerCase().includes(q) ||
          item.time.toLowerCase().includes(q) ||
          (item.notes && item.notes.toLowerCase().includes(q)) ||
          (item.speaker && item.speaker.toLowerCase().includes(q))
        );
      }

      return true;
    });
  };

  // Download official .ICS calendar file for delegates
  const handleDownloadCalendar = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Vignan University//National Symposium on Quantum Computing 2026//EN
CALSCALE:GREGORIAN
METHOD:PUBLISH
BEGIN:VEVENT
SUMMARY:National Symposium on Quantum Computing (NSQC 2026) - Day 1
DTSTART:20261228T033000Z
DTEND:20261228T113000Z
DESCRIPTION:National Symposium on Quantum Computing, Applications and Algorithms hosted by Vignan's Foundation for Science, Technology & Research.
LOCATION:Vignan's Foundation for Science, Technology & Research, Vadlamudi, Guntur, AP, India
STATUS:CONFIRMED
END:VEVENT
BEGIN:VEVENT
SUMMARY:National Symposium on Quantum Computing (NSQC 2026) - Day 2
DTSTART:20261229T033000Z
DTEND:20261229T110000Z
DESCRIPTION:National Symposium on Quantum Computing, Applications and Algorithms - Day 2 Technical Sessions & Valedictory.
LOCATION:Vignan's Foundation for Science, Technology & Research, Vadlamudi, Guntur, AP, India
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const link = document.createElement("a");
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute("download", "NSQC_2026_Symposium_Schedule.ics");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderScheduleColumn = (items: ScheduleItem[], dayNum: 1 | 2, dateStr: string) => {
    const filtered = filterItems(items);

    return (
      <div className="bg-white rounded-2xl border border-[#e1e9f6] shadow-[0_14px_45px_rgba(33,69,130,0.06)] flex flex-col h-full overflow-hidden">
        {/* Column Header (Reference Programme Shell Header) */}
        <div className="flex items-center justify-between px-6 py-5 bg-[#f2f6ff] border-b border-[#e1e9f6]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white border border-[#dce6f7] text-[#2563eb] shadow-sm">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0b1f4d] tracking-tight">
                {dateStr}
              </h3>
              <p className="text-xs text-[#687894] font-mono">
                Academic &amp; Technical Schedule
              </p>
            </div>
          </div>

          <div className="px-3.5 py-1.5 rounded-full bg-[#0b1f4d] text-[#a9c1ff] text-xs font-display font-bold tracking-wider">
            DAY 0{dayNum}
          </div>
        </div>

        {/* Timeline List with Interactive Node Indicators */}
        <div className="relative flex flex-col gap-2.5 p-5 sm:p-6 flex-grow">
          {/* Vertical Connecting Pulse Guide Line */}
          <div className="absolute left-[38px] top-8 bottom-8 w-[1.5px] bg-[#e0e8f6] pointer-events-none" />

          {filtered.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#687894] font-mono">
              No sessions found matching your filter criteria.
            </div>
          ) : (
            filtered.map((item) => {
              const isCyanBreak = item.highlightColor === "cyan";
              const isPurpleBreak = item.highlightColor === "purple";

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedSession(item)}
                  className={`flex items-center gap-3.5 p-3 rounded-xl transition-all duration-200 border cursor-pointer select-none group/row ${
                    isCyanBreak
                      ? "bg-[#eafaff] border-[#cdeef7] text-[#14264d] hover:border-[#26a9c9]"
                      : isPurpleBreak
                      ? "bg-[#f2efff] border-[#e2dafc] text-[#14264d] hover:border-[#7c5cff]"
                      : "bg-white border-[#edf1f8] hover:bg-[#f7f9ff] hover:border-[#b8cefa] text-[#14264d]"
                  } hover:translate-x-1 hover:shadow-sm`}
                >
                  {/* Timeline Node Indicator */}
                  <div className="relative z-10 flex-shrink-0 w-8 h-8 rounded-full bg-white border border-[#dce6f7] flex items-center justify-center group-hover/row:border-[#2563eb] transition-colors">
                    {isCyanBreak ? (
                      <Coffee className="w-3.5 h-3.5 text-[#26a9c9]" />
                    ) : isPurpleBreak ? (
                      <Utensils className="w-3.5 h-3.5 text-[#7c5cff]" />
                    ) : item.type === "valedictory" ? (
                      <Award className="w-3.5 h-3.5 text-[#c68b2e]" />
                    ) : (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#2563eb] group-hover/row:scale-125 transition-transform" />
                    )}
                  </div>

                  {/* Time Badge */}
                  <div className="w-28 flex-shrink-0 font-display text-xs font-semibold text-[#2563eb]">
                    {item.time}
                  </div>

                  {/* Session Title */}
                  <div className="flex-grow flex items-center justify-between gap-2">
                    <span
                      className={`font-display text-sm font-semibold tracking-tight ${
                        isCyanBreak
                          ? "text-[#177d99]"
                          : isPurpleBreak
                          ? "text-[#5f43cc]"
                          : "text-[#0b1f4d] group-hover/row:text-[#2563eb]"
                      }`}
                    >
                      {item.title}
                    </span>

                    <ChevronRight className="w-4 h-4 text-[#8b9ab3] group-hover/row:text-[#2563eb] group-hover/row:translate-x-0.5 transition-all opacity-0 group-hover/row:opacity-100" />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  };

  return (
    <section id="schedule" className="relative py-24 overflow-hidden bg-white border-t border-[#e5ebf7]">
      {/* Undulating Wavy Quantum Ribbon across top of Schedule (Kept in place!) */}
      <div className="absolute top-0 left-0 right-0 opacity-60 pointer-events-none">
        <HeroQuantumWave height={150} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#eef4ff] border border-[#dce6f7] text-[#2563eb] text-[10px] font-bold font-display uppercase tracking-[0.16em] mb-4">
            <Calendar className="w-3.5 h-3.5 text-[#2563eb]" />
            <span>04 / Programme Schedule</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0b1f4d] tracking-[-0.04em]">
            Two days at{" "}
            <span className="text-[#2563eb]">
              a glance.
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#687894] max-w-2xl leading-relaxed">
            A two-day scientific programme featuring keynote talks, plenary sessions, technical sessions, panel discussions and interactions.
          </p>

          {/* Caution Alert Pill */}
          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#fff6e8] border border-[#f5e1bf] text-[#8f6118] text-xs font-medium">
            <AlertCircle className="w-4 h-4 text-[#c68b2e] flex-shrink-0" />
            <span>
              Indicative Programme Layout • Final detailed sessions &amp; speakers will be updated upon official committee ratification.
            </span>
          </div>

          {/* Controls Bar: Search, Filters & Add-To-Calendar Action */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 w-full max-w-3xl">
            {/* Search Input */}
            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 text-[#8491a7] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search session title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="symposium-input w-full pl-9 pr-3 py-2 rounded-full text-xs"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {[
                { id: "all", label: "All Sessions" },
                { id: "keynote", label: "Keynotes & Plenary" },
                { id: "papers", label: "Technical Sessions" },
                { id: "breaks", label: "Networking & Breaks" },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilterType(f.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    filterType === f.id
                      ? "bg-[#0b1f4d] text-white shadow-sm"
                      : "bg-[#f4f7ff] text-[#52627e] border border-[#dce6f7] hover:text-[#2563eb] hover:bg-[#eaf1ff]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* 1-Click Calendar Download Button */}
            <button
              onClick={handleDownloadCalendar}
              className="bg-[#f4f7ff] hover:bg-[#eaf1ff] text-[#2563eb] text-xs font-semibold px-4 py-1.5 rounded-full border border-[#dce6f7] flex items-center gap-1.5 transition-all"
              title="Add 2-day symposium dates to your calendar"
            >
              <Download className="w-3.5 h-3.5 text-[#2563eb]" />
              <span>Add to Calendar (.ICS)</span>
            </button>
          </div>

          {/* Mobile Day Switcher */}
          <div className="lg:hidden mt-6 flex items-center p-1 rounded-full bg-[#f2f6ff] border border-[#dce6f7]">
            <button
              onClick={() => setActiveDay(1)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                activeDay === 1
                  ? "bg-[#0b1f4d] text-white shadow-sm"
                  : "text-[#687894]"
              }`}
            >
              Day 1: 28 Dec
            </button>
            <button
              onClick={() => setActiveDay(2)}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
                activeDay === 2
                  ? "bg-[#0b1f4d] text-white shadow-sm"
                  : "text-[#687894]"
              }`}
            >
              Day 2: 29 Dec
            </button>
          </div>
        </div>

        {/* Side-by-Side Day Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Day 1 Column */}
          <div className={`${activeDay === 1 ? "block" : "hidden lg:block"}`}>
            {renderScheduleColumn(DAY_1_SCHEDULE, 1, "28 December 2026")}
          </div>

          {/* Day 2 Column */}
          <div className={`${activeDay === 2 ? "block" : "hidden lg:block"}`}>
            {renderScheduleColumn(DAY_2_SCHEDULE, 2, "29 December 2026")}
          </div>
        </div>
      </div>

      {/* Interactive Session Detail Modal */}
      {selectedSession && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0b1f4d]/45 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedSession(null)}
        >
          <div
            className="bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 border border-[#dce6f7] shadow-[0_24px_70px_rgba(11,31,77,0.22)] relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedSession(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-[#687894] hover:text-[#0b1f4d] hover:bg-[#f4f7ff] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Session Type Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full bg-[#eef4ff] border border-[#dce6f7] text-[#2563eb] font-mono text-[10px] font-bold uppercase tracking-wider">
                Day {selectedSession.day} • {selectedSession.date}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#f4f0ff] border border-[#e2dafc] text-[#7c5cff] font-mono text-[10px] uppercase font-bold tracking-wider">
                {selectedSession.type.replace("-", " ")}
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0b1f4d] mb-2">
              {selectedSession.title}
            </h3>

            <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#2563eb] mb-5">
              <Clock className="w-4 h-4" />
              <span>{selectedSession.time}</span>
            </div>

            <div className="space-y-3.5 text-xs text-[#687894] mb-6">
              {selectedSession.venue && (
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f7f9ff] border border-[#e5ebf7]">
                  <MapPin className="w-4 h-4 text-[#7c5cff] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase font-mono text-[#8491a7] block">Venue Location</span>
                    <span className="text-[#0b1f4d] font-semibold">{selectedSession.venue}</span>
                  </div>
                </div>
              )}

              {selectedSession.speaker && (
                <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#f7f9ff] border border-[#e5ebf7]">
                  <User className="w-4 h-4 text-[#2563eb] mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] uppercase font-mono text-[#8491a7] block">Session Leader / Speaker</span>
                    <span className="text-[#0b1f4d] font-semibold">{selectedSession.speaker}</span>
                  </div>
                </div>
              )}

              {selectedSession.notes && (
                <div className="p-3.5 rounded-xl bg-[#f7f9ff] border border-[#e5ebf7]">
                  <span className="text-[10px] uppercase font-mono text-[#8491a7] block mb-1">Session Synopsis</span>
                  <p className="text-[#14264d] leading-relaxed">{selectedSession.notes}</p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#e5ebf7]">
              <span className="text-[11px] text-[#687894] font-mono">
                Indicative Schedule • NSQC 2026
              </span>
              <button
                onClick={() => setSelectedSession(null)}
                className="btn-royal text-xs font-bold px-5 py-2.5 rounded-lg"
              >
                Close Session Info
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
