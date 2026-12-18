import { NextRequest, NextResponse } from "next/server";
import { getRegistrations } from "@/lib/db";
import { checkAdminAuth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const registrations = await getRegistrations();

  const headers = [
    "Registration ID",
    "Full Name",
    "Email",
    "Mobile Number",
    "WhatsApp Number",
    "Institution",
    "Department",
    "Designation",
    "Category",
    "City & State",
    "Areas of Interest",
    "UTR Number",
    "Amount (INR)",
    "Payment Status",
    "Payment Screenshot",
    "Status",
    "Registration Date"
  ];

  const csvRows = [headers.join(",")];

  for (const r of registrations) {
    const row = [
      `"${r.registrationId.replace(/"/g, '""')}"`,
      `"${r.fullName.replace(/"/g, '""')}"`,
      `"${r.email.replace(/"/g, '""')}"`,
      `"${r.mobileNumber.replace(/"/g, '""')}"`,
      `"${(r.whatsappNumber || "").replace(/"/g, '""')}"`,
      `"${r.institution.replace(/"/g, '""')}"`,
      `"${r.department.replace(/"/g, '""')}"`,
      `"${(r.designation || "").replace(/"/g, '""')}"`,
      `"${r.category.replace(/"/g, '""')}"`,
      `"${r.cityState.replace(/"/g, '""')}"`,
      `"${(r.areasOfInterest || "").replace(/"/g, '""')}"`,
      `"${(r.utrNumber || "").replace(/"/g, '""')}"`,
      `"${r.paymentAmount !== undefined ? r.paymentAmount : ""}"`,
      `"${(r.paymentStatus || "Pending Verification").replace(/"/g, '""')}"`,
      `"${(r.paymentScreenshotUrl || "").replace(/"/g, '""')}"`,
      `"${r.status.replace(/"/g, '""')}"`,
      `"${new Date(r.createdAt).toLocaleString("en-IN")}"`
    ];
    csvRows.push(row.join(","));
  }

  const csvContent = csvRows.join("\r\n");

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="Quantum_Symposium_Registrations_${new Date().toISOString().slice(0, 10)}.csv"`
    }
  });
}
