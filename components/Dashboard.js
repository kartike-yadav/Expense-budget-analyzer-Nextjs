'use client';
import { useActionState, useEffect, useRef } from 'react';
import { animate, motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { addExpense, deleteExpense, setBudget, signOut } from '@/app/actions';

const inr = (n) => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function Count({ value }) {
  const mv = useMotionValue(0);
  const text = useTransform(mv, (v) => inr(v));
  useEffect(() => { const c = animate(mv, value, { duration: 0.8 }); return () => c.stop(); }, [value, mv]);
  return <motion.strong>{text}</motion.strong>;
}

export default function Dashboard({ email, budget, expenses }) {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const pct = budget ? (total / budget) * 100 : 0;
  const color = pct > 100 ? '#e5484d' : pct >= 80 ? '#d99100' : '#1f9d6b';
  const cats = Object.entries(expenses.reduce((m, e) => ((m[e.category] = (m[e.category] || 0) + e.amount), m), {})).sort((a, b) => b[1] - a[1]);

  const [addState, addAction, adding] = useActionState(addExpense, null);
  const [budState, budAction, saving] = useActionState(setBudget, null);
  const formRef = useRef(null);
  useEffect(() => { if (addState?.ok) formRef.current?.reset(); }, [addState]);

  function download() {
    const lines = ['EXPENSE AND BUDGET REPORT', '', `Total Budget: ${inr(budget)}`, `Total Spent : ${inr(total)}`, `Remaining   : ${inr(budget - total)}`,
      ...(total > budget ? ['ALERT: Budget exceeded!'] : []), '', 'Category Breakdown:', ...cats.map(([c, v]) => `${c}: ${inr(v)}`), '', 'Expenses This Month:', ...expenses.map((e) => `${e.category} - ${inr(e.amount)}`)];
    const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/plain' }));
    Object.assign(document.createElement('a'), { href: url, download: 'budget_report.txt' }).click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="wrap">
      <header className="topbar">
        <div><h1 style={{ fontSize: '2rem' }}>Pocket Ledger</h1><small>{email}</small></div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn ghost small" onClick={download}>Download report</button>
          <form action={signOut}><button className="btn small">Log out</button></form>
        </div>
      </header>

      {budget > 0 && pct > 100 && <p className="alert bad" role="alert">Budget exceeded by {inr(total - budget)}.</p>}
      {budget > 0 && pct >= 80 && pct <= 100 && <p className="alert warn" role="status">You have used {Math.round(pct)}% of your budget.</p>}

      <section className="panel" style={{ marginTop: 16 }}>
        <div className="stats">
          <div className="stat"><small>Budget</small><Count value={budget} /></div>
          <div className="stat"><small>Spent</small><Count value={total} /></div>
          <div className="stat"><small>Remaining</small><Count value={budget - total} /></div>
        </div>
        <div className="meter" role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
          <motion.div animate={{ width: `${Math.min(pct, 100)}%`, background: color }} transition={{ type: 'spring', stiffness: 80, damping: 18 }} />
        </div>
        <small>{budget ? `${Math.round(pct)}% of budget used` : 'Set a monthly budget to start tracking.'}</small>
      </section>

      <div className="grid2">
        <section className="panel stack">
          <h2 style={{ fontSize: '1.3rem' }}>Add expense</h2>
          <form action={addAction} ref={formRef} className="stack">
            <label className="field">Category<input name="category" placeholder="Food, Books…" maxLength={40} required /></label>
            <label className="field">Amount (₹)<input name="amount" type="number" step="0.01" min="0.01" required /></label>
            {addState?.error && <p className="err" role="alert">{addState.error}</p>}
            <button className="btn" disabled={adding}>Add expense</button>
          </form>
          <form action={budAction} className="stack">
            <label className="field">Monthly budget (₹)<input name="monthly" type="number" step="0.01" min="0.01" defaultValue={budget || ''} required /></label>
            {budState?.error && <p className="err" role="alert">{budState.error}</p>}
            <button className="btn ghost" disabled={saving}>Save budget</button>
          </form>
        </section>

        <section className="panel">
          <h2 style={{ fontSize: '1.3rem' }}>By category</h2>
          {cats.length === 0 && <p>No expenses this month. Add your first one.</p>}
          {cats.map(([c, v], i) => (
            <div key={c} style={{ marginTop: 12 }}>
              <div className="row" style={{ border: 0, padding: 0 }}><span>{c}{i === 0 && cats.length > 1 ? ' (highest)' : ''}</span><span>{inr(v)}</span></div>
              <motion.div className="bar" initial={{ width: 0 }} animate={{ width: `${(v / cats[0][1]) * 100}%` }} />
            </div>
          ))}
        </section>
      </div>

      <section className="panel" style={{ marginTop: 16 }}>
        <h2 style={{ fontSize: '1.3rem' }}>This month’s expenses</h2>
        <AnimatePresence initial={false}>
          {expenses.map((e) => (
            <motion.div key={e.id} className="row" layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <span>{e.category}</span>
              <span style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                {inr(e.amount)}
                <form action={deleteExpense.bind(null, e.id)}><button className="btn ghost small" aria-label={`Delete ${e.category} expense`}>Delete</button></form>
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>
    </main>
  );
}
