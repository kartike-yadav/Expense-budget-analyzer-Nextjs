# Pocket Ledger – Student Expense & Budget Analyzer

Log your spending, set a monthly budget and get warned before you go over it.

**[🚀 Live Demo](https://expensebudgetanalyser.vercel.app)** (sign up with an email and password to try it)

![Dashboard](screenshot.png)

## Features
- Email and password login
- Add and delete expenses by category
- Monthly budget with a warning at 80% and an alert above 100%
- Category-wise breakdown for the current month (India time)
- Downloadable text report

## Tech Stack
- **Frontend:** Next.js (App Router), React, SCSS, Framer Motion
- **Backend:** Server Actions, Zod validation
- **Database and Auth:** Supabase (PostgreSQL)
- **Hosting:** Vercel

## How It Works
1. Users sign in through Supabase Auth.
2. Middleware protects the `/dashboard` page.
3. Server Actions validate input and save it to the database.
4. Row Level Security ensures each user can only access their own data.

## Project Structure
```
app/          pages and server actions
components/   UI components
lib/          Supabase client and helpers
supabase/     database schema
test/         unit tests
```

## Run Locally
Requires Node.js and a Supabase project.

1. `git clone https://github.com/kartike-yadav/Expense-budget-analyzer-Nextjs.git`
2. `cd Expense-budget-analyzer-Nextjs`
3. Run `supabase/schema.sql` in the Supabase SQL Editor.
4. Copy `.env.example` to `.env.local` and add your project URL and anon key.
5. `npm install`
6. `npm run dev`, then open http://localhost:3000

Run tests with `npm test`.
