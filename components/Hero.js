import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiLink } from 'react-icons/hi';
import { useState } from 'react';

export default function Hero() {
  const [val, setVal] = useState('');
  const [short, setShort] = useState('');

  function fakeShorten() {
    if (!val) return;
    const slug = Math.random().toString(36).slice(2, 8);
    setShort(`${process.env.NEXT_PUBLIC_APP_URL || ''}/${slug}`);
  }

  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">Shorten links. Track growth. Optimize conversions.</h1>
            <p className="mt-4 text-slate-300 max-w-xl">FastLinks gives you beautifully short URLs, real-time visit tracking, and actionable analytics — all in a modern, responsive dashboard.</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/login" className="inline-block bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-3 rounded-md font-semibold shadow-lg">Get started — it's free</Link>
              <a href="#features" className="inline-block border border-white/20 text-white/90 px-5 py-3 rounded-md">See features</a>
            </div>
          </motion.div>

          <motion.div initial={{ x: 10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
            <div className="bg-gradient-to-br from-white/6 to-white/3 p-6 rounded-xl backdrop-blur-sm border border-white/6">
              <div className="text-sm text-slate-300 mb-3">Try a sample short link</div>
              <div className="bg-slate-900/50 p-4 rounded flex gap-2 items-center">
                <HiLink className="w-6 h-6 text-slate-300" />
                <input value={val} onChange={e => setVal(e.target.value)} placeholder="Paste a long URL (e.g. YouTube)" className="flex-1 bg-transparent border-none outline-none text-white" />
                <button onClick={fakeShorten} className="bg-indigo-500 px-4 py-2 rounded text-white font-semibold">Shorten</button>
              </div>
              <div className="text-xs text-slate-400 mt-3">
                {short ? (
                  <div className="flex items-center gap-3">
                    <a className="text-indigo-300" href={short} target="_blank" rel="noreferrer">{short}</a>
                    <button onClick={() => { navigator.clipboard.writeText(short); }} className="text-sm text-slate-300 underline">Copy</button>
                  </div>
                ) : 'Create custom slugs, view analytics, and integrate with your tools.'}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
