import type { PatternId } from '../types';
import { getPattern } from '../utils/patterns';

function visualMask(id: PatternId): boolean[][] {
  const pattern = getPattern(id);
  if (pattern.mask.length === 5) return pattern.mask;
  const empty = Array.from({ length: 5 }, () => Array(5).fill(false));
  if (id === 'any_line' || id === 'horizontal') return empty.map((row, i) => row.map(() => i === 2));
  if (id === 'vertical') return empty.map((row) => row.map((_, i) => i === 2));
  if (id === 'diagonal') return empty.map((row, r) => row.map((_, c) => r === c));
  if (id === 'stamp') return empty.map((row, r) => row.map((_, c) => r < 2 && c < 2));
  return empty;
}

export default function PatternVisual({ id, size = 'sm', showLabel = true }: {
  id: PatternId;
  size?: 'xs' | 'sm' | 'md';
  showLabel?: boolean;
}) {
  const pattern = getPattern(id);
  const mask = visualMask(id);
  const cell = size === 'xs' ? 'h-1.5 w-1.5' : size === 'sm' ? 'h-2 w-2' : 'h-3 w-3';
  return (
    <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-2 py-1.5">
      <div className="grid grid-cols-5 gap-0.5" aria-label={`${pattern.name} pattern`}>
        {mask.flat().map((active, index) => (
          <span key={index} className={`${cell} rounded-[2px] ${active ? 'bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.45)]' : 'bg-white/10'}`} />
        ))}
      </div>
      {showLabel && <span className="text-[10px] font-black text-slate-300">{pattern.name}</span>}
    </div>
  );
}