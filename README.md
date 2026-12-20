# Pocket Ledger – Expense & Budget Analyzer (Next.js)

## Setup
1. Create a project at supabase.com. Run `supabase/schema.sql` in the SQL Editor.
2. In Supabase > Authentication > Providers > Email, keep email auth on (turn off "Confirm email" for quick local testing).
3. `cp .env.example .env.local` and fill in the URL + anon key (Project Settings > API).
4. `npm install && npm run dev` → http://localhost:3000

## Security built in
- Row Level Security: every user can only read/write their own rows, enforced in the database.
- Middleware verifies the session with Supabase (`getUser`) before `/dashboard` loads.
- All writes are Server Actions with zod validation; DB has CHECK constraints too.
- Security headers + CSP in `next.config.mjs`. Only the public anon key is in the browser; never expose the service_role key.

## Deploy
Push to GitHub → import in Vercel → add the two env vars.
