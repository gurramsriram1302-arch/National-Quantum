import type { ParticipantCategory } from "./types";

export const DEFAULT_WHATSAPP_GROUP_URL =
  "https://chat.whatsapp.com/CNLjUDFcDBbCXiDqvGvtU4?s=qt&p=a&iam=2";

export const VENUE_MAP_URL = "https://maps.app.goo.gl/sNcvahjejCses19b8";

// Dummy UPI placeholders — replace via NEXT_PUBLIC_UPI_ID & NEXT_PUBLIC_UPI_PAYEE_NAME in .env
export const DEFAULT_UPI_ID = "nsqc2026.demo@upi";
export const DEFAULT_UPI_PAYEE_NAME = "Vignan NSQC 2026";

// Placeholder category-wise registration fees (INR) — update when confirmed by organising faculty
export const PARTICIPANT_FEES: Record<ParticipantCategory, number> = {
  Students: 300,
  "Research Scholars": 500,
  "Faculty Members": 800,
  "Industry Professionals": 1500,
  "Other Participants": 500,
};

export function getFeeForCategory(category: ParticipantCategory): number {
  return PARTICIPANT_FEES[category] ?? 500;
}

export function getUpiConfig() {
  const upiId = process.env.NEXT_PUBLIC_UPI_ID?.trim() || DEFAULT_UPI_ID;
  const payeeName = process.env.NEXT_PUBLIC_UPI_PAYEE_NAME?.trim() || DEFAULT_UPI_PAYEE_NAME;
  const isDemo = upiId === DEFAULT_UPI_ID || upiId.includes("demo");
  return { upiId, payeeName, isDemo };
}

export function buildUpiPaymentUri(amount: number, note = "NSQC 2026 Registration"): string {
  const { upiId, payeeName } = getUpiConfig();
  const params = new URLSearchParams({
    pa: upiId,
    pn: payeeName,
    am: String(amount),
    cu: "INR",
    tn: note,
  });
  return `upi://pay?${params.toString()}`;
}
