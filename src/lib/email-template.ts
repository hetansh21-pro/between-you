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
      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="vertical-align: middle; padding-right: 12px;">
            <img src="cid:betweenyou-icon" alt="" width="34" height="26" style="display: block; border: 0; height: 26px; width: auto;" />
          </td>
          <td style="vertical-align: middle;">
            <img src="cid:betweenyou-wordmark" alt="${escapeHtml(siteConfig.companyName)}" width="178" height="18" style="display: block; border: 0; height: 18px; width: auto;" />
          </td>
        </tr>
      </table>
    `;
  }

  if (logoMode === "url" && publicBaseUrl) {
    const cleanBase = publicBaseUrl.replace(/\/$/, "");
    return `
      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="vertical-align: middle; padding-right: 12px;">
            <img src="${escapeHtml(cleanBase)}/images/header-icon.png" alt="" width="34" height="26" style="display: block; border: 0; height: 26px; width: auto;" />
          </td>
          <td style="vertical-align: middle;">
            <img src="${escapeHtml(cleanBase)}/images/logo-wordmark.png" alt="${escapeHtml(siteConfig.companyName)}" width="178" height="18" style="display: block; border: 0; height: 18px; width: auto;" />
          </td>
        </tr>
      </table>
    `;
  }

  // Fallback pure-HTML table logo (zero images blocked across any email client)
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" border="0">
      <tr>
        <td style="vertical-align: middle; padding-right: 12px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="32" style="width: 32px;">
            <tr><td height="3" style="padding:0;"><table role="presentation" cellpadding="0" cellspacing="0" width="21" bgcolor="#0033FC"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:9px;"><table role="presentation" cellpadding="0" cellspacing="0" width="23" bgcolor="#0033FC"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding:0;"><table role="presentation" cellpadding="0" cellspacing="0" width="21" bgcolor="#0033FC"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:7px;"><table role="presentation" cellpadding="0" cellspacing="0" width="25" bgcolor="#15A82B"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:7px;"><table role="presentation" cellpadding="0" cellspacing="0" width="25" bgcolor="#0033FC"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
            <tr><td height="2" style="font-size:1px;line-height:2px;">&nbsp;</td></tr>
            <tr><td height="3" style="padding-left:7px;"><table role="presentation" cellpadding="0" cellspacing="0" width="25" bgcolor="#0033FC"><tr><td height="3" style="font-size:1px;line-height:3px;">&nbsp;</td></tr></table></td></tr>
          </table>
        </td>
        <td style="vertical-align: middle; font-family: Arial, Helvetica, sans-serif; font-size: 18px; font-weight: 800; letter-spacing: 1px; color: #0A0C10;">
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
        ? `<a href="${escapeHtml(row.href)}" style="color: #2548B8; text-decoration: none; font-weight: 600;">${escapeHtml(row.value)}</a>`
        : escapeHtml(row.value);

      return `
        <tr>
          <td style="padding: 9px 0; border-bottom: 1px solid #E6ECFA; font-weight: 600; color: #475569; width: 175px; vertical-align: top; font-size: 13px;">
            ${escapeHtml(row.label)}
          </td>
          <td style="padding: 9px 0; border-bottom: 1px solid #E6ECFA; color: #111827; vertical-align: top; font-size: 14px;">
            ${valueHtml}
          </td>
        </tr>
      `;
    })
    .join("");

  return `
  <div style="background-color: #F5F7FC; padding: 24px 12px; font-family: Arial, Helvetica, sans-serif; color: #111827; line-height: 1.55;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width: 620px; margin: 0 auto; background-color: #FFFFFF; border: 1px solid #CED8F5; border-radius: 12px; overflow: hidden;">
      <!-- Logo & Brand Header -->
      <tr>
        <td style="padding: 22px 28px; background-color: #FFFFFF; border-bottom: 2px solid #E6ECFA;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
            <tr>
              <td style="vertical-align: middle;">
                ${renderLogoHeader(options.logoMode, options.publicBaseUrl)}
              </td>
              <td align="right" style="vertical-align: middle;">
                <span style="display: inline-block; background-color: #F0FAF2; color: #1E8E33; border: 1px solid #B6E2BF; border-radius: 999px; padding: 4px 11px; font-size: 11px; font-weight: 700;">
                  ${escapeHtml(options.badge)}
                </span>
              </td>
            </tr>
          </table>
        </td>
      </tr>

      <!-- Prominent Sender Summary Banner -->
      <tr>
        <td style="padding: 20px 28px; background-color: #13245E; color: #FFFFFF;">
          <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #A6B9EB;">
            ${escapeHtml(options.title)}
          </div>
          <div style="margin-top: 6px; font-size: 22px; font-weight: 700; color: #FFFFFF;">
            ${escapeHtml(options.senderName)}
          </div>
          <div style="margin-top: 6px; font-size: 13px; color: #E6ECFA;">
            Email: <a href="mailto:${escapeHtml(options.senderEmail)}" style="color: #FFFFFF; text-decoration: underline;">${escapeHtml(options.senderEmail)}</a>
            &nbsp;&nbsp;&bull;&nbsp;&nbsp;
            Phone: <a href="tel:${escapeHtml(options.senderPhone.replace(/\s+/g, ""))}" style="color: #FFFFFF; text-decoration: underline;">${escapeHtml(options.senderPhone)}</a>
          </div>
        </td>
      </tr>

      <!-- Structured Submission Table -->
      <tr>
        <td style="padding: 22px 28px 10px 28px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="border-collapse: collapse;">
            ${renderedRows}
          </table>
        </td>
      </tr>

      <!-- Message / Requirement Box -->
      <tr>
        <td style="padding: 14px 28px 24px 28px;">
          <div style="padding: 14px 16px; background-color: #F5F7FC; border-left: 4px solid #2548B8; border-radius: 0 8px 8px 0;">
            <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.6px; color: #2548B8; margin-bottom: 6px;">
              ${escapeHtml(options.messageTitle)}
            </div>
            <div style="font-size: 14px; color: #111827; white-space: pre-wrap;">${escapeHtml(options.messageBody)}</div>
          </div>
        </td>
      </tr>

      <!-- Footer -->
      <tr>
        <td style="padding: 14px 28px; background-color: #F5F7FC; border-top: 1px solid #E6ECFA; font-size: 12px; color: #475569;">
          Sent via <strong>${escapeHtml(siteConfig.companyName)}</strong> website form. Click <strong>Reply</strong> in your inbox to respond directly to ${escapeHtml(options.senderName)}.
        </td>
      </tr>
    </table>
  </div>
  `;
}
