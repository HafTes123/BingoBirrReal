export default function ConfettiEffect() {
  const colors = ['#078930','#FCDD09','#DA121A','#fff','#FFD700'];
  const pieces = Array.from({length:50},(_,i)=>({
    id:i, left:Math.random()*100, delay:Math.random()*0.5,
    duration:1.5+Math.random()*2, color:colors[Math.floor(Math.random()*colors.length)],
    size:6+Math.random()*8, rotation:Math.random()*360,
    round:Math.random()>0.5,
  }));
  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      {pieces.map(p=>(
        <div key={p.id} className="absolute animate-confetti" style={{
          left:`${p.left}%`,top:'-10px',width:`${p.size}px`,height:`${p.size*0.6}px`,
          backgroundColor:p.color,animationDelay:`${p.delay}s`,animationDuration:`${p.duration}s`,
          transform:`rotate(${p.rotation}deg)`,borderRadius:p.round?'50%':'2px',
        }}/>
      ))}
      <style>{`
        @keyframes confetti{0%{transform:translateY(0) rotate(0);opacity:1}100%{transform:translateY(100vh) rotate(720deg);opacity:0}}
        .animate-confetti{animation:confetti 3s ease-in forwards}
      `}</style>
    </div>
  );
}
