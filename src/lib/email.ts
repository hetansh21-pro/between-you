import fs from "node:fs";
import path from "node:path";
import nodemailer from "nodemailer";

export interface EmailLogoRenderContext {
  logoMode: "cid" | "url" | "html";
  publicBaseUrl?: string;
}

interface EmailSendOptions {
  subject: string;
  senderName?: string;
  replyTo?: string;
  to?: string;
  html: string | ((ctx: EmailLogoRenderContext) => string);
  text: string;
}

export interface EmailDeliveryResult {
  sent: boolean;
  configured: boolean;
  provider?: "resend" | "smtp";
  error?: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeDisplayName(value: string): string {
  return value.replace(/[\r\n"<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
}

function formatFromAddress(rawAddress: string, senderName?: string): string {
  // Extract bare email even if configured as `"Name" <email@domain.com>`
  const bracketMatch = rawAddress.match(/<([^>]+)>/);
  const emailOnly = (bracketMatch ? bracketMatch[1] : rawAddress).trim();
  const cleanSender = senderName ? sanitizeDisplayName(senderName) : "";
  const label = cleanSender ? `${cleanSender} (Between You)` : "Between You";
  return `"${label}" <${emailOnly}>`;
}

function resolvePublicBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured && configured !== "https://yourcompany.in") {
    return configured.replace(/\/$/, "");
  }
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return `https://${vercelProd.replace(/\/$/, "")}`;
  }
  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/\/$/, "")}`;
  }
  return "https://between-you.vercel.app";
}

function getInlineLogoAttachments() {
  const logoPath = path.join(process.cwd(), "public", "images", "email-logo.jpg");
  if (!fs.existsSync(logoPath)) {
    return null;
  }
  return [
    {
      filename: "betweenyou-logo.jpg",
      path: logoPath,
      cid: "betweenyou-email-logo",
    },
  ];
}

function getResendInlineLogoAttachments() {
  const logoPath = path.join(process.cwd(), "public", "images", "email-logo.jpg");
  if (!fs.existsSync(logoPath)) {
    return null;
  }
  return [
    {
      filename: "betweenyou-logo.jpg",
      content: fs.readFileSync(logoPath).toString("base64"),
      content_type: "image/jpeg",
      content_id: "betweenyou-email-logo",
    },
  ];
}

function renderHtml(
  htmlOption: EmailSendOptions["html"],
  ctx: EmailLogoRenderContext
): string {
  return typeof htmlOption === "function" ? htmlOption(ctx) : htmlOption;
}

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
}

function getResendApiKey(): string | undefined {
  return process.env.EMAIL_API_KEY?.trim() || process.env.RESEND_API_KEY?.trim() || undefined;
}

function getSmtpConfig(): SmtpConfig | null {
  const user = process.env.SMTP_USER?.trim();
  const rawPass = process.env.SMTP_PASS?.trim();
  if (!user || !rawPass) return null;

  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const parsedPort = Number(process.env.SMTP_PORT || "465");
  const port = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 465;
  const secure = process.env.SMTP_SECURE
    ? process.env.SMTP_SECURE.toLowerCase() === "true"
    : port === 465;

  // Gmail App Passwords are often copied with spaces every 4 chars
  const pass = host.includes("gmail.com") ? rawPass.replace(/\s+/g, "") : rawPass;

  const customFrom = process.env.SMTP_FROM?.trim() || process.env.EMAIL_FROM?.trim();
  const from =
    customFrom && customFrom !== "onboarding@resend.dev" ? customFrom : user;

  return { host, port, secure, user, pass, from };
}

async function sendViaResend(
  apiKey: string,
  toEmail: string,
  options: EmailSendOptions
): Promise<EmailDeliveryResult> {
  const rawFrom = process.env.EMAIL_FROM?.trim();
  const baseFrom =
    rawFrom && !rawFrom.endsWith("@yourcompany.in")
      ? rawFrom
      : "onboarding@resend.dev";
  const fromEmail = formatFromAddress(baseFrom, options.senderName);
  const publicBaseUrl = resolvePublicBaseUrl();
  const inlineLogos = getResendInlineLogoAttachments();
  const html = renderHtml(
    options.html,
    inlineLogos
      ? { logoMode: "cid" }
      : { logoMode: publicBaseUrl ? "url" : "html", publicBaseUrl }
  );

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: options.replyTo,
        subject: options.subject,
        html,
        text: options.text,
        ...(inlineLogos ? { attachments: inlineLogos } : {}),
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return {
        sent: false,
        configured: true,
        provider: "resend",
        error: `Resend returned ${response.status}: ${errorText}`,
      };
    }

    return {
      sent: true,
      configured: true,
      provider: "resend",
    };
  } catch (err) {
    return {
      sent: false,
      configured: true,
      provider: "resend",
      error: err instanceof Error ? err.message : "Unknown Resend delivery error",
    };
  }
}

async function sendViaSmtp(
  smtp: SmtpConfig,
  toEmail: string,
  options: EmailSendOptions
): Promise<EmailDeliveryResult> {
  const fromAddress = formatFromAddress(smtp.from, options.senderName);
  const inlineLogos = getInlineLogoAttachments();
  const publicBaseUrl = resolvePublicBaseUrl();
  const html = renderHtml(
    options.html,
    inlineLogos
      ? { logoMode: "cid" }
      : { logoMode: publicBaseUrl ? "url" : "html", publicBaseUrl }
  );

  try {
    const transporter = nodemailer.createTransport({
      host: smtp.host,
      port: smtp.port,
      secure: smtp.secure,
      auth: {
        user: smtp.user,
        pass: smtp.pass,
      },
    });

    await transporter.sendMail({
      from: fromAddress,
      to: toEmail,
      replyTo: options.replyTo,
      subject: options.subject,
      html,
      text: options.text,
      ...(inlineLogos ? { attachments: inlineLogos } : {}),
    });

    return {
      sent: true,
      configured: true,
      provider: "smtp",
    };
  } catch (err) {
    return {
      sent: false,
      configured: true,
      provider: "smtp",
      error: err instanceof Error ? err.message : "Unknown SMTP delivery error",
    };
  }
}

/**
 * Dual-provider server-side email delivery:
 * 1. Resend REST API when EMAIL_API_KEY (or RESEND_API_KEY) is set
 * 2. Nodemailer SMTP / Gmail App Password when SMTP_USER + SMTP_PASS are set
 *
 * Switching between Gmail SMTP and Resend requires only updating environment variables.
 * Set EMAIL_PROVIDER=smtp or EMAIL_PROVIDER=resend to force a specific provider when both are configured.
 */
export async function sendTransactionalEmail(
  options: EmailSendOptions
): Promise<EmailDeliveryResult> {
  const resendKey = getResendApiKey();
  const smtpConfig = getSmtpConfig();
  const preferredProvider = process.env.EMAIL_PROVIDER?.trim().toLowerCase();

  const rawPublicBusiness = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim();
  const safePublicBusiness =
    rawPublicBusiness && rawPublicBusiness !== "contact@yourcompany.in"
      ? rawPublicBusiness
      : undefined;

  const toEmail =
    options.to?.trim() ||
    process.env.EMAIL_TO?.trim() ||
    safePublicBusiness ||
    smtpConfig?.user;

  if (!toEmail || (!resendKey && !smtpConfig)) {
    return {
      sent: false,
      configured: false,
      error: "Email service credentials are not configured.",
    };
  }

  if (preferredProvider === "smtp") {
    if (!smtpConfig) {
      return {
        sent: false,
        configured: false,
        error: "EMAIL_PROVIDER=smtp is set, but SMTP_USER / SMTP_PASS are missing.",
      };
    }
    return sendViaSmtp(smtpConfig, toEmail, options);
  }

  if (preferredProvider === "resend") {
    if (!resendKey) {
      return {
        sent: false,
        configured: false,
        error: "EMAIL_PROVIDER=resend is set, but EMAIL_API_KEY is missing.",
      };
    }
    return sendViaResend(resendKey, toEmail, options);
  }

  // Auto mode: prefer Resend when key is present; otherwise use SMTP (and fall back cleanly if both exist)
  if (resendKey) {
    const resendResult = await sendViaResend(resendKey, toEmail, options);
    if (resendResult.sent || !smtpConfig) {
      return resendResult;
    }
    const smtpFallback = await sendViaSmtp(smtpConfig, toEmail, options);
    return smtpFallback.sent
      ? smtpFallback
      : {
          ...smtpFallback,
          error: `${resendResult.error}; SMTP fallback: ${smtpFallback.error}`,
        };
  }

  return sendViaSmtp(smtpConfig!, toEmail, options);
}
