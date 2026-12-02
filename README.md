# Multi-Service Business Solutions Website

A responsive, SEO-ready, production Next.js (App Router + TypeScript + Tailwind CSS) website for a multi-industry Indian business solutions company operating across **Brokerage** and **Managed Service** models for both **individuals (B2C)** and **businesses (B2B)**.

## Key Features

- **All Core Pages & Sections**:
  - **Homepage (`/`)**: Hero, Introduction & 3 value pillars, 6 Service Category Cards, 4-Step How It Works, Brokerage vs. Managed Service engagement cards, 6 Benefits, Become a Partner banner, Final CTA, and Footer.
  - **Services Overview (`/services`)** & **6 Dedicated Service Category Pages (`/services/[slug]`)**: Interactive category filtering and search, unique SEO metadata per category, and individual WhatsApp enquiry links pre-filled with the exact selected service.
  - **How It Works (`/how-it-works`)**: Detailed 4-step workflow and Brokerage vs. Managed Service comparison.
  - **About Us (`/about`)**: Mission, Vision, Approach, and Business Model transparency.
  - **Become a Partner (`/become-a-partner`)**: Partner categories and validated Partner Application Form (`/api/partner`).
  - **Contact & Consultation (`/contact`)**: Validated Requirement Form (`/api/enquiry`) with URL parameter pre-fill (`?category=...&service=...&model=...`), direct WhatsApp link, clickable `mailto:` link, and honest fallback handling if automated email credentials are not configured in development.
  - **Legal & SEO**: `/privacy-policy`, `/terms-and-conditions`, dynamic `sitemap.xml`, and `robots.txt`.
- **Conversion-First WhatsApp & Email System**:
  - Floating bottom-right WhatsApp button (`WhatsAppButton`).
  - Clean `https://wa.me/<digits>` URL builder (no `+`, spaces, or hyphens).
  - Pre-filled service-specific WhatsApp messages on every category and individual service item.
  - Server-side Resend email integration + optional Supabase PostgreSQL lead persistence.

## Project Structure

```text
src/
  app/
    api/
      enquiry/route.ts      # Customer requirement submission API
      partner/route.ts      # Partner application submission API
    about/page.tsx
    become-a-partner/page.tsx
    contact/page.tsx
    how-it-works/page.tsx
    privacy-policy/page.tsx
    terms-and-conditions/page.tsx
    services/
      page.tsx
      [slug]/page.tsx
    globals.css
    layout.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    BrandLogo.tsx
    ContactForm.tsx
    CTASection.tsx
    Footer.tsx
    Hero.tsx
    Navbar.tsx
    PartnerForm.tsx
    ServiceCard.tsx
    ServiceGrid.tsx
    ServiceIcon.tsx
    ServicesExplorer.tsx
    WhatsAppButton.tsx
  config/
    site.ts                 # Centralized brand name, WhatsApp number, email, site URL
  data/
    services.ts             # 6 categories and 45+ services with SEO metadata
  lib/
    email.ts                # Dual server-side email delivery (Nodemailer Gmail/SMTP + Resend)
    supabase.ts             # Server-only Supabase client (uses service role key)
    validation.ts           # Shared client & server form validation
    whatsapp.ts             # WhatsApp & mailto URL builders
supabase/
  schema.sql                # PostgreSQL schema + RLS policies for Supabase
```

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` from `.env.example`:
   ```bash
   cp .env.example .env.local
   ```
   Configure your brand and contact details:
   - `NEXT_PUBLIC_COMPANY_NAME`: Your company name (e.g. `Between You`).
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`: WhatsApp number with country code, digits only (e.g. `919876543210`).
   - `NEXT_PUBLIC_BUSINESS_EMAIL`: Your public contact email address.
   - `NEXT_PUBLIC_SITE_URL`: Production domain (e.g. `https://yourcompany.in`).

3. Start the development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

> **Note on Development Email Fallback**: If `EMAIL_API_KEY` and Supabase credentials are not set in `.env.local`, the `/api/enquiry` and `/api/partner` routes will honestly return `transmitted: false` instead of showing a fake success message, and the UI will present pre-filled WhatsApp and Email fallback buttons so enquiries still reach you.

## Supabase Setup (Optional Lead Persistence)

1. Create a project on [Supabase](https://supabase.com/).
2. Open the **SQL Editor** and execute the contents of `supabase/schema.sql`.
3. Add these server-side environment variables to `.env.local` (and Vercel):
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (keep strictly server-side; never expose with `NEXT_PUBLIC_`)

## Email Delivery Setup (Gmail SMTP or Resend)

The API routes support both **Gmail/custom SMTP (`nodemailer`)** and **Resend** out of the box—switching later only requires changing environment variables (zero code changes).

### Option A: Gmail SMTP (Free, works immediately without a custom domain)
1. Enable **2-Step Verification** on your Google account and generate a 16-character **App Password** under Google Account Security.
2. Add these server-side environment variables to `.env.local` (and Vercel):
   - `SMTP_HOST=smtp.gmail.com`
   - `SMTP_PORT=465`
   - `SMTP_USER=yourgmail@gmail.com`
   - `SMTP_PASS=your-16-char-app-password`
   - `EMAIL_TO=yourgmail@gmail.com` (inbox receiving enquiries & partner applications)

### Option B: Resend API (Recommended once you connect a custom domain)
1. Create an API key on [Resend](https://resend.com/) and verify your sending domain.
2. Add these server-side environment variables:
   - `EMAIL_API_KEY`
   - `EMAIL_FROM` (e.g. `noreply@yourcompany.in`)
   - `EMAIL_TO` (inbox receiving enquiries and partner applications)

## Verification

Run typecheck, linting, and production build:

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploying to Vercel

1. Push the repository to GitHub / GitLab / Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/).
3. Configure all environment variables from `.env.example` in **Project Settings -> Environment Variables**.
4. Deploy. Next.js App Router, API routes, `sitemap.xml`, and `robots.txt` work out of the box on Vercel.
