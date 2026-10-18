# Agasthiyar Nadi Online (அகத்தியர் நாடி ஆன்லைன்)

> **"Ancient Wisdom. A Timeless Journey."**  
> A production-ready, accessible, mobile-first, and SEO-optimized website for **Agasthiyar Nadi Online**, offering traditional Tamil Nadi Astrology consultations inspired by the ancient palm-leaf manuscript (Olaichuvadi) lineage of Maharishi Agasthiyar.

---

## 1. Project Overview & Aesthetic Direction

This platform was built to transform traditional Nadi astrology consultation into a dignified, modern, trustworthy, and conversion-focused digital experience. Rather than generic astrology templates or exaggerated claims, the site reflects authentic South Indian heritage:

- **Curated Color Palette**:
  - Deep Plum (`#241D29`) & Midnight Plum (`#1A151E`)
  - Warm Ivory (`#F7F0E5`) & Soft Ivory (`#FAF6EE`)
  - Antique Gold (`#D9AD67`) & Bronze Accent (`#B38840`)
  - Temple Green (`#274A3B`) & Deep Forest (`#1B342A`)
  - Muted Charcoal (`#302B2B`)
- **Typography**: Classical serif headings (`Cinzel` / `Playfair Display`) paired with clean, accessible sans-serif typography (`Plus Jakarta Sans` / `Inter`).
- **Authentic Assets**: High-resolution, culturally accurate photography of South Indian Dravidian temple gopurams, authentic preserved palm-leaf manuscripts with ezhuthani stylus, historic temple tanks (teppakulam), and an antique gold emblem.
- **Ethical Integrity**: Absolute transparency—no fabricated 5-star badges, fake user counts, or fatalistic guaranteed prediction claims.

---

