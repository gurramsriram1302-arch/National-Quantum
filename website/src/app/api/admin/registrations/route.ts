import { NextRequest, NextResponse } from "next/server";
import {
  getRegistrations,
  getRegistrationById,
  updateRegistrationStatus,
  deleteRegistration,
  getAdminStats,
  getWhatsappGroupUrl
} from "@/lib/db";
import { checkAdminAuth } from "@/lib/auth";
import { sendConfirmationEmail } from "@/lib/email";
import { RegistrationStatus } from "@/lib/types";

export async function GET(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase() || "";
    const category = searchParams.get("category") || "";
    const status = searchParams.get("status") || "";
    const statsOnly = searchParams.get("stats") === "true";

    if (statsOnly) {
      return NextResponse.json(await getAdminStats());
    }

    let registrations = await getRegistrations();

    if (search) {
      registrations = registrations.filter(
        (r) =>
          r.fullName.toLowerCase().includes(search) ||
          r.email.toLowerCase().includes(search) ||
          r.institution.toLowerCase().includes(search) ||
          r.registrationId.toLowerCase().includes(search) ||
          r.cityState.toLowerCase().includes(search)
      );
    }

    if (category && category !== "All") {
      registrations = registrations.filter((r) => r.category === category);
    }

    if (status && status !== "All") {
      registrations = registrations.filter((r) => r.status === status);
    }

    const stats = await getAdminStats();

    return NextResponse.json({
      registrations,
      stats,
      totalFiltered: registrations.length,
      whatsappGroupUrl: getWhatsappGroupUrl()
    });
  } catch (err) {
    console.error("Failed to load registrations:", err);
    return NextResponse.json({ error: "Failed to load registrations" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id, status, sendEmail } = body;

    if (!id || !status) {
      return NextResponse.json({ error: "Missing id or status" }, { status: 400 });
    }

    const updated = await updateRegistrationStatus(id, status as RegistrationStatus);
    if (!updated) {
      return NextResponse.json({ error: "Registration not found" }, { status: 404 });
    }

    let emailSent = false;
    let emailProvider: string | undefined;
    let emailError: string | undefined;

    if (status === "Confirmed" && sendEmail !== false) {
      const registration = await getRegistrationById(id);
      if (registration) {
        const emailResult = await sendConfirmationEmail(registration);
        emailSent = emailResult.sent;
        emailProvider = emailResult.provider;
        emailError = emailResult.error;
      }
    }

    return NextResponse.json({
      success: true,
      message: `Status updated to ${status}`,
      emailSent,
      emailProvider,
      emailError
    });
  } catch (err) {
    console.error("Update error:", err);
    return NextResponse.json({ error: "Failed to update registration" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing registration id" }, { status: 400 });
    }

    const deleted = await deleteRegistration(id);
    if (!deleted) {
      return NextResponse.json({ error: "Registration not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Registration deleted successfully" });
  } catch (err) {
    console.error("Delete error:", err);
    return NextResponse.json({ error: "Failed to delete registration" }, { status: 500 });
  }
}
