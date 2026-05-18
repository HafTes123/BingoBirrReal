import type { Language } from '../types';

export const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'am', label: 'አማርኛ' },
  { id: 'ti', label: 'ትግርኛ' },
];

const text = {
  brand: { en: 'BingoBirr', am: 'ቢንጎብር', ti: 'ቢንጎብር' },
  tagline: {
    en: 'Ethiopia’s ultimate online bingo platform',
    am: 'የኢትዮጵያ ቀዳሚ የመስመር ላይ ቢንጎ መድረክ',
    ti: 'ናይ ኢትዮጵያ ቀዳማይ ኦንላይን ቢንጎ መድረኽ',
  },
  heroDesc: {
    en: 'Three game modes (Pool, Fixed, Fast), custom patterns, automated/manual admin controls, free daily cards, and secure payment methods like Telebirr & bank transfer.',
    am: 'ሶስት የጨዋታ አማራጮች (ገንዳ፣ ቋሚ፣ ፈጣን)፣ የተለዩ ዲዛይኖች፣ በአስተዳዳሪ ቁጥጥር የሚደረግባቸው ጨዋታዎች፣ ዕለታዊ ነጻ ካርዶች እና ደህንነታቸው የተጠበቀ የክፍያ አማራጮች።',
    ti: 'ሰለስተ ናይ ጸወታ ኣማራጺታት (ገንዳ፣ ቐዋሚ፣ ቅልጡፍ)፣ ፍሉያት ዲዛይናት፣ ብኣመሓዳሪ ቍጽጽር ዝግበረሎም ጸወታታት፣ ዕለታዊ ነጻ ካርድታትን ውሑስ ናይ ክፍሊት ኣማራጺታትን።',
  },
  createAccount: { en: 'Create Player Account', am: 'የተጫዋች መለያ ይፍጠሩ', ti: 'ናይ ተጻዋታይ መለያ ፍጠር' },
  howItWorks: { en: 'How It Works', am: 'እንዴት እንደሚሰራ', ti: 'ከመይ ከምዝሰርሕ' },
  admin: { en: 'Admin', am: 'አስተዳዳሪ', ti: 'ኣመሓዳሪ' },
  play: { en: 'Play', am: 'ይጫወቱ', ti: 'ተጻወት' },
  wallet: { en: 'Wallet', am: 'ኪስ', ti: 'ቦርሳ' },
  history: { en: 'History', am: 'ታሪክ', ti: 'ታሪኽ' },
  rules: { en: 'Rules', am: 'ህግጋት', ti: 'ሕግታት' },
  home: { en: 'Home', am: 'መነሻ', ti: 'መበገሲ' },
  deposit: { en: 'Deposit', am: 'ገንዘብ ጨምር', ti: 'ገንዘብ ኣእቱ' },
  withdraw: { en: 'Withdraw', am: 'ገንዘብ አውጣ', ti: 'ገንዘብ ኣውጽእ' },
  freeCards: { en: 'Free Cards', am: 'ነጻ ካርዶች', ti: 'ነጻ ካርድታት' },
  claimFreeCards: { en: 'Claim 3 Free Cards', am: '3 ነጻ ካርዶች ይውሰዱ', ti: '3 ነጻ ካርድታት ውሰድ' },
  language: { en: 'Language', am: 'ቋንቋ', ti: 'ቋንቋ' },
  downloadTitle: {
    en: 'How to Download / Install on your Mobile Phone',
    am: 'አፕሊኬሽኑን በስልክዎ ላይ እንዴት እንደሚጭኑ / እንደሚያወርዱ',
    ti: 'ነቲ ኣፕሊኬሽን ኣብ ስልኽኩም ብኸመይ ከምተውርድዎ / ከምእትጭንዎ',
  },
  installAndroidTitle: { en: 'Android Instructions', am: 'የአንድሮይድ መመሪያዎች', ti: 'ናይ አንድሮይድ መምርሒታት' },
  installAndroidDesc: {
    en: '1. Open Chrome or any browser.\n2. Tap the menu button (three dots) at the top right.\n3. Tap "Add to Home screen" or "Install app".\n4. The BingoBirr icon will appear on your home screen.',
    am: '1. ክሮም ወይም ሌላ ማሰሻ ይክፈቱ።\n2. በላይኛው ቀኝ ጥግ ያለውን ምናሌ (ሶስት ነጥቦችን) ይጫኑ።\n3. "ወደ መነሻ ማያ ገጽ አክል" ወይም "አፕ ጫን" የሚለውን ይጫኑ።\n4. የቢንጎብር ምልክት በስልክዎ ማያ ገጽ ላይ ይጫናል።',
    ti: '1. ክሮም ወይ ካልእ መመርመሪ ኽፈት።\n2. ኣብ ላዕለዋይ የማነይቲ ዅርናዕ ዘሎ ምናሌ (ሰለስተ ነጥብታት) ጠውቕ።\n3. "ናብ መበገሲ ገጽ ወስኽ" ወይ "ኣፕ ጫን" ዝብል ጠውቕ።\n4. ናይ ቢንጎብር ምልክት ኣብ ስልኽኩም ክጭን እዩ።',
  },
  installIosTitle: { en: 'iOS / iPhone Instructions', am: 'የአይፎን (iPhone) መመሪያዎች', ti: 'ናይ አይፎን (iPhone) መምርሒታት' },
  installIosDesc: {
    en: '1. Open Safari browser.\n2. Tap the Share button (square icon with arrow up) at the bottom.\n3. Scroll down and tap "Add to Home Screen".\n4. Tap "Add" at the top right to install.',
    am: '1. የሳፋሪ ማሰሻን ይክፈቱ።\n2. ከታች ያለውን የ"ማጋሪያ" ምልክት (ቀስት ያለበት ሳጥን) ይጫኑ።\n3. ወደ ታች በማንሸራተት "ወደ መነሻ ማያ ገጽ አክል" የሚለውን ይጫኑ።\n4. በላይኛው ቀኝ ጥግ ላይ "አክል" የሚለውን በመጫን ይጫኑት።',
    ti: '1. ናይ ሳፋሪ መመርመሪ ኽፈት።\n2. ኣብ ታሕቲ ዘሎ ናይ "ምክፋል" ምልክት (ምስላዊ ቐስቲ ዘለዎ ሳንዱቕ) ጠውቕ።\n3. ናብ ታሕቲ ብምንሽርታት "ናብ መበገሲ ገጽ ወስኽ" ዝብል ጠውቕ።\n4. ኣብ ላዕለዋይ የማነይቲ ዅርናዕ "ወስኽ" ብምጥዋቕ ጫኖ።',
  },
  fastGameLimits: {
    en: 'Fast game has a hard seat limit of exactly 150 cards sold globally.',
    am: 'ፈጣን ጨዋታ ቢበዛ 150 ካርዶች ብቻ ነው ለሽያጭ የሚቀርቡት።',
    ti: 'ቅልጡፍ ጸወታ ብዝለዓለ 150 ካርድታት ጥራይ እዩ ንመሸጣ ዝቐርብ።',
  },
  poolBasedLabel: { en: 'Pool Prize Room', am: 'የገንዳ ጨዋታ ክፍል', ti: 'ናይ ገንዳ ጸወታ ክፍሊ' },
  fixedBasedLabel: { en: 'Fixed Prize Room', am: 'የቋሚ ጨዋታ ክፍል', ti: 'ናይ ቐዋሚ ጸወታ ክፍሊ' },
  fastBasedLabel: { en: 'Fast Bingo Room', am: 'የፈጣን ጨዋታ ክፍል', ti: 'ናይ ቅልጡፍ ጸወታ ክፍሊ' },
  adminStartBtn: { en: 'Start Game', am: 'ጨዋታ ጀምር', ti: 'ጸወታ ጀምር' },
  adminResumeBtn: { en: 'Resume Game', am: 'ጨዋታውን ቀጥል', ti: 'ጸወታ ቐጽል' },
  adminStopBtn: { en: 'Stop Game', am: 'ጨዋታ አቁም', ti: 'ጸወታ ኣቋርጽ' },
  waitingAdminText: {
    en: 'Waiting for Admin to manually start the game...',
    am: 'አስተዳዳሪ ጨዋታውን በራሱ እስኪጀምር በመጠባበቅ ላይ...',
    ti: 'ኣመሓዳሪ ነቲ ጸወታ ባዕሉ ክሳብ ዝጅምሮ ምጽባይ...',
  },
  pausedAdminText: {
    en: 'The game has been paused by the Admin.',
    am: 'ጨዋታው በአስተዳዳሪው ለጊዜው ቆሟል።',
    ti: 'እቲ ጸወታ ብኣመሓዳሪ ንግዚኡ  ደው ኢሉ ኣሎ።',
  },
  instructionsHeading: {
    en: 'Download BingoBirr App to your Mobile',
    am: 'የቢንጎብር አፕሊኬሽን በስልክዎ ላይ ይጫኑ',
    ti: 'ናይ ቢንጎብር ኣፕሊኬሽን ኣብ ስልኽኩም ጫኑ',
  },
  wheel: { en: 'Lucky Wheel', am: 'ዕድል ጎማ', ti: 'ኣዕዋት ጎማ' },
  profile: { en: 'Profile', am: 'ፕሮፋይል', ti: 'ፕሮፋይል' },
  referEarn: { en: 'Invite & Earn 50 birr', am: 'ጋብዙ · 50 ብር ያግኙ', ti: 'ዕደም · 50 ብር ውሰድ' },
  spinDaily: { en: 'Spin daily for prizes!', am: 'በየቀኑ ይሽከረከሩ!', ti: 'ኣብ መዓልቲ ሽከርከር!' },
};

export function t(key: keyof typeof text, language: Language): string {
  return text[key][language] || text[key].en;
}
