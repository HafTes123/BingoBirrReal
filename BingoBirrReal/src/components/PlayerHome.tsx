import { useState } from 'react';
import type { Language, RecentWinner, Screen } from '../types';
import { t } from '../utils/i18n';

export default function PlayerHome({ balance, freeCards, userName, language, referralCode, onNavigate, onOpenWallet, onClaimFreeCards, winners }: {
  balance: number; freeCards: number; userName: string; language: Language; referralCode: string;
  onNavigate: (s: Screen) => void; onOpenWallet: () => void; onClaimFreeCards: () => string | null;
  winners: RecentWinner[];
}) {
  const [claimMsg, setClaimMsg] = useState('');

  const handleClaim = () => {
    const err = onClaimFreeCards();
    setClaimMsg(err || (language === 'am' ? '3 ነጻ ካርዶች ተጨምረዋል!' : language === 'ti' ? '3 ነጻ ካርድታት ተወሲኸን!' : '3 free cards added!'));
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 pb-28">
      <div className="mx-auto max-w-xl">
        {/* Live Winners Ticker */}
        {winners.length > 0 && (
          <div className="mb-5 rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-3 overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-black text-red-400 animate-pulse">● LIVE</span>
              <span className="text-xs font-bold text-emerald-200">
                {language === 'am' ? 'የቅርብ ጊዜ አሸናፊዎች' : language === 'ti' ? 'ናይ ቀረባ ግዜ ዓወት' : 'Recent Winners'}
              </span>
            </div>
            <div className="space-y-1.5">
              {winners.slice(0, 4).map((w) => (
                <div key={w.id} className="flex items-center justify-between text-xs bg-white/5 rounded-xl px-3 py-1.5">
                  <span className="font-bold text-white">{w.userName}</span>
                  <span className="text-slate-400">{w.gameName}</span>
                  <span className="font-black text-amber-300">+{w.amount.toLocaleString()} birr</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Welcome + Profile Quick Link */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-emerald-300">
              {language === 'am' ? 'እንኳን ደህና መጡ' : language === 'ti' ? 'እንቋዕ ብደሓን መጻእኩም' : 'Welcome back'}
            </p>
            <h1 className="text-2xl font-black text-white">{userName}</h1>
          </div>
          <button onClick={() => onNavigate('profile')} className="rounded-2xl border border-white/10 px-3 py-2 text-xs font-bold text-slate-300 hover:text-white hover:bg-white/5 active:scale-95">
            👤 {language === 'am' ? 'ፕሮፋይል' : language === 'ti' ? 'ፕሮፋይል' : 'Profile'}
          </button>
        </div>

        {/* Balance Card */}
        <div className="mb-5 rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-900/30 to-slate-900 p-6 text-center">
          <div className="text-xs font-bold text-slate-400 mb-1">
            {language === 'am' ? 'የኪስ ቀሪ ሂሳብ' : language === 'ti' ? 'ናይ ቦርሳ ተረፍ' : 'Your Balance'}
          </div>
          <div className="text-4xl font-black text-amber-300">{balance.toLocaleString()} <span className="text-base">birr</span></div>
          <div className="mt-3 flex gap-2 justify-center">
            <button onClick={onOpenWallet} className="rounded-full bg-emerald-400 px-5 py-2.5 text-xs font-black text-slate-950 active:scale-95">{t('deposit', language)}</button>
            <button onClick={onOpenWallet} className="rounded-full border border-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/5 active:scale-95">{t('withdraw', language)}</button>
          </div>
        </div>

        {/* Quick Actions — Wheel + Free Cards */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <button onClick={() => onNavigate('wheel')} className="rounded-3xl border border-amber-300/20 bg-gradient-to-br from-amber-300/10 to-yellow-300/5 p-5 text-left hover:bg-amber-300/15 transition active:scale-[0.98]">
            <div className="text-3xl mb-2">🎡</div>
            <div className="font-bold text-amber-300 text-sm">{language === 'am' ? 'ዕድል ጎማ' : language === 'ti' ? 'ኣዕዋት ጎማ' : 'Lucky Wheel'}</div>
            <div className="text-xs text-slate-400 mt-1">{language === 'am' ? 'በየቀኑ ይሽከረከሩ!' : language === 'ti' ? 'ኣብ መዓልቲ ሽከርከር!' : 'Spin daily for prizes!'}</div>
          </button>
          <div className="rounded-3xl border border-emerald-300/20 bg-gradient-to-br from-emerald-300/10 to-green-300/5 p-5 text-left">
            <div className="text-xs font-bold text-emerald-200 mb-1">{t('freeCards', language)}</div>
            <div className="text-3xl font-black text-white">{freeCards}</div>
            <p className="text-[10px] text-slate-400 mt-1">
              {language === 'am' ? '2x/day · 3 cards each' : language === 'ti' ? '2x/መዓልቲ · 3 ካርድ' : '2x/day · 3 cards each'}
            </p>
            <button onClick={handleClaim} className="mt-2 rounded-full bg-white px-4 py-1.5 text-[10px] font-black text-slate-950 active:scale-95">{t('claimFreeCards', language)}</button>
            {claimMsg && <div className="mt-1 text-[10px] font-bold text-emerald-200 animate-slideUp">{claimMsg}</div>}
          </div>
        </div>

        {/* Game Modes */}
        <div className="grid gap-3 sm:grid-cols-3 mb-5">
          {[
            { emoji: '🏊', title: language === 'am' ? 'ገንዳ ሽልማት' : language === 'ti' ? 'ገንዳ ሽልማት' : 'Pool Prize', desc: language === 'am' ? 'ሽልማት ይጨምራል' : language === 'ti' ? 'ሽልማት ይዓቢ' : 'Prize grows with cards' },
            { emoji: '💎', title: language === 'am' ? 'ቋሚ ሽልማት' : language === 'ti' ? 'ቐዋሚ ሽልማት' : 'Fixed Prize', desc: language === 'am' ? 'የተረጋገጠ ሽልማት' : language === 'ti' ? 'ዝተረጋገጸ ሽልማት' : 'Guaranteed amount' },
            { emoji: '⚡', title: language === 'am' ? 'ፈጣን ቢንጎ' : language === 'ti' ? 'ቅልጡፍ ቢንጎ' : 'Fast Bingo', desc: language === 'am' ? '150 ካርዶች ብቻ' : language === 'ti' ? '150 ካርድ ጥራይ' : '150 cards only' },
          ].map(c => (
            <button key={c.title} onClick={() => onNavigate('lobby')}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-left hover:bg-white/[0.06] transition active:scale-[0.98]">
              <div className="text-2xl mb-2">{c.emoji}</div>
              <div className="font-bold text-white text-sm">{c.title}</div>
              <div className="text-xs text-slate-400 mt-1">{c.desc}</div>
            </button>
          ))}
        </div>

        {/* Referral Card */}
        <div className="mb-5 rounded-3xl border border-purple-300/20 bg-purple-300/5 p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-purple-300 text-sm">
                {language === 'am' ? '🎁 ጓደኛ ጋብዙ · 50 ብር ያግኙ' : language === 'ti' ? '🎁 መሓዛ ዕደም · 50 ብር ውሰድ' : '🎁 Invite Friends · Earn 50 birr'}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {language === 'am' ? 'ኮድዎን ያጋሩ — ጓደኛዎ ሲመዘገብ ሁለታችሁም 50 ብር ታገኛላችሁ!' : language === 'ti' ? 'ኮድካ ኣካፍል — መሓዝካ ምስ ዝምዝገብ ክልቴኹም 50 ብር ትረኽቡ!' : 'Share your code — when a friend registers, you BOTH get 50 birr!'}
              </p>
            </div>
            <div className="text-right flex-shrink-0 ml-3">
              <div className="text-lg font-black text-amber-300 tracking-widest">{referralCode}</div>
              <button onClick={() => { navigator.clipboard?.writeText(referralCode); }} className="text-[10px] font-bold text-purple-300 hover:text-purple-200 mt-1">
                {language === 'am' ? '📋 ኮድ ይቅዱ' : language === 'ti' ? '📋 ኮድ ቅዳሕ' : '📋 Copy'}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Guide */}
        <div className="mb-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold text-white mb-3">
            {language === 'am' ? 'ፈጣን መመሪያ' : language === 'ti' ? 'ቅልጡፍ መምርሒ' : 'Quick Guide'}
          </h3>
          <ol className="space-y-2 text-sm text-slate-300">
            <li className="flex gap-2"><span className="font-black text-emerald-400 flex-shrink-0">1.</span><span>{language === 'am' ? 'ገንዘብ ያስገቡ (Telebirr, CBE, ባንክ)' : language === 'ti' ? 'ገንዘብ ኣእቱ (Telebirr, CBE, ባንክ)' : 'Deposit via Telebirr, CBE, or bank'}</span></li>
            <li className="flex gap-2"><span className="font-black text-emerald-400 flex-shrink-0">2.</span><span>{language === 'am' ? 'አስተዳዳሪ ደረሰኝዎን ያረጋግጣል' : language === 'ti' ? 'ኣመሓዳሪ ደረሰኝ የረጋግጽ' : 'Admin verifies your receipt'}</span></li>
            <li className="flex gap-2"><span className="font-black text-emerald-400 flex-shrink-0">3.</span><span>{language === 'am' ? 'ካርድ ገዝተው ጨዋታ ይጠብቁ' : language === 'ti' ? 'ካርድ ግዝእ ጸወታ ተጸበ' : 'Buy cards and wait for admin to start'}</span></li>
            <li className="flex gap-2"><span className="font-black text-emerald-400 flex-shrink-0">4.</span><span>{language === 'am' ? 'ቢንጎ! ሽልማትዎን ይውሰዱ!' : language === 'ti' ? 'ቢንጎ! ሽልማትካ ውሰድ!' : 'BINGO! Claim your prize!'}</span></li>
          </ol>
        </div>

        {/* Install Banner */}
        <div className="rounded-3xl border border-amber-300/20 bg-amber-300/5 p-5">
          <h3 className="font-bold text-amber-300 mb-2 flex items-center gap-2">
            📲 {language === 'am' ? 'BingoBirr ያውርዱ' : language === 'ti' ? 'BingoBirr ኣውርድ' : 'Install BingoBirr'}
          </h3>
          <p className="text-xs text-slate-300 mb-2">
            {language === 'am'
              ? 'ይህን ገጽ በ Chrome ክፈት → ⋮ ይጫኑ → "ወደ መነሻ ማያ ገጽ አክል" → ተገኘ!'
              : language === 'ti'
              ? 'ነዚ ገጽ ብ Chrome ክፈት → ⋮ ጠውቕ → "ናብ መበገሲ ገጽ ወስኽ" → ተረኺቡ!'
              : 'Open in Chrome → tap ⋮ → "Add to Home screen" → Done!'}
          </p>
          <button onClick={() => onNavigate('rules')} className="rounded-full border border-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/5">
            {language === 'am' ? 'ዝርዝር መመሪያ ይመልከቱ' : language === 'ti' ? 'ዝርዝር መምርሒ ረኣዩ' : 'See full instructions'}
          </button>
        </div>
      </div>
    </div>
  );
}
