import { useState, useMemo, useEffect } from 'react';
import type { BingoCard, GameRoom, Language, LuckyWheelPrize, PaymentRequest, RecentWinner, Screen, Transaction, UserAccount, WalletState } from './types';
import { DEFAULT_ROOMS, generateBingoCard } from './utils/bingoEngine';
import getWheelPrizes from './utils/wheelConfig';
import LuckyWheel from './components/LuckyWheel';
import PlayerProfile from './components/PlayerProfile';
import LandingPage from './components/LandingPage';
import AuthScreen from './components/AuthScreen';
import AdminLogin from './components/AdminLogin';
import PlayerHeader from './components/PlayerHeader';
import PlayerHome from './components/PlayerHome';
import GameLobby from './components/GameLobby';
import ActiveGame from './components/ActiveGame';
import WalletModal from './components/WalletModal';
import HistoryScreen from './components/HistoryScreen';
import RulesScreen from './components/RulesScreen';
import AdminPanel from './components/AdminPanel';

/* ── seed users ── */
const makeReferralCode = () => Math.random().toString(36).substring(2, 8).toUpperCase();
const superAdmin: UserAccount = { id:'sa-1', name:'Super Admin', phone:'super@bingobirr.et', password:'super123', role:'superadmin', joinedAt:'2025-01-01', status:'active', referralCode:'SUPER01', referrerBonusClaimed:false };
const seedAdmin: UserAccount = { id:'a-1', name:'BingoBirr Admin', phone:'admin@bingobirr.et', password:'admin123', role:'admin', joinedAt:'2025-01-01', status:'active', referralCode:'ADMIN01', referrerBonusClaimed:false };
const mkWallet = (): WalletState => ({ balance: 0, freeCards: 0, freeClaims: {}, luckyWheelClaims: {}, transactions: [] });
const uid = () => crypto.randomUUID();

