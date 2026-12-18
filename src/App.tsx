import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import LoveLetterApp from './LoveLetterApp';
import DecemberPage from './DecemberPage';
import JanuaryPage from './JanuaryPage';

const NOVEMBER_MUSIC_SRC = '/music/song.mp3';

export default function App() {
  const [activeMonth, setActiveMonth] = useState<'november' | 'december' | 'january'>('december');

  // Audio state for November page
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (activeMonth === 'november') {
      audio.volume = 0.5;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      audio.pause();
      setIsPlaying(false);
    }

    return () => {
      audio.pause();
    };
  }, [activeMonth]);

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

  if (activeMonth === 'november') {
    return (
      <div className="relative min-h-screen">
        {/* Background audio for November */}
        <audio ref={audioRef} src={NOVEMBER_MUSIC_SRC} loop preload="auto" />

        {/* Floating Top Navigation Bar: Empty Left | Music Middle | Next (December) Right */}
        <div className="pointer-events-none fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-4">
          <div className="w-24" />

          {/* Top-Middle: Music Toggle */}
          <button
            onClick={toggleMusic}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            title={isPlaying ? 'Pause music' : 'Play music'}
            className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[#8B2635]/30 bg-white/95 px-3.5 py-2 text-xs font-medium text-[#8B2635] shadow-md backdrop-blur-sm transition hover:bg-[#8B2635] hover:text-white active:scale-95 sm:text-sm"
          >
            {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          {/* Top-Right: Next Month (December) */}
          <button
            onClick={() => {
              setActiveMonth('december');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="pointer-events-auto rounded-full border border-[#8B2635]/30 bg-white/95 px-3.5 py-2 text-xs font-medium text-[#8B2635] shadow-md backdrop-blur-sm transition hover:bg-[#8B2635] hover:text-white active:scale-95 sm:text-sm"
          >
            December →
          </button>
        </div>

        {/* November Page */}
        <LoveLetterApp />
      </div>
    );
  }

  if (activeMonth === 'january') {
    return (
      <JanuaryPage
        onOpenDecember={() => {
          setActiveMonth('december');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    );
  }

  return (
    <DecemberPage
      onOpenNovember={() => {
        setActiveMonth('november');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      onOpenJanuary={() => {
        setActiveMonth('january');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
    />
  );
}