'use client';

import { KeyboardEvent, ReactNode, useEffect, useRef, useState } from 'react';

const bio =
  "A 2nd Engineering student at Dr. B. R. Ambedkar National Institute of Technology Jalandhar. I'm passionate about technology, software development, and AI, with a strong curiosity for learning new things and exploring emerging innovations. I enjoy building projects, solving real-world problems, and continuously expanding my knowledge across different domains. Always eager to learn, adapt, and grow, I strive to turn ideas into impactful solutions.";

export default function Hero() {
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const start = window.setTimeout(() => {
      setTyping(true);
      let index = 0;
      const type = () => {
        setText(bio.slice(0, index));
        index += 1;

        if (index <= bio.length) {
          window.setTimeout(type, 30);
        } else {
          setTyping(false);
        }
      };
      type();
    }, 1000);

    return () => window.clearTimeout(start);
  }, []);

  return (
    <section id="hero">
      <div className="hero-grid-bg" />
      <div className="relative z-[1]">
        <h1 className="hero-name">
          <span className="line1">Jaspal</span>
          <span className="line2">Singh</span>
        </h1>
        <p className="hero-title">
          2nd Year IT Student<span> · </span>NIT Jalandhar<span> · </span>Builder
        </p>
        <p className={`hero-bio${typing ? ' typing' : ''}`}>{text}</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">
            View Projects →
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get in Touch
          </a>
        </div>
        <HeroTerminal />
      </div>
      <div className="hero-status">
        <p>
          <span className="status-dot" />
          Available for work
        </p>
        <p className="mt-1 text-[10px] text-dim">Jalandhar, Punjab · IST UTC+5:30</p>
      </div>
    </section>
  );
}

type TerminalLine = {
  id: number;
  kind?: 'command' | 'output' | 'error';
  content: ReactNode;
};

const prompt = 'visitor@portfolio:~$';

