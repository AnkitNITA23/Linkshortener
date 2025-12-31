import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { HiOutlineExternalLink, HiChartBar, HiOutlineClipboardCopy } from 'react-icons/hi';

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [form, setForm] = useState({ url: '', slug: '', title: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchLinks(); }, []);

  async function fetchLinks() {
    const res = await fetch('/api/links');
    if (res.ok) {
      const data = await res.json();
      setLinks(data.links || []);
    }
  }

  async function create(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await fetch('/api/links/create', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const data = await res.json();
    if (!res.ok) { setError(data.error || 'Error'); setLoading(false); return; }
    setForm({ url: '', slug: '', title: '' });
    setLoading(false);
    fetchLinks();
  }

  return (
    <div className="min-h-screen p-8">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <div className="flex items-center gap-4">
          <button className="text-sm text-slate-300" onClick={async () => { await fetch('/api/auth/logout'); window.location.href = '/'; }}>Logout</button>
          <Link href="/" className="text-slate-300">Home</Link>
        </div>
      </header>

      <section className="bg-white/3 p-6 rounded shadow mb-6 container-card">
        <h2 className="font-semibold mb-3 text-white">Create Short Link</h2>
        <form onSubmit={create} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input placeholder="https://example.com" value={form.url} onChange={e => setForm({...form, url: e.target.value})} className="p-3 bg-transparent border border-white/6 rounded col-span-2 text-white" />
          <input placeholder="slug (optional)" value={form.slug} onChange={e => setForm({...form, slug: e.target.value})} className="p-3 bg-transparent border border-white/6 rounded text-white" />
          <input placeholder="title (optional)" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="p-3 bg-transparent border border-white/6 rounded sm:col-span-3 text-white" />
          {error && <div className="text-rose-400">{error}</div>}
          <button className="bg-indigo-500 text-white px-4 py-2 rounded col-span-3" disabled={loading}>{loading ? 'Creating...' : 'Create'}</button>
        </form>
      </section>

      <section className="grid gap-4">
        {links.map(l => (
          <motion.div key={l._id} whileHover={{ scale: 1.01 }} className="bg-white/3 rounded p-4 flex justify-between items-center shadow container-card">
            <div>
              <div className="font-semibold text-white">{l.title || l.slug}</div>
              <div className="flex items-center gap-3">
                <a className="text-indigo-300" href={`${process.env.NEXT_PUBLIC_APP_URL || ''}/${l.slug}`} target="_blank" rel="noreferrer">{(process.env.NEXT_PUBLIC_APP_URL || '') + '/' + l.slug}</a>
                <button onClick={() => { navigator.clipboard.writeText((process.env.NEXT_PUBLIC_APP_URL || '') + '/' + l.slug); }} className="text-sm text-slate-300 flex items-center gap-1"><HiOutlineClipboardCopy /> Copy</button>
                <Link href={`/links/${l.slug}`} className="text-sm text-indigo-400 flex items-center gap-1"><HiChartBar /> Analytics</Link>
              </div>
              <div className="text-sm text-slate-400">Visits: {l.visits?.length || 0}</div>
            </div>
            <div className="text-sm text-slate-400">Created: {new Date(l.createdAt).toLocaleString()}</div>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
