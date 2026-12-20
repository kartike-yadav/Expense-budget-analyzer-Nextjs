'use client';
import { useActionState, useState } from 'react';
import { authAction } from '../actions';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [state, action, pending] = useActionState(authAction, null);
  return (
    <main className="auth panel">
      <h1 style={{ fontSize: '2rem' }}>{mode === 'login' ? 'Log in' : 'Create account'}</h1>
      <form action={action}>
        <input type="hidden" name="mode" value={mode} />
        <label className="field">Email<input name="email" type="email" autoComplete="email" required /></label>
        <label className="field">Password<input name="password" type="password" minLength={8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required /></label>
        {state?.error && <p className="err" role="alert">{state.error}</p>}
        <button className="btn" disabled={pending}>{mode === 'login' ? 'Log in' : 'Create account'}</button>
      </form>
      <button className="btn ghost small" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
        {mode === 'login' ? 'New here? Create an account' : 'Have an account? Log in'}
      </button>
    </main>
  );
}
