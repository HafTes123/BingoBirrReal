import type { Language, Screen } from '../types';
import { LANGUAGES, t } from '../utils/i18n';

export default function PlayerHeader({ screen, balance, freeCards, userName, language, onLanguageChange, onNavigate, onOpenWallet, onLogout }: {
  screen: Screen; balance: number; freeCards: number; userName: string; language: Language;
  onLanguageChange: (language: Language) => void;
  onNavigate: (s: Screen) => void; onOpenWallet: () => void; onLogout: () => void;
}) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button onClick={() => onNavigate('home')} className="flex items-center gap-2.5">
          <img src="/logo.svg" alt="BingoBirr" className="h-9 w-9 rounded-xl" />
          <span className="hidden sm:block text-sm font-black text-white">{t('brand', language)}</span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {([['home',t('home', language)],['lobby',t('play', language)],['history',t('history', language)],['rules',t('rules', language)]] as const).map(([id,label]) => (
            <button key={id} onClick={() => onNavigate(id)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${screen===id?'bg-white text-slate-950':'text-slate-400 hover:text-white hover:bg-white/5'}`}>{label}</button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={onOpenWallet} className="rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 px-3.5 py-2 text-xs font-black text-slate-950 shadow-lg shadow-amber-900/20">
            {balance.toLocaleString()} birr
          </button>
          <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-2 text-xs font-black text-emerald-200">{freeCards} free</span>
          <select value={language} onChange={(event) => onLanguageChange(event.target.value as Language)} className="hidden rounded-full border border-white/10 bg-slate-950 px-3 py-2 text-xs font-bold text-slate-300 sm:block">
            {LANGUAGES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
          <span className="hidden sm:block text-xs text-slate-500 font-bold">{userName}</span>
          <button onClick={onLogout} className="rounded-full border border-white/10 px-3 py-2 text-xs font-bold text-slate-400 hover:text-white hover:bg-white/5">Logout</button>
        </div>
      </div>
    </header>
  );
}
