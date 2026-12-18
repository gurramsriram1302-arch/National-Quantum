import type { ParticipantCategory } from "./types";

export const VENUE_MAP_URL = "https://maps.app.goo.gl/sNcvahjejCses19b8";

// Official university UPI payment defaults — can be overridden via NEXT_PUBLIC_UPI_ID & NEXT_PUBLIC_UPI_PAYEE_NAME
export const DEFAULT_UPI_ID = "0195009300027226@PUNB0019500.ifsc.npci";
export const DEFAULT_UPI_PAYEE_NAME = "VFSTR-MISCELLANEOUS";

// Category-wise registration fees in INR
export const PARTICIPANT_FEES: Record<ParticipantCategory, number> = {
  Students: 100,
  "Research Scholars": 500,
  "Faculty Members": 200,
  "Industry Professionals": 1500,
  "Other Participants": 500,
};

export function getFeeForCategory(category: ParticipantCategory): number {
  return PARTICIPANT_FEES[category] ?? 500;
}

export function getUpiConfig() {
  const envUpiId = process.env.NEXT_PUBLIC_UPI_ID?.trim();
  const isCustomRealId = Boolean(envUpiId && !envUpiId.includes("demo"));
  const upiId = isCustomRealId ? envUpiId! : DEFAULT_UPI_ID;
  const envPayeeName = process.env.NEXT_PUBLIC_UPI_PAYEE_NAME?.trim();
  const payeeName =
    isCustomRealId && envPayeeName ? envPayeeName : DEFAULT_UPI_PAYEE_NAME;
  const isDemo = upiId.includes("demo");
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
