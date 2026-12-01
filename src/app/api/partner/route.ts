import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { escapeHtml, sendTransactionalEmail } from "@/lib/email";
import { getServerSupabaseClient } from "@/lib/supabase";
import { type PartnerPayload, validatePartnerPayload } from "@/lib/validation";

export async function POST(request: Request) {
  let body: Partial<PartnerPayload>;
  try {
    body = (await request.json()) as Partial<PartnerPayload>;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = validatePartnerPayload(body);
  if (!validation.valid) {
    return NextResponse.json(
      { error: "Validation failed.", errors: validation.errors },
      { status: 400 }
    );
  }

  const payload: PartnerPayload = {
    name: body.name!.trim(),
    companyName: body.companyName!.trim(),
    email: body.email!.trim(),
    phone: body.phone!.trim(),
    city: body.city!.trim(),
    partnerCategory: body.partnerCategory!.trim(),
    servicesOffered: body.servicesOffered!.trim(),
    experience: body.experience!.trim(),
    websiteUrl: body.websiteUrl?.trim() || undefined,
    introduction: body.introduction!.trim(),
  };

  const textLines = [
    `New Partner Application — ${siteConfig.companyName}`,
    "",
    `Name: ${payload.name}`,
    `Company Name: ${payload.companyName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `City: ${payload.city}`,
    `Partner Category: ${payload.partnerCategory}`,
    `Services Offered: ${payload.servicesOffered}`,
    `Experience: ${payload.experience}`,
    payload.websiteUrl ? `Website / Portfolio: ${payload.websiteUrl}` : null,
    "",
    "Short Introduction:",
    payload.introduction,
  ].filter(Boolean);

  const html = `
    <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6; max-width: 640px;">
      <h2 style="color: #13245E; margin-bottom: 16px;">New Partner Application</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr><td style="padding: 6px 0; font-weight: 600; width: 180px;">Name</td><td>${escapeHtml(payload.name)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Company Name</td><td>${escapeHtml(payload.companyName)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Email</td><td>${escapeHtml(payload.email)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Phone</td><td>${escapeHtml(payload.phone)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">City</td><td>${escapeHtml(payload.city)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Partner Category</td><td>${escapeHtml(payload.partnerCategory)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Services Offered</td><td>${escapeHtml(payload.servicesOffered)}</td></tr>
        <tr><td style="padding: 6px 0; font-weight: 600;">Experience</td><td>${escapeHtml(payload.experience)}</td></tr>
        ${payload.websiteUrl ? `<tr><td style="padding: 6px 0; font-weight: 600;">Website / Portfolio</td><td>${escapeHtml(payload.websiteUrl)}</td></tr>` : ""}
      </table>
      <div style="padding: 12px 16px; background: #F5F7FC; border-left: 3px solid #2548B8;">
        <div style="font-weight: 600; margin-bottom: 4px;">Short Introduction</div>
        <div style="white-space: pre-wrap;">${escapeHtml(payload.introduction)}</div>
      </div>
    </div>
  `;

  const emailResult = await sendTransactionalEmail({
    subject: `Partner Application — ${payload.partnerCategory} (${payload.companyName})`,
    replyTo: payload.email,
    html,
    text: textLines.join("\n"),
  });

  let savedToDatabase = false;
  let dbError: string | undefined;
  const supabase = getServerSupabaseClient();
  if (supabase) {
    const { error } = await supabase.from("partner_applications").insert({
      name: payload.name,
      company_name: payload.companyName,
      email: payload.email,
      phone: payload.phone,
      city: payload.city,
      partner_category: payload.partnerCategory,
      services_offered: payload.servicesOffered,
      experience: payload.experience,
      website_url: payload.websiteUrl ?? null,
      introduction: payload.introduction,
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
          ? "We could not transmit your partner application automatically. Please send your details via WhatsApp or Email below."
          : "Automated email and database delivery are not configured in this environment. Please send your partner profile directly via WhatsApp or Email below.",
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
    message:
      "Thank you for your interest. Our team will review your information and contact you.",
  });
}