function HeroTerminal() {
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [booting, setBooting] = useState(true);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const historyRef = useRef<string[]>([]);
  const historyIndexRef = useRef(0);
  const lineIdRef = useRef(0);

  const appendLine = (content: ReactNode, kind: TerminalLine['kind'] = 'output') => {
    setLines(current => [...current, { id: lineIdRef.current++, kind, content }]);
  };

  const wait = (ms: number) => new Promise(resolve => window.setTimeout(resolve, ms));

  const typeCommand = async (command: string) => {
    const id = lineIdRef.current++;
    setLines(current => [
      ...current,
      {
        id,
        kind: 'command',
        content: (
          <>
            <span className="terminal-prompt">{prompt}</span>{' '}
            <span className="terminal-command" />
          </>
        )
      }
    ]);

    for (let index = 0; index <= command.length; index += 1) {
      setLines(current =>
        current.map(line =>
          line.id === id
            ? {
                ...line,
                content: (
                  <>
                    <span className="terminal-prompt">{prompt}</span>{' '}
                    <span className="terminal-command">{command.slice(0, index)}</span>
                  </>
                )
              }
            : line
        )
      );
      await wait(40);
    }
  };

  useEffect(() => {
    let cancelled = false;

    const boot = async () => {
      await wait(800);
      if (cancelled) return;
      await typeCommand('whoami');
      appendLine('Jaspal Singh — 2nd Year IT @ NIT Jalandhar');

      await wait(600);
      if (cancelled) return;
      await typeCommand('cat status.txt');
      appendLine('> Available · Building · Learning · Open to collabs');

      await wait(600);
      if (cancelled) return;
      await typeCommand('ls skills/');
      appendLine('Python  C  C++  HTML  CSS  Flutter  Git  AI-Concepts');

      setBooting(false);
      window.setTimeout(() => inputRef.current?.focus(), 0);
    };

    boot();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const runCommand = (rawCommand: string) => {
    const command = rawCommand.trim();
    if (!command) return;

    appendLine(
      <>
        <span className="terminal-prompt">{prompt}</span>{' '}
        <span className="terminal-command">{command}</span>
      </>,
      'command'
    );

    if (command === 'clear') {
      setLines([]);
      return;
    }

    const outputs: Record<string, ReactNode[]> = {
      help: [
        'Available commands:',
        'help · whoami · skills · projects · contact · clear · status · socials · blog · exit'
      ],
      whoami: ['Jaspal Singh — 2nd Year IT @ NIT Jalandhar'],
      skills: [
        'Frontend: HTML, CSS basics, JavaScript basics',
        'Core: Python, C, C++',
        'Currently learning: Flutter app dev, DSA, AI concepts, Git'
      ],
      projects: [
        'PRJ-001: Portfolio Site — terminal-style personal portfolio',
        'PRJ-002: AlgoQuest — 3D open-world DSA learning game',
        'PRJ-003: AI Health Risk Assessment — disease prediction web app',
        'PRJ-004: RouteIQ — Smart Delivery Predictor optimization system'
      ],
      contact: [
        <>
          Email: <a href="mailto:jaspalsingh2463@gmail.com">jaspalsingh2463@gmail.com</a>
        </>,
        <>
          GitHub:{' '}
          <a href="https://github.com/Jaspalsingh2463" target="_blank" rel="noopener noreferrer">
            github.com/Jaspalsingh2463
          </a>
        </>,
        <>
          LinkedIn:{' '}
          <a href="https://www.linkedin.com/in/jaspal-singh-b9a0963a2/" target="_blank" rel="noopener noreferrer">
            linkedin.com/in/jaspal-singh-b9a0963a2
          </a>
        </>
      ],
      status: [
        'Available: open for work anytime',
        'Location: Jalandhar, Punjab',
        'Mode: learning and exploring'
      ],
      socials: [
        <>
          <a href="https://github.com/Jaspalsingh2463" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{' '}
          ·{' '}
          <a href="https://www.linkedin.com/in/jaspal-singh-b9a0963a2/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </>
      ],
      blog: [
        'Latest blog posts:',
        '· Why I Started This Portfolio (June 2025) · 3 min read',
        '· What I Learned Building AlgoQuest at HackMol 7.0 (May 2025) · 5 min read',
        'Scroll down to #blog to read the full posts.'
      ],
      exit: ["Nice try. You can't exit the matrix 😄"]
    };

    const output = outputs[command];
    if (output) {
      output.forEach(line => appendLine(line));
    } else {
      appendLine(`command not found: ${command}. Type 'help' for commands.`, 'error');
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (booting) return;

    if (event.key === 'Enter') {
      const command = input;
      setInput('');

      if (command.trim()) {
        historyRef.current = [...historyRef.current, command.trim()].slice(-20);
        historyIndexRef.current = historyRef.current.length;
      }

      runCommand(command);
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!historyRef.current.length) return;
      historyIndexRef.current = Math.max(0, historyIndexRef.current - 1);
      setInput(historyRef.current[historyIndexRef.current] || '');
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!historyRef.current.length) return;
      historyIndexRef.current = Math.min(historyRef.current.length, historyIndexRef.current + 1);
      setInput(historyRef.current[historyIndexRef.current] || '');
    }
  };

  return (
    <div className="terminal-card hero-terminal" onClick={() => !booting && inputRef.current?.focus()}>
      <div className="terminal-header">
        <div className="t-dot t-red" />
        <div className="t-dot t-yellow" />
        <div className="t-dot t-green" />
        <span className="terminal-title">bash — visitor@portfolio</span>
      </div>
      <div className="hero-terminal-output" ref={outputRef} aria-live="polite">
        {lines.map(line => (
          <div className={`terminal-entry terminal-${line.kind || 'output'}`} key={line.id}>
            {line.content}
          </div>
        ))}
      </div>
      <div className="hero-terminal-input-row">
        <span className="hero-terminal-prompt-label">{prompt}</span>
        <input
          ref={inputRef}
          className="hero-terminal-input"
          type="text"
          value={input}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Terminal command input"
          disabled={booting}
          onChange={event => setInput(event.target.value)}
          onKeyDown={onKeyDown}
        />
      </div>
    </div>
  );
}
