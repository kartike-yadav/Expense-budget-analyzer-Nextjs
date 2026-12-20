'use client';
import { motion } from 'framer-motion';

const demo = [['Food', 3200, '#2f4bff'], ['Books', 1400, '#1f9d6b'], ['Travel', 900, '#d99100']];

export default function Hero() {
  const total = demo.reduce((s, d) => s + d[1], 0);
  return (
    <div className="panel" aria-label="Example budget">
      <small>Spent of ₹8,000 budget</small>
      <h2 style={{ fontSize: '2.6rem' }}>₹{total.toLocaleString('en-IN')}</h2>
      <div className="meter" style={{ display: 'flex' }}>
        {demo.map(([name, v, c], i) => (
          <motion.div key={name} style={{ background: c }} initial={{ width: 0 }} animate={{ width: `${(v / 8000) * 100}%` }} transition={{ duration: 1, delay: 0.2 + i * 0.25, ease: 'easeOut' }} />
        ))}
      </div>
      <div className="stack" style={{ marginTop: 16 }}>
        {demo.map(([name, v, c]) => (
          <div className="row" key={name}><span><b style={{ color: c }}>●</b> {name}</span><span>₹{v.toLocaleString('en-IN')}</span></div>
        ))}
      </div>
    </div>
  );
}
