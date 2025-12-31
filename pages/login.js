import { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { HiMail, HiLockClosed, HiUser } from 'react-icons/hi';

export default function Login() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const url = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      let data;
      try { data = await res.json(); } catch (err) { data = { error: 'Non-JSON response', status: res.status }; }
      if (!res.ok) {
        setError(data.error || `Request failed (${res.status})`);
        setLoading(false);
        return;
      }
      router.push('/dashboard');
    } catch (err) {
      setError(err.message || 'Network error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md p-8 container-card">
        <h2 className="text-2xl font-bold mb-4 text-white">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
        <form onSubmit={submit} className="space-y-4">
          {mode === 'register' && (
            <div className="flex items-center gap-3 bg-slate-900/50 p-2 rounded">
              <HiUser className="text-slate-300 w-5 h-5" />
              <input placeholder="Name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-2 bg-transparent outline-none text-white" />
            </div>
          )}

          <div className="flex items-center gap-3 bg-slate-900/50 p-2 rounded">
            <HiMail className="text-slate-300 w-5 h-5" />
            <input placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full p-2 bg-transparent outline-none text-white" />
          </div>

          <div className="flex items-center gap-3 bg-slate-900/50 p-2 rounded">
            <HiLockClosed className="text-slate-300 w-5 h-5" />
            <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full p-2 bg-transparent outline-none text-white" />
          </div>

          {error && <div className="text-rose-400">{error}</div>}

          <div className="flex gap-2">
            <button className="flex-1 bg-indigo-500 px-4 py-2 rounded text-white font-semibold" type="submit" disabled={loading}>{loading ? 'Please wait...' : (mode === 'login' ? 'Login' : 'Sign up')}</button>
            <button type="button" className="border border-white/10 px-4 py-2 rounded text-white/90" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>{mode === 'login' ? 'Create account' : 'Have an account?'}</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
