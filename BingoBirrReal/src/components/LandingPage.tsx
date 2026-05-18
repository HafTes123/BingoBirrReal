import { useState } from 'react';
import type { Language, RecentWinner, Screen } from '../types';
import { LANGUAGES, t } from '../utils/i18n';

export default function LandingPage({ onNavigate, language, onLanguageChange, winners }: {
  onNavigate: (s: Screen) => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
  winners: RecentWinner[];
}) {
  const [downloadTab, setDownloadTab] = useState<'android' | 'ios'>('android');

  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-emerald-600/10 blur-[160px]" />
        <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-yellow-500/10 blur-[120px]" />
      </div>

      {/* nav */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="BingoBirr logo" className="h-11 w-11 rounded-2xl" />
          <span className="text-lg font-black tracking-tight">{t('brand', language)}</span>
        </div>
        <div className="flex items-center gap-2">
          <select value={language} onChange={(event) => onLanguageChange(event.target.value as Language)} className="rounded-full border border-white/10 bg-slate-950 px-3 py-2 text-xs font-bold text-slate-300">
            {LANGUAGES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
          <button onClick={() => onNavigate('admin_login')} className="rounded-full border border-white/10 px-4 py-2 text-xs font-bold text-slate-300 hover:bg-white/5">{t('admin', language)}</button>
          <button onClick={() => onNavigate('home')} className="rounded-full bg-white px-5 py-2 text-sm font-black text-slate-950 shadow-lg shadow-white/10">{t('createAccount', language)}</button>
        </div>
      </header>

      {/* hero */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pt-10 pb-20 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-emerald-300">{t('tagline', language)}</div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
              {t('brand', language)}.<br/><span className="bg-gradient-to-r from-emerald-300 via-yellow-300 to-red-400 bg-clip-text text-transparent">Play. Win. Celebrate.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
              {t('heroDesc', language)}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => onNavigate('home')} className="rounded-2xl bg-gradient-to-r from-emerald-300 via-yellow-300 to-amber-300 px-7 py-4 text-base font-black text-slate-950 shadow-xl shadow-emerald-900/30 transition hover:brightness-110">{t('createAccount', language)}</button>
              <button onClick={() => onNavigate('rules')} className="rounded-2xl border border-white/10 px-7 py-4 text-base font-bold text-white hover:bg-white/5">{t('howItWorks', language)}</button>
            </div>
          </div>

          {/* feature grid */}
          <div className="space-y-4">
            {/* Live Winners Ticker */}
            {winners.length > 0 && (
              <div className="rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-black text-red-400 animate-pulse">● LIVE</span>
                  <span className="text-xs font-bold text-emerald-200">Recent Winners</span>
                </div>
                <div className="space-y-1.5">
                  {winners.slice(0, 4).map((w) => (
                    <div key={w.id} className="flex items-center justify-between text-xs bg-white/5 rounded-xl px-3 py-1.5">
                      <span className="font-bold text-white">{w.userName}</span>
                      <span className="text-slate-400 hidden sm:inline">{w.gameName}</span>
                      <span className="font-black text-amber-300">+{w.amount.toLocaleString()} birr</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-3">
            {[
              { emoji: '🏊', title: 'Pool Prize', desc: 'Prize grows with card sales. Unlimited cards, no player limits.' },
              { emoji: '💎', title: 'Fixed Prize', desc: 'Guaranteed amount set by admin. Multiple patterns, unlimited players.' },
              { emoji: '⚡', title: 'Fast Bingo', desc: 'Exactly 150 cards sold globally. Any-line wins. Games finish in minutes.' },
              { emoji: '🎯', title: '20+ Patterns', desc: 'Chevron, X, Heart, Diamond, Frame, Z, Bowtie, Anchor, Checkered & more.' },
              { emoji: '📱', title: 'Installable App', desc: 'Works directly on your home screen on any smartphone.' },
              { emoji: '🔐', title: 'Admin Controls', desc: 'Admin manually starts, pauses, and stops games for total fairness.' },
            ].map((f) => (
              <div key={f.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
                <div className="mb-3 text-2xl">{f.emoji}</div>
                <div className="font-bold text-white text-sm">{f.title}</div>
                <div className="mt-1 text-xs leading-5 text-slate-400">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>

      {/* how it works */}
      <section className="relative z-10 border-t border-white/5 bg-white/[0.02] py-16">
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="text-center text-3xl font-black mb-10">How {t('brand', language)} Works</h2>
          <div className="grid gap-4 sm:grid-cols-4">
            {[
              { n: '1', t: 'Register', d: 'Create player account in seconds.' },
              { n: '2', t: 'Deposit', d: 'Submit transaction reference or receipt screenshot.' },
              { n: '3', t: 'Admin Approval', d: 'Admin reviews and approves deposit instantly.' },
              { n: '4', t: 'Play & Win', d: 'Buy cards and enjoy manual game sessions!' },
            ].map((s) => (
              <div key={s.n} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-center">
                <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-yellow-400 font-black text-slate-950">{s.n}</div>
                <div className="font-bold text-white">{s.t}</div>
                <div className="mt-1 text-xs text-slate-400">{s.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download / Install instructions */}
      <section className="relative z-10 border-t border-white/5 bg-slate-950 py-16">
        <div className="mx-auto max-w-2xl px-5">
          <h2 className="text-center text-2xl font-black mb-4">{t('downloadTitle', language)}</h2>
          <p className="text-center text-sm text-slate-400 mb-8">BingoBirr is a Progressive Web App (PWA) that installs perfectly on any mobile device without using the App Store or Google Play Store.</p>
          
          <div className="flex rounded-full bg-white/5 p-1 mb-6">
            <button onClick={() => setDownloadTab('android')} className={`flex-1 rounded-full py-2.5 text-xs font-black capitalize transition ${downloadTab === 'android' ? 'bg-white text-slate-950' : 'text-slate-400'}`}>{t('installAndroidTitle', language)}</button>
            <button onClick={() => setDownloadTab('ios')} className={`flex-1 rounded-full py-2.5 text-xs font-black capitalize transition ${downloadTab === 'ios' ? 'bg-white text-slate-950' : 'text-slate-400'}`}>{t('installIosTitle', language)}</button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 whitespace-pre-line leading-relaxed text-slate-300 text-sm">
            {downloadTab === 'android' ? t('installAndroidDesc', language) : t('installIosDesc', language)}
          </div>
        </div>
      </section>

      {/* payment methods + footer */}
      <footer className="relative z-10 border-t border-white/5 py-10 text-center">
        <p className="text-xs font-bold text-slate-500 mb-3">Supported Payment Methods</p>
        <div className="flex justify-center gap-3 text-xs font-bold text-slate-400 mb-6">
          {['Telebirr','CBE Birr','Awash','Dashen','Abyssinia','M-PESA'].map((m) => (
            <span key={m} className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{m}</span>
          ))}
        </div>
        <div className="flex h-1 w-20 mx-auto rounded-full overflow-hidden mb-3"><div className="flex-1 bg-green-500"/><div className="flex-1 bg-yellow-400"/><div className="flex-1 bg-red-500"/></div>
        <p className="text-[11px] text-slate-600">© 2025 BingoBirr · ቢንጎብር · 18+ · For entertainment only · 🇪🇹</p>
      </footer>
    </div>
  );
}
