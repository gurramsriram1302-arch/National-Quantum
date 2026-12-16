import { NextRequest, NextResponse } from "next/server";
import { checkAdminAuth } from "@/lib/auth";
import { getRegistrationById } from "@/lib/db";
import { sendConfirmationEmail } from "@/lib/email";

export async function POST(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { id } = body;

    if (!id || typeof id !== "string") {
      return NextResponse.json({ error: "Missing registration id" }, { status: 400 });
    }

    const registration = await getRegistrationById(id);
    if (!registration) {
      return NextResponse.json({ error: "Registration not found" }, { status: 404 });
    }

    if (registration.status !== "Confirmed") {
      return NextResponse.json(
        { error: "Confirmation email can only be sent after status is Confirmed." },
        { status: 400 }
      );
    }

    const emailResult = await sendConfirmationEmail(registration);
    if (!emailResult.sent) {
      return NextResponse.json(
        { error: emailResult.error || "Failed to send confirmation email." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Confirmation email sent to ${registration.email}.`,
      provider: emailResult.provider
    });
  } catch (err) {
    console.error("Send confirmation email error:", err);
    return NextResponse.json(
      { error: "Unable to send confirmation email right now." },
      { status: 500 }
    );
  }
}
