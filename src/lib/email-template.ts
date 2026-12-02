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

function renderLogoHeader(
  logoMode: BrandedEmailOptions["logoMode"],
  publicBaseUrl?: string
): string {
  if (logoMode === "cid") {
    return `
      <img src="cid:betweenyou-email-logo" alt="${escapeHtml(siteConfig.companyName)}" width="250" height="48" style="display: block; border: 0; border-radius: 8px; max-width: 100%; height: auto;" />
    `;
  }

  if (logoMode === "url" && publicBaseUrl) {
    const cleanBase = publicBaseUrl.replace(/\/$/, "");
    return `
      <img src="${escapeHtml(cleanBase)}/images/email-logo.png" alt="${escapeHtml(siteConfig.companyName)}" width="250" height="48" style="display: block; border: 0; border-radius: 8px; max-width: 100%; height: auto;" />
    `;
  }

  // Fallback pure-HTML table logo inside explicit white pill (single-line, dark-mode safe)
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="background-color: #FFFFFF; border-radius: 8px; padding: 8px 12px;">
      <tr>
        <td style="vertical-align: middle; padding-right: 10px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="28" style="width: 28px;">
            <tr><td height="3" style="padding:0;"><table role="presentation" cellpadding="0" cellspacing="0" width="18" bgcolor="#0033FC"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:8px;"><table role="presentation" cellpadding="0" cellspacing="0" width="20" bgcolor="#0033FC"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding:0;"><table role="presentation" cellpadding="0" cellspacing="0" width="18" bgcolor="#0033FC"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:6px;"><table role="presentation" cellpadding="0" cellspacing="0" width="22" bgcolor="#15A82B"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:6px;"><table role="presentation" cellpadding="0" cellspacing="0" width="22" bgcolor="#0033FC"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:6px;"><table role="presentation" cellpadding="0" cellspacing="0" width="22" bgcolor="#0033FC"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
          </table>
        </td>
        <td style="vertical-align: middle; font-family: Arial, Helvetica, sans-serif; font-size: 17px; font-weight: 800; letter-spacing: 0.8px; color: #0A0C10; white-space: nowrap;">
          BETWEEN YOU
        </td>
      </tr>
    </table>
  `;
}

export function buildBrandedNotificationHtml(options: BrandedEmailOptions): string {
  const renderedRows = options.rows
    .map((row) => {
      const valueHtml = row.href
        ? `<a href="${escapeHtml(row.href)}" style="color: #2548B8; text-decoration: none; font-weight: 600; word-break: break-word;">${escapeHtml(row.value)}</a>`
        : escapeHtml(row.value);

      return `
        <tr>
          <td style="width: 42%; padding: 10px 14px 10px 0; border-bottom: 1px solid #E6ECFA; font-weight: 600; color: #475569; vertical-align: top; font-size: 13px;">
            ${escapeHtml(row.label)}
          </td>
          <td style="width: 58%; padding: 10px 0; border-bottom: 1px solid #E6ECFA; color: #111827; vertical-align: top; font-size: 14px; word-break: break-word;">
            ${valueHtml}
          </td>
        </tr>
      `;
    })
    .join("");

  return `
  <!doctype html>
  <html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light only" />
    <meta name="supported-color-schemes" content="light only" />
  </head>
  <body style="margin: 0; padding: 0; background-color: #F5F7FC;">
    <div style="background-color: #F5F7FC; padding: 20px 10px; font-family: Arial, Helvetica, sans-serif; color: #111827; line-height: 1.55;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #CED8F5; border-radius: 12px; overflow: hidden;">
        <!-- Logo & Capsule Header (Stacked cleanly for mobile & dark-mode safety) -->
        <tr>
          <td bgcolor="#FFFFFF" style="padding: 20px 24px 18px 24px; background-color: #FFFFFF; border-bottom: 2px solid #E6ECFA;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
              <tr>
                <td style="padding-bottom: 12px;">
                  ${renderLogoHeader(options.logoMode, options.publicBaseUrl)}
                </td>
              </tr>
              <tr>
                <td>
                  <span style="display: inline-block; background-color: #1E8E33; color: #FFFFFF; border-radius: 999px; padding: 5px 14px; font-size: 11px; font-weight: 700; letter-spacing: 0.4px; white-space: nowrap; text-align: center;">
                    ${escapeHtml(options.badge)}
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- Prominent Sender Summary Banner -->
        <tr>
          <td bgcolor="#13245E" style="padding: 20px 24px; background-color: #13245E; color: #FFFFFF;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #A6B9EB;">
              ${escapeHtml(options.title)}
            </div>
            <div style="margin-top: 6px; font-size: 22px; font-weight: 700; color: #FFFFFF;">
              ${escapeHtml(options.senderName)}
            </div>
            <div style="margin-top: 8px; font-size: 13px; color: #E6ECFA; line-height: 1.6;">
              <div>Email: <a href="mailto:${escapeHtml(options.senderEmail)}" style="color: #FFFFFF; text-decoration: underline;">${escapeHtml(options.senderEmail)}</a></div>
              <div>Phone: <a href="tel:${escapeHtml(options.senderPhone.replace(/\s+/g, ""))}" style="color: #FFFFFF; text-decoration: underline;">${escapeHtml(options.senderPhone)}</a></div>
            </div>
          </td>
        </tr>

        <!-- Structured Submission Table -->
        <tr>
          <td bgcolor="#FFFFFF" style="padding: 18px 24px 10px 24px; background-color: #FFFFFF;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse: collapse; table-layout: fixed;">
              ${renderedRows}
            </table>
          </td>
        </tr>

        <!-- Message / Requirement Box -->
        <tr>
          <td bgcolor="#FFFFFF" style="padding: 12px 24px 22px 24px; background-color: #FFFFFF;">
            <div style="padding: 14px 16px; background-color: #F5F7FC; border-left: 4px solid #2548B8; border-radius: 0 8px 8px 0;">
              <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: #2548B8; margin-bottom: 6px;">
                ${escapeHtml(options.messageTitle)}
              </div>
              <div style="font-size: 14px; color: #111827; white-space: pre-wrap; word-break: break-word;">${escapeHtml(options.messageBody)}</div>
            </div>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td bgcolor="#F5F7FC" style="padding: 14px 24px; background-color: #F5F7FC; border-top: 1px solid #E6ECFA; font-size: 12px; color: #475569;">
            Sent via <strong>${escapeHtml(siteConfig.companyName)}</strong> website form. Click <strong>Reply</strong> in your inbox to respond directly to ${escapeHtml(options.senderName)}.
          </td>
        </tr>
      </table>
    </div>
  </body>
  </html>
  `;
}
