# LAPlandscaping — CLAUDE.md

## Project Overview

**Client:** LAPlandscaping — hardscape and irrigation contractor  
**Location:** Mecklenburg County, North Carolina  
**Service cities:** Charlotte, Huntersville, Cornelius, Davidson, Matthews  
**Primary goal:** Rank #1 on Google for hardscape and irrigation in all 5 cities. Generate maximum daily leads.  
**Stack:** Next.js 15 (App Router) · Tailwind CSS v4 · shadcn/ui (Base UI) · TypeScript · React Hook Form + Zod

---

## The #1 Rule: No Prices, Anywhere

**Never display prices on any page, in any component, in any copy.** Every project is custom-quoted.
- No price ranges, no "starting at," no ballpark figures
- The only call-to-action is "Get Free Quote" or "Request Free Estimate"
- Lead capture forms are the revenue engine — protect them

---

## SEO Rules (Non-Negotiable)

### Title Tag Formula
```
[Service] [City] NC | [Secondary Keyword] | LAPlandscaping
```
Examples:
- `Hardscape Contractor Charlotte NC | Paver Patios, Retaining Walls | LAPlandscaping`
- `Irrigation Contractor Huntersville NC | Sprinkler Installation & Repair | LAPlandscaping`
- `Paver Patios Charlotte NC | Mecklenburg County | LAPlandscaping`

Rules:
- Max 60 characters
- City + state in every title
- Primary keyword first
- Never just "Home" or "Services"

### Meta Description Formula
```
[Primary service] in [City], NC. [Secondary services]. [Trust signal]. Call [phone] for a free quote.
```
- 150–160 characters
- Must include: city name, state abbreviation (NC), phone number, "free quote"
- Never generic — every page has a unique description

### H1 Rules
- One H1 per page
- Must include the target city + service keyword
- Examples: `Hardscape Contractor in Huntersville, NC` / `Paver Patios Charlotte, NC`

### URL Structure
City pages use flat, keyword-rich URLs — never nested:
```
✅ /hardscape-contractor-charlotte-nc
✅ /irrigation-contractor-huntersville-nc
❌ /charlotte/hardscape
❌ /services/hardscape/charlotte
```

Service pages:
```
✅ /services/paver-patios
✅ /services/irrigation-installation
```

### Canonical URLs
Every page must export `alternates: { canonical: "..." }` in its metadata.
Use the `buildMetadata()` helper in `src/lib/seo.ts` — it handles canonical automatically.

### Schema Markup (Required on Every Page)
- **Homepage:** `LocalBusiness` schema (auto-injected in root layout) + `FAQPage` schema
- **City pages:** `Service` schema + `BreadcrumbList` schema (via `CityPageTemplate`)
- **Service pages:** `Service` schema + `BreadcrumbList` (via `ServicePageTemplate`)
- **FAQ page:** `FAQPage` schema with all questions

Use `<JsonLd data={...} />` from `src/components/seo/JsonLd.tsx`.
Build schema objects with helpers in `src/lib/schema.ts`.

### Internal Linking Rules
- Every city page links to all 10 service pages
- Every service page links back to all 5 city pages (hardscape or irrigation)
- Homepage links to all city pages and all service pages
- Footer contains links to all city and service pages
- Never create orphan pages

---

## Page Requirements

### Every Page Must Have
1. `export const metadata: Metadata` with title, description, canonical
2. Phone number click-to-call (`href={SITE_CONFIG.phoneHref}`) visible in hero or near top
3. A lead capture form (`<LeadForm />`) — embedded on page, never external link
4. `<TrustBar />` or equivalent trust signals
5. Relevant JSON-LD schema
6. Internal links to related city pages and/or service pages

### City Landing Pages (10 total)
Template: `src/components/city/CityPageTemplate.tsx`

Required sections (in order):
1. Hero with city name in H1, phone CTA, badge
2. TrustBar
3. Intro text (150+ words with city name, county, neighborhoods)
4. Services list for that service type
5. Neighborhoods served (from `cities.ts`)
6. Lead form (pre-filled with city)
7. Related service cards
8. Reviews widget
9. City-specific FAQ (3–5 questions mentioning the city)
10. Final CTA section

City data lives in `src/data/cities.ts`. Add neighborhoods and descriptions there.

### Service Pages (10 total)
Template: `src/components/service/ServicePageTemplate.tsx`

Required sections:
1. Hero with service name in H1
2. TrustBar
3. Service description (from `services.ts`)
4. Benefits list (from `services.ts`)
5. Cities served (with links to relevant city pages)
6. Lead form (pre-filled with service)
7. Service-specific FAQ
8. Reviews widget
9. Final CTA section

Service data lives in `src/data/services.ts`. Add FAQs and benefits there.

---

## Top 30 Keywords to Target

