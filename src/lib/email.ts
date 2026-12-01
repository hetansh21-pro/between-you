interface EmailSendOptions {
  subject: string;
  replyTo?: string;
  html: string;
  text: string;
}

export interface EmailDeliveryResult {
  sent: boolean;
  configured: boolean;
  error?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export { escapeHtml };

/**
 * Server-side email delivery via Resend REST API.
 * Uses server-side environment variables only (EMAIL_API_KEY, EMAIL_FROM, EMAIL_TO).
 */
export async function sendTransactionalEmail(
  options: EmailSendOptions
): Promise<EmailDeliveryResult> {
  const apiKey = process.env.EMAIL_API_KEY;
  const toEmail = process.env.EMAIL_TO || process.env.NEXT_PUBLIC_BUSINESS_EMAIL;
  const fromEmail = process.env.EMAIL_FROM || "onboarding@resend.dev";

  if (!apiKey || !toEmail) {
    return {
      sent: false,
      configured: false,
      error: "Email service credentials are not configured.",
    };
  }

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
        html: options.html,
        text: options.text,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return {
        sent: false,
        configured: true,
        error: `Email provider returned ${response.status}: ${errorText}`,
      };
    }

    return {
      sent: true,
      configured: true,
    };
  } catch (err) {
    return {
      sent: false,
      configured: true,
      error: err instanceof Error ? err.message : "Unknown email delivery error",
    };
  }
}
