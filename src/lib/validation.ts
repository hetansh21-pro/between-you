import { isCategoryLocked } from "@/data/services";

export interface EnquiryPayload {
  fullName: string;
  email: string;
  phone: string;
  customerType: "Individual" | "Business";
  serviceCategory: string;
  specificService?: string;
  serviceModel?: string;
  projectTimeline?: string;
  expectedDeliverables?: string;
  matchingPreferences?: string;
  requirementDescription: string;
  approximateBudget: string;
  preferredContactMethod: "WhatsApp" | "Phone Call" | "Email";
}

export interface PartnerPayload {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  city: string;
  partnerCategory: string;
  servicesOffered: string;
  experience: string;
  websiteUrl?: string;
  introduction: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function validateEnquiryPayload(data: Partial<EnquiryPayload>): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!data.fullName?.trim() || data.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!data.email?.trim() || !isValidEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!data.phone?.trim() || !isValidPhone(data.phone)) {
    errors.phone = "Please enter a valid phone number (at least 10 digits).";
  }
  if (data.customerType !== "Individual" && data.customerType !== "Business") {
    errors.customerType = "Please select Individual or Business.";
  }
  if (!data.serviceCategory?.trim()) {
    errors.serviceCategory = "Please select a service category.";
  } else if (isCategoryLocked(data.serviceCategory)) {
    errors.serviceCategory =
      "This service category is opening in the future soon. Please select an active category.";
  }
  if (!data.requirementDescription?.trim() || data.requirementDescription.trim().length < 10) {
    errors.requirementDescription = "Please describe your requirement (at least 10 characters).";
  }
  if (data.serviceModel === "Managed Project Delivery") {
    if (!data.projectTimeline?.trim()) {
      errors.projectTimeline = "Please specify your target timeline.";
    }
    if (!data.expectedDeliverables?.trim()) {
      errors.expectedDeliverables = "Please share expected deliverables for your project.";
    }
  }
  if (data.serviceModel === "Professional Network Access") {
    if (!data.matchingPreferences?.trim()) {
      errors.matchingPreferences = "Please share your partner matching preferences.";
    }
  }
  if (!data.approximateBudget?.trim()) {
    errors.approximateBudget = "Please select or enter an approximate budget.";
  }
  if (
    data.preferredContactMethod !== "WhatsApp" &&
    data.preferredContactMethod !== "Phone Call" &&
    data.preferredContactMethod !== "Email"
  ) {
    errors.preferredContactMethod = "Please choose a preferred contact method.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validatePartnerPayload(data: Partial<PartnerPayload>): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!data.name?.trim() || data.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!data.companyName?.trim()) {
    errors.companyName = "Please enter your company or studio name (or 'Independent').";
  }
  if (!data.email?.trim() || !isValidEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!data.phone?.trim() || !isValidPhone(data.phone)) {
    errors.phone = "Please enter a valid phone number (at least 10 digits).";
  }
  if (!data.city?.trim()) {
    errors.city = "Please enter your city.";
  }
  if (!data.partnerCategory?.trim()) {
    errors.partnerCategory = "Please select a partner category.";
  }
  if (!data.servicesOffered?.trim() || data.servicesOffered.trim().length < 5) {
    errors.servicesOffered = "Please describe the services or products you offer.";
  }
  if (!data.experience?.trim()) {
    errors.experience = "Please indicate your experience.";
  }
  if (data.websiteUrl?.trim()) {
    try {
      const normalized = data.websiteUrl.startsWith("http")
        ? data.websiteUrl
        : `https://${data.websiteUrl}`;
      new URL(normalized);
    } catch {
      errors.websiteUrl = "Please enter a valid website or portfolio URL.";
    }
  }
  if (!data.introduction?.trim() || data.introduction.trim().length < 15) {
    errors.introduction = "Please provide a short introduction (at least 15 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
