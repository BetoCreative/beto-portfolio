import { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatCounter, type MediaItem } from '../../data/projects';
import { GeometricArtwork } from '../ui/GeometricArtwork';

interface MediaRendererProps {
  item: MediaItem;
  index: number;
  projectTitle: string;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function CustomDarkVideoPlayer({
  src,
  poster,
  caption,
}: {
  src: string;
  poster?: string;
  caption?: string;
}) {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onTime = () => setCurrentTime(vid.currentTime);
    const onLoaded = () => setDuration(vid.duration || 0);
    const onEnded = () => setIsPlaying(false);

    vid.addEventListener('play', onPlay);
    vid.addEventListener('pause', onPause);
    vid.addEventListener('timeupdate', onTime);
    vid.addEventListener('loadedmetadata', onLoaded);
    vid.addEventListener('ended', onEnded);

    return () => {
      vid.removeEventListener('play', onPlay);
      vid.removeEventListener('pause', onPause);
      vid.removeEventListener('timeupdate', onTime);
      vid.removeEventListener('loadedmetadata', onLoaded);
      vid.removeEventListener('ended', onEnded);
    };
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play();
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vid = videoRef.current;
    if (!vid || !duration) return;
    const nextTime = Number(e.target.value);
    vid.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else if (el.requestFullscreen) {
      void el.requestFullscreen();
    }
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      className="group relative overflow-hidden border border-white/[0.12] bg-[#050505]"
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        playsInline
        preload="metadata"
        onClick={togglePlay}
        aria-label={caption ?? t.detail.videoFallbackLabel}
        className="block aspect-[16/9] w-full cursor-pointer bg-[#050505] object-cover"
      />

      {/* Minimalist Custom Dark Controls Bar */}
      <div className="flex items-center gap-3 border-t border-white/[0.1] bg-[#080808]/95 px-4 py-2.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? t.detail.pauseVideo : t.detail.playVideo}
          className="cursor-pointer text-[#F5F5F5] transition-colors hover:text-white"
        >
          {isPlaying ? <Pause size={14} strokeWidth={1.6} /> : <Play size={14} strokeWidth={1.6} />}
        </button>

        {/* Seekable Hairline Progress Bar */}
        <div className="relative flex flex-1 items-center">
          <div className="h-px w-full bg-white/20">
            <div
              className="h-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <input
            type="range"
            min={0}
            max={duration || 1}
            step={0.1}
            value={currentTime}
            onChange={handleSeek}
            aria-label={t.detail.seekTimelineAria}
            className="absolute inset-0 h-4 w-full cursor-pointer opacity-0"
          />
        </div>

        <span className="font-mono text-[10px] tracking-[0.1em] text-[#8A8A8A] tabular-nums">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? t.detail.unmuteVideo : t.detail.muteVideo}
          className="cursor-pointer text-[#8A8A8A] transition-colors hover:text-white"
        >
          {isMuted ? (
            <VolumeX size={14} strokeWidth={1.5} />
          ) : (
            <Volume2 size={14} strokeWidth={1.5} />
          )}
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label={t.detail.fullscreenVideo}
          className="cursor-pointer text-[#8A8A8A] transition-colors hover:text-white"
        >
          <Maximize2 size={13} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

const ASPECT_CLASSES: Record<'16/9' | '4/3' | '1/1' | '3/4', string> = {
  '16/9': 'aspect-[16/9]',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
  '3/4': 'aspect-[3/4]',
};

export function MediaRenderer({ item, index, projectTitle }: MediaRendererProps) {
  const { t, l } = useLanguage();
  const figTag = `${t.detail.figureLabel} ${formatCounter(index + 1)}`;
  const captionText = item.caption ? l(item.caption) : undefined;

  return (
    <figure className="flex flex-col gap-3">
      {item.type === 'placeholder' && (
        <div
          className={`${ASPECT_CLASSES[item.aspectRatio ?? '16/9']} w-full overflow-hidden border border-white/[0.12] bg-[#050505]`}
        >
          <GeometricArtwork
            preset={item.preset}
            className="h-full w-full"
            label={`${projectTitle} — ${figTag}`}
          />
        </div>
      )}

      {item.type === 'image' && (
        <div className="overflow-hidden border border-white/[0.12] bg-[#050505]">
          <img
            src={item.src}
            alt={l(item.alt)}
            loading="lazy"
            className="block h-auto w-full object-cover"
          />
        </div>
      )}

      {item.type === 'video' && (
        <CustomDarkVideoPlayer src={item.src} poster={item.poster} caption={captionText} />
      )}

      {item.type === 'youtube' && (
        <div className="aspect-[16/9] w-full overflow-hidden border border-white/[0.12] bg-[#050505]">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${item.videoId}?rel=0&modestbranding=1`}
            title={l(item.title)}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
      )}

      <figcaption className="flex items-baseline justify-between gap-4 font-mono text-[10px] tracking-[0.14em] text-[#8A8A8A]">
        <span className="shrink-0 text-white/60">{figTag}</span>
        {captionText && <span className="text-right">{captionText}</span>}
      </figcaption>
    </figure>
  );
}
