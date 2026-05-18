import type { LuckyWheelPrize } from '../types';

const prizes: LuckyWheelPrize[] = [
  { type: 'try_again', label: 'Try Again', labelAm: 'እንደገና ይሞክሩ', labelTi: 'እንደገና ፈትን', amount: 0, weight: 20, color: '#64748b' },
  { type: 'free_cards', label: '1 Free Card', labelAm: '1 ነጻ ካርድ', labelTi: '1 ነጻ ካርድ', amount: 1, weight: 15, color: '#06b6d4' },
  { type: 'money', label: '10 Birr', labelAm: '10 ብር', labelTi: '10 ብር', amount: 10, weight: 30, color: '#10b981' },
  { type: 'money', label: '25 Birr', labelAm: '25 ብር', labelTi: '25 ብር', amount: 25, weight: 20, color: '#3b82f6' },
  { type: 'money', label: '50 Birr', labelAm: '50 ብር', labelTi: '50 ብር', amount: 50, weight: 8, color: '#f59e0b' },
  { type: 'free_cards', label: '3 Free Cards', labelAm: '3 ነጻ ካርዶች', labelTi: '3 ነጻ ካርድታት', amount: 3, weight: 4, color: '#0ea5e9' },
  { type: 'money', label: '100 Birr', labelAm: '100 ብር', labelTi: '100 ብር', amount: 100, weight: 2, color: '#8b5cf6' },
  { type: 'money', label: '1,000 Birr', labelAm: '1,000 ብር', labelTi: '1,000 ብር', amount: 1000, weight: 0.8, color: '#f97316' },
  { type: 'money', label: '5,000 Birr', labelAm: '5,000 ብር', labelTi: '5,000 ብር', amount: 5000, weight: 0.2, color: '#eab308' },
];

export default function getWheelPrizes(): LuckyWheelPrize[] {
  return prizes;
}
