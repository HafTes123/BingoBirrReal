import { useState } from 'react';
import type { Language, Screen } from '../types';
import { LANGUAGES, t } from '../utils/i18n';

export default function AuthScreen({ onRegister, onLogin, onNavigate, language, onLanguageChange }: {
  onRegister: (name: string, phone: string, pw: string) => string | null;
  onLogin: (phone: string, pw: string) => string | null;
  onNavigate: (s: Screen) => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  const [mode, setMode] = useState<'register'|'login'>('register');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');

  const submit = () => {
    const err = mode === 'register' ? onRegister(name.trim(), phone.trim(), pw) : onLogin(phone.trim(), pw);
    setMsg(err || '');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      <div className="absolute inset-0 pointer-events-none"><div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-emerald-600/10 blur-[140px]"/></div>

      <header className="relative z-10 flex items-center justify-between px-5 py-4">
        <button onClick={() => onNavigate('landing')} className="flex items-center gap-2">
          <img src="/logo.svg" alt="BingoBirr" className="h-9 w-9 rounded-xl" />
          <span className="font-black text-sm">{t('brand', language)}</span>
        </button>
        <select value={language} onChange={(event) => onLanguageChange(event.target.value as Language)} className="rounded-full border border-white/10 bg-slate-950 px-3 py-2 text-xs font-bold text-slate-300">
          {LANGUAGES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
        </select>
      </header>

      <main className="relative z-10 flex flex-1 items-center justify-center px-5 pb-10">
        <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl backdrop-blur-xl">
          <h2 className="mb-1 text-2xl font-black">Player {mode === 'register' ? 'Registration' : 'Login'}</h2>
          <p className="mb-5 text-sm text-slate-400">Admins use a separate portal.</p>

          <div className="mb-5 flex rounded-full bg-slate-900 p-1">
            {(['register','login'] as const).map(t => (
              <button key={t} onClick={() => {setMode(t);setMsg('');}} className={`flex-1 rounded-full py-2.5 text-sm font-black capitalize transition ${mode===t?'bg-white text-slate-950':'text-slate-400 hover:text-white'}`}>{t}</button>
            ))}
          </div>

          <div className="space-y-3">
            {mode === 'register' && (
              <label className="block"><span className="mb-1.5 block text-xs font-bold text-slate-500">Full Name</span>
                <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Hana Bekele" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3.5 text-sm font-bold outline-none focus:border-emerald-400"/></label>
            )}
            <label className="block"><span className="mb-1.5 block text-xs font-bold text-slate-500">Phone Number</span>
              <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="09..." className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3.5 text-sm font-bold outline-none focus:border-emerald-400"/></label>
            <label className="block"><span className="mb-1.5 block text-xs font-bold text-slate-500">Password</span>
              <input value={pw} onChange={e=>setPw(e.target.value)} type="password" placeholder="Min 4 chars" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3.5 text-sm font-bold outline-none focus:border-emerald-400"/></label>
          </div>

          {msg && <div className="mt-3 rounded-2xl bg-red-500/10 border border-red-400/20 px-4 py-2.5 text-sm font-bold text-red-200">{msg}</div>}

          <button onClick={submit} className="mt-5 w-full rounded-2xl bg-gradient-to-r from-emerald-300 via-yellow-300 to-amber-300 py-4 font-black text-slate-950 shadow-lg">
            {mode === 'register' ? 'Create Account' : 'Sign In'}
          </button>
        </div>
      </main>
    </div>
  );
}
