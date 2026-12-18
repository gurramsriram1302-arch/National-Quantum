import nodemailer from "nodemailer";
import { Registration } from "./types";
import { VENUE_MAP_URL } from "./constants";
import { getWhatsappGroupUrl, isGoogleSheetsEnabled, sendEmailViaGoogleSheets } from "./db";

export interface SendEmailResult {
  sent: boolean;
  provider?: "smtp" | "google-apps-script";
  error?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildConfirmationEmailContent(registration: Registration) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  const whatsappGroupUrl = getWhatsappGroupUrl();
  const subject = `Registration Confirmed – ${registration.registrationId} | NSQC 2026 (Vignan's University)`;

  const safeName = escapeHtml(registration.fullName);
  const safeRegId = escapeHtml(registration.registrationId);
  const safeCategory = escapeHtml(registration.category);
  const safeInstitution = escapeHtml(registration.institution);
  const safeUtr = registration.utrNumber ? escapeHtml(registration.utrNumber) : "";

  const textLines = [
    `Dear ${registration.fullName},`,
    "",
    "Congratulations! Your payment has been verified and your registration for the National Symposium on Quantum Computing, Applications and Algorithms (NSQC 2026) is CONFIRMED.",
    "",
    `Delegate ID: ${registration.registrationId}`,
    `Category: ${registration.category}`,
    `Institution: ${registration.institution}`,
    ...(registration.paymentAmount !== undefined
      ? [`Fee Verified: INR ${registration.paymentAmount}`]
      : []),
    ...(registration.utrNumber ? [`UTR Reference: ${registration.utrNumber}`] : []),
    "",
    "Event Dates: 28–29 December 2026",
    "Venue: Vignan's Foundation for Science, Technology & Research, Vadlamudi, Guntur, Andhra Pradesh",
    `Google Maps Venue Link: ${VENUE_MAP_URL}`,
    "",
    ...(whatsappGroupUrl
      ? [`Join the Official Symposium WhatsApp Group: ${whatsappGroupUrl}`, ""]
      : []),
    `To download your 1-page Official Delegate Pass, visit ${siteUrl}/#registration and open the "Already Registered" tab.`,
    "",
    "Note: Accommodation is not provided by the symposium or university.",
    "",
    "Warm regards,",
    "Organising Committee – NSQC 2026",
    "Vignan's Foundation for Science, Technology & Research"
  ];

  const textBody = textLines.join("\n");

  const htmlBody = `
  <div style="font-family: Arial, Helvetica, sans-serif; background-color: #060c1b; color: #f8fafc; padding: 24px;">
    <div style="max-width: 600px; margin: 0 auto; background-color: #0d1a35; border: 1px solid #1e3a5f; border-radius: 16px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #071426 0%, #1e1b4b 100%); padding: 24px; border-bottom: 1px solid #38bdf844;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #38bdf8;">
          Vignan's Foundation for Science, Technology &amp; Research
        </p>
        <h1 style="margin: 8px 0 4px; font-size: 20px; color: #ffffff;">
          Registration Confirmed – NSQC 2026
        </h1>
        <p style="margin: 0; font-size: 13px; color: #cbd5e1;">
          National Symposium on Quantum Computing, Applications and Algorithms
        </p>
      </div>

      <div style="padding: 24px; font-size: 14px; line-height: 1.6; color: #e2e8f0;">
        <p style="margin-top: 0;">Dear <strong>${safeName}</strong>,</p>
        <p>
          Your registration and payment have been verified by the organising team. We look forward to welcoming you on <strong>28–29 December 2026</strong>!
        </p>

        <div style="background-color: #071426; border: 1px solid #38bdf855; border-radius: 12px; padding: 16px; margin: 20px 0;">
          <p style="margin: 0 0 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #38bdf8;">
            Official Delegate Details
          </p>
          <p style="margin: 4px 0;"><strong>Delegate ID:</strong> <span style="color: #38bdf8; font-family: monospace;">${safeRegId}</span></p>
          <p style="margin: 4px 0;"><strong>Category:</strong> ${safeCategory}</p>
          <p style="margin: 4px 0;"><strong>Institution:</strong> ${safeInstitution}</p>
          ${
            registration.paymentAmount !== undefined
              ? `<p style="margin: 4px 0;"><strong>Fee Verified:</strong> INR ${registration.paymentAmount}</p>`
              : ""
          }
          ${safeUtr ? `<p style="margin: 4px 0;"><strong>UTR Reference:</strong> ${safeUtr}</p>` : ""}
          <p style="margin: 4px 0;"><strong>Status:</strong> <span style="color: #34d399; font-weight: bold;">Confirmed</span></p>
        </div>

        <p style="margin: 12px 0;">
          <strong>Venue:</strong> Vignan's Foundation for Science, Technology &amp; Research, Vadlamudi, Guntur, Andhra Pradesh<br/>
          <strong>Directions:</strong> <a href="${VENUE_MAP_URL}" style="color: #38bdf8;">Open Venue in Google Maps</a>
        </p>

        ${
          whatsappGroupUrl
            ? `<div style="margin: 22px 0; text-align: center;">
                <a href="${escapeHtml(whatsappGroupUrl)}" style="display: inline-block; background-color: #059669; color: #ffffff; text-decoration: none; font-weight: bold; padding: 12px 24px; border-radius: 10px;">
                  Join Official Symposium WhatsApp Group
                </a>
              </div>`
            : ""
        }

        <p style="font-size: 13px; color: #94a3b8;">
          You can download or print your 1-page Official Delegate Pass anytime by visiting
          <a href="${escapeHtml(siteUrl)}/#registration" style="color: #38bdf8;">our Registration section</a>
          and signing in under <strong>Already Registered</strong>.
        </p>

        <p style="font-size: 12px; color: #fbbf24; margin-bottom: 0;">
          Note: Accommodation is not provided by the symposium or university.
        </p>
      </div>
    </div>
  </div>`;

