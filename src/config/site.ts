const rawWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919662451104";

export const siteConfig = {
  companyName: process.env.NEXT_PUBLIC_COMPANY_NAME || "Between You",
  tagline: "Whatever You Need. We're Between You.",
  altHeadline: "Your Requirements. Our Connections. Better Solutions.",
  description:
    "We simplify the way people and businesses get things done. Starting across Gujarat with plans to expand nationwide, we connect you with the right professionals and manage the process from requirement to delivery.",
  whatsappNumber: rawWhatsApp.replace(/\D/g, ""),
  businessEmail: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "patelhetansh21@gmail.com",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "https://yourcompany.in").replace(/\/$/, ""),
  location: "Gujarat, India (Expanding Across India)",
  defaultWhatsAppMessage:
    "Hello! I visited your website and would like to discuss a requirement. Please help me with the details.",
  emailSubject: "Business Service Enquiry",
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Become a Partner", href: "/become-a-partner" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
