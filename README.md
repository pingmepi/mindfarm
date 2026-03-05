# MindFarm Inc. — Leadership Mental Fitness & Emotional Resilience

> **Mindfulness Within. Limitless Beyond.**

A modern, SEO-optimized landing page for MindFarm Inc., built with Next.js 14, Tailwind CSS, and MongoDB. Designed to organically attract emerging leaders and high-potential talent seeking science-backed mental fitness training.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui
- **Database:** MongoDB (Postgres-ready architecture)
- **Email:** Resend API (transactional notifications)
- **Font:** Comfortaa (headings) + Inter (body)
- **Brand Color:** `#703da0`

## Features

- **Responsive Landing Page** — Hero, Problem, Solution, Programs, Impact Framework, About, Tagline, Contact, Footer
- **SEO Optimized** — Meta tags, Open Graph, Twitter Cards, JSON-LD structured data (Organization + Service schema), semantic HTML, canonical URLs, robots directives
- **Contact Form** — Saves inquiries to MongoDB and instantly sends a branded HTML email notification to `rafi@mindfarminc.com` via Resend
- **Scroll Animations** — Intersection Observer–driven fade-in-up effects
- **Accessible** — Proper heading hierarchy, alt text, label associations, keyboard-friendly navigation

## Project Structure

```
/app
├── app/
│   ├── api/[[...path]]/route.js   # API routes (health, inquiries)
│   ├── globals.css                 # Brand tokens, animations, Tailwind
│   ├── layout.js                   # SEO metadata, JSON-LD, fonts
│   └── page.js                     # Full landing page (client component)
├── components/ui/                  # shadcn/ui components
├── lib/                            # Utilities
├── .env                            # Environment variables
├── tailwind.config.js
└── package.json
```

## Environment Variables

| Variable | Description |
|---|---|
| `MONGO_URL` | MongoDB connection string |
| `DB_NAME` | Database name (default: `mindfarm`) |
| `NEXT_PUBLIC_BASE_URL` | Public-facing URL for meta tags |
| `CORS_ORIGINS` | Allowed CORS origins |
| `RESEND_API_KEY` | Resend API key for email notifications |

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/inquiries` | Submit a contact inquiry (sends email) |
| `GET` | `/api/inquiries` | List all inquiries |

### POST /api/inquiries

```json
{
  "name": "Jane Doe",
  "email": "jane@company.com",
  "company": "Acme Corp",
  "message": "Interested in the 8-week cohort for our leadership team."
}
```

**Required fields:** `name`, `email`, `message`

## Getting Started

```bash
# Install dependencies
yarn install

# Set environment variables
cp .env.example .env

# Run development server
yarn dev
```

## Email Configuration

Emails are sent via [Resend](https://resend.com). The default sender is `onboarding@resend.dev`. To send from your own domain (e.g. `noreply@mindfarminc.com`), verify `mindfarminc.com` in the Resend dashboard under **Domains**.

## SEO Checklist

- [x] Title & meta description
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] JSON-LD Organization schema
- [x] JSON-LD Service schema
- [x] Canonical URL
- [x] Robots directives (index, follow)
- [x] Semantic HTML (`header`, `main`, `section`, `footer`)
- [x] Heading hierarchy (single `h1`, structured `h2`/`h3`)
- [x] Image alt text
- [x] Mobile responsive
- [x] Smooth scroll navigation

## License

&copy; 2026 MindFarm Inc. All rights reserved.

---
