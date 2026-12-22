import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { sendTransactionalEmail } from "@/lib/email";
import { buildBrandedNotificationHtml } from "@/lib/email-template";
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
    projectTimeline: body.projectTimeline?.trim() || undefined,
    expectedDeliverables: body.expectedDeliverables?.trim() || undefined,
    matchingPreferences: body.matchingPreferences?.trim() || undefined,
    requirementDescription: body.requirementDescription!.trim(),
    approximateBudget: body.approximateBudget!.trim(),
    preferredContactMethod: body.preferredContactMethod!,
  };

  const extraScopeDetails = [
    payload.projectTimeline ? `Target Timeline: ${payload.projectTimeline}` : null,
    payload.expectedDeliverables ? `Expected Deliverables: ${payload.expectedDeliverables}` : null,
    payload.matchingPreferences ? `Matching Preferences: ${payload.matchingPreferences}` : null,
  ].filter(Boolean);

  const combinedDbDescription = extraScopeDetails.length
    ? `${payload.requirementDescription}\n\n${extraScopeDetails.join("\n")}`
    : payload.requirementDescription;

  const textLines = [
    `New Customer Requirement — ${siteConfig.companyName}`,
    "",
    `Full Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Customer Type: ${payload.customerType}`,
    `Service Category: ${payload.serviceCategory}`,
    payload.specificService ? `Specific Service: ${payload.specificService}` : null,
    payload.serviceModel ? `Engagement Model: ${payload.serviceModel}` : null,
    payload.projectTimeline ? `Target Timeline: ${payload.projectTimeline}` : null,
    payload.expectedDeliverables ? `Expected Deliverables: ${payload.expectedDeliverables}` : null,
    payload.matchingPreferences ? `Matching Preferences: ${payload.matchingPreferences}` : null,
    `Approximate Budget: ${payload.approximateBudget}`,
    `Preferred Contact Method: ${payload.preferredContactMethod}`,
    "",
    "Requirement Description:",
    payload.requirementDescription,
  ].filter(Boolean);

  const rows = [
    { label: "Full Name", value: payload.fullName },
    { label: "Email", value: payload.email, href: `mailto:${payload.email}` },
    { label: "Phone", value: payload.phone, href: `tel:${payload.phone.replace(/\s+/g, "")}` },
    { label: "Customer Type", value: payload.customerType },
    { label: "Service Category", value: payload.serviceCategory },
    ...(payload.specificService
      ? [{ label: "Specific Service", value: payload.specificService }]
      : []),
    ...(payload.serviceModel
      ? [{ label: "Engagement Model", value: payload.serviceModel }]
      : []),
    ...(payload.projectTimeline
      ? [{ label: "Target Timeline", value: payload.projectTimeline }]
      : []),
    ...(payload.expectedDeliverables
      ? [{ label: "Expected Deliverables", value: payload.expectedDeliverables }]
      : []),
    ...(payload.matchingPreferences
      ? [{ label: "Matching Preferences", value: payload.matchingPreferences }]
      : []),
    { label: "Approximate Budget", value: payload.approximateBudget },
    { label: "Preferred Contact", value: payload.preferredContactMethod },
  ];

  const emailResult = await sendTransactionalEmail({
    subject: `${payload.fullName} — ${payload.serviceCategory} (${siteConfig.companyName})`,
    senderName: payload.fullName,
    replyTo: payload.email,
    html: ({ logoMode, publicBaseUrl }) =>
      buildBrandedNotificationHtml({
        badge: "New Customer Enquiry",
        title: "Customer Requirement Submitted By",
        senderName: payload.fullName,
        senderEmail: payload.email,
        senderPhone: payload.phone,
        rows,
        messageTitle: "Requirement Description",
        messageBody: payload.requirementDescription,
        logoMode,
        publicBaseUrl,
      }),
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
      requirement_description: combinedDbDescription,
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