## 2. Technology Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router, Turbopack, React 19)
- **Language**: TypeScript (Strict Mode enabled)
- **Styling**: Tailwind CSS v4 with custom CSS variables & heritage tokens
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Backend Handlers**: Server-side Next.js Route Handlers (`/api/booking`, `/api/contact`)
- **Database (Ready)**: [Supabase](https://supabase.com/) PostgreSQL with Row-Level Security (RLS) migrations
- **Email (Ready)**: [Resend](https://resend.com/) for transactional notifications
- **Deployment**: [Vercel](https://vercel.com/)

---

## 3. Site Architecture & Pages Implemented

All 21 required routes are implemented with individual canonical tags, metadata, structured data, and responsive design:

| # | Route | Purpose & Description |
|---|-------|------------------------|
| 1 | `/` | **Homepage**: Hero, Heritage Intro, 5-Step Process, 6 Services, Why Choose Us, Sacred Tank Banner, Seeker Reflections, Knowledge Centre preview, FAQs, Final CTA |
| 2 | `/about` | **About Nadi**: Lineage, core commitments, Vaitheeswaran Koil heritage connection |
| 3 | `/nadi-astrology` | **Tradition & History**: In-depth study of Maharishi Agasthiyar, palm-leaf botany, and dermatoglyphics |
| 4 | `/how-it-works` | **How It Works**: Walkthrough of the 5-step consultation workflow + Seeker Dos & Don'ts |
| 5 | `/services` | **Services Overview**: Catalogue of all thematic readings & Kandams |
| 6 | `/services/personalized-nadi-reading` | **Dedicated Service**: General Chapter (Podhu Kandam / Chapter 1) reading |
| 7 | `/services/life-guidance` | **Dedicated Service**: Career, family, education, and marital direction (Chapters 2, 4, 7, 10) |
| 8 | `/services/karma-insights` | **Dedicated Service**: Past life impressions & causal understanding (Shanthi Kandam / Chapter 13) |
| 9 | `/services/traditional-remedies` | **Dedicated Service**: Sacred temple visits, Annadhanam, and prayers (Diksha Kandam / Chapter 14) |
| 10 | `/services/spiritual-guidance` | **Dedicated Service**: Inner awakening, meditation, and guru alignment (Gnana Kandam / Chapter 16) |
| 11 | `/services/online-consultation` | **Dedicated Service**: Worldwide remote video sessions (Zoom / Google Meet) & recordings |
| 12 | `/knowledge-centre` | **Knowledge Centre**: Searchable and categorized educational articles repository |
| 13 | `/knowledge-centre/[slug]` | **Individual Article**: Full text, key takeaways, schema markup, and related studies |
| 14 | `/faq` | **Frequently Asked Questions**: Categorized, searchable accordions with FAQPage JSON-LD |
| 15 | `/contact` | **Contact & Location**: Coordinates for Vaitheeswaran Koil, business hours, and inquiry form |
| 16 | `/book-consultation` | **Booking Portal**: Interactive consultation booking flow with thumbprint guidelines |
| 17 | `/privacy-policy` | **Privacy Policy**: GDPR & Indian IT Act aligned data protection terms |
| 18 | `/terms-and-conditions` | **Terms and Conditions**: Legal agreement, code of conduct, and jurisdiction |
| 19 | `/cancellation-refund-policy` | **Cancellation & Refund Policy**: Fair rescheduling and leaf-not-found policies |
| 20 | `/disclaimer` | **Service Disclaimer**: Cultural belief notice and non-guaranteed outcomes statement |
| 21 | `/_not-found` (`not-found.tsx`) | **Custom 404**: Heritage-themed lost manuscript page with helpful links |

---

## 4. Technical SEO, GEO & AEO Implementation

- **Next.js Metadata API**: Every page defines unique `title`, `description`, `canonical`, and `openGraph` tags.
- **Dynamic Sitemap**: Generated at `/sitemap.xml` with priority ratings and change frequencies for all routes.
- **Robots Directives**: Generated at `/robots.txt` disallowing private `/api/` endpoints while allowing search crawlers.
- **Schema.org Structured Data (JSON-LD)**:
  - `Organization` & `WebSite`
  - `Service` schema on each dedicated service page
  - `Article` schema on educational articles
  - `FAQPage` schema on the FAQ repository
  - `BreadcrumbList` on subpages
- **AEO (Answer Engine Optimization)**: Question-based H2/H3 headings, direct definition answers, and structured lists.
- **GEO (Generative Engine Optimization)**: Clear, factually grounded brand definitions and `/llms.txt` documentation for AI search engines (Perplexity, ChatGPT, Gemini).

---

## 5. Local Setup & Execution Instructions

### Prerequisites
- Node.js 20.x or newer
- npm 10.x or newer

### Installation Steps
```bash
# 1. Clone repository (if applicable) and navigate to directory
cd c:\NadiAstro

# 2. Install dependencies (already prepared)
npm install

# 3. Create or verify environment configuration
cp .env.example .env.local

# 4. Start local development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production
```bash
npm run build
npm run start
```

---

## 6. Supabase & Database Setup

The project includes an SQL migration file at `supabase/migrations/001_initial_schema.sql`.

To activate Supabase:
1. Create a new project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and run the contents of `supabase/migrations/001_initial_schema.sql`.
3. Copy your project URL, anon key, and service role key into your `.env.local` or Vercel environment variables:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   SUPABASE_SERVICE_ROLE_KEY=eyJ...
   ```
4. Submissions from the booking and contact forms will automatically persist to `consultation_inquiries` and `contact_messages`. If unconfigured, the application falls back gracefully with logged server notifications.

---

## 7. Email Notifications Setup (Resend)

To receive real-time email notifications when seekers submit a booking inquiry:
1. Create a free account at [resend.com](https://resend.com).
2. Generate an API Key and add it to `.env.local`:
   ```env
   RESEND_API_KEY=re_your_api_key_here
   CONTACT_NOTIFICATION_EMAIL=admin@agasthiyarnadionline.com
   ```

---

## 8. Deployment to Vercel

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. Go to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import the repository.
4. Set the environment variables in Vercel:
   - `NEXT_PUBLIC_SITE_URL`: Your production domain (e.g., `https://agasthiyarnadionline.com`)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`: Verified business WhatsApp number (digits only, e.g., `919444400000`)
   - `NEXT_PUBLIC_BUSINESS_EMAIL`: Official support email
   - `NEXT_PUBLIC_BUSINESS_PHONE`: Public contact telephone
   - Supabase & Resend variables (if configured)
5. Click **Deploy**. Vercel will build and launch your production site with automated SSL and edge caching.

---

## 9. Business Information Checklist for Owner Verification

Before going live with commercial traffic, the business owner should verify and supply:
- [ ] **Official WhatsApp Number**: Replace `919444400000` with the actual operational smartphone number.
- [ ] **Business Telephone**: Provide the direct landline or mobile contact number.
- [ ] **Official Email**: Configure domain email (e.g., `contact@agasthiyarnadionline.com`).
- [ ] **Physical Address Confirmation**: Verify street details near Sri Vaidyanatha Swamy Temple, Vaitheeswaran Koil.
- [ ] **Customer Testimonials**: Review the anonymized seeker feedback and provide written consent records or updated genuine testimonials.
- [ ] **Consultation Fee Schedule**: If upfront pricing is introduced, review and update the service pages.
