import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface JanuaryPageProps {
  onOpenDecember: () => void;
}

const JANUARY_MUSIC_SRC = '/music/song.mp3';

export default function JanuaryPage({ onOpenDecember }: JanuaryPageProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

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

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDF6F0] px-6 pt-20 pb-10 text-center text-[#2D2123]">
      <audio ref={audioRef} src={JANUARY_MUSIC_SRC} loop preload="auto" />

      {/* Floating Top Navigation Bar: December (Left) | Music (Middle) | Empty Right */}
      <div className="pointer-events-none fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-4">
        <button
          onClick={onOpenDecember}
          className="pointer-events-auto rounded-full border border-[#8B2635]/30 bg-white/95 px-3.5 py-2 text-xs font-medium text-[#8B2635] shadow-md backdrop-blur-sm transition hover:bg-[#8B2635] hover:text-white active:scale-95 sm:text-sm"
        >
          ← December
        </button>

        <button
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
          className="pointer-events-auto flex items-center justify-center rounded-full border border-[#8B2635]/30 bg-white/95 px-3.5 py-2 text-xs font-medium text-[#8B2635] shadow-md backdrop-blur-sm transition hover:bg-[#8B2635] hover:text-white active:scale-95 sm:text-sm"
        >
          {isPlaying ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>

        <div className="w-24" />
      </div>

      <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[#8B2635]">
        Excited yarn??
      </p>
      <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
        iloveyouuu!!
      </h1>
    </div>
  );
}