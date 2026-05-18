import { useState, useRef } from 'react';
import type { Language } from '../types';
import getWheelPrizes from '../utils/wheelConfig';

import type { Screen } from '../types';

export default function LuckyWheel({ hasSpun, onSpin, language, onNavigate }: {
  hasSpun: boolean;
  onSpin: () => string | null;
  language: Language;
  onNavigate: (s: Screen) => void;
}) {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const prizes = getWheelPrizes();
  const segAngle = (2 * Math.PI) / prizes.length;

  // Draw wheel on canvas
  const drawWheel = (currentRotation: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = cx - 8;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(currentRotation);

    prizes.forEach((prize, i) => {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, r, i * segAngle, (i + 1) * segAngle);
      ctx.fillStyle = prize.color;
      ctx.fill();
      ctx.strokeStyle = '#020617';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Text
      ctx.save();
      ctx.rotate(i * segAngle + segAngle / 2);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${language === 'en' ? 11 : 13}px sans-serif`;
      ctx.fillText(language === 'am' ? prize.labelAm : language === 'ti' ? prize.labelTi : prize.label, r * 0.62, 4);
      ctx.restore();
    });

    ctx.restore();

    // Center circle
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, 2 * Math.PI);
    ctx.fillStyle = '#020617';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 14, 0, 2 * Math.PI);
    ctx.fillStyle = '#facc15';
    ctx.fill();
    ctx.fillStyle = '#020617';
    ctx.font = 'bold 10px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SPIN', cx, cy);
  };

  // Initial draw
  useState(() => {
    setTimeout(() => drawWheel(rotation), 50);
  });

  const spin = () => {
    if (spinning || hasSpun) return;
    setSpinning(true);
    setResult('');

    // Pick a random winning segment
    const winIndex = Math.floor(Math.random() * prizes.length);
    const segCenter = winIndex * segAngle + segAngle / 2;
    // We want the pointer (at top, -PI/2) to land on the winning segment
    // rotation + segCenter + PI/2 = 2k*PI (so segCenter is at top)
    // Actually: after rotation, the segment at angle (2k*PI - rotation - PI/2) is at top
    // We want that to be segCenter
    const extraSpins = 5 + Math.floor(Math.random() * 3);
    const target = extraSpins * 2 * Math.PI + (2 * Math.PI - segCenter - Math.PI / 2);

    setRotation(target);

    // Animate
    const start = performance.now();
    const duration = 4000;
    const startRot = rotation;
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = startRot + (target - startRot) * ease;
      drawWheel(current);
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setSpinning(false);
        const msg = onSpin();
        setResult(msg || '');
      }
    };
    requestAnimationFrame(animate);
  };

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 pb-28">
      <div className="mx-auto max-w-md">
        <h1 className="text-2xl font-black text-white text-center mb-1">
          {language === 'am' ? '🎡 ዕድል ጎማ' : language === 'ti' ? '🎡 ንሕና ጎማ' : '🎡 Lucky Wheel'}
        </h1>
        <p className="text-sm text-slate-400 text-center mb-6">
          {language === 'am' ? 'በየቀኑ አንድ ጊዜ ይሽከረከሩ — ሽልማት ያግኙ!' : language === 'ti' ? 'ኣብ መዓልቲ ሓደ ግዜ ሽከርከር — ሽልማት ውሰድ!' : 'Spin once daily — win up to 5,000 birr!'}
        </p>

        {/* Back button */}
        <button onClick={() => onNavigate('home')} className="mb-6 block text-sm font-bold text-slate-500 hover:text-white text-center w-full">
          ← {language === 'am' ? 'ወደ መነሻ ተመለስ' : language === 'ti' ? 'ናብ መበገሲ ተመለስ' : 'Back to Home'}
        </button>

        {/* Wheel */}
        <div className="relative flex justify-center mb-6">
          {/* Pointer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 text-3xl">🔻</div>
          <div className="rounded-full p-2 bg-gradient-to-br from-amber-300 to-yellow-500 shadow-lg shadow-yellow-900/30">
            <div className="rounded-full bg-slate-950 p-1">
              <canvas
                ref={canvasRef}
                width={320}
                height={320}
                className="w-72 h-72 sm:w-80 sm:h-80"
              />
            </div>
          </div>
        </div>

        {/* Spin button */}
        {hasSpun ? (
          <div className="text-center">
            <div className="rounded-2xl border border-emerald-300/30 bg-emerald-300/10 p-4 mb-4">
              <p className="text-sm font-bold text-emerald-200">
                {language === 'am' ? '✅ ዛሬ ተሽከርክረዋል! ነገ ይመጡ!' : language === 'ti' ? '✅ ሎሚ ተሽከርኪርካ! ጽባሕ ኢኻ!' : '✅ You already spun today! Come back tomorrow.'}
              </p>
            </div>
          </div>
        ) : (
          <button
            onClick={spin}
            disabled={spinning}
            className={`w-full rounded-2xl py-4 font-black text-lg transition-all active:scale-95 ${
              spinning
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-amber-300 to-yellow-500 text-slate-950 shadow-lg hover:brightness-110'
            }`}
          >
            {spinning ? (language === 'am' ? 'እየሽከረከረ ነው...' : language === 'ti' ? 'ይሽከረከር ኣሎ...' : 'Spinning...') : (language === 'am' ? '🎰 ይሽከረከሩ!' : language === 'ti' ? '🎰 ሽከርከር!' : '🎰 Spin the Wheel!')}
          </button>
        )}

        {result && (
          <div className="mt-4 rounded-2xl border border-amber-300/30 bg-amber-300/10 p-4 text-center animate-bounceIn">
            <p className="text-lg font-black text-amber-300">{result}</p>
          </div>
        )}

        {/* Prize table */}
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold text-white mb-3 text-center">
            {language === 'am' ? 'ሽልማቶች' : language === 'ti' ? 'ሽልማታት' : 'Prize Table'}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {prizes.map((p, i) => (
              <div key={i} className="flex items-center gap-2 rounded-xl bg-white/5 p-2.5">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }} />
                <span className="text-xs font-bold text-white">{language === 'am' ? p.labelAm : language === 'ti' ? p.labelTi : p.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