export default function App() {
  const [users, setUsers] = useState<UserAccount[]>([superAdmin, seedAdmin]);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [screen, setScreen] = useState<Screen>('landing');
  const [rooms, setRooms] = useState<GameRoom[]>(DEFAULT_ROOMS);
  const [wallets, setWallets] = useState<Record<string, WalletState>>({});
  const [requests, setRequests] = useState<PaymentRequest[]>([]);
  const [language, setLanguage] = useState<Language>('en');
  const [activeGame, setActiveGame] = useState<{ room: GameRoom; cards: BingoCard[] } | null>(null);
  const [showWallet, setShowWallet] = useState(false);

  const user = users.find(u => u.id === currentId) || null;
  const wallet = user ? wallets[user.id] || mkWallet() : mkWallet();
  const myRequests = user ? requests.filter(r => r.userId === user.id) : [];
  const isAdmin = user?.role === 'admin' || user?.role === 'superadmin';
  const isSuperAdmin = user?.role === 'superadmin';

  const allTx = useMemo(() => {
    if (!user) return [];
    if (isAdmin) return Object.values(wallets).flatMap(w => w.transactions);
    return wallet.transactions;
  }, [user, isAdmin, wallet.transactions, wallets]);

  /* ── wallet helpers ── */
  const updateWallet = (userId: string, fn: (w: WalletState) => WalletState) =>
    setWallets(p => ({ ...p, [userId]: fn(p[userId] || mkWallet()) }));

  const addTx = (userId: string, tx: Transaction) =>
    updateWallet(userId, w => ({ ...w, transactions: [...w.transactions, tx] }));

  /* ── referral ── */
  const pendingReferral = (() => {
    try { return localStorage.getItem('bingobirr_referral') || ''; } catch { return ''; }
  })();

  /* ── auth ── */
  const register = (name: string, phone: string, pw: string, refCode?: string): string | null => {
    if (name.length < 2) return 'Name too short.';
    if (phone.length < 7) return 'Invalid phone.';
    if (pw.length < 4) return 'Password min 4 chars.';
    if (users.some(u => u.phone.toLowerCase() === phone.toLowerCase())) return 'Phone already registered.';
    const code = refCode || pendingReferral;
    let referredBy: string | undefined;
    let referrerBonusClaimed = false;
    if (code) {
      const referrer = users.find(u => u.referralCode.toUpperCase() === code.toUpperCase() && u.role === 'player');
      if (referrer && referrer.id) {
        referredBy = referrer.id;
        // Give referrer 50 birr bonus
        updateWallet(referrer.id, w => ({
          ...w,
          balance: w.balance + 50,
          transactions: [...w.transactions, { id: uid(), type: 'win', amount: 50, date: new Date().toLocaleDateString(), description: `Referral bonus: ${name} joined`, status: 'completed' }],
        }));
        referrerBonusClaimed = true;
      }
      try { localStorage.removeItem('bingobirr_referral'); } catch {}
    }
    const u: UserAccount = { id: uid(), name, phone, password: pw, role: 'player', joinedAt: new Date().toLocaleDateString(), status: 'active', referralCode: makeReferralCode(), referredBy, referrerBonusClaimed };
    setUsers(p => [...p, u]);
    setWallets(p => ({ ...p, [u.id]: mkWallet() }));
    setCurrentId(u.id);
    setScreen('home');
    return null;
  };

  const loginPlayer = (phone: string, pw: string): string | null => {
    const u = users.find(x => x.phone.toLowerCase() === phone.toLowerCase() && x.password === pw && x.role === 'player');
    if (!u) return 'No matching player account.';
    setCurrentId(u.id); setScreen('home'); return null;
  };

  const loginAdmin = (email: string, pw: string): string | null => {
    const u = users.find(x => x.phone.toLowerCase() === email.toLowerCase() && x.password === pw && (x.role === 'admin' || x.role === 'superadmin'));
    if (!u) return 'Invalid admin credentials.';
    setCurrentId(u.id); setScreen('admin_dash'); return null;
  };

  const logout = () => { setCurrentId(null); setActiveGame(null); setShowWallet(false); setScreen('landing'); };

  /* ── navigation ── */
  const nav = (s: Screen) => {
    if (s === 'wallet') { setShowWallet(true); return; }
    if (s === 'game' && !activeGame) { setScreen('lobby'); return; }
    setScreen(s);
  };

  /* ── deposits / withdrawals ── */
  const submitDeposit = (amt: number, method: string, txn: string, receipt: string) => {
    if (!user || isAdmin) return;
    const req: PaymentRequest = { id: uid(), userId: user.id, userName: user.name, phone: user.phone, type: 'deposit', amount: amt, method, transactionNumber: txn, receiptName: receipt || undefined, status: 'pending', createdAt: new Date().toLocaleString() };
    setRequests(p => [...p, req]);
    addTx(user.id, { id: uid(), type: 'deposit', amount: amt, method, date: new Date().toLocaleDateString(), description: 'Deposit – pending admin review', status: 'pending', requestId: req.id, reference: txn });
  };

  const submitWithdraw = (amt: number, method: string, bankAcc: string): string | null => {
    if (!user || isAdmin) return 'Only players.';
    if (wallet.balance < amt) return 'Insufficient balance.';
    const req: PaymentRequest = { id: uid(), userId: user.id, userName: user.name, phone: user.phone, type: 'withdraw', amount: amt, method, transactionNumber: `WD-${Date.now()}`, bankAccount: bankAcc, status: 'pending', createdAt: new Date().toLocaleString() };
    updateWallet(user.id, w => ({
      ...w, balance: w.balance - amt,
      transactions: [...w.transactions, { id: uid(), type: 'withdraw', amount: amt, method, date: new Date().toLocaleDateString(), description: 'Withdrawal – pending', status: 'pending', requestId: req.id }],
    }));
    setRequests(p => [...p, req]);
    return null;
  };

  const approveReq = (reqId: string) => {
    const req = requests.find(r => r.id === reqId);
    if (!req || req.status !== 'pending') return;
    setRequests(p => p.map(r => r.id === reqId ? { ...r, status: 'approved' as const, reviewedAt: new Date().toLocaleString() } : r));
    if (req.type === 'deposit') {
      updateWallet(req.userId, w => ({
        ...w, balance: w.balance + req.amount,
        transactions: w.transactions.map(tx => tx.requestId === reqId ? { ...tx, status: 'completed' as const } : tx),
      }));
    } else {
      updateWallet(req.userId, w => ({
        ...w, transactions: w.transactions.map(tx => tx.requestId === reqId ? { ...tx, status: 'completed' as const } : tx),
      }));
    }
  };

  const rejectReq = (reqId: string, note: string) => {
    const req = requests.find(r => r.id === reqId);
    if (!req || req.status !== 'pending') return;
    setRequests(p => p.map(r => r.id === reqId ? { ...r, status: 'rejected' as const, adminNote: note, reviewedAt: new Date().toLocaleString() } : r));
    updateWallet(req.userId, w => ({
      ...w,
      balance: req.type === 'withdraw' ? w.balance + req.amount : w.balance,
      transactions: w.transactions.map(tx => tx.requestId === reqId ? { ...tx, status: 'rejected' as const } : tx),
    }));
  };

  /* ── game control handlers ── */
  const handleStartGame = (roomId: string) => {
    setRooms(p => p.map(r => r.id === roomId ? { ...r, status: 'playing' as const } : r));
    if (activeGame?.room.id === roomId) {
      setActiveGame(prev => prev ? { ...prev, room: { ...prev.room, status: 'playing' as const } } : null);
    }
  };

  const handlePauseGame = (roomId: string) => {
    setRooms(p => p.map(r => r.id === roomId ? { ...r, status: 'paused' as const } : r));
    if (activeGame?.room.id === roomId) {
      setActiveGame(prev => prev ? { ...prev, room: { ...prev.room, status: 'paused' as const } } : null);
    }
  };

  const handleResumeGame = (roomId: string) => {
    setRooms(p => p.map(r => r.id === roomId ? { ...r, status: 'playing' as const } : r));
    if (activeGame?.room.id === roomId) {
      setActiveGame(prev => prev ? { ...prev, room: { ...prev.room, status: 'playing' as const } } : null);
    }
  };

  const handleStopGame = (roomId: string) => {
    setRooms(p => p.map(r => r.id === roomId ? { ...r, status: 'finished' as const } : r));
    if (activeGame?.room.id === roomId) {
      setActiveGame(prev => prev ? { ...prev, room: { ...prev.room, status: 'finished' as const } } : null);
    }
  };

  /* ── game creation ── */
  const fullHouseCreatedToday = rooms.filter(r => r.createdAt === new Date().toLocaleDateString() && r.patterns.includes('full_house')).length;

  const createRoom = (r: Omit<GameRoom, 'id' | 'players' | 'status' | 'totalCardsSold' | 'createdBy' | 'createdAt'>) => {
    if (!user || !isAdmin) return;
    const patterns = fullHouseCreatedToday >= 2 ? r.patterns.filter(p => p !== 'full_house') : r.patterns;
    setRooms(p => [{ ...r, patterns, id: uid(), players: 0, status: 'waiting', totalCardsSold: 0, createdBy: user.id, createdAt: new Date().toLocaleDateString() }, ...p]);
  };

  const claimFreeCards = (): string | null => {
    if (!user || isAdmin) return 'Only players can claim free cards.';
    const today = new Date().toLocaleDateString();
    const claims = wallet.freeClaims[today] || 0;
    if (claims >= 2) return 'You have already claimed your free cards twice today.';
    updateWallet(user.id, w => ({
      ...w,
      freeCards: w.freeCards + 3,
      freeClaims: { ...w.freeClaims, [today]: claims + 1 },
      transactions: [...w.transactions, { id: uid(), type: 'free_card', amount: 0, date: new Date().toLocaleDateString(), description: '3 free cards claimed', status: 'completed' }],
    }));
    return null;
  };

  const createAdmin = (name: string, email: string, pw: string): string | null => {
    if (!isSuperAdmin) return 'Only super admin can create admins.';
    if (name.length < 2) return 'Name too short.';
    if (email.length < 5) return 'Invalid email.';
    if (pw.length < 4) return 'Password min 4 chars.';
    if (users.some(u => u.phone.toLowerCase() === email.toLowerCase())) return 'Email already registered.';
    setUsers(p => [...p, { id: uid(), name, phone: email, password: pw, role: 'admin', joinedAt: new Date().toLocaleDateString(), status: 'active', referralCode: makeReferralCode(), referrerBonusClaimed: false }]);
    return null;
  };

  /* ── profile ── */
  const updateProfile = (name: string, phone: string): string | null => {
    if (!user || isAdmin) return 'Players only.';
    if (name.trim().length < 2) return 'Name too short.';
    if (phone.trim().length < 7) return 'Invalid phone.';
    if (users.some(u => u.id !== user.id && u.phone.toLowerCase() === phone.trim().toLowerCase())) return 'Phone already taken.';
    setUsers(p => p.map(u => u.id === user.id ? { ...u, name: name.trim(), phone: phone.trim() } : u));
    return null;
  };

  const updatePassword = (current: string, newPw: string): string | null => {
    if (!user || isAdmin) return 'Players only.';
    if (user.password !== current) return 'Current password incorrect.';
    if (newPw.length < 4) return 'Password min 4 chars.';
    setUsers(p => p.map(u => u.id === user.id ? { ...u, password: newPw } : u));
    return null;
  };

  /* ── lucky wheel ── */
  const spinWheel = (): string | null => {
    if (!user || isAdmin) return 'Players only.';
    const today = new Date().toLocaleDateString();
    if (wallet.luckyWheelClaims?.[today]) return 'You already spun today. Come back tomorrow!';
    // Weighted random prize
    const prizes = getWheelPrizes();
    const totalWeight = prizes.reduce((s: number, p: LuckyWheelPrize) => s + p.weight, 0);
    let rand = Math.random() * totalWeight;
    for (const prize of prizes) {
      rand -= prize.weight;
      if (rand <= 0) {
        if (prize.type === 'try_again') {
           updateWallet(user.id, w => ({ ...w, luckyWheelClaims: { ...w.luckyWheelClaims, [today]: true } }));
           return `😔 You didn't win this time. Try again tomorrow!`;
        } else if (prize.type === 'free_cards') {
           updateWallet(user.id, w => ({
             ...w,
             freeCards: w.freeCards + prize.amount,
             luckyWheelClaims: { ...w.luckyWheelClaims, [today]: true },
             transactions: [...w.transactions, { id: uid(), type: 'free_card', amount: 0, date: new Date().toLocaleDateString(), description: `Lucky Wheel win: ${prize.amount} free cards!`, status: 'completed' }],
           }));
           return `🎟️ You won ${prize.amount} free cards!`;
        } else {
           updateWallet(user.id, w => ({
             ...w,
             balance: w.balance + prize.amount,
             luckyWheelClaims: { ...w.luckyWheelClaims, [today]: true },
             transactions: [...w.transactions, { id: uid(), type: 'win', amount: prize.amount, date: new Date().toLocaleDateString(), description: `Lucky Wheel spin win!`, status: 'completed' }],
           }));
           return `🎉 You won ${prize.amount} birr!`;
        }
      }
    }
    return null;
  };

  /* ── real-time winners simulation ── */
  const [recentWinners, setRecentWinners] = useState<RecentWinner[]>([]);
  useEffect(() => {
    const fakeNames = ['Abebe K.', 'Sara M.', 'Dawit T.', 'Meron H.', 'Yonas B.', 'Tigist A.', 'Kebede W.', 'Almaz G.', 'Fikru D.', 'Hiwot L.', 'Tadesse N.', 'Bethlehem F.', 'Samuel R.', 'Genet P.', 'Daniel S.'];
    const fakeGames = ['BingoBirr Pool', 'BingoBirr Fixed', 'BingoBirr Fast', 'Lucy VIP', 'Abay Jackpot'];
    const interval = setInterval(() => {
      setRecentWinners(prev => {
        const winner: RecentWinner = {
          id: uid(),
          userName: fakeNames[Math.floor(Math.random() * fakeNames.length)],
          gameName: fakeGames[Math.floor(Math.random() * fakeGames.length)],
          amount: [50, 100, 200, 500, 1000, 2500, 5000, 10000][Math.floor(Math.random() * 8)],
          time: 'Just now',
        };
        return [winner, ...prev].slice(0, 8);
      });
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  /* ── buy cards ── */
  const buyCards = (roomId: string, count: number) => {
    if (!user || isAdmin) return;
    if (count < 1 || count > 100) return; // sanity guard
    const room = rooms.find(r => r.id === roomId);
    if (!room || room.status !== 'waiting') return;
    if (room.gameType === 'fast' && room.maxPlayers > 0 && room.totalCardsSold + count > room.maxPlayers) return;
    if (room.maxCards > 0 && count > room.maxCards) return;
    const freeUsed = Math.min(wallet.freeCards, count);
    const paidCards = count - freeUsed;
    const cost = room.cardPrice * paidCards;
    if (cost < 0) return; // prevent negative cost exploit
    if (wallet.balance < cost) return;

    const cards = Array.from({ length: count }, () => generateBingoCard(room.ballCount));
    updateWallet(user.id, w => ({
      ...w, balance: w.balance - cost,
      freeCards: Math.max(0, w.freeCards - freeUsed),
      transactions: [...w.transactions, { id: uid(), type: 'bet', amount: cost, date: new Date().toLocaleDateString(), description: `${room.name} · ${count} card${count > 1 ? 's' : ''}${freeUsed ? ` (${freeUsed} free)` : ''}`, status: 'completed' }],
    }));
    setRooms(p => p.map(r => r.id === roomId ? { ...r, totalCardsSold: r.totalCardsSold + count, players: r.players + 1 } : r));
    setActiveGame({ room: { ...room, totalCardsSold: room.totalCardsSold + count, players: room.players + 1 }, cards });
    setScreen('game');
  };

  const endGame = (win: boolean, prize: number) => {
    if (user && win && prize > 0) {
      updateWallet(user.id, w => ({
        ...w, balance: w.balance + prize,
        transactions: [...w.transactions, { id: uid(), type: 'win', amount: prize, date: new Date().toLocaleDateString(), description: `Bingo win: ${activeGame?.room.name || 'BingoBirr'}`, status: 'completed' }],
      }));
    }
    setActiveGame(null);
    setScreen('lobby');
  };

  /* ── render ── */

  // landing
  if (screen === 'landing') return <LandingPage onNavigate={nav} language={language} onLanguageChange={setLanguage} winners={recentWinners} />;

  // player auth
  if ((screen === 'home' || screen === 'lobby' || screen === 'history' || screen === 'rules' || screen === 'profile' || screen === 'wheel') && !user) {
    return <AuthScreen onRegister={register} onLogin={loginPlayer} onNavigate={nav} language={language} onLanguageChange={setLanguage} />;
  }

  // admin auth
  if (screen === 'admin_login') return <AdminLogin onLogin={loginAdmin} onNavigate={nav} language={language} onLanguageChange={setLanguage} />;
  if ((screen === 'admin_dash' || screen === 'admin_games' || screen === 'admin_requests' || screen === 'admin_users') && !isAdmin) {
    return <AdminLogin onLogin={loginAdmin} onNavigate={nav} language={language} onLanguageChange={setLanguage} />;
  }

  // admin panel
  if (isAdmin && (screen === 'admin_dash' || screen === 'admin_games' || screen === 'admin_requests' || screen === 'admin_users')) {
    return (
      <AdminPanel
        screen={screen}
        users={users}
        rooms={rooms}
        requests={requests}
        isSuperAdmin={isSuperAdmin}
        fullHouseRemaining={Math.max(0, 2 - fullHouseCreatedToday)}
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={nav}
        onApprove={approveReq}
        onReject={rejectReq}
        onCreateRoom={createRoom}
        onCreateAdmin={createAdmin}
        onStartGame={handleStartGame}
        onPauseGame={handlePauseGame}
        onResumeGame={handleResumeGame}
        onStopGame={handleStopGame}
        onLogout={logout}
      />
    );
  }

  // active game
  if (screen === 'game' && activeGame) {
    return <ActiveGame room={activeGame.room} cards={activeGame.cards} onEndGame={endGame} />;
  }

  // player screens
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {screen !== 'wheel' && screen !== 'profile' && (
        <PlayerHeader screen={screen} balance={wallet.balance} freeCards={wallet.freeCards} userName={user?.name || ''} language={language} onLanguageChange={setLanguage} onNavigate={nav} onOpenWallet={() => setShowWallet(true)} onLogout={logout} />
      )}

      <main>
        {screen === 'home' && <PlayerHome balance={wallet.balance} freeCards={wallet.freeCards} userName={user?.name || ''} language={language} referralCode={user?.referralCode || ''} onNavigate={nav} onOpenWallet={() => setShowWallet(true)} onClaimFreeCards={claimFreeCards} winners={recentWinners} />}
        {screen === 'lobby' && <GameLobby rooms={rooms} balance={wallet.balance} freeCards={wallet.freeCards} onBuyCards={buyCards} />}
        {screen === 'history' && <HistoryScreen transactions={allTx} />}
        {screen === 'rules' && <RulesScreen />}
        {screen === 'wheel' && user && <LuckyWheel hasSpun={!!wallet.luckyWheelClaims?.[new Date().toLocaleDateString()]} onSpin={spinWheel} language={language} onNavigate={nav} />}
        {screen === 'profile' && user && <PlayerProfile user={user} language={language} onNavigate={nav} onUpdateProfile={updateProfile} onUpdatePassword={updatePassword} />}
      </main>

      {showWallet && user && !isAdmin && (
        <WalletModal balance={wallet.balance} transactions={wallet.transactions} requests={myRequests} onDeposit={submitDeposit} onWithdraw={submitWithdraw} onClose={() => setShowWallet(false)} />
      )}

      {/* mobile nav — translated */}
      {screen !== 'wheel' && screen !== 'profile' && (
        <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-slate-950/95 backdrop-blur-sm md:hidden">
          <div className="flex items-center justify-around py-2">
            {([
              ['home', language === 'am' ? 'መነሻ' : language === 'ti' ? 'መበገሲ' : 'Home'],
              ['wheel', language === 'am' ? '🎡 ጎማ' : language === 'ti' ? '🎡 ጎማ' : '🎡 Wheel'],
              ['lobby', language === 'am' ? 'ይጫወቱ' : language === 'ti' ? 'ተጻወት' : 'Play'],
              ['wallet', language === 'am' ? 'ኪስ' : language === 'ti' ? 'ቦርሳ' : 'Wallet'],
              ['profile', language === 'am' ? 'ፕሮፋይል' : language === 'ti' ? 'ፕሮፋይል' : 'Profile'],
            ] as [Screen, string][]).map(([id, label]) => (
              <button key={id} onClick={() => nav(id)} className={`rounded-xl px-2 py-2 text-[11px] font-black transition ${screen === id ? 'bg-white text-slate-950' : 'text-slate-500'}`}>{label}</button>
            ))}
          </div>
          <div className="h-[env(safe-area-inset-bottom)]" />
        </nav>
      )}
    </div>
  );
}
