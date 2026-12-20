import { createClient } from '@/lib/supabase/server';
import Dashboard from '@/components/Dashboard';

export const dynamic = 'force-dynamic';

export default async function Page() {
  const sb = await createClient();
  const { data: { user } } = await sb.auth.getUser();
  const [{ data: budget }, { data: expenses }] = await Promise.all([
    sb.from('budgets').select('monthly').maybeSingle(),
    sb.from('expenses').select('id, category, amount, created_at').order('created_at', { ascending: false }),
  ]);
  return <Dashboard email={user.email} budget={Number(budget?.monthly ?? 0)} expenses={(expenses ?? []).map((e) => ({ ...e, amount: Number(e.amount) }))} />;
}
