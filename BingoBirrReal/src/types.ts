/* ─── Bingo Card ─── */
export interface BingoCard {
  id: string;
  grid: number[][];
  marked: boolean[][];
  isWinner: boolean;
  winPattern: string | null;
}

/* ─── Win Patterns ─── */
export type PatternId =
  | 'any_line'
  | 'horizontal'
  | 'vertical'
  | 'diagonal'
  | 'corners'
  | 'full_house'
  | 'x_pattern'
  | 'plus_pattern'
  | 'l_shape'
  | 't_shape'
  | 'z_shape'
  | 'frame'
  | 'diamond'
  | 'arrow'
  | 'stamp'
  | 'checkered'
  | 'double_chevron'
  | 'small_frame'
  | 'block_of_9'
  | 'tracks'
  | 'anchor'
  | 'heart'
  | 'kite';

export interface WinPattern {
  id: PatternId;
  name: string;
  nameAm: string;
  mask: boolean[][];
  description: string;
}

/* ─── Game Types ─── */
export type GameType = 'pool' | 'fixed' | 'fast';

export interface GameRoom {
  id: string;
  name: string;
  nameAm: string;
  gameType: GameType;
  ballCount: 75 | 90;
  cardPrice: number;
  maxCards: number;       // 0 = unlimited for pool/fixed; fast bingo stays limited
  fixedPrize: number;     // used for fixed
  poolPercent: number;     // % of pool going to winner for pool/fast
  patterns: PatternId[];
  players: number;
  maxPlayers: number;     // 0 = unlimited players
  status: 'waiting' | 'playing' | 'paused' | 'finished';
  waitTimer: number;      // seconds internally; admin enters minutes
  startsAt: string;
  description: string;
  totalCardsSold: number;
  createdBy: string;
  createdAt: string;
}

/* ─── Users ─── */
export type UserRole = 'player' | 'admin' | 'superadmin';

export interface UserAccount {
  id: string;
  name: string;
  phone: string;
  password: string;
  role: UserRole;
  joinedAt: string;
  status: 'active' | 'suspended';
  referralCode: string;
  referredBy?: string;
  referrerBonusClaimed: boolean;
}

export interface LuckyWheelPrize {
  type: 'money' | 'free_cards' | 'try_again';
  label: string;
  labelAm: string;
  labelTi: string;
  amount: number; // for money or free cards
  weight: number;
  color: string;
}

/* ─── Wallet ─── */
export interface WalletState {
  balance: number;
  freeCards: number;
  freeClaims: Record<string, number>;
  luckyWheelClaims: Record<string, boolean>;
  transactions: Transaction[];
}

export interface Transaction {
  id: string;
  type: 'deposit' | 'withdraw' | 'bet' | 'win' | 'refund' | 'free_card';
  amount: number;
  method?: string;
  date: string;
  description: string;
  status: 'pending' | 'completed' | 'rejected';
  requestId?: string;
  reference?: string;
}

/* ─── Payment Requests ─── */
export interface PaymentRequest {
  id: string;
  userId: string;
  userName: string;
  phone: string;
  type: 'deposit' | 'withdraw';
  amount: number;
  method: string;
  transactionNumber: string;
  receiptName?: string;
  bankAccount?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  reviewedAt?: string;
  adminNote?: string;
}

/* ─── Screens ─── */
export type PlayerScreen = 'landing' | 'home' | 'lobby' | 'game' | 'wallet' | 'history' | 'rules' | 'profile' | 'wheel';
export type AdminScreen = 'admin_login' | 'admin_dash' | 'admin_games' | 'admin_requests' | 'admin_users';
export type Screen = PlayerScreen | AdminScreen;

export type Language = 'en' | 'am' | 'ti';

export interface RecentWinner {
  id: string;
  userName: string;
  gameName: string;
  amount: number;
  time: string;
}

