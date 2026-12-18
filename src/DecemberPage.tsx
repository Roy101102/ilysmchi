import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gift,
  Heart,
  Lock,
  Sparkles,
  CheckCircle2,
  Volume2,
  VolumeX,
  Snowflake,
  Star,
  Mail,
  ScrollText,
} from 'lucide-react';

interface DecemberPageProps {
  onOpenNovember: () => void;
  onOpenJanuary: () => void;
}

// ============================================================================
// EDIT EVERYTHING HERE
// ============================================================================
// >>> YOUR LETTER GOES IN `letterParagraphs` BELOW. Replace the placeholder
// >>> lines with your own words (add or remove paragraphs freely).
// >>> CHANGE `image` IN `memoryPairs` to use any photo in public/photos/
// ============================================================================
const DECEMBER_CONTENT = {
  musicSrc: '/music/song.mp3',
  recipient: 'Chrizel',
  headerTag: 'December',
  title: 'Happyyy Monthsary, Babyyy!',
  subtitle: '',

  // Stop 1: Santa's Nice List
  niceList: {
    buttonText: 'Check my status',
    checkingText: 'Asking Roy...',
    verdict: '',
    score: 10000000,
    reasons: [
      'Very sweet and thoughtful',
      'Super caring and understanding',
      'Hindi ako inaaway 😝',
      'Still palaging nag uupdate',
      'Always makes time for me kahit busy',
    ],
  },

  // Stop 2: Memory match (6 pairs with pictures)
  memoryPairs: [
    { id: 'ml', image: '/photos/ganda7.png', icon: '🎮', note: 'Sobrang ganda parin kahit naka filter' },
    { id: 'tree', image: '/photos/ganda8.png', icon: '🎄', note: 'Saraaaaaappppppp' },
    { id: 'tea', image: '/photos/ganda9.png', icon: '🧋', note: 'Sige dila kapa' },
    { id: 'movie', image: '/photos/ganda10.png', icon: '🎬', note: 'All mineeeeee' },
    { id: 'letter', image: '/photos/ganda11.png', icon: '💌', note: 'U da real baddie, baby' },
    { id: 'gift', image: '/photos/ganda12.png', icon: '🎁', note: 'Ka cute ay' },
  ],

  // Stop 3: Scratch coupons
  coupons: [
    { id: 1, title: 'Free Food/Drinks (No Coke) 🍗🥤 ', description: 'My treat anytime lmk pag nagugutom ikaw' },
    { id: 2, title: 'Unli kisses 😘', description: 'Kiss ko yan?' },
    { id: 3, title: 'Unlimited Pies? 🥧', description: 'Lamona, call me when you want some' },
  ],

  // The final letter
  sealText: 'Tap the seal to open my letter',
  letterTitle: 'Merry Christmas & Happy Monthsary, Babyyy',
  // ✍️ WRITE YOUR LETTER HERE (replace these placeholder paragraphs)
  letterParagraphs: [
    'Hi babyyy, thank you for always making me happy, even in the simplest ways. Thank you for giving me the things I ask for and for making me feel loved and appreciated. I may not always say it, but I genuinely appreciate everything you do for me. You make my days better just by being there, and Im so grateful to have you in my life.',
    'Thank you for staying, especially during the times when things arent easy between us. I know weve had a lot of arguments this month, and I know that sometimes its because of me. Im sorry for the times Ive made things difficult for us. Despite all that, you still choose to understand me, be patient with me, and work things out. I hope we never get tired of choosing each other, even on the days when loving each other feels a little harder.',
    'I hope you continue to be the person you are, and I hope I can become someone who gives you the same happiness, love, and comfort that you give me. I dont expect us to be perfect, because I know well still have disagreements and difficult days, but I hope we always find our way back to each other. More than anything, I hope ikaw na ang makakasama ko pagtanda. I want to experience life with you, grow with you, and look back someday knowing that through all the ups and downs, we never gave up on each other. I love you so much, babyyy. Mahal na mahal ko ikaw.',
  ],
  signOff: 'Merry Christmas, always yours,',
  signature: 'royroy',
};

const BULB_COLORS = ['#E63946', '#F2C14E', '#2FBF71', '#4CC9F0', '#FF8FAB'];

