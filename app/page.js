import Link from 'next/link';
import Hero from '@/components/Hero';

export default function Home() {
  return (
    <main className="wrap hero">
      <div>
        <h1>See your month before it ends.</h1>
        <p>Log what you spend, set one monthly budget, and get warned before you go over it. Your data stays private to your account.</p>
        <div className="actions">
          <Link className="btn" href="/login">Start tracking</Link>
        </div>
      </div>
      <Hero />
    </main>
  );
}
