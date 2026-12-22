# Miracle IT Career Academy — Next.js App Router Application

Production-ready, highly modular, scalable, and optimized Next.js 14 web application for **Miracle IT Career Academy** in Bhopal, Madhya Pradesh.

---

## 1. Project Overview & Architecture

This application was migrated from a static HTML/CSS/JS structure into a modern **Next.js (App Router)** codebase with **React 18** and pure, high-performance vanilla CSS.

### Key Architectural Highlights:
- **Next.js App Router (`src/app/`)**: Full server-side rendering (SSR) by default with client components (`'use client'`) used strictly where interactive state or browser APIs are required (e.g. form submission, tabs, 3D carousel, sticky progress bar).
- **Independently Editable Component System**: Every major section across the homepage and course pages is isolated in its own file under `src/components/`, enabling clean updates without breaking other parts of the site.
- **Centralized Configuration (`src/config/siteConfig.js`)**: All phone numbers, WhatsApp links, campus addresses, and operating hours are centrally defined and propagated to all headers, footers, CTAs, and maps.
- **Unified Lead Service & API Route (`src/app/api/counselling/route.js`)**: Secure server-side endpoint proxying submissions directly to Google Apps Script and Google Sheets, with attribution tracking (`utm_*`, `fbclid`, `fbp`, `fbc`).
- **Complete Route Fidelity & SEO**: Full canonical links, OpenGraph metadata, JSON-LD educational organization schema, GTM & Meta Pixel integrations, and route rewrites matching previous static URLs.

---

## 2. Directory Structure

```text
miracle-it-career-academy/
├── public/                                  # Static Assets (Images, Favicons, Badges)
│   ├── assets/                              # Brand logos, hero graphics, tech icons
│   ├── PlacedStudentsMiracleIt/             # Authentic student placement photos
│   ├── TestimonialImages/                   # Real alumni reviews & proof
│   ├── MetaAds/                             # Meta (FB/IG) Paid Campaign landing pages
│   └── site.webmanifest                     # PWA / Mobile Web App Manifest
│
├── src/
│   ├── app/                                 # Next.js App Router Directory
│   │   ├── layout.jsx                       # Root Layout: GTM, Meta Pixel, Schema.org, Header/Footer
│   │   ├── page.jsx                         # Master Homepage: Assembles all modular sections
│   │   ├── globals.css                      # Unified Global Design System & Component Tokens
│   │   ├── courses.css                      # Scoped Course Landing Pages Stylesheet
│   │   │
│   │   ├── full-stack-course-bhopal/        # Full Stack Route (/full-stack-course-bhopal/)
│   │   │   └── page.jsx
│   │   ├── data-analytics-course-bhopal/    # Data Analytics Route (/data-analytics-course-bhopal/)
│   │   │   └── page.jsx
│   │   ├── ai-ml-course-bhopal/             # AI & Machine Learning Route (/ai-ml-course-bhopal/)
│   │   │   └── page.jsx
│   │   ├── cybersecurity-course-bhopal/     # Cybersecurity Route (/cybersecurity-course-bhopal/)
│   │   │   └── page.jsx
│   │   ├── cloud-devops-course-bhopal/      # Cloud & DevOps Route (/cloud-devops-course-bhopal/)
│   │   │   └── page.jsx
│   │   │
│   │   ├── visit-bhopal/                    # Campus Location & Transit Matrix (/visit-bhopal/)
│   │   │   └── page.jsx
│   │   ├── thank-you/                       # Post-Submission Confirmation (/thank-you/)
│   │   │   └── page.jsx
│   │   │
│   │   └── api/
│   │       └── counselling/
│   │           └── route.js                 # POST Lead Ingestion & Google Sheet Proxy
│   │
│   ├── components/                          # REUSABLE & INDEPENDENT COMPONENTS
│   │   ├── layout/                          # Global Layout Components
│   │   │   ├── Header.jsx                   # Sticky Header & Navigation Drawer
│   │   │   ├── Footer.jsx                   # Institutional Footer & Legal Modals
│   │   │   ├── MobileStickyCTA.jsx          # Mobile Quick-Action Bar
│   │   │   └── ScrollProgressBar.jsx        # Smooth Top Laser Progress Indicator
│   │   │
│   │   ├── common/                          # Shared Utility Components
│   │   │   ├── CounsellingForm.jsx          # Validated Lead Capture Form (Honeypot + Slots)
│   │   │   └── UtmTracker.jsx               # Client-Side UTM & Attribution Capturer
│   │   │
│   │   ├── home/                            # Homepage Major Section Components
│   │   │   ├── HeroSection.jsx              # 3D Folder Card & Code Sandbox Tabs
│   │   │   ├── PlacedStudentsSection.jsx    # Infinite Placed Students Marquee
│   │   │   ├── AccreditationsSection.jsx    # Official Accreditations & Recognitions Grid
│   │   │   ├── CoursesSection.jsx           # Editorial Course Selector & Preview Card
│   │   │   ├── WhyMiracleSection.jsx        # 5-Chapter Horizontal Tablet Story
│   │   │   ├── LearningExperienceSection.jsx # 3D Coverflow Facility Showcase
│   │   │   ├── WhoCanJoinSection.jsx        # 4 Audience Background Profiles
│   │   │   ├── ProofSection.jsx             # Dual-Track Kinetic Marquee & Testimonials
│   │   │   ├── LocationSection.jsx          # Campus Map Switcher & 3D Regional Carousel
│   │   │   ├── FAQSection.jsx               # Editorial 2-Column Accordion
│   │   │   └── FinalCTASection.jsx          # Final CTA Header & Embedded Form
│   │   │
│   │   └── courses/                         # Course Specific Section Components
│   │       ├── fullstack/                   # FullStackHero, Curriculum, Projects, etc.
│   │       ├── data-analytics/              # DataAnalyticsHero, Curriculum, Projects, etc.
│   │       ├── aiml/                        # AimlHero, Curriculum, Projects, etc.
│   │       ├── cybersecurity/               # CybersecurityHero, Curriculum, Projects, etc.
│   │       └── cloud-devops/                # CloudDevOpsHero, Curriculum, Projects, etc.
│   │
│   ├── config/
│   │   ├── siteConfig.js                    # Central Phone, WhatsApp, Centers, URLs
│   │   └── coursesData.js                   # Master structured curriculum & tech data
│   │
│   └── utils/
│       ├── analytics.js                     # Safe Event Tracking (GTM, Meta Pixel, CTA)
│       └── leadService.js                   # Client-side Lead Normalization & Attribution
│
├── jsconfig.json                            # Path Alias Configuration (@/* -> ./src/*)
├── next.config.mjs                          # Next.js Config (Rewrites, Headers, Trailing Slash)
├── package.json                             # Dependencies & Scripts
└── README.md                                # Project Documentation
```

