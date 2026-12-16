import { NextRequest, NextResponse } from "next/server";
import { getRegistrationByEmail, getWhatsappGroupUrl } from "@/lib/db";

function matchesPhone(storedPhone: string | undefined, inputDigits: string): boolean {
  if (!storedPhone || inputDigits.length < 7) return false;
  const storedDigits = storedPhone.replace(/[^0-9]/g, "");
  if (storedDigits.length < 7) return false;
  if (inputDigits === storedDigits) return true;
  return (
    inputDigits.length >= 10 &&
    storedDigits.length >= 10 &&
    inputDigits.slice(-10) === storedDigits.slice(-10)
  );
}

function matchesVerification(
  storedPhone: string,
  storedWhatsapp: string | undefined,
  storedRegId: string,
  credential: string
): boolean {
  const trimmed = credential.trim();
  if (!trimmed) return false;

  if (trimmed.toUpperCase() === storedRegId.trim().toUpperCase()) {
    return true;
  }

  const inputDigits = trimmed.replace(/[^0-9]/g, "");
  return (
    matchesPhone(storedPhone, inputDigits) ||
    matchesPhone(storedWhatsapp, inputDigits)
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const credential = typeof body.credential === "string" ? body.credential.trim() : "";

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter your registered email address." },
        { status: 400 }
      );
    }

    if (!credential || credential.length < 4) {
      return NextResponse.json(
        { error: "Please enter your registered mobile number or Registration ID." },
        { status: 400 }
      );
    }

    const registration = await getRegistrationByEmail(email);

    if (
      !registration ||
      !matchesVerification(
        registration.mobileNumber,
        registration.whatsappNumber,
        registration.registrationId,
        credential
      )
    ) {
      return NextResponse.json(
        {
          error:
            "No matching registration found. Please verify your registered email and mobile number (or Registration ID)."
        },
        { status: 401 }
      );
    }

    const isConfirmed = registration.status === "Confirmed";

    return NextResponse.json({
      message: isConfirmed
        ? "Delegate verified successfully."
        : "Registration found — payment verification is currently pending.",
      registration,
      // Gate WhatsApp group invite behind Confirmed status
      whatsappGroupUrl: isConfirmed ? getWhatsappGroupUrl() : undefined
    });
  } catch (err) {
    console.error("Delegate lookup error:", err);
    return NextResponse.json(
      { error: "Unable to verify registration right now. Please try again." },
      { status: 500 }
    );
  }
}