### Charlotte (Primary Market)
1. hardscape contractor Charlotte NC
2. paver patio installation Charlotte NC
3. retaining wall contractor Charlotte NC
4. outdoor living space Charlotte NC
5. paver driveway Charlotte NC
6. outdoor kitchen contractor Charlotte NC
7. fire pit installation Charlotte NC
8. irrigation company Charlotte NC
9. sprinkler system installation Charlotte NC
10. sod installation Charlotte NC

### Huntersville / Lake Norman (High Priority — Underserved)
11. hardscape contractor Huntersville NC
12. paver patio Huntersville NC
13. retaining wall Huntersville NC
14. irrigation contractor Huntersville NC
15. sprinkler system Huntersville NC

### Cornelius (High Priority — Underserved)
16. hardscape contractor Cornelius NC
17. paver patio Cornelius NC
18. irrigation system Cornelius NC

### Davidson (Medium Priority)
19. hardscape contractor Davidson NC
20. outdoor living space Davidson NC
21. irrigation company Davidson NC

### Matthews (Medium Priority)
22. hardscape contractor Matthews NC
23. retaining wall Matthews NC
24. irrigation company Matthews NC

### High-Intent Long-Tail
25. hardscape and irrigation contractor Charlotte NC
26. landscape contractor Mecklenburg County NC
27. outdoor living contractor Lake Norman NC
28. irrigation repair Charlotte NC
29. sprinkler winterization Charlotte NC
30. outdoor kitchen contractor Huntersville NC

---

## Data Files — Source of Truth

### `src/data/cities.ts`
Defines all 5 service cities with:
- `name`, `slug`, `county`, `state`, `stateAbbr`, `zip`
- `description` — 1–2 sentences used in city pages
- `neighborhoods` — list of specific neighborhoods (shows in "Neighborhoods We Serve" section)
- `hardscapeSlug` / `irrigationSlug` — the URL slugs

To add a city: add an entry to the `cities` array.

### `src/data/services.ts`
Defines all 10 services with:
- `name`, `slug`, `shortDescription`, `longDescription`
- `icon` — emoji used in service cards
- `category` — `"hardscape"` | `"irrigation"` | `"landscape"`
- `keywords` — target keywords for this service
- `benefits` — bullet list for the service page
- `faqs` — FAQ items specific to this service

To add a service: add an entry to the `services` array.

### `src/lib/seo.ts`
- `SITE_CONFIG` — phone, email, URL, service areas. Update phone number here first.
- `buildMetadata()` — use this for all page metadata
- `cityHardscapeTitle/Description()` — title/description generators for city hardscape pages
- `cityIrrigationTitle/Description()` — generators for city irrigation pages
- `serviceTitle/Description()` — generators for service pages

**First thing to update:** Replace `SITE_CONFIG.phone` with the real phone number.

---

## Lead Capture Rules

### Form: `src/components/sections/LeadForm.tsx`
- Always embedded on page — never link to external JotForm/Yardbook/etc.
- Fields: First Name, Last Name, Phone, Email, City (dropdown), Service (dropdown), Message
- All fields validated with Zod schema before submission
- Submission POSTs to `/api/lead` (internal Next.js route)
- Shows success message after submit — never redirects away

### API: `src/app/api/lead/route.ts`
- Validates schema server-side
- Currently logs to console — TODO: integrate with email/CRM
- **CRM integration options:** Resend (email), GoHighLevel, HubSpot, or Zapier webhook
- Never lose a lead silently — add error alerting before production

### Pre-filling the form
City pages pass `defaultCity={city.name}` to `<LeadForm />`.
Service pages pass `defaultService={service.name}` to `<LeadForm />`.
This reduces friction and increases conversion rate.

---

## Components Reference

| Component | Location | Purpose |
|---|---|---|
| `Header` | `components/layout/Header.tsx` | Sticky nav with phone CTA, service + city dropdowns |
| `Footer` | `components/layout/Footer.tsx` | Full footer with all service/city links |
| `Hero` | `components/sections/Hero.tsx` | Hero section with H1, subheading, CTA buttons, star rating |
| `TrustBar` | `components/sections/TrustBar.tsx` | 4-column trust signals (Licensed, Experience, On-time, Satisfaction) |
| `LeadForm` | `components/sections/LeadForm.tsx` | Lead capture form with validation |
| `ReviewsWidget` | `components/sections/ReviewsWidget.tsx` | 6-card review grid with star ratings |
| `FAQSection` | `components/sections/FAQSection.tsx` | Accordion FAQ with Base UI |
| `CityPageTemplate` | `components/city/CityPageTemplate.tsx` | Full city landing page layout |
| `ServicePageTemplate` | `components/service/ServicePageTemplate.tsx` | Full service page layout |
| `JsonLd` | `components/seo/JsonLd.tsx` | Injects JSON-LD script tags |

---

## Competitor Intelligence