---

## 3. How to Run Locally

### Prerequisites
- Node.js (v18.17.0 or higher recommended, verified on Node v24)
- NPM (v9 or higher)

### Installation
```bash
# Install dependencies
npm install
```

### Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build and Start for Production
```bash
# Build the optimized production bundle
npm run build

# Start the production server
npm run start
```

---

## 4. Central Business Configuration

To change contact phone numbers, WhatsApp messaging, campus address, or operating hours across the entire website, modify **one single file**:

📁 **`src/config/siteConfig.js`**

```javascript
export const SITE_CONFIG = {
  phone: "+917880003127",
  phoneDisplay: "+91 78800 03127",
  whatsapp: "+917880003127",
  address: "Plot No.80, 3rd Floor, Aakriti Complex, Zone-2, M.P.Nagar, Bhopal, M.P.",
  landmark: "Near Sargam Cinema & Chetak Bridge • Aakriti Complex Zone-2",
  counsellingHours: "Monday to Saturday: 10:00 AM – 7:00 PM (Sunday by appointment)",
  // ...
};
```

All headers, footers, call buttons, WhatsApp links, and contact cards will update automatically.

---

## 5. Future AI-Assisted Editing Guide

Every section is isolated to enable simple, zero-risk modifications:

| If you want to modify... | Target File |
| :--- | :--- |
| **Hero Section & Folder Card** | `src/components/home/HeroSection.jsx` |
| **Placed Students Marquee** | `src/components/home/PlacedStudentsSection.jsx` |
| **Why Miracle IT Tablet Story** | `src/components/home/WhyMiracleSection.jsx` |
| **Campus Directions & 3D Centers** | `src/components/home/LocationSection.jsx` |
| **Common FAQ Accordion** | `src/components/home/FAQSection.jsx` |
| **Final CTA & Booking Form** | `src/components/home/FinalCTASection.jsx` |
| **Lead Form Fields & Validation** | `src/components/common/CounsellingForm.jsx` |
| **Navigation & Mobile Drawer** | `src/components/layout/Header.jsx` |
| **Full Stack Course Hero / Stages** | `src/components/courses/fullstack/FullStackHero.jsx` |
| **Data Analytics Capstones** | `src/components/courses/data-analytics/DataAnalyticsProjects.jsx` |
| **Global Theme Tokens & Colors** | `src/app/globals.css` |

---

## 6. Deployment Instructions

This Next.js application is 100% ready for deployment on **Vercel**, **Netlify**, or any Node.js hosting platform:

### Deploy to Vercel (Recommended):
1. Push this repository to GitHub/GitLab.
2. Import the project in [Vercel](https://vercel.com).
3. The framework preset `Next.js` is automatically detected.
4. Click **Deploy**. All routes, static rewrites (`next.config.mjs`), and API routes will deploy instantly.
