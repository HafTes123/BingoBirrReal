import { useState } from 'react';
import type { GameRoom, GameType, Language, PatternId, PaymentRequest, Screen, UserAccount } from '../types';
import { ALL_PATTERNS } from '../utils/patterns';
import { LANGUAGES } from '../utils/i18n';
import PatternVisual from './PatternVisual';

export default function AdminPanel({
  screen,
  users,
  rooms,
  requests,
  isSuperAdmin,
  fullHouseRemaining,
  language,
  onLanguageChange,
  onNavigate,
  onApprove,
  onReject,
  onCreateRoom,
  onCreateAdmin,
  onStartGame,
  onPauseGame,
  onResumeGame,
  onStopGame,
  onLogout,
}: {
  screen: Screen;
  users: UserAccount[];
  rooms: GameRoom[];
  requests: PaymentRequest[];
  isSuperAdmin: boolean;
  fullHouseRemaining: number;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onNavigate: (s: Screen) => void;
  onApprove: (id: string) => void;
  onReject: (id: string, note: string) => void;
  onCreateRoom: (r: Omit<GameRoom, 'id' | 'players' | 'status' | 'totalCardsSold' | 'createdBy' | 'createdAt'>) => void;
  onCreateAdmin: (name: string, email: string, pw: string) => string | null;
  onStartGame: (roomId: string) => void;
  onPauseGame: (roomId: string) => void;
  onResumeGame: (roomId: string) => void;
  onStopGame: (roomId: string) => void;
  onLogout: () => void;
}) {
  const pending = requests.filter(r => r.status === 'pending');

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <img src="/logo.svg" alt="BingoBirr" className="h-9 w-9 rounded-xl" />
            <span className="text-sm font-black">{isSuperAdmin ? 'Super Admin' : 'Admin'}</span>
          </div>
          <nav className="hidden sm:flex items-center gap-1">
            {([['admin_dash','Dashboard'],['admin_games','Games'],['admin_requests','Requests'],['admin_users','Users']] as [Screen,string][]).map(([id,label])=>(
              <button key={id} onClick={()=>onNavigate(id)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${screen===id?'bg-white text-slate-950':'text-slate-400 hover:text-white'}`}>{label}</button>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <select value={language} onChange={(event) => onLanguageChange(event.target.value as Language)} className="hidden rounded-full border border-white/10 bg-slate-950 px-3 py-2 text-xs font-bold text-slate-300 sm:block">
              {LANGUAGES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
            <button onClick={onLogout} className="rounded-full border border-white/10 px-3 py-2 text-xs font-bold text-slate-400 hover:text-white">Logout</button>
          </div>
        </div>
        {/* mobile nav */}
        <div className="sm:hidden flex border-t border-white/5 px-2 py-1.5 gap-1">
          {([['admin_dash','Dash'],['admin_games','Games'],['admin_requests','Requests'],['admin_users','Users']] as [Screen,string][]).map(([id,label])=>(
            <button key={id} onClick={()=>onNavigate(id)} className={`flex-1 rounded-xl py-2 text-[11px] font-black transition ${screen===id?'bg-white text-slate-950':'text-slate-500'}`}>{label}</button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {screen === 'admin_dash' && <DashboardTab users={users} rooms={rooms} requests={requests} pending={pending}/>}
        {screen === 'admin_games' && (
          <GamesTab
            rooms={rooms}
            fullHouseRemaining={fullHouseRemaining}
            onCreateRoom={onCreateRoom}
            onStartGame={onStartGame}
            onPauseGame={onPauseGame}
            onResumeGame={onResumeGame}
            onStopGame={onStopGame}
          />
        )}
        {screen === 'admin_requests' && <RequestsTab requests={requests} onApprove={onApprove} onReject={onReject}/>}
        {screen === 'admin_users' && <UsersTab users={users} isSuperAdmin={isSuperAdmin} onCreateAdmin={onCreateAdmin}/>}
      </main>
    </div>
  );
}

/* ── Dashboard ── */
function DashboardTab({users, rooms, requests, pending}:{users:UserAccount[];rooms:GameRoom[];requests:PaymentRequest[];pending:PaymentRequest[]}) {
  const approved = requests.filter(r=>r.status==='approved');
  const totalDeposits = approved.filter(r=>r.type==='deposit').reduce((s,r)=>s+r.amount,0);
  const totalWithdrawals = approved.filter(r=>r.type==='withdraw').reduce((s,r)=>s+r.amount,0);
  const stats = [
    ['Pending Requests', pending.length],
    ['Players', users.filter(u=>u.role==='player').length],
    ['Active Rooms', rooms.filter(r=>r.status==='waiting').length],
    ['Total Deposits', `${totalDeposits.toLocaleString()} birr`],
    ['Total Withdrawals', `${totalWithdrawals.toLocaleString()} birr`],
    ['Admins', users.filter(u=>u.role==='admin'||u.role==='superadmin').length],
  ];
  return (
    <div>
      <h1 className="text-3xl font-black mb-6">Dashboard</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        {stats.map(([label,value])=>(
          <div key={label as string} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <div className="text-xs font-bold text-slate-500">{label as string}</div>
            <div className="mt-1 text-2xl font-black">{String(value)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Games ── */
function GamesTab({
  rooms,
  fullHouseRemaining,
  onCreateRoom,
  onStartGame,
  onPauseGame,
  onResumeGame,
  onStopGame,
}: {
  rooms: GameRoom[];
  fullHouseRemaining: number;
  onCreateRoom: (r: Omit<GameRoom, 'id' | 'players' | 'status' | 'totalCardsSold' | 'createdBy' | 'createdAt'>) => void;
  onStartGame: (roomId: string) => void;
  onPauseGame: (roomId: string) => void;
  onResumeGame: (roomId: string) => void;
  onStopGame: (roomId: string) => void;
}) {
  const [f, setF] = useState({
    name:'BingoBirr Table', nameAm:'ቢንጎብር ጨዋታ', gameType:'pool' as GameType,
    ballCount:'75', cardPrice:'20', maxCards:'0', fixedPrize:'0', poolPercent:'70',
    maxPlayers:'50', waitTimer:'3', startsAt:'Live',
    description:'Admin-created bingo table.',
    patterns:['any_line','full_house'] as PatternId[],
  });

  const togglePattern = (pid: PatternId) => {
    setF(p => ({...p, patterns: p.patterns.includes(pid) ? p.patterns.filter(x=>x!==pid) : [...p.patterns, pid]}));
  };

  const submit = () => {
    onCreateRoom({
      name: f.name, nameAm: f.nameAm, gameType: f.gameType,
      ballCount: Number(f.ballCount) === 90 ? 90 : 75,
      cardPrice: Math.max(1, Number(f.cardPrice)),
      maxCards: f.gameType === 'fast' ? Math.max(1, Number(f.maxCards)) : 0,
      fixedPrize: f.gameType === 'fixed' ? Math.max(0, Number(f.fixedPrize)) : 0,
      poolPercent: f.gameType !== 'fixed' ? Math.min(100, Math.max(1, Number(f.poolPercent))) : 0,
      patterns: f.gameType === 'fast' ? ['any_line'] : (fullHouseRemaining <= 0 ? f.patterns.filter(p => p !== 'full_house') : f.patterns).length ? (fullHouseRemaining <= 0 ? f.patterns.filter(p => p !== 'full_house') : f.patterns) : ['any_line'],
      maxPlayers: f.gameType === 'fast' ? Math.max(2, Number(f.maxPlayers)) : 0,
      waitTimer: Math.max(1, Number(f.waitTimer)) * 60,
      startsAt: f.startsAt || 'Live',
      description: f.description,
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section>
        <h2 className="text-xl font-black mb-4">Create Game</h2>
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 space-y-3">
          {/* game type */}
          <div><span className="mb-1 block text-xs font-bold text-slate-500">Game Type</span>
            <div className="flex gap-2">
              {(['pool','fixed','fast'] as GameType[]).map(gt=>(
                <button key={gt} onClick={()=>setF(p=>({...p,gameType:gt}))} className={`rounded-full px-4 py-2 text-xs font-black capitalize transition ${f.gameType===gt?'bg-white text-slate-950':'bg-white/5 text-slate-400'}`}>{gt}</button>
              ))}
            </div>
          </div>

          {([['name','Room Name'],['nameAm','Amharic Name'],['cardPrice','Card Price (birr)'],['waitTimer','Buy Window (minutes)'],['startsAt','Start Label']] as [string,string][]).map(([k,label])=>(
            <label key={k} className="block"><span className="mb-1 block text-xs font-bold text-slate-500">{label}</span>
              <input value={String((f as unknown as Record<string,unknown>)[k]||'')} onChange={e=>setF(p=>({...p,[k]:e.target.value}))} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400"/></label>
          ))}

          {f.gameType === 'fixed' && (
            <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Fixed Prize (birr)</span>
              <input value={f.fixedPrize} onChange={e=>setF(p=>({...p,fixedPrize:e.target.value}))} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400"/></label>
          )}
          {f.gameType !== 'fixed' && (
            <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Pool % to Winner</span>
              <input value={f.poolPercent} onChange={e=>setF(p=>({...p,poolPercent:e.target.value}))} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400"/></label>
          )}
          {f.gameType === 'fast' && (
            <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">{f.gameType==='fast'?'Max Cards Per Player':'Max Cards (0 = unlimited)'}</span>
              <input value={f.maxCards} onChange={e=>setF(p=>({...p,maxCards:e.target.value}))} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400"/></label>
          )}
          {f.gameType === 'fast' && (
            <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Total Fast Cards Limit</span>
              <input value={f.maxPlayers} onChange={e=>setF(p=>({...p,maxPlayers:e.target.value}))} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400"/></label>
          )}

          <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Ball Count</span>
            <select value={f.ballCount} onChange={e=>setF(p=>({...p,ballCount:e.target.value}))} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400">
              <option value="75">75-ball</option><option value="90">90-ball</option>
            </select>
          </label>

          <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Description</span>
            <textarea value={f.description} onChange={e=>setF(p=>({...p,description:e.target.value}))} rows={2} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400"/></label>

          {f.gameType !== 'fast' && (
            <div><span className="mb-2 block text-xs font-bold text-slate-500">Win Patterns</span>
              <p className="mb-2 text-[11px] font-bold text-amber-300">Full House slots remaining today: {fullHouseRemaining}/2</p>
              <details className="rounded-2xl border border-white/10 bg-slate-900/60 p-2" open>
                <summary className="cursor-pointer rounded-xl px-3 py-2 text-xs font-black text-slate-200">
                  Open picture dropdown ({f.patterns.length} selected)
                </summary>
              <div className="mt-2 max-h-64 space-y-2 overflow-y-auto">
                {ALL_PATTERNS.map(p=>{
                  const disabled = p.id === 'full_house' && fullHouseRemaining <= 0 && !f.patterns.includes('full_house');
                  return (
                    <button key={p.id} disabled={disabled} onClick={()=>!disabled && togglePattern(p.id)} className={`flex w-full items-center justify-between gap-3 rounded-2xl p-3 text-left transition ${f.patterns.includes(p.id)?'bg-emerald-400/15 ring-1 ring-emerald-300/40':'bg-white/5'} ${disabled?'cursor-not-allowed opacity-40':''}`}>
                      <PatternVisual id={p.id} size="md" showLabel={false} />
                      <span className="flex-1 text-xs font-bold text-slate-400">{p.description}</span>
                      <span className={`h-5 w-5 rounded-full border ${f.patterns.includes(p.id)?'border-emerald-300 bg-emerald-300':'border-white/20'}`} />
                    </button>
                  );
                })}
              </div>
              </details>
            </div>
          )}

          <button onClick={submit} className="w-full rounded-2xl bg-white py-3.5 font-black text-slate-950">Publish Game</button>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-black mb-4">Active Rooms ({rooms.length})</h2>
        <div className="space-y-3">
          {rooms.map(room=>(
            <div key={room.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="font-black text-white">{room.name}</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-black uppercase ${room.gameType==='pool'?'bg-emerald-400/20 text-emerald-300':room.gameType==='fixed'?'bg-amber-400/20 text-amber-300':'bg-red-400/20 text-red-300'}`}>{room.gameType}</span>
              </div>
              <div className="text-xs text-slate-500 mb-3">
                {room.cardPrice} birr/card · {room.totalCardsSold} sold · {room.gameType==='fixed'?`${room.fixedPrize.toLocaleString()} birr prize`:`${room.poolPercent}% pool`} · {Math.round(room.waitTimer / 60)} min window · {room.gameType === 'fast' ? `${room.maxPlayers} total fast cards` : 'unlimited players'} · Patterns: {room.patterns.length}
              </div>
              
              <div className="flex items-center justify-between rounded-xl bg-slate-950/40 p-2">
                <div className="text-xs font-bold text-slate-400">
                  Status: <span className={`capitalize ${room.status === 'playing' ? 'text-emerald-300' : room.status === 'paused' ? 'text-amber-300' : room.status === 'finished' ? 'text-red-300' : 'text-slate-300'}`}>{room.status}</span>
                </div>
                <div className="flex gap-1.5">
                  {room.status === 'waiting' && (
                    <button onClick={() => onStartGame(room.id)} className="rounded-lg bg-emerald-400 px-3 py-1 text-[10px] font-black text-slate-950 active:scale-95">
                      Start Game
                    </button>
                  )}
                  {room.status === 'playing' && (
                    <button onClick={() => onPauseGame(room.id)} className="rounded-lg bg-amber-300 px-3 py-1 text-[10px] font-black text-slate-950 active:scale-95">
                      Pause
                    </button>
                  )}
                  {room.status === 'paused' && (
                    <button onClick={() => onResumeGame(room.id)} className="rounded-lg bg-emerald-400 px-3 py-1 text-[10px] font-black text-slate-950 active:scale-95">
                      Resume
                    </button>
                  )}
                  {room.status !== 'finished' && (
                    <button onClick={() => onStopGame(room.id)} className="rounded-lg bg-red-400 px-3 py-1 text-[10px] font-black text-slate-950 active:scale-95">
                      Stop
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ── Requests ── */
function RequestsTab({requests, onApprove, onReject}:{requests:PaymentRequest[];onApprove:(id:string)=>void;onReject:(id:string,note:string)=>void}) {
  const [note, setNote] = useState('');
  const pending = requests.filter(r=>r.status==='pending');
  const reviewed = requests.filter(r=>r.status!=='pending');

  return (
    <div>
      <h2 className="text-xl font-black mb-4">Payment Requests</h2>
      <p className="text-sm text-slate-400 mb-4">Review transaction numbers and attached receipts before approving. Deposits credit the player; rejected withdrawals refund the hold.</p>

      <label className="mb-4 block"><span className="mb-1 block text-xs font-bold text-slate-500">Rejection Note</span>
        <input value={note} onChange={e=>setNote(e.target.value)} placeholder="Optional note shown to player" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-red-400"/></label>

      <h3 className="text-sm font-black text-amber-300 mb-2 uppercase">Pending ({pending.length})</h3>
      {pending.length === 0 && <p className="text-xs text-slate-600 mb-4">No pending requests.</p>}
      <div className="space-y-3 mb-6">
        {pending.map(r=>(
          <div key={r.id} className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <span className="inline-block rounded-full bg-amber-300 px-2.5 py-0.5 text-[10px] font-black text-slate-950 uppercase mr-2">{r.type}</span>
                <span className="text-lg font-black">{r.amount.toLocaleString()} birr</span>
                <p className="text-sm text-slate-400">{r.userName} · {r.phone} · {r.method}</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2 text-xs">
                  <div className="rounded-xl bg-white/5 p-2.5"><span className="block text-[10px] text-slate-600">Transaction #</span><span className="font-black">{r.transactionNumber}</span></div>
                  <div className="rounded-xl bg-white/5 p-2.5"><span className="block text-[10px] text-slate-600">Receipt</span><span className="font-black">{r.receiptName||'Not attached'}</span></div>
                  {r.bankAccount && <div className="rounded-xl bg-white/5 p-2.5 sm:col-span-2"><span className="block text-[10px] text-slate-600">Withdrawal Account</span><span className="font-black">{r.bankAccount}</span></div>}
                </div>
              </div>
              <div className="flex gap-2 min-w-[140px]">
                <button onClick={()=>onApprove(r.id)} className="flex-1 rounded-2xl bg-emerald-300 py-2.5 text-xs font-black text-slate-950">Approve</button>
                <button onClick={()=>onReject(r.id, note||'Rejected')} className="flex-1 rounded-2xl border border-red-400/30 py-2.5 text-xs font-black text-red-200">Reject</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="text-sm font-black text-slate-500 mb-2 uppercase">Reviewed ({reviewed.length})</h3>
      <div className="space-y-2">
        {reviewed.slice().reverse().slice(0,20).map(r=>(
          <div key={r.id} className="rounded-2xl bg-white/5 p-3 flex items-center justify-between">
            <div><div className="text-xs font-black capitalize">{r.type} · {r.userName}</div><div className="text-[10px] text-slate-600">{r.transactionNumber}</div></div>
            <div className="text-right"><div className="font-black text-sm">{r.amount.toLocaleString()}</div><div className={`text-[10px] font-black ${r.status==='approved'?'text-emerald-300':'text-red-300'}`}>{r.status} {r.adminNote?`· ${r.adminNote}`:''}</div></div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Users ── */
function UsersTab({users, isSuperAdmin, onCreateAdmin}:{users:UserAccount[];isSuperAdmin:boolean;onCreateAdmin:(n:string,e:string,p:string)=>string|null}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');

  const visibleUsers = isSuperAdmin ? users : users.filter(u => u.role === 'player');

  const submit = () => {
    const err = onCreateAdmin(name.trim(), email.trim(), pw);
    setMsg(err || 'Admin created successfully.');
    if(!err) { setName(''); setEmail(''); setPw(''); }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section>
        <h2 className="text-xl font-black mb-4">{isSuperAdmin ? 'All Users' : 'Players List'} ({visibleUsers.length})</h2>
        <div className="space-y-2 max-h-[60vh] overflow-y-auto">
          {visibleUsers.map(u=>(
            <div key={u.id} className="rounded-2xl bg-white/5 p-3 flex items-center justify-between">
              <div><div className="text-sm font-black">{u.name}</div><div className="text-[10px] text-slate-500">{u.phone} · joined {u.joinedAt}</div></div>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-black uppercase ${u.role==='superadmin'?'bg-red-400 text-white':u.role==='admin'?'bg-amber-300 text-slate-950':'bg-white/10 text-slate-300'}`}>{u.role}</span>
            </div>
          ))}
        </div>
      </section>

      {isSuperAdmin && (
        <section>
          <h2 className="text-xl font-black mb-4">Register New Admin</h2>
          <p className="text-xs text-slate-500 mb-3">Only super admin can create admin accounts. Admins cannot self-register.</p>
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 space-y-3">
            <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Full Name</span>
              <input value={name} onChange={e=>setName(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-red-400"/></label>
            <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Admin Email</span>
              <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="newadmin@zema.et" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-red-400"/></label>
            <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Password</span>
              <input value={pw} onChange={e=>setPw(e.target.value)} type="password" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-red-400"/></label>
            {msg && <div className="rounded-2xl bg-white/5 border border-white/10 px-3 py-2 text-xs font-bold text-slate-200">{msg}</div>}
            <button onClick={submit} className="w-full rounded-2xl bg-white py-3.5 font-black text-slate-950">Create Admin Account</button>
          </div>
        </section>
      )}
    </div>
  );
}
