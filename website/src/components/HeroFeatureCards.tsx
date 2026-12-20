"use client";

import React from "react";
import Image from "next/image";
import { Trophy, Medal, Presentation, BadgeHelp, Code2, MessagesSquare, Lightbulb, Users, UserRound, Megaphone } from "lucide-react";

interface CompetitionCard {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  imageSrc: string;
  imageAlt: string;
  announcement?: string;
  announcementLink?: {
    href: string;
    label: string;
  };
  participation: string;
  participationIcon: React.ComponentType<{ className?: string }>;
  prizes: {
    place: string;
    amount: string;
  }[];
}

const COMPETITIONS: CompetitionCard[] = [
  {
    name: "Paper Presentation",
    icon: Presentation,
    imageSrc: "/images/competitions/paper-presentation.jpg",
    imageAlt: "Presenter speaking at a lectern with a projected slide",
    announcement: "All paper presentation participants must follow this exact format.",
    announcementLink: {
      href: "/NSQCAA-2026-Paper-Presentation-Template.pptx",
      label: "Download the NSQCAA-2026 presentation template",
    },
    participation: "Team: 2-3",
    participationIcon: Users,
    prizes: [
      { place: "1st", amount: "₹2,500" },
      { place: "2nd", amount: "₹1,500" },
      { place: "3rd", amount: "₹1,000" },
    ],
  },
  {
    name: "Poster Presentation",
    icon: Medal,
    imageSrc: "/images/competitions/poster-presentation.jpg",
    imageAlt: "Researchers discussing a scientific poster",
    announcement: "An A3-size poster is mandatory.",
    participation: "Team: 2-3",
    participationIcon: Users,
    prizes: [
      { place: "1st", amount: "₹2,500" },
      { place: "2nd", amount: "₹1,500" },
      { place: "3rd", amount: "₹1,000" },
    ],
  },
  {
    name: "Quiz",
    icon: BadgeHelp,
    imageSrc: "/images/competitions/quiz.jpg",
    imageAlt: "Students discussing a quiz question",
    participation: "Team: 2-3",
    participationIcon: Users,
    prizes: [
      { place: "1st", amount: "₹2,500" },
      { place: "2nd", amount: "₹1,500" },
      { place: "3rd", amount: "₹1,000" },
    ],
  },
  {
    name: "Coding",
    icon: Code2,
    imageSrc: "/images/competitions/coding.jpg",
    imageAlt: "Close-up of code on a computer screen",
    participation: "Individual",
    participationIcon: UserRound,
    prizes: [
      { place: "1st", amount: "₹2,500" },
      { place: "2nd", amount: "₹1,500" },
      { place: "3rd", amount: "₹1,000" },
    ],
  },
  {
    name: "Panel Discussion",
    icon: MessagesSquare,
    imageSrc: "/images/competitions/panel-discussion.jpg",
    imageAlt: "Panelists seated in discussion with an audience",
    participation: "Team: 2-3",
    participationIcon: Users,
    prizes: [
      { place: "1st", amount: "₹2,500" },
      { place: "2nd", amount: "₹1,500" },
      { place: "3rd", amount: "₹1,000" },
    ],
  },
  {
    name: "Ideal Pitch",
    icon: Lightbulb,
    imageSrc: "/images/competitions/ideal-pitch.jpg",
    imageAlt: "A presenter sharing an idea with a small team",
    participation: "Individual",
    participationIcon: UserRound,
    prizes: [
      { place: "1st", amount: "₹3,000" },
      { place: "2nd", amount: "₹2,000" },
    ],
  },
];

export default function HeroFeatureCards() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-20 relative">
      <div className="bg-white/95 rounded-2xl border border-[#e0e9f8] shadow-[0_10px_28px_rgba(40,78,140,0.08)] px-4 sm:px-5 py-4">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#edf3ff] text-[#2563eb] flex items-center justify-center">
              <Trophy className="w-4 h-4" />
            </div>
            <h3 className="font-display text-sm sm:text-base font-bold text-[#0b1f4d]">
              Competitions &amp; Prizes
            </h3>
          </div>
          <span className="hidden sm:block text-[10px] font-mono font-bold uppercase tracking-wider text-[#687894]">
            Prize pool details
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {COMPETITIONS.map((competition) => {
            const Icon = competition.icon;
            const ParticipationIcon = competition.participationIcon;

            return (
              <article
                key={competition.name}
                className="rounded-xl border border-[#e5ebf7] bg-[#f9fbff] min-h-[230px] flex flex-col overflow-hidden"
              >
                <div className="relative h-20 sm:h-24 w-full">
                  <Image
                    src={competition.imageSrc}
                    alt={competition.imageAlt}
                    width={640}
                    height={360}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col px-2.5 py-3">
                  <div className="flex flex-col items-center text-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-[#edf3ff] text-[#2563eb] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h4 className="font-display text-[11px] sm:text-xs font-bold text-[#0b1f4d] leading-tight min-h-8">
                      {competition.name}
                    </h4>
                  </div>
                  <div className="flex items-center justify-center gap-1 mb-2 text-[9px] font-semibold text-[#687894]">
                    <ParticipationIcon className="w-3 h-3 text-[#2563eb]" />
                    <span>{competition.participation}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 mt-auto">
                    {competition.prizes.map((prize) => (
                      <div
                        key={prize.place}
                        className="rounded-md bg-white border border-[#edf1f7] px-1.5 py-1.5 text-center"
                      >
                        <span className="block text-[9px] font-mono uppercase text-[#8491a7]">
                          {prize.place}
                        </span>
                        <strong className="block text-[11px] text-[#2563eb] mt-0.5">
                          {prize.amount}
                        </strong>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <section className="mt-4 rounded-xl border border-[#dce6f7] bg-[#f4f7ff] p-3 sm:p-4">
          <div className="flex items-center gap-2 mb-3">
            <Megaphone className="w-4 h-4 text-[#2563eb]" />
            <h4 className="font-display text-sm font-bold text-[#0b1f4d]">
              Announcements
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {COMPETITIONS.filter((competition) => competition.announcement).map((competition) => (
              <article
                key={competition.name}
                className="rounded-lg border border-[#e5ebf7] bg-white px-3 py-2.5"
              >
                <h5 className="text-xs font-bold text-[#14264d]">
                  {competition.name}
                </h5>
                <p className="mt-1 text-xs text-[#687894]">
                  {competition.announcement}
                </p>
                {competition.announcementLink && (
                  <a
                    href={competition.announcementLink.href}
                    download
                    className="mt-2 inline-flex text-xs font-semibold text-[#2563eb] hover:text-[#1d4ed8]"
                  >
                    {competition.announcementLink.label} <span aria-hidden="true" className="ml-1">↓</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="mt-5 rounded-xl border border-[#e5ebf7] bg-[#f9fbff] p-4 sm:p-5 text-center">
          <div className="mb-4 text-center">
            <h4 className="font-display text-base sm:text-lg font-bold text-[#0b1f4d]">
              Competition Registration
            </h4>
          </div>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSf0teOWD-eYgqXnURU1AkFfJWljG2LKiHSWu9YYjK_EYpP5yg/viewform?usp=header"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-bold"
          >
            Open Competition Registration Form
          </a>
        </section>
      </div>
    </div>
  );
}
