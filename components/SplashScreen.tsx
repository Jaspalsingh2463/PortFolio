'use client';

import { useState, useEffect, useRef } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

interface MatrixColumn {
  y: number;
  speed: number;
  chars: string[];
}

const targetName = "JASPAL SINGH";
const decodeChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

const katakana = Array.from({ length: 96 }, (_, i) => String.fromCharCode(0x30A0 + i));
const latin = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".split("");
const symbols = "@#$%&*<>[]{}|/\\~^".split("");
const matrixChars = [...katakana, ...latin, ...symbols];

let globalSpeedMult = 1;

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState(1);
  const [displayedName, setDisplayedName] = useState<string[]>(Array(targetName.length).fill(""));
  const [glitchStyle, setGlitchStyle] = useState<{ textShadow: string; transform: string }>({
    textShadow: 'none',
    transform: 'none'
  });
  const [nameLocked, setNameLocked] = useState(false);
  const [showTagline, setShowTagline] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef(1);
  const timersRef = useRef<{ type: 'timeout' | 'interval'; id: any }[]>([]);

  // Helpers for timer tracking
  const addTimeout = (fn: () => void, delay: number) => {
    const id = setTimeout(fn, delay);
    timersRef.current.push({ type: 'timeout', id });
    return id;
  };

  const addInterval = (fn: () => void, delay: number) => {
    const id = setInterval(fn, delay);
    timersRef.current.push({ type: 'interval', id });
    return id;
  };

  const clearAllTimers = () => {
    timersRef.current.forEach(t => {
      if (t.type === 'timeout') clearTimeout(t.id);
      if (t.type === 'interval') clearInterval(t.id);
    });
    timersRef.current = [];
  };

  // Mount/Session check
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const shown = sessionStorage.getItem('splash-shown');
      if (shown === '1') {
        onComplete();
      } else {
        globalSpeedMult = 1;
        setMounted(true);
      }
    }
  }, [onComplete]);

  // Clock in corner
  useEffect(() => {
    if (!mounted) return;
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [mounted]);

  // Skip handler
  const handleSkip = () => {
    sessionStorage.setItem('splash-shown', '1');
    onComplete();
  };

  useEffect(() => {
    if (!mounted) return;
    const handleKeyDown = () => {
      handleSkip();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mounted]);

  // Character decode helper
  const startCharDecode = (i: number) => {
    if (targetName[i] === ' ') {
      const startTime = 2800 + i * 120;
      addTimeout(() => {
        setDisplayedName(prev => {
          const next = [...prev];
          next[i] = ' ';
          return next;
        });
      }, startTime);
      return;
    }

    const startTime = 2800 + i * 120;
    addTimeout(() => {
      const intervalId = addInterval(() => {
        setDisplayedName(prev => {
          const next = [...prev];
          next[i] = decodeChars[Math.floor(Math.random() * decodeChars.length)];
          return next;
        });
      }, 60);

      addTimeout(() => {
        clearInterval(intervalId);
        timersRef.current = timersRef.current.filter(t => t.id !== intervalId);
        setDisplayedName(prev => {
          const next = [...prev];
          next[i] = targetName[i];
          return next;
        });
      }, 400);
    }, startTime);
  };

  // Glitch effect burst helper
  const runSingleGlitch = () => {
    setGlitchStyle({
      textShadow: '3px 0 var(--cyan), -3px 0 var(--purple)',
      transform: 'translateX(3px)'
    });

    addTimeout(() => {
      setGlitchStyle({
        textShadow: '-3px 0 var(--green), 3px 0 var(--red)',
        transform: 'translateX(-3px)'
      });
    }, 25);

    addTimeout(() => {
      setGlitchStyle({
        textShadow: 'none',
        transform: 'none'
      });
    }, 50);
  };

  // Phase transition sequencing
  useEffect(() => {
    if (!mounted) return;

    let multiplier = 0.97;

    // Trigger name decode animations
    for (let i = 0; i < targetName.length; i++) {
      startCharDecode(i);
    }

    // Phase 2: Decode begins (2800ms)
    addTimeout(() => {
      setPhase(2);
      phaseRef.current = 2;
    }, 2800);

    // Phase 3: Slowdown & Glitch (4400ms)
    addTimeout(() => {
      setPhase(3);
      phaseRef.current = 3;

      // Start a setInterval that runs every 100ms
      addInterval(() => {
        globalSpeedMult = Math.max(0.05, globalSpeedMult * multiplier);
      }, 100);

      // Bursts: T1 at 4520ms, T2 at 4720ms, T3 at 4920ms
      addTimeout(() => runSingleGlitch(), 120);
      addTimeout(() => runSingleGlitch(), 320);
      addTimeout(() => runSingleGlitch(), 520);

      // Lock name solid at 5000ms
      addTimeout(() => {
        setNameLocked(true);
      }, 600);

      // Fade in tagline at 5200ms
      addTimeout(() => {
        setShowTagline(true);
      }, 800);
    }, 4400);

    // Phase 4: Hold (5200ms)
    addTimeout(() => {
      setPhase(4);
      phaseRef.current = 4;
      multiplier = 0.85;
    }, 5200);

    // Phase 5: Fade-out Overlay (5800ms)
    addTimeout(() => {
      setPhase(5);
      phaseRef.current = 5;
    }, 5800);

    // Sequence completion (6300ms)
    addTimeout(() => {
      sessionStorage.setItem('splash-shown', '1');
      onComplete();
    }, 6300);

    return () => {
      clearAllTimers();
    };
  }, [mounted]);

  // Matrix Rain Canvas rendering
  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();

    let colWidth = 20;
    let colCount = Math.floor(canvas.width / colWidth);
    let cols: MatrixColumn[] = [];

    const initColumns = () => {
      colCount = Math.floor(canvas.width / colWidth);
      cols = [];
      for (let i = 0; i < colCount; i++) {
        cols.push({
          y: -Math.random() * 40 - 12,
          speed: Math.random() * 0.6 + 0.3,
          chars: Array.from({ length: 20 }, () => matrixChars[Math.floor(Math.random() * matrixChars.length)])
        });
      }
    };
    initColumns();

    const handleResizeAndReinit = () => {
      handleResize();
      initColumns();
    };
    window.addEventListener('resize', handleResizeAndReinit);

    let animationFrameId: number;

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 10, 14, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = "bold 14px 'JetBrains Mono', monospace";
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      for (let i = 0; i < cols.length; i++) {
        const col = cols[i];
        const effectiveSpeed = col.speed * globalSpeedMult;
        col.y += effectiveSpeed;

        if (Math.random() < 0.01) {
          col.chars[Math.floor(Math.random() * 20)] = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        }

        const H = Math.floor(col.y);
        const x = i * colWidth;

        for (let d = 0; d < 12; d++) {
          const row = H - d;
          if (row < 0) continue;
          const yPos = row * colWidth;
          if (yPos > canvas.height) continue;

          const char = col.chars[(row + i) % 20];

          if (d === 0) {
            ctx.fillStyle = '#ffffff';
          } else if (d >= 1 && d <= 3) {
            ctx.fillStyle = '#00ff9d';
          } else if (d >= 4 && d <= 8) {
            ctx.fillStyle = 'rgba(0, 255, 157, 0.6)';
          } else {
            ctx.fillStyle = 'rgba(0, 255, 157, 0.25)';
          }

          ctx.fillText(char, x, yPos);
        }

        // Reset column if stream tail goes off bottom
        if ((H - 11) * colWidth > canvas.height) {
          col.y = -Math.random() * 10 - 5;
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', handleResizeAndReinit);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      className={`splash-root ${phase === 5 ? 'splash-fade-out' : ''}`}
      onClick={handleSkip}
    >
      <canvas ref={canvasRef} className="splash-canvas" />

      <div className="splash-corner" style={{ top: '1.5rem', left: '2rem' }}>
        jaspal.dev v1.0.0
      </div>

      <div className="splash-corner" style={{ bottom: '1.5rem', right: '2rem' }}>
        {currentTime}
      </div>

      <button
        className="splash-skip"
        style={{
          opacity: phase >= 3 ? 0 : 1,
          pointerEvents: phase >= 3 ? 'none' : 'auto'
        }}
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
      >
        // click or press any key to skip
      </button>

      <div className="splash-center">
        <div
          className={`splash-name ${nameLocked ? 'locked' : ''}`}
          style={glitchStyle}
        >
          {displayedName.map((char, index) => (
            <span
              key={index}
              style={{ visibility: char ? 'visible' : 'hidden' }}
            >
              {char || targetName[index]}
            </span>
          ))}
        </div>
        <div className={`splash-tagline ${showTagline ? 'visible' : ''}`}>
          2nd Year IT · NIT Jalandhar · Builder
        </div>
      </div>
    </div>
  );
}