function getChristmasCountdown() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const christmas = new Date(now.getFullYear(), 11, 25);
  const diff = Math.round((christmas.getTime() - today.getTime()) / 86400000);
  if (diff > 0) return `${diff} ${diff === 1 ? 'day' : 'days'} until Christmas`;
  if (diff === 0) return "It's Christmas Day!";
  return 'Merry Christmas season';
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ============================================================================
// BACKDROP: SNOW + GLOBAL STYLES
// ============================================================================
function SnowAndStyles() {
  const flakes = useMemo(
    () =>
      Array.from({ length: 30 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 6 + Math.random() * 10,
        duration: 9 + Math.random() * 10,
        delay: -Math.random() * 18,
        drift: (Math.random() - 0.5) * 60,
        opacity: 0.3 + Math.random() * 0.5,
      })),
    []
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&display=swap');
        .xmas-serif { font-family: 'Cormorant Garamond', Georgia, serif; }
        .xmas-hand { font-family: 'Caveat', cursive; }
        @keyframes xmas-fall {
          0% { transform: translate3d(0, -10vh, 0); }
          100% { transform: translate3d(var(--drift), 110vh, 0); }
        }
        @keyframes xmas-twinkle {
          0%, 100% { opacity: 1; filter: brightness(1.25); }
          50% { opacity: 0.35; filter: brightness(0.8); }
        }
        @keyframes xmas-pulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(242,193,78,0.6); }
          50% { transform: scale(1.06); box-shadow: 0 0 0 14px rgba(242,193,78,0); }
        }
        .xmas-flake { position: absolute; top: 0; color: #fff; animation: xmas-fall linear infinite; will-change: transform; }
        .xmas-bulb { animation: xmas-twinkle 1.8s ease-in-out infinite; }
        .xmas-seal { animation: xmas-pulse 2s ease-in-out infinite; }
        .xmas-perspective { perspective: 800px; }
        .xmas-preserve { transform-style: preserve-3d; }
        .xmas-backface { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
      `}</style>

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {flakes.map((f) => (
          <span
            key={f.id}
            className="xmas-flake"
            style={
              {
                left: `${f.left}%`,
                opacity: f.opacity,
                animationDuration: `${f.duration}s`,
                animationDelay: `${f.delay}s`,
                '--drift': `${f.drift}px`,
              } as React.CSSProperties
            }
          >
            <Snowflake style={{ width: f.size, height: f.size }} />
          </span>
        ))}
      </div>
    </>
  );
}

function LightsGarland() {
  const bulbs = Array.from({ length: 14 });
  return (
    <div aria-hidden="true" className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-14 overflow-hidden">
      <svg className="absolute inset-x-0 top-0 h-8 w-full" viewBox="0 0 400 32" preserveAspectRatio="none">
        <path d="M0 4 Q 50 30 100 8 T 200 8 T 300 8 T 400 4" fill="none" stroke="#06150D" strokeWidth="2" />
      </svg>
      <div className="flex justify-between px-2 pt-3">
        {bulbs.map((_, i) => {
          const color = BULB_COLORS[i % BULB_COLORS.length];
          return (
            <span
              key={i}
              className="xmas-bulb block h-3 w-2 rounded-b-full"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 10px 2px ${color}`,
                animationDelay: `${(i % 5) * 0.35}s`,
                marginTop: i % 2 === 0 ? 6 : 0,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// SHARED: STOP CARD WRAPPER
// ============================================================================
function StopCard({
  number,
  title,
  icon,
  unlocked,
  done,
  lockedHint,
  children,
}: {
  number: number;
  title: string;
  icon: React.ReactNode;
  unlocked: boolean;
  done: boolean;
  lockedHint: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      layout
      className={`rounded-2xl border-2 p-5 shadow-xl transition ${
        unlocked
          ? 'border-[#F2C14E]/50 bg-[#FFF8EC] text-[#2A1A1C]'
          : 'border-dashed border-[#F2C14E]/30 bg-[#FFF8EC]/10 text-[#FFF8EC]'
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
            unlocked ? 'text-[#B3202F]' : 'text-[#F2C14E]'
          }`}
        >
          {unlocked ? icon : <Lock className="h-3.5 w-3.5" />}
          Stop {number}: {title}
        </span>
        {done && <CheckCircle2 className="h-5 w-5 text-[#1F6B45]" />}
      </div>

      {unlocked ? (
        <div className="mt-3">{children}</div>
      ) : (
        <p className="mt-2 text-sm text-[#D9E8DC]">{lockedHint}</p>
      )}
    </motion.div>
  );
}

// ============================================================================
// STOP 1: SANTA'S NICE LIST
// ============================================================================
function NiceListStop({ onDone, onInteract }: { onDone: () => void; onInteract: () => void }) {
  const c = DECEMBER_CONTENT.niceList;
  const [phase, setPhase] = useState<'idle' | 'checking' | 'done'>('idle');

  const check = () => {
    onInteract();
    setPhase('checking');
    window.setTimeout(() => {
      setPhase('done');
      onDone();
    }, 2000);
  };

  if (phase === 'idle') {
    return (
      <div className="text-center">
        <p className="text-sm text-[#5C4B4E]">
          Roy has a very important list. Let's see where <b>{DECEMBER_CONTENT.recipient}</b> landed...
        </p>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={check}
          className="mt-4 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#B3202F] px-6 py-3 text-sm font-semibold text-white shadow-lg active:opacity-90"
        >
          <ScrollText className="h-4 w-4" />
          {c.buttonText}
        </motion.button>
      </div>
    );
  }

  if (phase === 'checking') {
    return (
      <div className="text-center">
        <p className="text-sm font-medium text-[#1F6B45]">{c.checkingText}</p>
        <div className="mx-auto mt-3 h-3 w-full overflow-hidden rounded-full bg-[#1F6B45]/15">
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.9, ease: 'easeInOut' }}
            className="h-full rounded-full bg-gradient-to-r from-[#1F6B45] to-[#F2C14E]"
          />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className="rounded-xl border-2 border-double border-[#C8932B] bg-white p-4 text-center"
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#C8932B]">
        Official North Pole Nice List
      </p>
      <p className="xmas-serif mt-1 text-2xl font-bold text-[#B3202F]">{DECEMBER_CONTENT.recipient}</p>
      <p className="text-sm font-semibold text-[#1F6B45]">{c.verdict}</p>

      <div className="mx-auto mt-3 flex items-center justify-center gap-2">
        <span className="text-xs text-[#7A5C5F]">Niceness</span>
        <div className="h-2.5 w-32 overflow-hidden rounded-full bg-[#1F6B45]/15">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${c.score}%` }}
            transition={{ duration: 1, delay: 0.2 }}
            className="h-full bg-[#1F6B45]"
          />
        </div>
        <span className="text-xs font-bold text-[#1F6B45]">{c.score}%</span>
      </div>

      <ul className="mt-4 space-y-1.5 text-left text-sm">
        {c.reasons.map((r, i) => (
          <motion.li
            key={r}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.25 }}
            className="flex items-start gap-2"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6B45]" />
            <span>{r}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

// ============================================================================
// STOP 2: MEMORY MATCH (WITH PHOTOS)
// ============================================================================
function MemoryStop({ onDone, onInteract }: { onDone: () => void; onInteract: () => void }) {
  const pairs = DECEMBER_CONTENT.memoryPairs;
  const deck = useMemo(
    () =>
      shuffle(
        pairs.flatMap((p) => [
          { key: `${p.id}-a`, id: p.id, image: p.image, icon: p.icon, note: p.note },
          { key: `${p.id}-b`, id: p.id, image: p.image, icon: p.icon, note: p.note },
        ])
      ),
    [pairs]
  );

  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [moves, setMoves] = useState(0);
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const finished = matched.length === pairs.length;

  useEffect(() => {
    if (finished) onDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const tap = (index: number) => {
    onInteract();
    if (busy || flipped.includes(index) || matched.includes(deck[index].id)) return;

    const next = [...flipped, index];
    setFlipped(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      setBusy(true);
      const [a, b] = next;
      if (deck[a].id === deck[b].id) {
        window.setTimeout(() => {
          setMatched((m) => [...m, deck[a].id]);
          setNote(pairs.find((p) => p.id === deck[a].id)?.note ?? null);
          setFlipped([]);
          setBusy(false);
        }, 450);
      } else {
        window.setTimeout(() => {
          setFlipped([]);
          setBusy(false);
        }, 800);
      }
    }
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-xs text-[#7A5C5F]">
        <span>Match all 6 pairs</span>
        <span>
          {matched.length}/{pairs.length} found • {moves} moves
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2.5">
        {deck.map((card, i) => {
          const isUp = flipped.includes(i) || matched.includes(card.id);
          const isMatched = matched.includes(card.id);
          const showFallback = !card.image || failedImages[card.id];

          return (
            <button
              key={card.key}
              type="button"
              onClick={() => tap(i)}
              aria-label={isUp ? card.note ?? card.icon : 'Hidden card'}
              className="xmas-perspective aspect-square"
            >
              <motion.div
                animate={{ rotateY: isUp ? 180 : 0 }}
                transition={{ duration: 0.35 }}
                className="xmas-preserve relative h-full w-full"
              >
                {/* Card Back */}
                <div className="xmas-backface absolute inset-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#B3202F] to-[#7F1521] text-[#F7E3A1] shadow">
                  <Snowflake className="h-5 w-5" />
                </div>

                {/* Card Front (Photo) */}
                <div
                  className={`xmas-backface absolute inset-0 flex items-center justify-center overflow-hidden rounded-xl border-2 text-2xl ${
                    isMatched ? 'border-[#1F6B45] bg-[#1F6B45]/10' : 'border-[#F2C14E] bg-white'
                  }`}
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  {showFallback ? (
                    <span>{card.icon}</span>
                  ) : (
                    <img
                      src={card.image}
                      alt=""
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [card.id]: true }))
                      }
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {finished ? (
          <motion.p
            key="done"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 rounded-xl bg-[#1F6B45]/10 px-4 py-2.5 text-center text-sm font-medium text-[#1F6B45]"
          >
            You matched all our memories! 💚
          </motion.p>
        ) : (
          note && (
            <motion.p
              key={note}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-3 rounded-xl bg-[#B3202F]/10 px-4 py-2.5 text-center text-sm font-medium text-[#B3202F]"
            >
              {note}
            </motion.p>
          )
        )}
      </AnimatePresence>
    </div>
  );
}

// ============================================================================
// STOP 3: SCRATCH-OFF COUPONS
// ============================================================================
function ScratchCard({
  title,
  description,
  onRevealed,
  onInteract,
}: {
  title: string;
  description: string;
  onRevealed: () => void;
  onInteract: () => void;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    sizeRef.current = { w: rect.width, h: rect.height, dpr };
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    const g = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    g.addColorStop(0, '#C9CED3');
    g.addColorStop(0.5, '#F1F3F5');
    g.addColorStop(1, '#AEB4BB');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = '#6B7280';
    ctx.font = '600 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✨ Scratch here ✨', rect.width / 2, rect.height / 2);
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(clientX - rect.left, clientY - rect.top, 20, 0, Math.PI * 2);
    ctx.fill();
  };

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    try {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let clear = 0;
      let total = 0;
      for (let i = 3; i < data.length; i += 64) {
        total++;
        if (data[i] === 0) clear++;
      }
      if (total > 0 && clear / total > 0.4) {
        setRevealed(true);
        onRevealed();
      }
    } catch {
      setRevealed(true);
      onRevealed();
    }
  };

  return (
    <div
      ref={wrapRef}
      className="relative h-28 w-full overflow-hidden rounded-xl border-2 border-dashed border-[#C8932B] bg-gradient-to-br from-[#FFF3CF] to-[#FBE3A0]"
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <p className="flex items-center gap-1.5 text-base font-bold text-[#B3202F]">
          <Gift className="h-4 w-4" />
          {title}
        </p>
        <p className="mt-1 text-xs text-[#5C4B4E]">{description}</p>
      </div>

      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
        style={{
          touchAction: 'none',
          opacity: revealed ? 0 : 1,
          transition: 'opacity 0.6s',
          pointerEvents: revealed ? 'none' : 'auto',
        }}
        onPointerDown={(e) => {
          onInteract();
          drawing.current = true;
          (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
          scratchAt(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (drawing.current) scratchAt(e.clientX, e.clientY);
        }}
        onPointerUp={() => {
          drawing.current = false;
          checkProgress();
        }}
        onPointerCancel={() => {
          drawing.current = false;
          checkProgress();
        }}
      />
    </div>
  );
}

function CouponsStop({ onDone, onInteract }: { onDone: () => void; onInteract: () => void }) {
  const coupons = DECEMBER_CONTENT.coupons;
  const [revealedIds, setRevealedIds] = useState<number[]>([]);

  const markRevealed = (id: number) => {
    setRevealedIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === coupons.length) onDone();
      return next;
    });
  };

  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-xs text-[#7A5C5F]">
        <span>Scratch each card with your finger</span>
        <span>
          {revealedIds.length}/{coupons.length} revealed
        </span>
      </div>
      <div className="space-y-3">
        {coupons.map((c) => (
          <ScratchCard
            key={c.id}
            title={c.title}
            description={c.description}
            onInteract={onInteract}
            onRevealed={() => markRevealed(c.id)}
          />
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// FINALE: SEALED LETTER + CONFETTI
// ============================================================================
function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 26 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        emoji: ['❄️', '⭐', '❤️', '🎁', '✨'][i % 5],
        delay: Math.random() * 0.8,
        duration: 2.5 + Math.random() * 2,
        rotate: (Math.random() - 0.5) * 540,
      })),
    []
  );
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -40, opacity: 1, rotate: 0 }}
          animate={{ y: '105vh', opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
          className="absolute text-xl"
          style={{ left: `${p.left}%` }}
        >
          {p.emoji}
        </motion.span>
      ))}
    </div>
  );
}

// ============================================================================
// MAIN PAGE
// ============================================================================
export default function DecemberPage({ onOpenNovember, onOpenJanuary }: DecemberPageProps) {
  const [niceDone, setNiceDone] = useState(false);
  const [matchDone, setMatchDone] = useState(false);
  const [couponsDone, setCouponsDone] = useState(false);
  const [sealBroken, setSealBroken] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const countdown = useMemo(() => getChristmasCountdown(), []);

  const allDone = niceDone && matchDone && couponsDone;
  const stepsDone = [niceDone, matchDone, couponsDone].filter(Boolean).length;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.5;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
    return () => {
      audio.pause();
    };
  }, []);

  const startMusicIfPaused = () => {
    const audio = audioRef.current;
    if (!audio || isPlaying) return;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => {});
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const navBtn =
    'pointer-events-auto rounded-full border border-[#F2C14E]/60 bg-[#0B1F14]/85 px-3.5 py-2 text-xs font-medium text-[#F7E3A1] shadow-md backdrop-blur-sm transition hover:bg-[#B3202F] hover:text-white active:scale-95 sm:text-sm';

  return (
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-b from-[#0B1F14] via-[#12331F] to-[#0B1F14] px-5 pt-24 pb-12 text-[#FFF8EC]">
      <audio ref={audioRef} src={DECEMBER_CONTENT.musicSrc} loop preload="auto" />
      <SnowAndStyles />
      <LightsGarland />
      {sealBroken && <Confetti />}

      {/* Floating nav: November | Music | January */}
      <div className="pointer-events-none fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-4">
        <button onClick={onOpenNovember} className={navBtn}>
          ← November
        </button>
        <button
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
          className={`${navBtn} flex items-center justify-center`}
        >
          {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
        <button onClick={onOpenJanuary} className={navBtn}>
          January →
        </button>
      </div>

      <div className="relative z-10 mx-auto max-w-md space-y-5">
        {/* Header */}
        <div className="text-center">
          <p className="mb-1 flex items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#F2C14E]">
            <Star className="h-3.5 w-3.5 fill-[#F2C14E]" />
            {DECEMBER_CONTENT.headerTag}
            <Star className="h-3.5 w-3.5 fill-[#F2C14E]" />
          </p>
          <h1 className="xmas-serif text-4xl font-bold tracking-tight">{DECEMBER_CONTENT.title}</h1>
          <p className="mt-2 text-sm text-[#D9E8DC]">{DECEMBER_CONTENT.subtitle}</p>

          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#F2C14E]/40 bg-[#B3202F]/90 px-4 py-1.5 text-xs font-medium text-white shadow-lg">
            <Sparkles className="h-3.5 w-3.5 text-[#F7E3A1]" />
            {countdown}
          </div>
        </div>

        {/* Sticky Progress Bar (hovers below the top nav when scrolling past) */}
        <div className="sticky top-16 z-30 flex items-center gap-2 rounded-full border border-[#F2C14E]/30 bg-[#0B1F14]/85 px-3.5 py-2 shadow-lg backdrop-blur-md">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`h-2 flex-1 rounded-full transition-all duration-500 ${
                i < stepsDone ? 'bg-[#F2C14E]' : 'bg-white/15'
              }`}
            />
          ))}
          <span className="ml-1 text-xs font-medium text-[#D9E8DC]">{stepsDone}/3</span>
        </div>

        <StopCard
          number={1}
          title="Roy's Nice List"
          icon={<ScrollText className="h-3.5 w-3.5" />}
          unlocked
          done={niceDone}
          lockedHint=""
        >
          <NiceListStop onDone={() => setNiceDone(true)} onInteract={startMusicIfPaused} />
        </StopCard>

        <StopCard
          number={2}
          title="Match Our Memories"
          icon={<Heart className="h-3.5 w-3.5" />}
          unlocked={niceDone}
          done={matchDone}
          lockedHint="Check the Nice List first to unlock this game."
        >
          <MemoryStop onDone={() => setMatchDone(true)} onInteract={startMusicIfPaused} />
        </StopCard>

        <StopCard
          number={3}
          title="Scratch Your Coupons"
          icon={<Gift className="h-3.5 w-3.5" />}
          unlocked={matchDone}
          done={couponsDone}
          lockedHint="Match all the memories to unlock your Christmas coupons."
        >
          <CouponsStop onDone={() => setCouponsDone(true)} onInteract={startMusicIfPaused} />
        </StopCard>

        {/* Finale */}
        <AnimatePresence mode="wait">
          {!allDone ? (
            <motion.div
              key="locked"
              className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-[#F2C14E]/40 bg-white/5 px-4 py-5 text-center text-xs text-[#D9E8DC]"
            >
              <Lock className="h-4 w-4" />
              <span>Finish all 3 stops to receive your letter</span>
            </motion.div>
          ) : !sealBroken ? (
            <motion.div
              key="sealed"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="rounded-2xl border-2 border-[#F2C14E] bg-gradient-to-b from-[#FFFDF6] to-[#FBEFD5] p-6 text-center text-[#2A1A1C] shadow-2xl"
            >
              <Mail className="mx-auto h-6 w-6 text-[#1F6B45]" />
              <p className="xmas-serif mt-1 text-xl font-bold text-[#1F6B45]">A letter just for you</p>
              <button
                type="button"
                onClick={() => {
                  startMusicIfPaused();
                  setSealBroken(true);
                }}
                aria-label="Break the seal and open the letter"
                className="xmas-seal mx-auto mt-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#C42B3C] to-[#7F1521] ring-4 ring-[#F2C14E]/70"
              >
                <Heart className="h-8 w-8 fill-[#FFF8EC] text-[#FFF8EC]" />
              </button>
              <p className="mt-3 text-sm text-[#5C4B4E]">{DECEMBER_CONTENT.sealText}</p>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl border-2 border-[#F2C14E] bg-gradient-to-b from-[#FFFDF6] to-[#FBEFD5] p-6 text-[#2A1A1C] shadow-2xl"
            >
              <div className="mb-3 flex items-center gap-2 text-[#B3202F]">
                <Sparkles className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">December Letter</span>
              </div>

              <h2 className="xmas-serif mb-4 text-2xl font-bold text-[#1F6B45]">
                {DECEMBER_CONTENT.letterTitle}
              </h2>

              <div className="space-y-4 text-justify text-[15px] leading-relaxed">
                {DECEMBER_CONTENT.letterParagraphs.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.35, duration: 0.6 }}
                    className="whitespace-pre-line"
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              <div className="mt-6 border-t border-[#B3202F]/15 pt-4 text-right">
                <p className="text-xs text-[#7A5C5F]">{DECEMBER_CONTENT.signOff}</p>
                <p className="xmas-hand flex items-center justify-end gap-1.5 text-3xl font-bold text-[#B3202F]">
                  {DECEMBER_CONTENT.signature}
                  <Heart className="h-5 w-5 fill-[#B3202F]" />
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}