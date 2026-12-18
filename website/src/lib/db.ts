import fs from "fs";
import path from "path";
import {
  Registration,
  RegistrationInput,
  AdminStats,
  ParticipantCategory,
  RegistrationStatus,
  Announcement
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const REGISTRATIONS_FILE = path.join(DATA_DIR, "registrations.json");
const ANNOUNCEMENTS_FILE = path.join(DATA_DIR, "announcements.json");

const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: "ann-1",
    title: "Important Update",
    message:
      "The symposium dates have been updated to 28–29 December 2026. Online registration is now open.",
    type: "info",
    isActive: true,
    createdAt: "2026-11-15T00:00:00Z"
  }
];

function getGoogleSheetsWebhookUrl(): string | null {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!url || url.includes("YOUR_SCRIPT_ID")) return null;
  if (!/^https?:\/\//i.test(url)) return null;
  return url;
}

export function isGoogleSheetsEnabled(): boolean {
  return getGoogleSheetsWebhookUrl() !== null;
}

export function getWhatsappGroupUrl(): string {
  const configuredUrl =
    process.env.WHATSAPP_GROUP_URL?.trim() ||
    process.env.NEXT_PUBLIC_WHATSAPP_GROUP_URL?.trim() ||
    "";

  if (!configuredUrl || configuredUrl.includes("YOUR_GROUP_INVITE_CODE")) {
    return "";
  }
  return configuredUrl;
}

interface SheetsResponse<T = Record<string, unknown>> {
  success?: boolean;
  error?: string;
  alreadyRegistered?: boolean;
  duplicateUtr?: boolean;
  existingRegistrationId?: string;
  registration?: Registration;
  registrations?: Registration[];
  data?: T;
}

async function callGoogleSheets(payload: Record<string, unknown>): Promise<SheetsResponse> {
  const webhookUrl = getGoogleSheetsWebhookUrl();
  if (!webhookUrl) {
    throw new Error("GOOGLE_SHEETS_WEBHOOK_URL is not configured.");
  }

  const secret = process.env.GOOGLE_SHEETS_SECRET?.trim();
  const body = secret ? { ...payload, secret } : payload;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      // text/plain avoids CORS/preflight quirks while Apps Script parses e.postData.contents as JSON
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(body),
    redirect: "follow",
    cache: "no-store"
  });

  const text = await res.text();
  try {
    return JSON.parse(text) as SheetsResponse;
  } catch {
    throw new Error(
      `Unexpected response from Google Sheets webhook (HTTP ${res.status}): ${text.slice(0, 160)}`
    );
  }
}

// Ensure local JSON fallback folder and files exist
function ensureDataFiles(): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(REGISTRATIONS_FILE)) {
      fs.writeFileSync(REGISTRATIONS_FILE, JSON.stringify([], null, 2), "utf-8");
    }

    if (!fs.existsSync(ANNOUNCEMENTS_FILE)) {
      fs.writeFileSync(ANNOUNCEMENTS_FILE, JSON.stringify(DEFAULT_ANNOUNCEMENTS, null, 2), "utf-8");
    }
    return true;
  } catch (error) {
    console.error("Local data directory is not writable:", error);
    return false;
  }
}

function readLocalRegistrations(): Registration[] {
  if (!ensureDataFiles()) return [];
  try {
    const data = fs.readFileSync(REGISTRATIONS_FILE, "utf-8");
    return JSON.parse(data) as Registration[];
  } catch (error) {
    console.error("Error reading local registrations:", error);
    return [];
  }
}

function generateCandidateRegistrationId(existingIds: Set<string>): string {
  for (let attempts = 0; attempts < 100; attempts++) {
    const code = Math.floor(1000 + Math.random() * 9000);
    const candidate = `NSQC-2026-${code}`;
    if (!existingIds.has(candidate)) {
      return candidate;
    }
  }
  return `NSQC-2026-${Date.now().toString().slice(-4)}`;
}

/**
 * Fetches all registrations (from Google Sheets when configured, or local JSON fallback).
 */
export async function getRegistrations(): Promise<Registration[]> {
  if (isGoogleSheetsEnabled()) {
    const res = await callGoogleSheets({ action: "list" });
    if (!res.success) {
      throw new Error(res.error || "Failed to fetch registrations from Google Sheets.");
    }
    return res.registrations || [];
  }

  return readLocalRegistrations();
}

/**
 * Finds a registration by email (case-insensitive).
 */
export async function getRegistrationByEmail(email: string): Promise<Registration | undefined> {
  const registrations = await getRegistrations();
  const normalized = email.trim().toLowerCase();
  return registrations.find((r) => r.email.trim().toLowerCase() === normalized);
}

/**
 * Finds a registration by registrationId or internal id.
 */
