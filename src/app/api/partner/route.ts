import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { sendTransactionalEmail } from "@/lib/email";
import { buildBrandedNotificationHtml } from "@/lib/email-template";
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

  const rows = [
    { label: "Full Name", value: payload.name },
    { label: "Company Name", value: payload.companyName },
    { label: "Email", value: payload.email, href: `mailto:${payload.email}` },
    { label: "Phone", value: payload.phone, href: `tel:${payload.phone.replace(/\s+/g, "")}` },
    { label: "City", value: payload.city },
    { label: "Partner Category", value: payload.partnerCategory },
    { label: "Services Offered", value: payload.servicesOffered },
    { label: "Experience", value: payload.experience },
    ...(payload.websiteUrl
      ? [{ label: "Website / Portfolio", value: payload.websiteUrl, href: payload.websiteUrl }]
      : []),
  ];

  const emailResult = await sendTransactionalEmail({
    subject: `${payload.name} (${payload.companyName}) — Partner Application (${siteConfig.companyName})`,
    senderName: payload.name,
    replyTo: payload.email,
    html: ({ logoMode, publicBaseUrl }) =>
      buildBrandedNotificationHtml({
        badge: "New Partner Application",
        title: "Partner Profile Submitted By",
        senderName: payload.name,
        senderEmail: payload.email,
        senderPhone: payload.phone,
        rows,
        messageTitle: "Short Introduction",
        messageBody: payload.introduction,
        logoMode,
        publicBaseUrl,
      }),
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