  return { subject, textBody, htmlBody };
}

function buildRegistrationReceivedEmailContent(registration: Registration) {
  const subject = `Registration Received – ${registration.registrationId} | NSQC 2026`;
  const safeName = escapeHtml(registration.fullName);
  const safeRegId = escapeHtml(registration.registrationId);
  const safeCategory = escapeHtml(registration.category);

  const textBody = [
    `Dear ${registration.fullName},`,
    "",
    "We have received your registration for the National Symposium on Quantum Computing, Applications and Algorithms (NSQC 2026).",
    "",
    `Delegate ID: ${registration.registrationId}`,
    `Category: ${registration.category}`,
    "Payment status: Pending verification",
    "",
    "The organising team will verify your payment details. We will send another email after your registration is confirmed.",
    "",
    "Event Dates: 28–29 December 2026",
    "Venue: Vignan's Foundation for Science, Technology & Research, Vadlamudi, Guntur, Andhra Pradesh",
    "",
    "Warm regards,",
    "Organising Committee – NSQC 2026",
    "Vignan's Foundation for Science, Technology & Research",
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, Helvetica, sans-serif; background-color: #f4f7ff; color: #14264d; padding: 24px;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #dce6f7; border-radius: 16px; overflow: hidden;">
        <div style="background: #0b1f4d; padding: 24px;">
          <p style="margin: 0; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; color: #93c5fd;">
            Vignan's Foundation for Science, Technology &amp; Research
          </p>
          <h1 style="margin: 8px 0 4px; font-size: 20px; color: #ffffff;">Registration Received – NSQC 2026</h1>
          <p style="margin: 0; font-size: 13px; color: #dbeafe;">National Symposium on Quantum Computing, Applications and Algorithms</p>
        </div>
        <div style="padding: 24px; font-size: 14px; line-height: 1.6;">
          <p style="margin-top: 0;">Dear <strong>${safeName}</strong>,</p>
          <p>We have received your registration. The organising team will verify your payment details; your registration is not yet confirmed.</p>
          <div style="background: #f4f7ff; border: 1px solid #dce6f7; border-radius: 12px; padding: 16px; margin: 20px 0;">
            <p style="margin: 0 0 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #2563eb;">Registration Details</p>
            <p style="margin: 4px 0;"><strong>Delegate ID:</strong> <span style="color: #2563eb; font-family: monospace;">${safeRegId}</span></p>
            <p style="margin: 4px 0;"><strong>Category:</strong> ${safeCategory}</p>
            <p style="margin: 4px 0;"><strong>Payment status:</strong> Pending verification</p>
          </div>
          <p>We will send another email to this address after your registration is confirmed.</p>
          <p><strong>Event Dates:</strong> 28–29 December 2026<br/>
          <strong>Venue:</strong> Vignan's Foundation for Science, Technology &amp; Research, Vadlamudi, Guntur, Andhra Pradesh</p>
          <p style="margin-bottom: 0;">Warm regards,<br/>Organising Committee – NSQC 2026</p>
        </div>
      </div>
    </div>`;

  return { subject, textBody, htmlBody };
}

/**
 * Sends email via SMTP (if configured) or Google Apps Script MailApp.
 */
async function sendEmailMessage(
  to: string,
  subject: string,
  textBody: string,
  htmlBody: string
): Promise<SendEmailResult> {
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT?.trim() || "465");

  if (smtpUser && smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });

      const fromEmail = process.env.FROM_EMAIL?.trim() || smtpUser;
      await transporter.sendMail({
        from: `"Vignan NSQC 2026" <${fromEmail}>`,
        to,
        subject,
        text: textBody,
        html: htmlBody
      });

      return { sent: true, provider: "smtp" };
    } catch (err) {
      return {
        sent: false,
        error: err instanceof Error ? err.message : "SMTP email delivery failed."
      };
    }
  }

  if (isGoogleSheetsEnabled()) {
    const fallbackRes = await sendEmailViaGoogleSheets(
      to,
      subject,
      textBody,
      htmlBody
    );
    if (fallbackRes.sent) {
      return { sent: true, provider: "google-apps-script" };
    }
    return { sent: false, error: fallbackRes.error };
  }

  return {
    sent: false,
    error: "No email provider configured (set SMTP_USER/SMTP_PASS in .env or connect Google Apps Script)."
  };
}

export async function sendRegistrationReceivedEmail(
  registration: Registration
): Promise<SendEmailResult> {
  const { subject, textBody, htmlBody } = buildRegistrationReceivedEmailContent(registration);
  return sendEmailMessage(registration.email, subject, textBody, htmlBody);
}

export async function sendConfirmationEmail(registration: Registration): Promise<SendEmailResult> {
  const { subject, textBody, htmlBody } = buildConfirmationEmailContent(registration);
  return sendEmailMessage(registration.email, subject, textBody, htmlBody);
}
