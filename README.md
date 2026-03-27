# VCAA Website

Production-ready marketing website for VCAA with waitlist and contact form submission pipelines.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion

## Quick Start

1. Install dependencies:
   - `npm install`
2. Run development server:
   - `npm run dev`
3. Run full pre-deploy checks:
   - `npm run check`

## Required Environment Variables

Copy values from `.env.example` into your deployment environment:

- `RESEND_API_KEY`
- `COMPANY_INBOX_EMAIL`
- `FROM_EMAIL`

Notes:
- `FROM_EMAIL` must be a verified sender/domain in Resend.
- Contact and waitlist submissions are sent to `COMPANY_INBOX_EMAIL`.

## Form Endpoints

- `POST /api/contact`
- `POST /api/waitlist`

Both endpoints include:

- Schema validation (zod)
- Basic bot trap (honeypot field)
- IP-based rate limiting
- HTML escaping for safe email rendering

## Production Deployment Checklist

1. Configure environment variables in hosting platform.
2. Verify sender domain/email in Resend.
3. Deploy branch to production.
4. Submit one test entry on `/contact` and `/waitlist`.
5. Confirm both emails arrive in company inbox.

## Important Scripts

- `npm run dev` - local development
- `npm run typecheck` - TypeScript validation
- `npm run build` - production build
- `npm run check` - typecheck + build
