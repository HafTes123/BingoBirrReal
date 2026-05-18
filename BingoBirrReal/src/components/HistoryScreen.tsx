import type { Transaction } from '../types';

export default function HistoryScreen({ transactions }: { transactions: Transaction[] }) {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 pb-28">
      <div className="mx-auto max-w-xl">
        <h1 className="text-2xl font-black text-white mb-1 text-center">Transaction History</h1>
        <p className="text-sm text-slate-400 text-center mb-6">All wallet activity</p>
        {transactions.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/10 p-10 text-center text-slate-500"><div className="text-4xl mb-3">📭</div><p className="font-bold">No transactions yet.</p></div>
        ) : (
          <div className="space-y-2">
            {transactions.slice().reverse().map(tx => (
              <div key={tx.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 flex items-center justify-between">
                <div><div className="text-sm font-black text-white">{tx.description}</div><div className="text-[10px] text-slate-500">{tx.reference || tx.method || tx.date} · {tx.status}</div></div>
                <div className={`font-black text-base ${tx.type==='deposit'||tx.type==='win'||tx.type==='refund'?'text-emerald-300':'text-red-300'}`}>
                  {tx.type==='deposit'||tx.type==='win'||tx.type==='refund'?'+':'-'}{tx.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
