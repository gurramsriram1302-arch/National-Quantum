"use client";

import React, { useState, useEffect } from "react";
import { Sparkles, X } from "lucide-react";
import { Announcement } from "@/lib/types";

export default function AnnouncementBanner() {
  const [announcement, setAnnouncement] = useState<Announcement | null>({
    id: "ann-default",
    title: "Paper Presentation",
    message: "All paper presentation participants must follow the designated NSQCAA-2026 PPT format.",
    type: "info",
    isActive: true,
    createdAt: "2026-11-15T00:00:00Z",
  });
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    async function loadAnnouncements() {
      try {
        const res = await fetch("/api/admin/announcements");
        if (res.ok) {
          const data = await res.json();
          const active = data.announcements?.find((a: Announcement) => a.isActive);
          if (active) setAnnouncement(active);
        }
      } catch {
        // fallback
      }
    }
    loadAnnouncements();
  }, []);

  if (dismissed || !announcement || !announcement.isActive) return null;

  return (
    <div className="relative z-50 bg-[#f4f7ff] border-b border-[#dce6f7] py-2 px-4 text-xs text-[#526585]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mx-auto text-center">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38b99c] shadow-[0_0_0_4px_rgba(56,185,156,0.14)] inline-block flex-shrink-0" />
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#eaf1ff] text-[#2563eb] font-display text-[10px] uppercase font-bold tracking-wider">
            <Sparkles className="w-3 h-3 text-[#2563eb]" />
            {announcement.title}
          </span>
          <span className="text-[#b4bfd1] hidden sm:inline">/</span>
          <span className="text-[#14264d] font-medium">
            {announcement.message}
          </span>
          <a
            href={
              announcement.title === "Paper Presentation"
                ? "/NSQCAA-2026-Paper-Presentation-Template.pptx"
                : "#registration"
            }
            download={announcement.title === "Paper Presentation" || undefined}
            className="text-[#2563eb] hover:text-[#1d4ed8] font-semibold inline-flex items-center gap-0.5 ml-1 transition-colors"
          >
            <span>
              {announcement.title === "Paper Presentation"
                ? "Download template"
                : "Registration details"}
            </span>
            <span aria-hidden="true">
              {announcement.title === "Paper Presentation" ? "↓" : "↗"}
            </span>
          </a>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="text-[#687894] hover:text-[#0b1f4d] p-1 rounded-lg transition-colors flex-shrink-0"
          title="Dismiss notification"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
