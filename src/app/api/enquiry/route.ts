import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { escapeHtml, sendTransactionalEmail } from "@/lib/email";
import { getServerSupabaseClient } from "@/lib/supabase";
import { type EnquiryPayload, validateEnquiryPayload } from "@/lib/validation";

export async function POST(request: Request) {
  let body: Partial<EnquiryPayload>;
  try {
    body = (await request.json()) as Partial<EnquiryPayload>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validateEnquiryPayload(body);
  if (!validation.valid) {
    return NextResponse.json(
      { error: "Validation failed.", errors: validation.errors },
      { status: 400 }
    );
  }

  const payload: EnquiryPayload = {
    fullName: body.fullName!.trim(),
    email: body.email!.trim(),
    phone: body.phone!.trim(),
    customerType: body.customerType!,
    serviceCategory: body.serviceCategory!.trim(),
    specificService: body.specificService?.trim() || undefined,
    serviceModel: body.serviceModel?.trim() || undefined,
    requirementDescription: body.requirementDescription!.trim(),
    approximateBudget: body.approximateBudget!.trim(),
    preferredContactMethod: body.preferredContactMethod!,
  };

  const textLines = [
    `New Customer Requirement — ${siteConfig.companyName}`,
    "",
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Customer Type: ${payload.customerType}`,
    `Service Category: ${payload.serviceCategory}`,
    payload.specificService ? `Specific Service: ${payload.specificService}` : null,
    payload.serviceModel ? `Preferred Model: ${payload.serviceModel}` : null,
    `Approximate Budget: ${payload.approximateBudget}`,
    `Preferred Contact Method: ${payload.preferredContactMethod}`,
    "",
    "Requirement Description:",
    payload.requirementDescription,
  ].filter(Boolean);

  const html = `
    <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6; max-width: 640px;">
      <h2 style="color: #13245E; margin-bottom: 16px;">New Customer Requirement</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr><td style="padding: 6px 0; font-weight: 600; width: 180px;">Full Name</td><td>${escapeHtml(payload.fullName)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Email</td><td>${escapeHtml(payload.email)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Phone</td><td>${escapeHtml(payload.phone)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Customer Type</td><td>${escapeHtml(payload.customerType)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Service Category</td><td>${escapeHtml(payload.serviceCategory)}</td></tr>
        ${payload.specificService ? `<tr><td style="padding: 6px 0; font-weight: 600;">Specific Service</td><td>${escapeHtml(payload.specificService)}</td></tr>` : ""}
        ${payload.serviceModel ? `<tr><td style="padding: 6px 0; font-weight: 600;">Service Model</td><td>${escapeHtml(payload.serviceModel)}</td></tr>` : ""}
        <tr><td style="padding: 6px 0; font-weight: 600;">Approximate Budget</td><td>${escapeHtml(payload.approximateBudget)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Preferred Contact</td><td>${escapeHtml(payload.preferredContactMethod)}</td></tr>
      </table>
      <div style="padding: 12px 16px; background: #F5F7FC; border-left: 3px solid #2548B8;">
        <div style="font-weight: 600; margin-bottom: 4px;">Requirement Description</div>
        <div style="white-space: pre-wrap;">${escapeHtml(payload.requirementDescription)}</div>
      </div>
    </div>
  `;

  const emailResult = await sendTransactionalEmail({
    subject: `${siteConfig.emailSubject} — ${payload.serviceCategory} (${payload.fullName})`,
    replyTo: payload.email,
    html,
    text: textLines.join("\n"),
  });

  let savedToDatabase = false;
  let dbError: string | undefined;
  const supabase = getServerSupabaseClient();
  if (supabase) {
    const { error } = await supabase.from("enquiries").insert({
      full_name: payload.fullName,
      email: payload.email,
      phone: payload.phone,
      customer_type: payload.customerType,
      service_category: payload.serviceCategory,
      specific_service: payload.specificService ?? null,
      service_model: payload.serviceModel ?? null,
      requirement_description: payload.requirementDescription,
      approximate_budget: payload.approximateBudget,
      preferred_contact_method: payload.preferredContactMethod,
      email_delivered: emailResult.sent,
    });
    if (error) {
      dbError = error.message;
    } else {
      savedToDatabase = true;
    }
  }

  const transmitted = emailResult.sent || savedToDatabase;

  if (!transmitted) {
    const status = emailResult.configured ? 502 : 503;
    return NextResponse.json(
      {
        transmitted: false,
        emailSent: false,
        savedToDatabase: false,
        emailConfigured: emailResult.configured,
        message: emailResult.configured
          ? "We could not transmit your requirement automatically at this moment. Please send it directly via WhatsApp or Email below."
          : "Automated email and database delivery are not configured in this environment. Please continue using WhatsApp or Email below so your enquiry reaches our team.",
        detail: emailResult.error || dbError,
      },
      { status }
    );
  }

  return NextResponse.json({
    transmitted: true,
    emailSent: emailResult.sent,
    savedToDatabase,
    emailConfigured: emailResult.configured,
    message: emailResult.sent
      ? "Thank you. Your requirement has been sent to our team."
      : "Your requirement has been recorded in our system. You can also connect with us immediately via WhatsApp or Email below.",
  });
}
