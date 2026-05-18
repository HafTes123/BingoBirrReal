import { ALL_PATTERNS } from '../utils/patterns';
import PatternVisual from './PatternVisual';

export default function RulesScreen() {
  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 pb-28 text-white">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-black text-center mb-1">BingoBirr Rules</h1>
        <p className="text-sm text-slate-400 text-center mb-6">ህግጋት · ሕግታት · How to play</p>

        <div className="space-y-4">
          {/* Game Types */}
          <Card title="🏊 Pool Prize / የገንዳ ሽልማት / ናይ ገንዳ ሽልማት">
            <P>EN: Prize grows as more cards are sold. 70-80% of the total pot goes to the winner. Unlimited players, unlimited cards.</P>
            <P>AM: ሽልማቱ ብዙ ካርዶች ሲሸጡ ይጨምራል። ከጠቅላላው ገንዘብ 70-80% ለአሸናፊው ይሰጣል። ያልተገደበ ተጫዋቾች፣ ያልተገደበ ካርዶች።</P>
            <P>TI: ብዝሒ ካርድ ምስ ዝሽየጥ ሽልማት ይዓቢ። ካብ ጠቕላላ ገንዘብ 70-80% ንዕዉት ይወሃብ። ገደብ ዘይብሎም ተጻዋትን ካርድን።</P>
          </Card>

          <Card title="💎 Fixed Prize / ቋሚ ሽልማት / ቐዋሚ ሽልማት">
            <P>EN: Admin sets a guaranteed prize amount. Multiple win patterns active. Unlimited players, unlimited cards.</P>
            <P>AM: አስተዳዳሪ ቋሚ ሽልማት ያስቀምጣል። ብዙ ዲዛይን ንቁ ናቸው። ያልተገደበ ተጫዋቾች፣ ያልተገደበ ካርዶች።</P>
            <P>TI: ኣመሓዳሪ ቐዋሚ ሽልማት የቐምጥ። ብዙሓት ዲዛይን ንጡፋት እየን። ገደብ ዘይብሎም ተጻዋትን ካርድን።</P>
          </Card>

          <Card title="⚡ Fast Bingo / ፈጣን ቢንጎ / ቅልጡፍ ቢንጎ">
            <P>EN: Exactly 150 cards sold globally. Max 2 cards per player. Only "Any Line" pattern (row, column, or diagonal). Pool-based prize (80%). Games finish in minutes.</P>
            <P>AM: በጠቅላላው 150 ካርዶች ብቻ ይሸጣሉ። ለአንድ ተጫዋች ቢበዛ 2 ካርድ። "ማንኛውም መስመር" ብቻ (ረድፍ፣ ዓምድ ወይም ሰያፍ)። ሽልማቱ ከገንዳ 80%። ጨዋታው በደቂቃዎች ይጠናቀቃል።</P>
            <P>TI: ብጠቕላላ 150 ካርድታት ጥራይ ይሸየጣ። ንሓደ ተጻዋታይ ብዝለዓለ 2 ካርድ። "ዝኾነ መስመር" ጥራይ (ሪጋ፣ ዓምዲ ወይ ሰያፊ)። ሽልማት ካብ ገንዳ 80%። ጸወታ ኣብ ደቓይቕ ይውዳእ።</P>
          </Card>

          <Card title="⏱ Buy Window & Admin Control / ናይ ግዢ ሰዓትን ናይ ኣመሓዳሪ ቍጽጽርን">
            <P>EN: Each game has a buy window timer (set in minutes by admin). Buy your cards before time runs out. Even after the timer expires, the Admin manually starts, pauses, resumes, and stops the game for full fairness and control.</P>
            <P>AM: ለእያንዳንዱ ጨዋታ የግዢ ጊዜ አለ (በደቂቃ በአስተዳዳሪ ይቀመጣል)። ጊዜው ከመውጣቱ በፊት ካርዶችዎን ይግዙ። ጊዜው ቢያልቅም አስተዳዳሪው ጨዋታውን ራሱ ይጀምራል፣ ያቆማል፣ ይቀጥላል እንዲሁም ያጠናቅቃል።</P>
            <P>TI: ንነፍሲ ወከፍ ጸወታ ናይ ግዢ ግዜ ኣሎ (ብደቓይቕ ብኣመሓዳሪ ይቐመጥ)። ግዜ ቅድሚ ምውዳኡ ካርድታትኩም ግዝኡ። ግዜ ይውዳእ'ውን ኣመሓዳሪ ባዕሉ ነቲ ጸወታ ይጅምሮ፣ ደው የብሎ፣ ይቕጽሎ ከምኡ'ውን ይውድኦ።</P>
          </Card>

          <Card title="💰 Deposits & Withdrawals / ገንዘብ ማስገቢያ እና ማውጫ">
            <P>EN: Send money via Telebirr, CBE, Awash, Dashen, or bank transfer. Submit the transaction number or receipt screenshot. Admin verifies and credits your balance. Withdrawals are also reviewed before processing.</P>
            <P>AM: በ Telebirr፣ CBE፣ Awash፣ Dashen ወይም የባንክ ዝውውር ገንዘብ ይላኩ። የግብይት ቁጥር ወይም ደረሰኝ ቅጽበታዊ ምስል ያስገቡ። አስተዳዳሪው ያረጋግጣል እና ቀሪ ሂሳብዎን ይሞላል። ማውጣትም ከማስኬድ በፊት ይመረመራል።</P>
            <P>TI: ብ Telebirr፣ CBE፣ Awash፣ Dashen ወይ ናይ ባንክ ምስግጋር ገንዘብ ስደድ። ናይ ግብይት ቍጽሪ ወይ ናይ ደረሰኝ ስክሪንሾት ኣእቱ። ኣመሓዳሪ የረጋግጽ እሞ ናይ ሒሳብ ዝርዝርኩም ይመልእ። ናይ ምውጻእ'ውን ቅድሚ ምስራሕ ይምርመር።</P>
          </Card>

          <Card title="🎁 Free Cards / ነጻ ካርዶች / ነጻ ካርድታት">
            <P>EN: Every player can claim 3 free cards, twice per day (total 6 free cards daily). These cards are automatically applied when you buy.</P>
            <P>AM: ተጫዋቾች በቀን 2 ጊዜ የ3 ነጻ ካርዶች መጠየቅ ይችላሉ (በጠቅላላ 6 ነጻ ካርዶች)። ካርድ ሲገዙ በራስ-ሰር ይተገበራሉ።</P>
            <P>TI: ተጻዋታይ ኣብ መዓልቲ 2 ግዜ 3 ነጻ ካርድታት ክሓትት ይኽእል (ብጠቕላላ 6 ነጻ ካርድታት)። ካርድ ክትገዝእ ከለኻ ብኣውቶማቲክ ይተግበር።</P>
          </Card>

          {/* Patterns */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <h3 className="font-black text-amber-300 mb-4">🎯 Win Patterns / የማሸነፊያ ቅርጾች ({ALL_PATTERNS.length})</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {ALL_PATTERNS.map(p => (
                <div key={p.id} className="flex items-start gap-3 rounded-2xl bg-white/5 p-3">
                  <PatternVisual id={p.id} size="sm" showLabel={false} />
                  <div className="flex-1 min-w-0">
                    <div className="font-black text-sm text-white truncate">{p.name}</div>
                    <div className="text-xs text-emerald-300">{p.nameAm}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{p.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Download Instructions */}
          <div className="rounded-3xl border border-emerald-400/20 bg-emerald-400/5 p-5">
            <h3 className="font-black text-emerald-300 mb-3">📲 Install BingoBirr on Your Phone / ቢንጎብር ይጫኑ</h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="rounded-2xl bg-white/5 p-4">
                <div className="font-black text-white mb-2">Android (Chrome)</div>
                <ol className="list-decimal list-inside space-y-1 text-xs">
                  <li>Open this site in Chrome browser / ይህን ድረ-ገጽ በ Chrome ይክፈቱ</li>
                  <li>Tap the three-dot menu ⋮ at the top right / ከላይ ቀኝ ያለውን ⋮ ይጫኑ</li>
                  <li>Tap "Add to Home screen" or "Install app" / "ወደ መነሻ ማያ ገጽ አክል" ይጫኑ</li>
                  <li>BingoBirr icon will appear on your screen! / የቢንጎብር ምልክት ይታያል!</li>
                </ol>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <div className="font-black text-white mb-2">iPhone (Safari)</div>
                <ol className="list-decimal list-inside space-y-1 text-xs">
                  <li>Open this site in Safari / ይህን ድረ-ገጽ በ Safari ይክፈቱ</li>
                  <li>Tap the Share button (square with arrow ↑) / ናይ ማጋሪያ ምልክት ይጫኑ</li>
                  <li>Scroll down and tap "Add to Home Screen" / ወደ ታች ያንሸራትቱ ይጫኑ</li>
                  <li>Tap "Add" at the top right / ከላይ ቀኝ "አክል" ይጫኑ</li>
                </ol>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-center">
            <div className="flex h-1 w-20 mx-auto rounded-full overflow-hidden mb-3"><div className="flex-1 bg-green-500"/><div className="flex-1 bg-yellow-400"/><div className="flex-1 bg-red-500"/></div>
            <p className="text-xs text-slate-500">ይህ ጨዋታ ለመዝናኛ ብቻ ነው። በጥንቃቄ ይጫወቱ። 18+ ብቻ።</p>
            <p className="text-xs text-slate-600 mt-1">ንመዘናግዒ ጥራይ ዝኽፈት ጸወታ። ብጥንቃቐ ተጻወቱ። 18+ ጥራይ።</p>
            <p className="text-xs text-slate-600 mt-1">For entertainment purposes only. Play responsibly. 18+ · 🇪🇹</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
      <h3 className="font-black text-amber-300 mb-2">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-sm text-slate-300 leading-relaxed">{children}</p>;
}
