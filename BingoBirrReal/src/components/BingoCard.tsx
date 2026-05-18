import type { BingoCard } from '../types';

const LETTERS = ['B','I','N','G','O'];
const COLORS = ['text-blue-400','text-red-400','text-yellow-400','text-green-400','text-purple-400'];

export default function BingoCardComponent({ card, calledNumbers, onNumberClick }: {
  card: BingoCard; calledNumbers: number[]; onNumberClick: (cardId: string, num: number) => void;
}) {
  return (
    <div className={`rounded-2xl p-2 sm:p-3 border-2 transition-all ${card.isWinner?'border-yellow-400 bg-yellow-400/5 shadow-[0_0_40px_rgba(250,204,21,0.3)]':'border-white/10 bg-white/[0.03]'}`}>
      <div className="grid grid-cols-5 gap-1 mb-1">{LETTERS.map((l,i)=><div key={l} className={`${COLORS[i]} font-black text-center text-base sm:text-lg`}>{l}</div>)}</div>
      <div className="grid grid-cols-5 gap-1">
        {card.grid.map((row,ri) => row.map((num,ci) => {
          const free = num === 0;
          const isMarked = card.marked[ri]?.[ci] || free;
          const isCalled = calledNumbers.includes(num) && !free;
          const canMark = isCalled && !isMarked;
          return (
            <button key={`${ri}-${ci}`} disabled={!canMark && !isMarked}
              onClick={() => !free && onNumberClick(card.id, num)}
              className={`aspect-square rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center transition-all
                ${free ? 'bg-gradient-to-br from-amber-300 to-yellow-500 text-slate-900 text-[10px]'
                : isMarked ? 'bg-emerald-500 text-white shadow-inner scale-[0.92]'
                : canMark ? 'bg-amber-400/20 text-amber-300 border-2 border-amber-400/50 animate-pulse'
                : 'bg-white/5 text-slate-500 border border-white/5'}`}
            >
              {free ? '★' : num}
            </button>
          );
        }))}
      </div>
    </div>
  );
}
