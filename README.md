# Pocket Ledger – Student Expense & Budget Analyzer

A full-stack web app to log spending, set a monthly budget and get warned before going over it.

## Features
- Email/password sign up and login
- Add and delete expenses by category
- Monthly budget with a warning at 80% and an alert above 100%
- Category-wise breakdown for the current month (India time)
- Downloadable text report

## Tech stack
Next.js (App Router, Server Actions) · React · Supabase (Auth + PostgreSQL) · Zod · Framer Motion · SCSS

## Security
- Row Level Security: each user can only read and write their own rows.
- `/dashboard` is protected by middleware that verifies the session with Supabase.
- Input is validated with Zod on the server and with CHECK constraints in the database.
- Security headers and a Content Security Policy are set in `next.config.mjs`.
- Only the public anon key reaches the browser. Never expose the `service_role` key.

## Run locally
1. Create a Supabase project and run `supabase/schema.sql` in its SQL Editor.
2. Keep the Email provider enabled (you can turn off "Confirm email" for local testing).
3. `cp .env.example .env.local` and add your project URL and anon key.
4. `npm install && npm run dev`, then open http://localhost:3000

## Tests
`npm test`

## Deploy
Import the repo in Vercel and add the two variables from `.env.example`.
