import { siteConfig } from "@/config/site";

/**
 * Builds a clean https://wa.me/<digits> URL without +, spaces, or hyphens.
 */
export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  const text = message?.trim() || siteConfig.defaultWhatsAppMessage;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

/**
 * Generates a service-specific WhatsApp message and URL.
 */
export function buildServiceWhatsAppUrl(serviceName: string, categoryName?: string): string {
  const scope = categoryName && categoryName !== serviceName
    ? `${serviceName} (${categoryName})`
    : serviceName;
  const message = `Hello! I visited your website and would like to enquire about ${scope}. Please help me with the details.`;
  return buildWhatsAppUrl(message);
}

/**
 * Builds a clickable mailto link with the standard enquiry subject.
 */
export function buildMailtoUrl(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  params.set("subject", subject || siteConfig.emailSubject);
  if (body) {
    params.set("body", body);
  }
  return `mailto:${siteConfig.businessEmail}?${params.toString().replace(/\+/g, "%20")}`;
}