### Who to Beat
1. **E&H Hardscape** (`ehhardscape.com`) — Charlotte + suburbs. Weakness: no irrigation, split focus on SC markets.
2. **Greystone Hardscapes** (`greystonehardscapes.com`) — South Charlotte only. Does NOT cover Huntersville/Cornelius/Davidson.
3. **Queen City Hardscapes** (`queencityhardscapes.com`) — Charlotte focused. No irrigation, no Lake Norman coverage.
4. **Huntersville Irrigation Repair** (`huntersvilleirrigationrepair.com`) — Exact-match domain advantage. Weakness: repair only, no install, no hardscape, minimal content.

### Competitive Gap to Exploit
**The Lake Norman corridor (Huntersville, Cornelius, Davidson) is the least competitive, most affluent market in Mecklenburg County.** No single strong hardscape + irrigation contractor owns it. Two city pages with 500+ words each = potential #1 ranking in 60–90 days.

---

## Performance Rules

- All images must be WebP format with keyword-rich `alt` text
  - Pattern: `alt="paver-patio-huntersville-nc"` or descriptive equivalent
- Use Next.js `<Image />` component — never `<img>` tags
- Hero images must have `priority` prop (LCP optimization)
- Target page load under 3 seconds on mobile (test with PageSpeed Insights)
- Tailwind v4 — no `tailwind.config.js`. All theme customization in `globals.css` using `@theme`

---

## Content Guidelines

### Page Copy Rules
- Minimum 300 words of unique body copy per city page
- Each city page must mention: city name, county name, at least 3 neighborhoods, specific services
- Each service page must mention: service name, all 5 cities, benefits, materials/brands used
- Blog posts: minimum 600 words, target one primary keyword per post

### What to Never Write
- Prices of any kind (ranges, minimums, estimates)
- Promises of specific timelines without caveat
- Claims about being "#1" without review data to back it up
- Generic placeholder text — replace before launch

---

## Launch Checklist

Before going live:
- [ ] Replace `(704) 555-0100` in `src/lib/seo.ts` with real phone number
- [ ] Replace `info@laplandscaping.com` with real email
- [ ] Replace `https://laplandscaping.com` in `src/lib/seo.ts` with real domain
- [ ] Add real project photos to `public/images/` — replace gallery placeholders
- [ ] Add `public/images/logo.png` and `public/images/logo-white.png`
- [ ] Add `public/images/hero-bg.jpg` (high-quality outdoor project photo)
- [ ] Add `public/images/og-default.jpg` (1200×630 OG image)
- [ ] Wire `/api/lead` to email service (Resend recommended)
- [ ] Set real Google Search Console verification code in `layout.tsx`
- [ ] Submit sitemap to Google Search Console: `yourdomain.com/sitemap.xml`
- [ ] Set up Google Business Profile with correct NAP matching site
- [ ] Build 20+ Google reviews before launch (text every past customer)
- [ ] Install on Vercel or similar (not GoDaddy shared hosting)

---

## File Structure

```
src/
  app/
    page.tsx                              # Homepage
    layout.tsx                            # Root layout (Header + Footer + LocalBusiness schema)
    sitemap.ts                            # Auto-generated XML sitemap
    robots.ts                             # robots.txt
    api/lead/route.ts                     # Lead capture API endpoint
    contact/page.tsx
    about/page.tsx
    gallery/page.tsx
    reviews/page.tsx
    faq/page.tsx
    blog/page.tsx
    # City landing pages (10 pages)
    hardscape-contractor-charlotte-nc/page.tsx
    irrigation-contractor-charlotte-nc/page.tsx
    hardscape-contractor-huntersville-nc/page.tsx
    irrigation-contractor-huntersville-nc/page.tsx
    hardscape-contractor-cornelius-nc/page.tsx
    irrigation-contractor-cornelius-nc/page.tsx
    hardscape-contractor-davidson-nc/page.tsx
    irrigation-contractor-davidson-nc/page.tsx
    hardscape-contractor-matthews-nc/page.tsx
    irrigation-contractor-matthews-nc/page.tsx
    # Service pages (10 pages)
    services/paver-patios/page.tsx
    services/retaining-walls/page.tsx
    services/outdoor-kitchens/page.tsx
    services/paver-driveways/page.tsx
    services/fire-pits/page.tsx
    services/outdoor-living-spaces/page.tsx
    services/irrigation-installation/page.tsx
    services/irrigation-repair/page.tsx
    services/irrigation-winterization/page.tsx
    services/sod-installation/page.tsx
  components/
    layout/Header.tsx
    layout/Footer.tsx
    sections/Hero.tsx
    sections/TrustBar.tsx
    sections/LeadForm.tsx
    sections/ReviewsWidget.tsx
    sections/FAQSection.tsx
    city/CityPageTemplate.tsx
    service/ServicePageTemplate.tsx
    seo/JsonLd.tsx
    ui/                                   # shadcn/ui components
  data/
    cities.ts                             # All city data — edit here to update city pages
    services.ts                           # All service data — edit here to update service pages
  lib/
    seo.ts                                # Metadata helpers + SITE_CONFIG (update phone here)
    schema.ts                             # JSON-LD schema builders
    utils.ts                              # shadcn cn() utility
```
