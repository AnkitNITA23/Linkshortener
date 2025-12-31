import Link from 'next/link';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Header() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        if (mounted) setUser(data.user || null);
      } catch (err) {
        console.error('Failed to load user', err);
      }
    }
    load();
    return () => { mounted = false };
  }, []);

  async function handleLogout() {
    await fetch('/api/auth/logout');
    setUser(null);
    window.location.href = '/';
  }

  return (
    <motion.header initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.45 }} className="w-full bg-transparent py-6">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">FL</div>
          <div className="text-white font-semibold text-lg">FastLinks</div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-slate-200">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/dashboard" className="hover:text-white">Dashboard</Link>
          <Link href="/links/sample" className="hover:text-white">Analytics</Link>
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-3">
              <div className="text-sm text-slate-200">{user.name}</div>
              <button onClick={handleLogout} className="border border-white/20 px-3 py-2 rounded-md text-white/90">Logout</button>
            </div>
          ) : (
            <>
              <Link href="/login" className="bg-white text-slate-900 px-4 py-2 rounded-md font-medium hidden sm:inline-block">Sign in</Link>
              <Link href="/login" className="border border-white/20 px-3 py-2 rounded-md text-white/90">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </motion.header>
  );
}
