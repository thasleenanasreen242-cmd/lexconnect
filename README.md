# LexConnect

Mobile-first legal information and advocate-discovery platform for Malappuram, Manjeri and Kozhikode.

## Stack
- Next.js App Router + TypeScript
- Neon PostgreSQL
- Vercel deployment target

## Getting started
1. Install Node.js 20.9+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add the Neon pooled connection string as `DATABASE_URL`.
5. Run `npm run dev`.

## Important implementation notes
- This starter currently contains the public-facing landing page only.
- Authentication, role-based access, advocate verification workflow, private document storage, consultation requests and messaging must be implemented and tested before production use.
- Do not expose the database connection string to browser code.
- Advocate profile publication and consultation/lead workflows require legal review against applicable Bar Council of India rules, including Rule 36.
- Never publish verification documents, personal contact details or unverified advocate claims publicly.

## Neon database
The initial schema has been provisioned in the LexConnect Neon project. Keep future migrations versioned in `db/migrations/` and apply them deliberately. A copy of the schema outline is in `db/README.md`.

## Deployment
Connect this repository to a separate Vercel project named `lexconnect`. Configure `DATABASE_URL` only as a server-side environment variable.
