import { useState, useEffect } from 'react';
import type { GameRoom } from '../types';
import { computePrize } from '../utils/bingoEngine';
import PatternVisual from './PatternVisual';

const BADGE: Record<string, string> = {
  pool: 'bg-emerald-400 text-slate-950',
  fixed: 'bg-amber-300 text-slate-950',
  fast: 'bg-red-400 text-white',
};

export default function GameLobby({ rooms, balance, freeCards, onBuyCards }: {
  rooms: GameRoom[]; balance: number; freeCards: number;
  onBuyCards: (roomId: string, count: number) => void;
}) {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 pb-28">
      <div className="mx-auto max-w-2xl">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-black text-white">Game Lobby</h1>
          <p className="text-sm text-slate-400">Buy cards before the timer runs out — game starts automatically!</p>
        </div>

        {rooms.filter(r => r.status === 'waiting').length === 0 && (
          <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-500">
            <div className="text-4xl mb-3">🎱</div>
            <p className="font-bold">No games available right now.</p>
            <p className="text-xs mt-1">Admin will publish new rooms soon.</p>
          </div>
        )}

        <div className="space-y-4">
          {rooms.filter(r => r.status === 'waiting').map(room => {
            const prize = computePrize(room);
            const isUnlimited = room.maxCards === 0;
            return (
              <RoomCard key={room.id} room={room} prize={prize} isUnlimited={isUnlimited} balance={balance} freeCards={freeCards} onBuyCards={onBuyCards} />
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── Room Card with live countdown timer ── */
function RoomCard({ room, prize, isUnlimited, balance, freeCards, onBuyCards }: {
  room: GameRoom; prize: number; isUnlimited: boolean; balance: number; freeCards: number;
  onBuyCards: (roomId: string, count: number) => void;
}) {
  const [timeLeft, setTimeLeft] = useState(room.waitTimer);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft(prev => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(t);
  }, [timeLeft]);

  const expired = timeLeft <= 0;
  const urgent = timeLeft > 0 && timeLeft <= 15;
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const pct = room.waitTimer > 0 ? (timeLeft / room.waitTimer) * 100 : 0;

  const maxBuy = isUnlimited ? 0 : room.maxCards;
  const options = Array.from({ length: Math.min(maxBuy, 10) }, (_, i) => i + 1);
  const customQty = Math.max(1, quantity || 1);
  const customFreeUsed = Math.min(freeCards, customQty);
  const customCost = Math.max(0, customQty - customFreeUsed) * room.cardPrice;

  return (
    <div className={`rounded-3xl border p-5 backdrop-blur-sm transition-all ${expired ? 'border-red-500/30 bg-red-950/10 opacity-60' : 'border-white/10 bg-white/[0.03]'}`}>
      {/* header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-black uppercase ${BADGE[room.gameType]}`}>{room.gameType}</span>
            <span className="text-xs font-bold text-slate-500">{room.ballCount}-ball</span>
          </div>
          <h3 className="text-lg font-black text-white">{room.name}</h3>
          <p className="text-xs font-bold text-emerald-300">{room.nameAm}</p>
        </div>
        <div className="text-right">
          <div className="text-xs font-bold text-slate-500">Prize</div>
          <div className="text-xl font-black text-amber-300">
            {room.gameType === 'fixed' ? room.fixedPrize.toLocaleString() : prize > 0 ? prize.toLocaleString() : 'Pool'} <span className="text-xs">birr</span>
          </div>
        </div>
      </div>

      {/* live timer */}
      <div className={`rounded-2xl p-3 mb-3 text-center ${expired ? 'bg-red-500/10 border border-red-500/20' : urgent ? 'bg-amber-500/10 border border-amber-500/20' : 'bg-emerald-500/10 border border-emerald-500/20'}`}>
        <div className="text-[10px] font-black uppercase tracking-wider mb-0.5 text-slate-400">
          {expired ? 'Buy window closed' : 'Buy cards before'}
        </div>
        <div className={`text-3xl font-black tabular-nums ${expired ? 'text-red-400' : urgent ? 'text-amber-300 animate-pulse' : 'text-emerald-300'}`}>
          {expired ? '00:00' : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`}
        </div>
        {!expired && (
          <div className="mt-2 w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-1000 ${urgent ? 'bg-amber-400' : 'bg-emerald-400'}`} style={{ width: `${pct}%` }} />
          </div>
        )}
      </div>

      <p className="text-xs text-slate-400 mb-3">{room.description}</p>

      {/* patterns */}
      <div className="mb-3 flex flex-wrap gap-1.5">
        {room.patterns.map(pid => <PatternVisual key={pid} id={pid} size="xs" />)}
      </div>

      {/* stats */}
      <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
        <span>💰 {room.cardPrice} birr/card</span>
        <span>{isUnlimited ? 'Unlimited cards' : `Max ${room.maxCards} cards`}</span>
        <span>{room.gameType === 'fast' ? `${Math.max(0, room.maxPlayers - room.totalCardsSold)} fast cards left` : 'Unlimited players'}</span>
        <span>🎫 {room.totalCardsSold} sold</span>
      </div>

      {/* buy buttons */}
      {expired ? (
        <div className="text-center text-xs font-bold text-red-400">Timer expired — wait for next game</div>
      ) : isUnlimited ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
          <label className="mb-2 block text-[10px] font-black uppercase tracking-wider text-slate-500">Unlimited card quantity</label>
          <div className="flex gap-2">
            <input type="number" min={1} value={quantity} onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))} className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-black text-white outline-none focus:border-emerald-300" />
            <button onClick={() => balance >= customCost && onBuyCards(room.id, customQty)} disabled={balance < customCost} className={`rounded-2xl px-5 py-3 text-xs font-black ${balance >= customCost ? 'bg-gradient-to-r from-emerald-300 to-yellow-300 text-slate-950' : 'bg-white/5 text-slate-600'}`}>
              Buy · {customCost === 0 ? 'Free' : `${customCost} birr`}
            </button>
          </div>
          <p className="mt-2 text-[11px] font-bold text-slate-500">{customFreeUsed ? `${customFreeUsed} free card${customFreeUsed > 1 ? 's' : ''} applied.` : 'No card limit for pool and fixed games.'}</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {options.map(n => {
            const freeUsed = Math.min(freeCards, n);
            const cost = Math.max(0, n - freeUsed) * room.cardPrice;
            const cardsLeft = room.maxPlayers > 0 ? room.maxPlayers - room.totalCardsSold : n;
            const afford = balance >= cost && n <= cardsLeft;
            return (
              <button key={n} onClick={() => afford && onBuyCards(room.id, n)}
                disabled={!afford}
                className={`rounded-2xl px-4 py-2.5 text-xs font-black transition ${afford
                  ? 'bg-gradient-to-r from-emerald-300 to-yellow-300 text-slate-950 shadow hover:brightness-110 active:scale-95'
                  : 'bg-white/5 text-slate-600 cursor-not-allowed'}`}>
                Buy {n} · {cost === 0 ? 'Free' : `${cost} birr`}{freeUsed ? ` · ${freeUsed} free` : ''}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
