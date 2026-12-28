import { escapeHtml } from "@/lib/email";
import { siteConfig } from "@/config/site";

export interface EmailFieldRow {
  label: string;
  value: string;
  href?: string;
}

interface BrandedEmailOptions {
  badge: string;
  title: string;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  rows: EmailFieldRow[];
  messageTitle: string;
  messageBody: string;
  logoMode: "cid" | "url" | "html";
  publicBaseUrl?: string;
}

function normalizeWhatsAppDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function renderLogoHeader(
  logoMode: BrandedEmailOptions["logoMode"],
  publicBaseUrl?: string
): string {
  if (logoMode === "cid") {
    return `
      <img src="cid:betweenyou-email-logo" alt="${escapeHtml(siteConfig.companyName)}" width="220" height="40" style="display: block; border: 0; max-width: 100%; height: auto;" />
    `;
  }

  if (logoMode === "url" && publicBaseUrl) {
    const cleanBase = publicBaseUrl.replace(/\/$/, "");
    return `
      <img src="${escapeHtml(cleanBase)}/images/email-logo.jpg" alt="${escapeHtml(siteConfig.companyName)}" width="220" height="40" style="display: block; border: 0; max-width: 100%; height: auto;" />
    `;
  }

  // Fallback pure-HTML table logo matching our exact 6-bar mark in soft white-mist on Obsidian (#0D1117)
  // Uses #D8E0EA instead of pure #FFFFFF so Gmail Dark Mode never auto-inverts the bars to dark gray.
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" bgcolor="#0D1117" style="background-color: #0D1117;">
      <tr>
        <td style="vertical-align: middle; padding-right: 12px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="32" style="width: 32px;">
            <tr><td height="3" style="padding:0;"><table role="presentation" cellpadding="0" cellspacing="0" width="19" bgcolor="#D8E0EA" style="background-color:#D8E0EA;"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:10px;"><table role="presentation" cellpadding="0" cellspacing="0" width="22" bgcolor="#D8E0EA" style="background-color:#D8E0EA;"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding:0;"><table role="presentation" cellpadding="0" cellspacing="0" width="19" bgcolor="#D8E0EA" style="background-color:#D8E0EA;"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:6px;"><table role="presentation" cellpadding="0" cellspacing="0" width="26" bgcolor="#34D399" style="background-color:#34D399;"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:6px;"><table role="presentation" cellpadding="0" cellspacing="0" width="26" bgcolor="#D8E0EA" style="background-color:#D8E0EA;"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:6px;"><table role="presentation" cellpadding="0" cellspacing="0" width="26" bgcolor="#D8E0EA" style="background-color:#D8E0EA;"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
          </table>
        </td>
        <td style="vertical-align: middle; font-family: Arial, Helvetica, sans-serif; font-size: 16px; font-weight: 700; letter-spacing: 2px; color: #D8E0EA; white-space: nowrap;">
          BETWEEN YOU
        </td>
      </tr>
    </table>
  `;
}

function renderThankYouBanner(
  logoMode: BrandedEmailOptions["logoMode"],
  websiteUrl: string
): string {
  const src =
    logoMode === "cid"
      ? "cid:betweenyou-thank-you"
      : `${websiteUrl}/images/email-thank-you.jpg`;
  return `
    <img src="${escapeHtml(src)}" alt="Thank you for reaching out — ${escapeHtml(siteConfig.companyName)}" width="544" style="display: block; width: 100%; max-width: 544px; height: auto; border: 0;" />
  `;
}

export function buildBrandedNotificationHtml(options: BrandedEmailOptions): string {
  const renderedRows = options.rows
    .map((row) => {
      const valueHtml = row.href
        ? `<a href="${escapeHtml(row.href)}" style="color: #0D9F6E; text-decoration: none; font-weight: 600; word-break: break-word;">${escapeHtml(row.value)}</a>`
        : escapeHtml(row.value);

      return `
        <tr>
          <td style="width: 38%; padding: 11px 16px 11px 0; border-bottom: 1px solid #E2E8F0; font-weight: 600; color: #475569; vertical-align: top; font-size: 12px; letter-spacing: 0.4px; text-transform: uppercase;">
            ${escapeHtml(row.label)}
          </td>
          <td style="width: 62%; padding: 11px 0; border-bottom: 1px solid #E2E8F0; color: #0D1117; vertical-align: top; font-size: 14px; font-weight: 500; word-break: break-word;">
            ${valueHtml}
          </td>
        </tr>
      `;
    })
    .join("");

  const websiteUrl = (
    options.publicBaseUrl || "https://between-you.vercel.app"
  ).replace(/\/$/, "");
  const websiteDisplay = websiteUrl.replace(/^https?:\/\//, "");
  const thankYouCardUrl = `${websiteUrl}/images/email-thank-you.jpg`;

  const cleanDigits = normalizeWhatsAppDigits(options.senderPhone);
  const waHref =
    cleanDigits.length >= 10
      ? `https://wa.me/${cleanDigits}?text=${encodeURIComponent(
          `Hello ${options.senderName},\n\nThank you for reaching out to ${siteConfig.companyName}! We have received your requirement and our team will connect with you shortly.\n\nWhatever You Need. We're Between You.\n${thankYouCardUrl}`
        )}`
      : "";

  const mailtoSubject = encodeURIComponent(
    `Re: ${options.title} — ${siteConfig.companyName}`
  );
  const mailtoBody = encodeURIComponent(
    `Hello ${options.senderName},\n\nThank you for reaching out to ${siteConfig.companyName}! We have received your requirement and our team will review it shortly.\n\nWhatever You Need. We're Between You.\n${thankYouCardUrl}\n\nWarm regards,\nTeam ${siteConfig.companyName}\n${websiteUrl}`
  );
  const mailtoHref = `mailto:${options.senderEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;
  const telHref = `tel:${options.senderPhone.replace(/\s+/g, "")}`;

  return `
  <!doctype html>
  <html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light only" />
    <meta name="supported-color-schemes" content="light only" />
    <title>${escapeHtml(options.title)} — ${escapeHtml(siteConfig.companyName)}</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #D6DDE6;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#D6DDE6" style="background-color: #D6DDE6; padding: 28px 12px; font-family: Arial, Helvetica, sans-serif; color: #0D1117; line-height: 1.55;">
      <tr>
        <td align="center">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #BDC7D6; border-collapse: collapse;">
            <!-- Top Signal Emerald Hairline -->
            <tr>
              <td height="3" bgcolor="#34D399" style="background-color: #34D399; font-size: 1px; line-height: 3px;">&nbsp;</td>
            </tr>

            <!-- Obsidian Brand Header -->
            <tr>
              <td bgcolor="#0D1117" style="background-color: #0D1117; padding: 24px 28px 22px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                  <tr>
                    <td style="vertical-align: middle;">
                      ${renderLogoHeader(options.logoMode, options.publicBaseUrl)}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top: 14px;">
                      <span style="display: inline-block; background-color: #151C26; border: 1px solid #34D399; color: #34D399; padding: 4px 10px; font-size: 10px; font-weight: 700; letter-spacing: 1.4px; text-transform: uppercase;">
                        ${escapeHtml(options.badge)}
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Sender Summary Band -->
            <tr>
              <td bgcolor="#151C26" style="background-color: #151C26; padding: 22px 28px; border-top: 1px solid #243041;">
                <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.6px; color: #94A3B8;">
                  ${escapeHtml(options.title)}
                </div>
                <div style="margin-top: 6px; font-size: 22px; font-weight: 700; letter-spacing: -0.3px; color: #E5ECF4;">
                  ${escapeHtml(options.senderName)}
                </div>
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top: 10px; font-size: 13px; color: #CBD5E1;">
                  <tr>
                    <td style="padding-bottom: 4px;">
                      <span style="color: #94A3B8; font-weight: 600;">Email:</span>&nbsp;
                      <a href="${escapeHtml(mailtoHref)}" style="color: #E5ECF4; text-decoration: none; border-bottom: 1px solid #34D399;">${escapeHtml(options.senderEmail)}</a>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span style="color: #94A3B8; font-weight: 600;">Phone:</span>&nbsp;
                      <a href="${escapeHtml(telHref)}" style="color: #E5ECF4; text-decoration: none; border-bottom: 1px solid #34D399;">${escapeHtml(options.senderPhone)}</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Structured Details Table -->
            <tr>
              <td bgcolor="#FFFFFF" style="background-color: #FFFFFF; padding: 22px 28px 8px 28px;">
                <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.6px; color: #475569; padding-bottom: 10px; border-bottom: 2px solid #0D1117;">
                  Submission Details
                </div>
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse: collapse; table-layout: fixed;">
                  ${renderedRows}
                </table>
              </td>
            </tr>

            <!-- Requirement / Message Block -->
            <tr>
              <td bgcolor="#FFFFFF" style="background-color: #FFFFFF; padding: 18px 28px 20px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse: collapse;">
                  <tr>
                    <td bgcolor="#F1F5F9" style="background-color: #F1F5F9; border-left: 3px solid #0D9F6E; padding: 16px 18px;">
                      <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.4px; color: #0D9F6E; margin-bottom: 8px;">
                        ${escapeHtml(options.messageTitle)}
                      </div>
                      <div style="font-size: 14px; color: #0D1117; line-height: 1.6; white-space: pre-wrap; word-break: break-word;">${escapeHtml(options.messageBody)}</div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Quick Reply Actions (Strict One-Line Side-by-Side) -->
            <tr>
              <td bgcolor="#FFFFFF" style="background-color: #FFFFFF; padding: 4px 28px 24px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse: collapse;">
                  <tr>
                    <td width="${waHref ? "49%" : "100%"}" style="padding-right: ${waHref ? "6px" : "0"};">
                      <a href="${escapeHtml(mailtoHref)}" style="display: block; text-align: center; background-color: #0D1117; color: #FFFFFF; text-decoration: none; padding: 12px 10px; font-size: 11px; font-weight: 700; letter-spacing: 0.9px; text-transform: uppercase; white-space: nowrap;">
                        Reply by Email &rarr;
                      </a>
                    </td>
                    ${
                      waHref
                        ? `
                    <td width="49%" style="padding-left: 6px;">
                      <a href="${escapeHtml(waHref)}" style="display: block; text-align: center; background-color: #0D9F6E; color: #FFFFFF; text-decoration: none; padding: 12px 10px; font-size: 11px; font-weight: 700; letter-spacing: 0.9px; text-transform: uppercase; white-space: nowrap;">
                        Open WhatsApp &rarr;
                      </a>
                    </td>`
                        : ""
                    }
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Attached Brand Thank You Card (JPG) -->
            <tr>
              <td bgcolor="#FFFFFF" style="background-color: #FFFFFF; padding: 0 28px 26px 28px;">
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom: 10px;">
                  <tr>
                    <td style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.4px; color: #64748B; padding-right: 10px;">
                      Thank You Card (JPG)
                    </td>
                    <td align="right" style="white-space: nowrap;">
                      <a href="${escapeHtml(thankYouCardUrl)}" download="between-you-thank-you.jpg" style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #0D9F6E; text-decoration: none; white-space: nowrap;">
                        Download JPG &darr;
                      </a>
                    </td>
                  </tr>
                </table>
                <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border: 1px solid #CBD3DF; border-collapse: collapse;">
                  <tr>
                    <td bgcolor="#0D1117" style="background-color: #0D1117; padding: 0;">
                      ${renderThankYouBanner(options.logoMode, websiteUrl)}
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Brand Footer -->
            <tr>
              <td bgcolor="#E1E7EF" style="background-color: #E1E7EF; border-top: 1px solid #CBD3DF; padding: 18px 28px; font-size: 12px; color: #334155; line-height: 1.6;">
                <div style="font-weight: 700; color: #0D1117; letter-spacing: 0.4px;">
                  ${escapeHtml(siteConfig.companyName)}
                </div>
                <div style="margin-top: 3px; font-size: 11px; color: #475569;">
                  Online services available across India. Location-based services subject to partner availability.
                </div>
                <div style="margin-top: 8px; font-size: 11px; color: #475569;">
                  <a href="${escapeHtml(websiteUrl)}" style="color: #0D9F6E; text-decoration: none; font-weight: 600;">${escapeHtml(websiteDisplay)}</a>
                  &nbsp;&middot;&nbsp;
                  Click <strong>Reply</strong> in your inbox to respond directly to ${escapeHtml(options.senderName)}.
                </div>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
}
