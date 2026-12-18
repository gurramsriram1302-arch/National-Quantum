import { NextRequest, NextResponse } from "next/server";
import { createRegistration } from "@/lib/db";
import { getFeeForCategory } from "@/lib/constants";
import { sendRegistrationReceivedEmail } from "@/lib/email";
import { RegistrationInput, ParticipantCategory } from "@/lib/types";

const VALID_CATEGORIES: ParticipantCategory[] = [
  "Students",
  "Research Scholars",
  "Faculty Members",
  "Industry Professionals",
  "Other Participants"
];

// Helper to validate email format
function isValidEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Helper to validate phone number (at least 7 digits, allowed +, -, spaces)
function isValidPhone(phone: string): boolean {
  const clean = phone.replace(/[^0-9]/g, "");
  return clean.length >= 7 && clean.length <= 15;
}

// Helper to validate UPI UTR / Transaction Reference ID
function isValidUtr(utr: string): boolean {
  const clean = utr.replace(/[\s-]/g, "");
  if (!/^[A-Za-z0-9]{10,24}$/.test(clean)) return false;
  if (/^(.)\1+$/.test(clean)) return false;
  if (["1234567890", "123456789012", "0987654321", "9876543210"].includes(clean)) return false;
  return true;
}

function isValidScreenshot(dataUrl: unknown): dataUrl is string {
  if (typeof dataUrl !== "string") return false;
  const match = dataUrl.match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/i);
  if (!match) return false;
  // ~3 MB max base64 payload
  return match[2].length <= 4_200_000;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      email,
      mobileNumber,
      whatsappNumber,
      institution,
      department,
      designation,
      category,
      cityState,
      areasOfInterest,
      utrNumber,
      paymentScreenshot
    } = body;

    // Field validations
    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return NextResponse.json(
        { error: "Please enter your full name (minimum 2 characters)." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !isValidEmail(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!mobileNumber || typeof mobileNumber !== "string" || !isValidPhone(mobileNumber.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid mobile or phone number." },
        { status: 400 }
      );
    }

    if (!whatsappNumber || typeof whatsappNumber !== "string" || !isValidPhone(whatsappNumber.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid WhatsApp number." },
        { status: 400 }
      );
    }

    if (!institution || typeof institution !== "string" || institution.trim().length < 2) {
      return NextResponse.json(
        { error: "Please specify your institution or organisation." },
        { status: 400 }
      );
    }

    if (!department || typeof department !== "string" || department.trim().length < 2) {
      return NextResponse.json(
        { error: "Please enter your department." },
        { status: 400 }
      );
    }

    if (!designation || typeof designation !== "string" || designation.trim().length < 1) {
      return NextResponse.json(
        { error: "Please select or enter your designation." },
        { status: 400 }
      );
    }

    if (!category || !VALID_CATEGORIES.includes(category as ParticipantCategory)) {
      return NextResponse.json(
        { error: `Please choose a valid participant category (${VALID_CATEGORIES.join(", ")}).` },
        { status: 400 }
      );
    }

    if (!cityState || typeof cityState !== "string" || cityState.trim().length < 2) {
      return NextResponse.json(
        { error: "Please specify your city and state." },
        { status: 400 }
      );
    }

    if (!utrNumber || typeof utrNumber !== "string" || !isValidUtr(utrNumber.trim())) {
      return NextResponse.json(
        { error: "Please enter a valid 12-digit UPI UTR / Transaction Reference ID." },
        { status: 400 }
      );
    }

    if (!isValidScreenshot(paymentScreenshot)) {
      return NextResponse.json(
        {
          error:
            "Please upload a valid payment screenshot (PNG, JPG, or WEBP under 3 MB)."
        },
        { status: 400 }
      );
    }

    const parsedCategory = category as ParticipantCategory;
    const paymentAmount = getFeeForCategory(parsedCategory);

    const inputData: RegistrationInput = {
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      mobileNumber: mobileNumber.trim(),
      whatsappNumber: whatsappNumber.trim(),
      institution: institution.trim(),
      department: department.trim(),
      designation: designation.trim(),
      category: parsedCategory,
      cityState: cityState.trim(),
      areasOfInterest: typeof areasOfInterest === "string" ? areasOfInterest.trim() : "",
      utrNumber: utrNumber.replace(/[\s-]/g, "").toUpperCase(),
      paymentAmount,
      paymentScreenshot
    };

    const result = await createRegistration(inputData);

    if (result.alreadyRegistered || result.duplicateUtr) {
      return NextResponse.json(
        {
          error: result.error,
          alreadyRegistered: Boolean(result.alreadyRegistered),
          duplicateUtr: Boolean(result.duplicateUtr),
          registrationId: result.existingRegistrationId
        },
        { status: 409 }
      );
    }

    if (!result.success || !result.registration) {
      return NextResponse.json(
        { error: result.error || "Failed to process registration." },
        { status: 400 }
      );
    }

    let emailSent = false;
    let emailError: string | undefined;
    try {
      const emailResult = await sendRegistrationReceivedEmail(result.registration);
      emailSent = emailResult.sent;
      emailError = emailResult.error;
      if (!emailSent) {
        console.error("Registration acknowledgement email failed:", emailError);
      }
    } catch (emailErr) {
      emailError = emailErr instanceof Error ? emailErr.message : "Email delivery failed.";
      console.error("Registration acknowledgement email failed:", emailError);
    }

    // Do NOT expose WhatsApp group invite until Admin verifies UTR & sets status to Confirmed
    return NextResponse.json(
      {
        message:
          "Registration and UTR submitted! Once verified by our team, you can unlock your pass & WhatsApp group.",
        registration: result.registration,
        emailSent,
        emailError
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error("Registration error:", err);
    return NextResponse.json(
      { error: "Internal server error occurred while submitting registration." },
      { status: 500 }
    );
  }
}
