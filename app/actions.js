'use server';
import { z } from 'zod';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

const creds = z.object({
  email: z.string().trim().email('Enter a valid email.'),
  password: z.string().min(8, 'Password needs at least 8 characters.').max(72),
});
const expense = z.object({
  category: z.string().trim().min(1, 'Category cannot be empty.').max(40),
  amount: z.coerce.number().positive('Amount must be greater than 0.').lt(10000000),
});
const budgetSchema = z.object({ monthly: z.coerce.number().positive('Budget must be greater than 0.').lt(100000000) });

const title = (s) => s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
const isDev = process.env.NODE_ENV === 'development';

// Real message only while developing; generic message for real users.
const safeError = (error, generic) => {
  console.error(generic, error?.message);
  return { error: isDev ? error.message : generic };
};

async function authed() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  return { sb, user };
}

export async function authAction(_prev, form) {
  const mode = form.get('mode') === 'signup' ? 'signup' : 'login';
  const parsed = creds.safeParse({ email: form.get('email'), password: form.get('password') });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const sb = await createClient();
  const { data, error } = mode === 'signup'
    ? await sb.auth.signUp(parsed.data)
    : await sb.auth.signInWithPassword(parsed.data);

  if (error) {
    return safeError(error, mode === 'signup' ? 'Could not create the account.' : 'Wrong email or password.');
  }
  // Signup worked but email confirmation is still required (no session yet).
  if (mode === 'signup' && !data.session) {
    return { error: 'Account created. Check your email to confirm it, then log in.' };
  }
  redirect('/dashboard');
}

export async function signOut() {
  const sb = await createClient();
  await sb.auth.signOut();
  redirect('/login');
}

export async function addExpense(_prev, form) {
  const parsed = expense.safeParse({ category: form.get('category'), amount: form.get('amount') });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { sb, user } = await authed();
  const { error } = await sb.from('expenses').insert({
    user_id: user.id,
    category: title(parsed.data.category),
    amount: parsed.data.amount,
  });
  if (error) return safeError(error, 'Could not save the expense.');
  revalidatePath('/dashboard');
  return { ok: true };
}

export async function deleteExpense(id) {
  const { sb } = await authed();
  if (!z.string().uuid().safeParse(id).success) return;
  await sb.from('expenses').delete().eq('id', id); // RLS also restricts this to the owner
  revalidatePath('/dashboard');
}

export async function setBudget(_prev, form) {
  const parsed = budgetSchema.safeParse({ monthly: form.get('monthly') });
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { sb, user } = await authed();
  const { error } = await sb.from('budgets').upsert({ user_id: user.id, monthly: parsed.data.monthly });
  if (error) return safeError(error, 'Could not save the budget.');
  revalidatePath('/dashboard');
  return { ok: true };
}
