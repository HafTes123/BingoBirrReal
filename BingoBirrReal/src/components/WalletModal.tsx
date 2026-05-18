import { useState } from 'react';
import type { PaymentRequest, Transaction } from '../types';

const methods = ['Telebirr','CBE Birr','Awash Bank','Dashen Bank','Bank Transfer'];

export default function WalletModal({ balance, transactions, requests, onDeposit, onWithdraw, onClose }: {
  balance: number; transactions: Transaction[]; requests: PaymentRequest[];
  onDeposit: (amt: number, method: string, txn: string, receipt: string) => void;
  onWithdraw: (amt: number, method: string, bankAcc: string) => string|null;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<'deposit'|'withdraw'|'history'>('deposit');
  const [amt, setAmt] = useState('');
  const [method, setMethod] = useState(methods[0]);
  const [txn, setTxn] = useState('');
  const [receipt, setReceipt] = useState('');
  const [bankAcc, setBankAcc] = useState('');
  const [msg, setMsg] = useState('');

  const reset = () => { setAmt(''); setTxn(''); setReceipt(''); setBankAcc(''); };

  const doDeposit = () => {
    const n = Number(amt);
    if(!n || n <= 0 || !txn.trim()) { setMsg('Enter amount and the transaction number from your payment app.'); return; }
    onDeposit(n, method, txn.trim(), receipt);
    setMsg('Deposit submitted for admin review.');
    reset();
  };

  const doWithdraw = () => {
    const n = Number(amt);
    if(!n || n <= 0 || !bankAcc.trim()) { setMsg('Enter amount and your withdrawal account.'); return; }
    const err = onWithdraw(n, method, bankAcc.trim());
    if(err) { setMsg(err); return; }
    setMsg('Withdrawal submitted. Balance reserved until admin approves.');
    reset();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80">
      <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-[2rem] border-t border-white/10 bg-slate-950 text-white sm:max-w-lg sm:rounded-[2rem] sm:border">
        <div className="flex items-center justify-between border-b border-white/10 p-5">
          <div><h2 className="text-lg font-black">Wallet</h2><p className="text-sm text-slate-400">Balance: <span className="font-black text-amber-300">{balance.toLocaleString()} birr</span></p></div>
          <button onClick={onClose} className="rounded-full border border-white/10 px-3 py-2 text-xs font-black text-slate-300">Close</button>
        </div>
        <div className="p-5">
          <div className="mb-5 grid grid-cols-3 gap-1 rounded-full bg-white/5 p-1">
            {(['deposit','withdraw','history'] as const).map(t=>(
              <button key={t} onClick={()=>{setTab(t);setMsg('');}} className={`rounded-full py-2 text-xs font-black capitalize transition ${tab===t?'bg-white text-slate-950':'text-slate-400'}`}>{t}</button>
            ))}
          </div>

          {tab !== 'history' ? (
            <div className="space-y-3">
              <div className="rounded-2xl border border-amber-300/20 bg-amber-300/5 p-3 text-xs text-amber-100">
                {tab === 'deposit' ? 'Send money via your chosen method, then submit the transaction number or attach a receipt. Admin will verify and credit your wallet.' : 'Submit a withdrawal request. Admin will review and send funds to your account. Balance is reserved immediately.'}
              </div>
              <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Amount (birr)</span>
                <input type="number" value={amt} onChange={e=>setAmt(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400"/>
              </label>
              <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Payment Method</span>
                <select value={method} onChange={e=>setMethod(e.target.value)} className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400">
                  {methods.map(m=><option key={m}>{m}</option>)}
                </select>
              </label>
              {tab === 'deposit' && <>
                <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Transaction Number</span>
                  <input value={txn} onChange={e=>setTxn(e.target.value)} placeholder="e.g. TBR9340012" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400"/></label>
                <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Receipt (screenshot)</span>
                  <input type="file" accept="image/*,.pdf" onChange={e=>setReceipt(e.target.files?.[0]?.name||'')} className="w-full rounded-2xl border border-dashed border-white/15 bg-white/5 px-4 py-3 text-xs font-bold text-slate-300 file:mr-3 file:rounded-full file:border-0 file:bg-white file:px-3 file:py-1 file:font-black file:text-slate-950"/>
                  {receipt && <span className="mt-1 block text-xs text-emerald-300">Attached: {receipt}</span>}
                </label>
              </>}
              {tab === 'withdraw' && (
                <label className="block"><span className="mb-1 block text-xs font-bold text-slate-500">Bank / Wallet Account</span>
                  <input value={bankAcc} onChange={e=>setBankAcc(e.target.value)} placeholder="Account name, number, phone" className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm font-bold outline-none focus:border-emerald-400"/></label>
              )}
              {msg && <div className="rounded-2xl bg-white/5 border border-white/10 px-3 py-2.5 text-xs font-bold text-slate-200">{msg}</div>}
              <button onClick={tab==='deposit'?doDeposit:doWithdraw} className="w-full rounded-2xl bg-gradient-to-r from-emerald-300 via-yellow-300 to-amber-300 py-3.5 font-black text-slate-950">
                Submit {tab} request
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <section>
                <h3 className="mb-2 text-xs font-black text-slate-500 uppercase">Requests</h3>
                {requests.length === 0 ? <p className="text-xs text-slate-600">No requests yet.</p> : requests.slice().reverse().map(r=>(
                  <div key={r.id} className="mb-2 rounded-2xl bg-white/5 p-3 flex items-center justify-between">
                    <div><div className="text-xs font-black capitalize">{r.type}</div><div className="text-[10px] text-slate-500">{r.transactionNumber} · {r.method}</div></div>
                    <div className="text-right"><div className="font-black text-amber-300 text-sm">{r.amount.toLocaleString()}</div><div className={`text-[10px] font-black ${r.status==='approved'?'text-emerald-300':r.status==='rejected'?'text-red-300':'text-yellow-300'}`}>{r.status}</div></div>
                  </div>
                ))}
              </section>
              <section>
                <h3 className="mb-2 text-xs font-black text-slate-500 uppercase">Ledger</h3>
                {transactions.slice().reverse().map(tx=>(
                  <div key={tx.id} className="mb-2 rounded-2xl bg-white/5 p-3 flex items-center justify-between">
                    <div><div className="text-xs font-black">{tx.description}</div><div className="text-[10px] text-slate-500">{tx.reference||tx.method||tx.date}</div></div>
                    <div className={`font-black text-sm ${tx.type==='bet'||tx.type==='withdraw'?'text-red-300':'text-emerald-300'}`}>
                      {tx.type==='bet'||tx.type==='withdraw'?'-':'+'}{tx.amount.toLocaleString()}
                    </div>
                  </div>
                ))}
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