export async function getRegistrationById(regId: string): Promise<Registration | undefined> {
  const registrations = await getRegistrations();
  const normalized = regId.trim().toUpperCase();
  return registrations.find(
    (r) => r.registrationId.trim().toUpperCase() === normalized || r.id === regId
  );
}

export interface CreateRegistrationResult {
  success: boolean;
  registration?: Registration;
  alreadyRegistered?: boolean;
  duplicateUtr?: boolean;
  existingRegistrationId?: string;
  error?: string;
}

/**
 * Creates a new registration with duplicate-email & duplicate-UTR protection.
 */
export async function createRegistration(
  input: RegistrationInput
): Promise<CreateRegistrationResult> {
  const normalizedInput: RegistrationInput = {
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    mobileNumber: input.mobileNumber.trim(),
    whatsappNumber: input.whatsappNumber.trim(),
    institution: input.institution.trim(),
    department: input.department.trim(),
    designation: input.designation?.trim() || "",
    category: input.category,
    cityState: input.cityState.trim(),
    areasOfInterest: input.areasOfInterest?.trim() || "",
    utrNumber: input.utrNumber.replace(/[\s-]/g, "").toUpperCase(),
    paymentAmount: input.paymentAmount ?? 0,
    paymentScreenshot: input.paymentScreenshot
  };

  if (isGoogleSheetsEnabled()) {
    const res = await callGoogleSheets({
      action: "create",
      registration: normalizedInput
    });

    if (res.alreadyRegistered) {
      return {
        success: false,
        alreadyRegistered: true,
        existingRegistrationId: res.existingRegistrationId,
        error:
          res.error ||
          `This email (${normalizedInput.email}) is already registered with Registration ID: ${res.existingRegistrationId || "existing"}.`
      };
    }

    if (res.duplicateUtr) {
      return {
        success: false,
        duplicateUtr: true,
        error:
          res.error ||
          `This UTR / Transaction ID (${normalizedInput.utrNumber}) has already been used for another registration.`
      };
    }

    if (!res.success || !res.registration) {
      return {
        success: false,
        error: res.error || "Failed to save registration to Google Sheets."
      };
    }

    return { success: true, registration: res.registration };
  }

  // Local JSON fallback
  if (!ensureDataFiles()) {
    return {
      success: false,
      error:
        "Storage is not writable and GOOGLE_SHEETS_WEBHOOK_URL is not configured. Please configure Google Sheets."
    };
  }

  const registrations = readLocalRegistrations();
  const existing = registrations.find(
    (r) => r.email.trim().toLowerCase() === normalizedInput.email
  );
  if (existing) {
    return {
      success: false,
      alreadyRegistered: true,
      existingRegistrationId: existing.registrationId,
      error: `This email (${normalizedInput.email}) is already registered with Registration ID: ${existing.registrationId}. Use Already Registered login to check your verification status.`
    };
  }

  const duplicateUtr = registrations.find(
    (r) =>
      r.utrNumber &&
      r.utrNumber.replace(/[\s-]/g, "").toUpperCase() === normalizedInput.utrNumber
  );
  if (duplicateUtr) {
    return {
      success: false,
      duplicateUtr: true,
      error: `This UTR / Transaction ID (${normalizedInput.utrNumber}) has already been used for another registration.`
    };
  }

  const existingIds = new Set(registrations.map((r) => r.registrationId));
  const registrationId = generateCandidateRegistrationId(existingIds);

  let paymentScreenshotUrl = "";
  if (normalizedInput.paymentScreenshot) {
    const match = normalizedInput.paymentScreenshot.match(
      /^data:(image\/(?:png|jpeg|jpg|webp));base64,(.+)$/i
    );
    if (match) {
      try {
        const mime = match[1].toLowerCase();
        const ext = mime.includes("png") ? "png" : mime.includes("webp") ? "webp" : "jpg";
        const uploadDir = path.join(process.cwd(), "public", "uploads", "payments");
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }
        const fileName = `${registrationId}.${ext}`;
        fs.writeFileSync(path.join(uploadDir, fileName), Buffer.from(match[2], "base64"));
        paymentScreenshotUrl = `/uploads/payments/${fileName}`;
      } catch (err) {
        console.error("Failed to save local payment screenshot:", err);
      }
    }
  }

  const { paymentScreenshot: _unusedScreenshot, ...restInput } = normalizedInput;
  void _unusedScreenshot;

  const newReg: Registration = {
    id: `reg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    registrationId,
    ...restInput,
    paymentScreenshotUrl,
    paymentStatus: "Pending Verification",
    status: "Pending",
    createdAt: new Date().toISOString()
  };

  registrations.unshift(newReg);
  fs.writeFileSync(REGISTRATIONS_FILE, JSON.stringify(registrations, null, 2), "utf-8");

  return { success: true, registration: newReg };
}

/**
 * Updates a registration's status.
 */
export async function updateRegistrationStatus(
  idOrRegId: string,
  status: RegistrationStatus
): Promise<boolean> {
  if (isGoogleSheetsEnabled()) {
    const res = await callGoogleSheets({
      action: "updateStatus",
      idOrRegId,
      status
    });
    return Boolean(res.success);
  }

  if (!ensureDataFiles()) return false;
  const registrations = readLocalRegistrations();
  const index = registrations.findIndex(
    (r) => r.id === idOrRegId || r.registrationId.toUpperCase() === idOrRegId.toUpperCase()
  );

  if (index === -1) return false;

  registrations[index].status = status;
  registrations[index].paymentStatus =
    status === "Confirmed"
      ? "Verified"
      : status === "Cancelled"
      ? "Rejected"
      : "Pending Verification";
  registrations[index].updatedAt = new Date().toISOString();
  fs.writeFileSync(REGISTRATIONS_FILE, JSON.stringify(registrations, null, 2), "utf-8");
  return true;
}

/**
 * Deletes a registration record.
 */
export async function deleteRegistration(idOrRegId: string): Promise<boolean> {
  if (isGoogleSheetsEnabled()) {
    const res = await callGoogleSheets({
      action: "delete",
      idOrRegId
    });
    return Boolean(res.success);
  }

  if (!ensureDataFiles()) return false;
  const registrations = readLocalRegistrations();
  const filtered = registrations.filter(
    (r) => r.id !== idOrRegId && r.registrationId.toUpperCase() !== idOrRegId.toUpperCase()
  );

  if (filtered.length === registrations.length) return false;

  fs.writeFileSync(REGISTRATIONS_FILE, JSON.stringify(filtered, null, 2), "utf-8");
  return true;
}

/**
 * Computes aggregate admin dashboard statistics from stored registrations.
 */
export async function getAdminStats(): Promise<AdminStats> {
  const registrations = await getRegistrations();

  const byCategory: Record<ParticipantCategory, number> = {
    Students: 0,
    "Research Scholars": 0,
    "Faculty Members": 0,
    "Industry Professionals": 0,
    "Other Participants": 0
  };

  const byStatus: Record<RegistrationStatus, number> = {
    Confirmed: 0,
    Pending: 0,
    Waitlisted: 0,
    Cancelled: 0
  };

  const institutionCounts: Record<string, number> = {};

  for (const r of registrations) {
    if (byCategory[r.category] !== undefined) {
      byCategory[r.category]++;
    } else {
      byCategory["Other Participants"]++;
    }

    if (byStatus[r.status] !== undefined) {
      byStatus[r.status]++;
    } else {
      byStatus.Confirmed++;
    }

    const inst = (r.institution || "").trim();
    if (inst) {
      institutionCounts[inst] = (institutionCounts[inst] || 0) + 1;
    }
  }

  const topInstitutions = Object.entries(institutionCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    totalRegistrations: registrations.length,
    byCategory,
    byStatus,
    topInstitutions,
    recentRegistrations: registrations.slice(0, 10)
  };
}

/**
 * Fetches announcements (local JSON with safe serverless fallback).
 */
export async function getAnnouncements(): Promise<Announcement[]> {
  try {
    if (fs.existsSync(ANNOUNCEMENTS_FILE)) {
      const data = fs.readFileSync(ANNOUNCEMENTS_FILE, "utf-8");
      return JSON.parse(data) as Announcement[];
    }
  } catch (error) {
    console.error("Error reading announcements:", error);
  }
  return DEFAULT_ANNOUNCEMENTS;
}

/**
 * Saves a new announcement locally.
 */
export async function saveAnnouncement(
  announcement: Omit<Announcement, "id" | "createdAt">
): Promise<Announcement> {
  ensureDataFiles();
  const announcements = await getAnnouncements();
  const newAnn: Announcement = {
    ...announcement,
    id: `ann-${Date.now()}`,
    createdAt: new Date().toISOString()
  };
  const updated = [newAnn, ...announcements];
  fs.writeFileSync(ANNOUNCEMENTS_FILE, JSON.stringify(updated, null, 2), "utf-8");
  return newAnn;
}

/**
 * Sends a confirmation email via Google Apps Script MailApp (zero-SMTP fallback).
 */
export async function sendEmailViaGoogleSheets(
  to: string,
  subject: string,
  textBody: string,
  htmlBody: string
): Promise<{ sent: boolean; error?: string }> {
  if (!isGoogleSheetsEnabled()) {
    return { sent: false, error: "Google Sheets webhook URL is not configured." };
  }

  try {
    const res = await callGoogleSheets({
      action: "sendConfirmationEmail",
      to,
      subject,
      textBody,
      htmlBody
    });

    if (!res.success) {
      return { sent: false, error: res.error || "Apps Script failed to send email." };
    }
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to call email webhook."
    };
  }
}
