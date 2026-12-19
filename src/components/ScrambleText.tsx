import { useEffect, useState } from 'react';

const GLYPHS = '0123456789ABCDEF◈◊∑∆§#';

interface ScrambleTextProps {
  text: string;
  className?: string;
  delayMs?: number;
}

const ScrambleText = ({ text, className = '', delayMs = 120 }: ScrambleTextProps) => {
  const [display, setDisplay] = useState(text);

  const runDecode = () => {
    let frame = 0;
    const totalFrames = Math.max(18, text.length * 1.4);
    const id = window.setInterval(() => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * text.length);
      const next = text
        .split('')
        .map((ch, idx) => {
          if (ch === ' ') return ' ';
          if (idx < revealCount) return ch;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');
      setDisplay(next);
      if (frame >= totalFrames) {
        setDisplay(text);
        window.clearInterval(id);
      }
    }, 26);
    return id;
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    let intervalId: number | undefined;
    const timeoutId = window.setTimeout(() => {
      intervalId = runDecode();
    }, delayMs);
    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [text, delayMs]);

  return (
    <span onMouseEnter={() => runDecode()} className={className}>
      {display}
    </span>
  );
};

export default ScrambleText;
