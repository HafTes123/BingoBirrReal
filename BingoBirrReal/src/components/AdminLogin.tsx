import { useState } from 'react';
import type { Language, Screen } from '../types';
import { LANGUAGES } from '../utils/i18n';

export default function AdminLogin({ onLogin, onNavigate, language, onLanguageChange }: {
  onLogin: (email: string, pw: string) => string | null;
  onNavigate: (s: Screen) => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center px-5">
      <div className="absolute inset-0 pointer-events-none"><div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-red-600/8 blur-[120px]"/></div>

      <div className="relative z-10 w-full max-w-sm">
        <div className="mb-6 flex items-center justify-between">
          <button onClick={() => onNavigate('landing')} className="text-sm font-bold text-slate-500 hover:text-white">← Back to site</button>
          <select value={language} onChange={(event) => onLanguageChange(event.target.value as Language)} className="rounded-full border border-white/10 bg-slate-950 px-3 py-2 text-xs font-bold text-slate-300">
            {LANGUAGES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl">
          <div className="mb-1 flex items-center gap-2">
            <img src="/logo.svg" alt="BingoBirr" className="h-8 w-8 rounded-lg" />
            <span className="font-black">Admin Portal</span>
          </div>
          <p className="mb-5 text-xs text-slate-500">Admins are created by super admin only. This login is separate from the player portal.</p>

          <div className="space-y-3">
            <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Admin Email</span>
              <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@zema.et" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3.5 text-sm font-bold outline-none focus:border-red-400"/></label>
            <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Password</span>
              <input value={pw} onChange={e=>setPw(e.target.value)} type="password" placeholder="••••••" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3.5 text-sm font-bold outline-none focus:border-red-400"/></label>
          </div>

          {msg && <div className="mt-3 rounded-2xl bg-red-500/10 border border-red-400/20 px-4 py-2.5 text-sm font-bold text-red-200">{msg}</div>}

          <button onClick={() => {const err = onLogin(email.trim(),pw); setMsg(err||'');}} className="mt-5 w-full rounded-2xl bg-white py-3.5 font-black text-slate-950">
            Sign In as Admin
          </button>

          <p className="mt-4 text-center text-[11px] text-slate-600">
            Demo: super@bingobirr.et / super123 · admin@bingobirr.et / admin123
          </p>
        </div>
      </div>
    </div>
  );
}
