import { getBallColor } from '../utils/bingoEngine';

export default function NumberBall({ number, size = 'md', animate = false }: {
  number: number; size?: 'sm'|'md'|'lg'|'xl'; animate?: boolean;
}) {
  const sz: Record<string,string> = { sm:'w-8 h-8 text-xs', md:'w-11 h-11 text-sm', lg:'w-14 h-14 text-xl', xl:'w-20 h-20 text-3xl' };
  const dark = number > 30 && number <= 45;
  return (
    <div className={`${sz[size]} rounded-full bg-gradient-to-br ${getBallColor(number)} ${dark?'text-gray-900':'text-white'} font-black flex items-center justify-center shadow-lg border-2 border-white/20 ${animate?'animate-bounceIn':''}`}>
      {number}
    </div>
  );
}
