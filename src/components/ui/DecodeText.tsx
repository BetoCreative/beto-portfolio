import { useCallback, useEffect, useRef, useState } from 'react';

const GLYPHS = '01█▓▒░/\\+*#—';

interface DecodeTextProps {
  text: string;
  className?: string;
}

export function DecodeText({ text, className = '' }: DecodeTextProps) {
  const [display, setDisplay] = useState(text);
  const frameRef = useRef<number | null>(null);
  const activeRef = useRef(false);

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const triggerDecode = useCallback(() => {
    if (activeRef.current) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    activeRef.current = true;
    const start = performance.now();
    const duration = 260;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const revealedCount = Math.floor(progress * text.length);

      let next = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ' || i < revealedCount) {
          next += ch;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(next);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
        activeRef.current = false;
      }
    };

    frameRef.current = requestAnimationFrame(tick);
  }, [text]);

  return (
    <span className={className} onMouseEnter={triggerDecode} onFocus={triggerDecode}>
      {display}
    </span>
  );
}
