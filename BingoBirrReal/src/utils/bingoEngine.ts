import type { BingoCard, PatternId, GameRoom } from '../types';
import { ALL_PATTERNS } from './patterns';

/* ─── Card generation ─── */
export function generateBingoCard(ballCount: 75 | 90): BingoCard {
  const grid: number[][] = [];
  const marked: boolean[][] = [];

  if (ballCount === 75) {
    const ranges: [number, number][] = [[1,15],[16,30],[31,45],[46,60],[61,75]];
    for (let r = 0; r < 5; r++) {
      grid[r] = [];
      marked[r] = [];
      for (let c = 0; c < 5; c++) {
        if (r === 2 && c === 2) {
          grid[r][c] = 0;
          marked[r][c] = true;
        } else {
          const [min, max] = ranges[c];
          const used = grid.flat();
          let num: number;
          do { num = Math.floor(Math.random() * (max - min + 1)) + min; } while (used.includes(num));
          grid[r][c] = num;
          marked[r][c] = false;
        }
      }
    }
  } else {
    const used = new Set<number>();
    for (let r = 0; r < 5; r++) {
      grid[r] = [];
      marked[r] = [];
      for (let c = 0; c < 5; c++) {
        if (r === 2 && c === 2) { grid[r][c] = 0; marked[r][c] = true; }
        else {
          let num: number;
          do { num = Math.floor(Math.random() * 90) + 1; } while (used.has(num));
          used.add(num);
          grid[r][c] = num;
          marked[r][c] = false;
        }
      }
    }
  }
  return { id: crypto.randomUUID(), grid, marked, isWinner: false, winPattern: null };
}

/* ─── Pattern checking ─── */
function checkMask(marked: boolean[][], mask: boolean[][]): boolean {
  for (let r = 0; r < 5; r++)
    for (let c = 0; c < 5; c++)
      if (mask[r][c] && !marked[r][c]) return false;
  return true;
}

function checkAnyLine(marked: boolean[][]): boolean {
  for (let r = 0; r < 5; r++) if (marked[r].every(Boolean)) return true;
  for (let c = 0; c < 5; c++) if (marked.every((row: boolean[]) => row[c])) return true;
  let d1 = true, d2 = true;
  for (let i = 0; i < 5; i++) { if (!marked[i][i]) d1 = false; if (!marked[i][4-i]) d2 = false; }
  return d1 || d2;
}

function checkHorizontal(marked: boolean[][]): boolean {
  for (let r = 0; r < 5; r++) if (marked[r].every(Boolean)) return true;
  return false;
}

function checkVertical(marked: boolean[][]): boolean {
  for (let c = 0; c < 5; c++) if (marked.every((row: boolean[]) => row[c])) return true;
  return false;
}

function checkDiagonal(marked: boolean[][]): boolean {
  let d1 = true, d2 = true;
  for (let i = 0; i < 5; i++) { if (!marked[i][i]) d1 = false; if (!marked[i][4-i]) d2 = false; }
  return d1 || d2;
}

function checkStamp(marked: boolean[][]): boolean {
  const corners = [[0,0],[0,3],[3,0],[3,3]];
  return corners.some(([r,c]) =>
    marked[r][c] && marked[r][c+1] && marked[r+1][c] && marked[r+1][c+1]
  );
}

export function checkPatterns(card: BingoCard, patternIds: PatternId[]): string | null {
  const { marked } = card;
  for (const pid of patternIds) {
    const pat = ALL_PATTERNS.find((p) => p.id === pid);
    if (!pat) continue;
    let hit = false;
    switch (pid) {
      case 'any_line':   hit = checkAnyLine(marked); break;
      case 'horizontal': hit = checkHorizontal(marked); break;
      case 'vertical':   hit = checkVertical(marked); break;
      case 'diagonal':   hit = checkDiagonal(marked); break;
      case 'stamp':      hit = checkStamp(marked); break;
      default:           if (pat.mask.length === 5) hit = checkMask(marked, pat.mask); break;
    }
    if (hit) return pid;
  }
  return null;
}

export function markNumber(card: BingoCard, num: number, patterns: PatternId[]): BingoCard {
  const next: BingoCard = { ...card, marked: card.marked.map((row: boolean[]) => [...row]) };
  for (let r = 0; r < next.grid.length; r++)
    for (let c = 0; c < next.grid[r].length; c++)
      if (next.grid[r][c] === num) next.marked[r][c] = true;
  const hit = checkPatterns(next, patterns);
  if (hit) { next.isWinner = true; next.winPattern = hit; }
  return next;
}

/* ─── Ball helpers ─── */
export function getLetterForNumber(num: number): string {
  if (num <= 15) return 'B';
  if (num <= 30) return 'I';
  if (num <= 45) return 'N';
  if (num <= 60) return 'G';
  return 'O';
}

export function getBallColor(num: number): string {
  if (num <= 15) return 'from-blue-500 to-blue-700';
  if (num <= 30) return 'from-red-500 to-red-700';
  if (num <= 45) return 'from-white to-gray-300';
  if (num <= 60) return 'from-green-500 to-green-700';
  return 'from-yellow-400 to-yellow-600';
}

/* ─── Prize helper ─── */
export function computePrize(room: GameRoom): number {
  if (room.gameType === 'fixed') return room.fixedPrize;
  // pool & fast
  return Math.floor(room.totalCardsSold * room.cardPrice * (room.poolPercent / 100));
}

/* ─── Default rooms ─── */
export const DEFAULT_ROOMS: GameRoom[] = [
  {
    id: 'pool-1', name: 'BingoBirr Pool', nameAm: 'ቢንጎብር ገንዳ', gameType: 'pool',
    ballCount: 75, cardPrice: 20, maxCards: 0, fixedPrize: 0, poolPercent: 70,
    patterns: ['any_line','x_pattern'], players: 0, maxPlayers: 0,
    status: 'waiting', waitTimer: 180, startsAt: 'Live', description: 'Pool-based. 70% of the pot goes to the winner. Unlimited players and cards.',
    totalCardsSold: 0, createdBy: 'superadmin', createdAt: new Date().toLocaleDateString(),
  },
  {
    id: 'fixed-1', name: 'BingoBirr Fixed', nameAm: 'ቢንጎብር ቋሚ', gameType: 'fixed',
    ballCount: 75, cardPrice: 25, maxCards: 0, fixedPrize: 5000, poolPercent: 0,
    patterns: ['any_line','corners','full_house'], players: 0, maxPlayers: 0,
    status: 'waiting', waitTimer: 300, startsAt: 'Live', description: 'Fixed 5,000 birr prize. Unlimited players and cards.',
    totalCardsSold: 0, createdBy: 'superadmin', createdAt: new Date().toLocaleDateString(),
  },
  {
    id: 'fast-1', name: 'BingoBirr Fast', nameAm: 'ቢንጎብር ፈጣን', gameType: 'fast',
    ballCount: 75, cardPrice: 10, maxCards: 2, fixedPrize: 0, poolPercent: 80,
    patterns: ['any_line'], players: 0, maxPlayers: 150,
    status: 'waiting', waitTimer: 300, startsAt: 'Live', description: 'Fast bingo: limited to exactly 150 cards sold globally, any-line wins, 80% pool prize.',
    totalCardsSold: 0, createdBy: 'superadmin', createdAt: new Date().toLocaleDateString(),
  },
];
