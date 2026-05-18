import { useState, useEffect, useRef } from 'react';
import type { BingoCard, GameRoom, PatternId } from '../types';
import { markNumber, getLetterForNumber, getBallColor, checkPatterns, computePrize } from '../utils/bingoEngine';
import { getPattern } from '../utils/patterns';
import BingoCardComponent from './BingoCard';
import NumberBall from './NumberBall';
import ConfettiEffect from './ConfettiEffect';
import PatternVisual from './PatternVisual';

export default function ActiveGame({ room, cards, onEndGame }: {
  room: GameRoom; cards: BingoCard[];
  onEndGame: (winner: boolean, prize: number) => void;
}) {
  const [state, setState] = useState<BingoCard[]>(cards);
  const [called, setCalled] = useState<number[]>([]);
  const [current, setCurrent] = useState<number|null>(null);
  const [status, setStatus] = useState<'waiting_admin'|'countdown'|'playing'|'paused'|'bingo'|'done'>(
    room.status === 'waiting' ? 'waiting_admin' : room.status === 'paused' ? 'paused' : room.status === 'playing' ? 'playing' : 'done'
  );
  const [cd, setCd] = useState(3);
  const [showBoard, setShowBoard] = useState(false);
  const [autoDaub, setAutoDaub] = useState(true);
  const [showWin, setShowWin] = useState(false);
  const [prizeWon, setPrizeWon] = useState(0);
  const [winPatName, setWinPatName] = useState('');
  const pool = useRef<number[]>([]);
  const intv = useRef<ReturnType<typeof setInterval>|null>(null);

  const total = room.ballCount;
  const prize = computePrize(room);

  // sync room state from Admin manual control
  useEffect(() => {
    if (room.status === 'waiting') {
      setStatus('waiting_admin');
    } else if (room.status === 'playing') {
      if (status === 'waiting_admin') {
        setStatus('countdown');
      } else {
        setStatus('playing');
      }
    } else if (room.status === 'paused') {
      setStatus('paused');
    } else if (room.status === 'finished') {
      setStatus('done');
    }
  }, [room.status]);

  useEffect(() => {
    const a = Array.from({length:total},(_,i)=>i+1);
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    pool.current = a;
  },[total]);

  // countdown
  useEffect(()=>{
    if(status!=='countdown') return;
    const t = setInterval(()=>setCd(p=>{if(p<=1){clearInterval(t);setStatus('playing');return 0;}return p-1;}),1000);
    return ()=>clearInterval(t);
  },[status]);

  // auto-call
  useEffect(()=>{
    if(status!=='playing' || room.status === 'paused') return;
    intv.current = setInterval(()=>{
      if(!pool.current.length){clearInterval(intv.current!); setStatus('done'); return;}
      const n = pool.current.pop()!;
      setCurrent(n);
      setCalled(p=>[...p,n]);
      if(autoDaub){
        setState(prev=>prev.map(c=>{
          const nc = markNumber(c,n,room.patterns);
          if(nc.isWinner && !c.isWinner) setTimeout(()=>triggerBingo(nc.winPattern),400);
          return nc;
        }));
      }
    },3200);
    return ()=>{if(intv.current) clearInterval(intv.current);};
  },[status,autoDaub,room.patterns,room.status]);

  const triggerBingo = (patId: string|null) => {
    if(intv.current) clearInterval(intv.current);
    setStatus('bingo');
    setShowWin(true);
    setPrizeWon(prize);
    setWinPatName(patId ? getPattern(patId as PatternId).name : 'BINGO');
  };

  const handleClick = (cardId: string, num: number) => {
    if(status!=='playing'||!called.includes(num)) return;
    setState(prev=>prev.map(c=>{
      if(c.id!==cardId) return c;
      const nc = markNumber(c,num,room.patterns);
      if(nc.isWinner && !c.isWinner) setTimeout(()=>triggerBingo(nc.winPattern),400);
      return nc;
    }));
  };

  if (status === 'waiting_admin') return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white px-5 text-center">
      <div className="absolute inset-0 pointer-events-none"><div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-yellow-500/10 blur-[120px]"/></div>
      <div className="relative z-10 max-w-md">
        <div className="text-6xl mb-4 animate-bounce">⏱</div>
        <h2 className="text-2xl font-black mb-2 text-amber-300">አስተዳዳሪው ጨዋታውን እስኪጀምር በመጠባበቅ ላይ...</h2>
        <h3 className="text-xl font-bold mb-2 text-emerald-300">ኣመሓዳሪ ነቲ ጸወታ ክሳብ ዝጅምሮ ምጽባይ...</h3>
        <p className="text-sm text-slate-400 mb-6">Waiting for Admin to manually start the session. Your cards are ready!</p>
        
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 mb-6">
          <div className="text-xs font-bold text-slate-500 uppercase mb-2">Active Patterns for this Room</div>
          <div className="flex flex-wrap justify-center gap-2">
            {room.patterns.map((p) => <PatternVisual key={p} id={p} size="xs" />)}
          </div>
        </div>

        <button onClick={() => onEndGame(false, 0)} className="rounded-2xl border border-white/10 px-6 py-3 text-xs font-bold text-slate-400 hover:text-white">
          ← Back to Lobby / ተመለስ
        </button>
      </div>
    </div>
  );

  if (status === 'paused') return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white px-5 text-center">
      <div className="absolute inset-0 pointer-events-none"><div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-amber-500/10 blur-[120px]"/></div>
      <div className="relative z-10 max-w-md">
        <div className="text-6xl mb-4 animate-pulse">⏸</div>
        <h2 className="text-2xl font-black mb-2 text-amber-300">ጨዋታው ለጊዜው ቆሟል!</h2>
        <h3 className="text-xl font-bold mb-2 text-amber-400">እቲ ጸወታ ንግዚኡ ደው ኢሉ ኣሎ!</h3>
        <p className="text-sm text-slate-400 mb-6">The Admin has paused the game calling. Hold tight, it will resume shortly.</p>
        <button onClick={() => onEndGame(false, 0)} className="rounded-2xl border border-white/10 px-6 py-3 text-xs font-bold text-slate-400 hover:text-white">
          ← Back to Lobby / ተመለስ
        </button>
      </div>
    </div>
  );

  if (status === 'done') return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-white px-5 text-center">
      <div className="max-w-md">
        <div className="text-6xl mb-4">🏁</div>
        <h2 className="text-2xl font-black text-white mb-2">Game Over</h2>
        <p className="text-lg font-bold text-amber-300 mb-1">ጨዋታው ተጠናቅቋል!</p>
        <p className="text-base font-bold text-amber-400/80 mb-4">ጸወታ ተወዲኡ!</p>
        <p className="text-sm text-slate-400 mb-6">The game has ended. {called.length} numbers were called.</p>
        <button onClick={() => onEndGame(false, 0)} className="rounded-2xl bg-white px-8 py-3.5 font-black text-slate-950 active:scale-95">
          Back to Lobby
        </button>
      </div>
    </div>
  );

  if(status==='countdown') return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
      <div className="text-center"><div className="text-6xl mb-4 animate-bounce">🎱</div>
        <h2 className="text-2xl font-black mb-1">Game starting!</h2>
        <p className="text-sm text-slate-400 mb-4">{room.name}</p>
        <div className="mb-5 flex flex-wrap justify-center gap-2">{room.patterns.map((p) => <PatternVisual key={p} id={p} size="sm" />)}</div>
        <div className="text-7xl font-black text-amber-300 animate-pulse">{cd}</div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white pb-24">
      {/* header */}
      <div className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/95 backdrop-blur-sm px-3 py-2">
        <div className="flex items-center justify-between">
          <button onClick={()=>{if(intv.current)clearInterval(intv.current);onEndGame(false,0);}} className="text-slate-400 text-xs font-bold">← Exit</button>
          <div className="text-center">
            <div className="text-xs font-black text-amber-300">{room.name} <span className={`ml-1 text-[10px] px-1.5 py-0.5 rounded-full ${room.gameType==='pool'?'bg-emerald-400/20 text-emerald-300':room.gameType==='fixed'?'bg-amber-400/20 text-amber-300':'bg-red-400/20 text-red-300'}`}>{room.gameType}</span></div>
            <div className="text-[10px] text-slate-500">Prize: {prize.toLocaleString()} birr</div>
          </div>
          <button onClick={()=>setShowBoard(!showBoard)} className={`text-xs px-2 py-1 rounded-lg font-bold ${showBoard?'bg-white text-slate-950':'text-slate-400'}`}>Board</button>
        </div>
        {current && (
          <div className="flex items-center justify-center gap-3 mt-2">
            <NumberBall number={current} size="xl" animate />
            <div><div className="font-bold text-sm">{getLetterForNumber(current)}-{current}</div><div className="text-xs text-slate-500">{called.length}/{total} called</div></div>
          </div>
        )}
      </div>

      <div className="border-b border-white/5 bg-slate-900/30 px-3 py-2">
        <div className="mx-auto flex max-w-2xl flex-wrap justify-center gap-2">
          {room.patterns.map((p) => <PatternVisual key={p} id={p} size="xs" />)}
        </div>
      </div>

      {/* board */}
      {showBoard && (
        <div className="px-3 py-2"><div className="rounded-2xl border border-white/10 bg-white/[0.03] p-2">
          <div className="grid grid-cols-10 gap-0.5">
            {Array.from({length:total},(_,i)=>i+1).map(num=>{
              const hit = called.includes(num); const cur = num===current;
              return <div key={num} className={`aspect-square rounded text-[8px] sm:text-[10px] font-bold flex items-center justify-center ${cur?'bg-amber-300 text-slate-950 scale-110':hit?'bg-emerald-500 text-white scale-90':'bg-white/5 text-slate-600'}`}>{num}</div>;
            })}
          </div>
        </div></div>
      )}

      {/* recent */}
      <div className="px-3 py-2 flex gap-1 overflow-x-auto scrollbar-hide">
        {called.slice().reverse().slice(0,20).map((num,i)=>(
          <div key={`${num}-${i}`} className={`flex-shrink-0 rounded-full ${i===0?'w-9 h-9 text-sm ring-2 ring-amber-400':'w-7 h-7 text-[10px] opacity-70'} bg-gradient-to-br ${getBallColor(num)} text-white font-bold flex items-center justify-center`}>{num}</div>
        ))}
      </div>

      {/* cards */}
      <div className="px-3 space-y-3">
        {state.map((card,i) => (
          <div key={card.id}>
            {state.length>1 && <div className="text-xs font-bold text-slate-500 mb-1 flex justify-between"><span>Card {i+1}</span>{card.isWinner && <span className="text-amber-300 animate-pulse">🎉 {card.winPattern ? getPattern(card.winPattern as PatternId).name : 'BINGO'}!</span>}</div>}
            <BingoCardComponent card={card} calledNumbers={called} onNumberClick={handleClick}/>
          </div>
        ))}
      </div>

      {/* bingo button */}
      {status==='playing' && state.some(c=>checkPatterns(c,room.patterns)!==null) && !showWin && (
        <div className="fixed bottom-6 left-4 right-4 z-30 max-w-md mx-auto">
          <button onClick={()=>triggerBingo(state.find(c=>checkPatterns(c,room.patterns)!==null)?.winPattern||null)} className="w-full bg-gradient-to-r from-amber-300 to-yellow-400 text-slate-950 font-black text-xl py-4 rounded-2xl shadow-2xl animate-pulse">
            🎉 BINGO!
          </button>
        </div>
      )}

      {/* auto toggle */}
      <div className="fixed bottom-6 left-4 z-20">
        <button onClick={()=>setAutoDaub(!autoDaub)} className={`rounded-xl px-3 py-2 text-xs font-black ${autoDaub?'bg-emerald-500 text-white':'bg-white/10 text-slate-400'}`}>
          {autoDaub?'Auto ✓':'Manual'}
        </button>
      </div>

      {showWin && <ConfettiEffect/>}
      {showWin && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-3xl border-2 border-amber-400 bg-gradient-to-br from-emerald-900 to-slate-950 p-6 text-center animate-bounceIn shadow-[0_0_60px_rgba(250,204,21,0.2)]">
            <div className="text-5xl mb-3 animate-bounce">🎉</div>
            <h2 className="text-3xl font-black text-amber-300 mb-0.5">BINGO!</h2>
            <p className="text-sm text-slate-300 mb-4">Pattern: {winPatName}</p>
            <div className="rounded-2xl bg-white/5 border border-white/10 p-4 mb-4">
              <div className="text-xs text-slate-500 mb-1">Your Prize</div>
              <div className="text-3xl font-black text-amber-300">{prizeWon.toLocaleString()} birr</div>
            </div>
            <button onClick={()=>{setShowWin(false);onEndGame(true,prizeWon);}} className="w-full rounded-2xl bg-gradient-to-r from-emerald-300 to-yellow-300 py-3.5 font-black text-slate-950">
              Claim Prize
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
