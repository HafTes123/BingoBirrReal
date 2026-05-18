import { useState } from 'react';
import type { Language, Screen, UserAccount } from '../types';

export default function PlayerProfile({ user, language, onNavigate, onUpdateProfile, onUpdatePassword }: {
  user: UserAccount;
  language: Language;
  onNavigate: (s: Screen) => void;
  onUpdateProfile: (name: string, phone: string) => string | null;
  onUpdatePassword: (current: string, newPw: string) => string | null;
}) {
  const [tab, setTab] = useState<'profile' | 'password' | 'referral'>('profile');
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [curPw, setCurPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [refCode, setRefCode] = useState('');
  const [msg, setMsg] = useState('');

  const saveProfile = () => {
    const err = onUpdateProfile(name, phone);
    setMsg(err || (language === 'am' ? 'ፕሮፋይል ተሻሽሏል ✓' : language === 'ti' ? 'ፕሮፋይል ተቐይሩ ✓' : 'Profile updated ✓'));
    if (!err) setCurPw('');
  };

  const savePassword = () => {
    if (newPw !== confirmPw) { setMsg(language === 'am' ? 'አዲስ ፓስዎርድ አልተመሳሰለም' : language === 'ti' ? 'ሓድሽ ፓስወርድ ኣይሰማማዕን' : 'Passwords do not match.'); return; }
    const err = onUpdatePassword(curPw, newPw);
    setMsg(err || (language === 'am' ? 'ፓስዎርድ ተቀይሯል ✓' : language === 'ti' ? 'ፓስወርድ ተቐይሩ ✓' : 'Password changed ✓'));
    if (!err) { setCurPw(''); setNewPw(''); setConfirmPw(''); }
  };

  const saveReferral = () => {
    try { localStorage.setItem('bingobirr_referral', refCode.trim()); } catch {}
    setMsg(language === 'am' ? 'ሪፈራል ኮድ ተቀምጧል! በሚቀጥለው ምዝገባ ይተገበራል።' : language === 'ti' ? 'ናይ ሪፈራል ኮድ ተቐሚጡ ኣሎ! ኣብ ዝቕጽል ምዝገባ ይትግበር።' : 'Referral code saved! Applied on next registration.');
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 pb-28">
      <div className="mx-auto max-w-lg">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 via-yellow-300 to-red-400 flex items-center justify-center text-2xl font-black text-slate-950 mb-3">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="text-2xl font-black text-white">{user.name}</h1>
          <p className="text-sm text-slate-400">{user.phone} · {language === 'am' ? 'ተቀላቅለው' : language === 'ti' ? 'ተሳቲፎም' : 'Member since'} {user.joinedAt}</p>
        </div>

        {/* Tabs */}
        <div className="flex rounded-full bg-white/5 p-1 mb-5">
          {([
            ['profile', language === 'am' ? 'ፕሮፋይል' : language === 'ti' ? 'ፕሮፋይል' : 'Profile'],
            ['password', language === 'am' ? 'ፓስዎርድ' : language === 'ti' ? 'ፓስወርድ' : 'Password'],
            ['referral', language === 'am' ? 'ሪፈራል' : language === 'ti' ? 'ሪፈራል' : 'Referral'],
          ] as const).map(([id, label]) => (
            <button key={id} onClick={() => { setTab(id); setMsg(''); }} className={`flex-1 rounded-full py-2.5 text-xs font-black transition ${tab === id ? 'bg-white text-slate-950' : 'text-slate-400'}`}>{label}</button>
          ))}
        </div>

        {msg && (
          <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-bold text-slate-200">{msg}</div>
        )}

        {/* Profile Tab */}
        {tab === 'profile' && (
          <div className="space-y-4">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 space-y-3">
              <h3 className="font-bold text-white mb-2">{language === 'am' ? 'የግል መረጃ' : language === 'ti' ? 'ናይ ውልቂ ሓበሬታ' : 'Personal Info'}</h3>
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-slate-500">{language === 'am' ? 'ሙሉ ስም' : language === 'ti' ? 'ምሉእ ስም' : 'Full Name'}</span>
                <input value={name} onChange={e => setName(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400" />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-bold text-slate-500">{language === 'am' ? 'ስልክ ቁጥር' : language === 'ti' ? 'ቍጽሪ ስልኪ' : 'Phone Number'}</span>
                <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400" />
              </label>
              <button onClick={saveProfile} className="w-full rounded-2xl bg-gradient-to-r from-emerald-300 to-yellow-300 py-3.5 font-black text-slate-950 active:scale-95">
                {language === 'am' ? 'ያስቀምጡ' : language === 'ti' ? 'ኣቐምጥ' : 'Save Changes'}
              </button>
            </div>

            {/* Referral code display */}
            <div className="rounded-3xl border border-amber-300/20 bg-amber-300/5 p-5 text-center">
              <p className="text-xs font-bold text-slate-500 mb-1">{language === 'am' ? 'የራስዎ ሪፈራል ኮድ' : language === 'ti' ? 'ናትካ ሪፈራል ኮድ' : 'Your Referral Code'}</p>
              <div className="text-2xl font-black text-amber-300 mb-2 tracking-widest">{user.referralCode}</div>
              <p className="text-xs text-slate-400">{language === 'am' ? 'ይህን ኮድ ለጓደኞችዎ ያጋሩ — እነሱ ሲመዘገቡ 50 ብር ያግኙ!' : language === 'ti' ? 'ነዚ ኮድ ንመሓዙትካ ኣካፍሎ — ምስ ዝምዝገቡ 50 ብር ውሰድ!' : 'Share with friends — earn 50 birr when they register!'}</p>
            </div>
          </div>
        )}

        {/* Password Tab */}
        {tab === 'password' && (
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 space-y-3">
            <h3 className="font-bold text-white mb-2">{language === 'am' ? 'ፓስዎርድ ቀይር' : language === 'ti' ? 'ፓስወርድ ቐይር' : 'Change Password'}</h3>
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-slate-500">{language === 'am' ? 'ወቅታዊ ፓስዎርድ' : language === 'ti' ? 'ህሉው ፓስወርድ' : 'Current Password'}</span>
              <input type="password" value={curPw} onChange={e => setCurPw(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400" />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-slate-500">{language === 'am' ? 'አዲስ ፓስዎርድ' : language === 'ti' ? 'ሓድሽ ፓስወርድ' : 'New Password'}</span>
              <input type="password" value={newPw} onChange={e => setNewPw(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400" />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-bold text-slate-500">{language === 'am' ? 'አዲስ ፓስዎርድ አረጋግጡ' : language === 'ti' ? 'ሓድሽ ፓስወርድ ኣረጋግጽ' : 'Confirm New Password'}</span>
              <input type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400" />
            </label>
            <button onClick={savePassword} className="w-full rounded-2xl bg-gradient-to-r from-emerald-300 to-yellow-300 py-3.5 font-black text-slate-950 active:scale-95">
              {language === 'am' ? 'ፓስዎርድ ቀይር' : language === 'ti' ? 'ፓስወርድ ቐይር' : 'Update Password'}
            </button>
          </div>
        )}

        {/* Referral Tab */}
        {tab === 'referral' && (
          <div className="space-y-4">
            <div className="rounded-3xl border border-emerald-300/20 bg-emerald-300/5 p-5">
              <h3 className="font-bold text-emerald-300 mb-2">{language === 'am' ? '🎁 ሪፈራል ፕሮግራም' : language === 'ti' ? '🎁 ሪፈራል ፕሮግራም' : '🎁 Referral Program'}</h3>
              <div className="space-y-3 text-sm text-slate-300">
                <p>{language === 'am' ? 'ጓደኞችዎን ይጋብዙ እና ሁለታችሁም 50 ብር ያግኙ!' : language === 'ti' ? 'መሓዙትካ ዕደም እሞ ክልቴኹም 50 ብር ውሰዱ!' : 'Invite friends and both earn 50 birr!'}</p>
                <div className="rounded-2xl bg-slate-950/50 p-4 text-center">
                  <p className="text-xs text-slate-500 mb-1">{language === 'am' ? 'የራስዎ ኮድ' : language === 'ti' ? 'ናትካ ኮድ' : 'Your Code'}</p>
                  <p className="text-3xl font-black text-amber-300 tracking-[0.3em]">{user.referralCode}</p>
                  <button onClick={() => { navigator.clipboard?.writeText(user.referralCode); setMsg(language === 'am' ? 'ተቀድቷል!' : language === 'ti' ? 'ተቐዲሑ!' : 'Copied!'); }} className="mt-3 rounded-full bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20">
                    {language === 'am' ? '📋 ኮድ ይቅዱ' : language === 'ti' ? '📋 ኮድ ቅዳሕ' : '📋 Copy Code'}
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
              <h3 className="font-bold text-white mb-2">{language === 'am' ? 'ሪፈራል ኮድ ያስገቡ' : language === 'ti' ? 'ሪፈራል ኮድ ኣእቱ' : 'Enter a Referral Code'}</h3>
              <p className="text-xs text-slate-400 mb-3">{language === 'am' ? 'ከማንኛውም ተጫዋች ሪፈራል ኮድ ያግኙ እና ይጠቀሙ። በምዝገባ ወቅት ይተገበራል።' : language === 'ti' ? 'ካብ ዝኾነ ተጻዋታይ ሪፈራል ኮድ ርኸብን ተጠቐምን። ኣብ ምዝገባ ይትግበር።' : 'Get a code from any player and enter it here. Applied during registration.'}</p>
              <div className="flex gap-2">
                <input value={refCode} onChange={e => setRefCode(e.target.value.toUpperCase())} placeholder={language === 'am' ? 'ኮድ ያስገቡ...' : language === 'ti' ? 'ኮድ ኣእቱ...' : 'Enter code...'} maxLength={8} className="flex-1 rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold text-white outline-none focus:border-emerald-400 tracking-widest" />
                <button onClick={saveReferral} className="rounded-2xl bg-emerald-400 px-5 py-3 text-xs font-black text-slate-950 active:scale-95">{language === 'am' ? 'ያስቀምጡ' : language === 'ti' ? 'ኣቐምጥ' : 'Save'}</button>
              </div>
            </div>
          </div>
        )}

        <button onClick={() => onNavigate('home')} className="mt-6 w-full rounded-2xl border border-white/10 py-3 text-sm font-bold text-slate-400 hover:text-white hover:bg-white/5">
          {language === 'am' ? '← ተመለስ' : language === 'ti' ? '← ተመለስ' : '← Back to Home'}
        </button>
      </div>
    </div>
  );
}
