import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const LINES = [
  { kind: 'cmd', text: 'whoami' },
  { kind: 'out', text: 'karneish_s' },
  { kind: 'cmd', text: 'cat profile.json' },
  { kind: 'json', text: '{' },
  { kind: 'json', text: '  "role": "cybersecurity_analyst",' },
  { kind: 'json', text: '  "focus": ["soc", "vapt",' },
  { kind: 'json', text: '            "threat_detection"],' },
  { kind: 'json', text: '  "location": "puducherry, in",' },
  { kind: 'json', text: '  "status": "open_to_work"' },
  { kind: 'json', text: '}' },
  { kind: 'cmd', text: './verify.sh --all' },
  { kind: 'ok', text: '[+] SIEM MONITORING ....... ACTIVE' },
  { kind: 'ok', text: '[+] VULN ASSESSMENT ...... READY' },
  { kind: 'ok', text: '[+] INCIDENT RESPONSE .... READY' },
];

const KIND_CLASS = {
  cmd: 'term-line--cmd',
  out: 'term-line--out',
  json: 'term-line--json',
  ok: 'term-line--ok',
};

function TerminalLine({ line, typing = false }) {
  return (
    <div className={`term-line ${KIND_CLASS[line.kind]}`}>
      {line.kind === 'cmd' ? <span className="term-prompt">karneish@sec:~$</span> : null}
      <span className="term-text">{line.text}</span>
      {typing ? <span className="term-cursor" aria-hidden="true" /> : null}
    </div>
  );
}

export default function TerminalCard() {
  const reducedMotion = usePrefersReducedMotion();
  const [typedCount, setTypedCount] = useState(0);
  const [partial, setPartial] = useState('');

  useEffect(() => {
    if (reducedMotion) {
      setTypedCount(LINES.length);
      setPartial('');
      return undefined;
    }

    let cancelled = false;
    let timer = null;
    let lineIndex = 0;

    const typeNextLine = () => {
      if (cancelled || lineIndex >= LINES.length) return;
      const target = LINES[lineIndex].text;
      let charIndex = 0;

      const typeChar = () => {
        if (cancelled) return;
        charIndex += 1;
        setPartial(target.slice(0, charIndex));

        if (charIndex < target.length) {
          timer = window.setTimeout(typeChar, 6);
        } else {
          timer = window.setTimeout(() => {
            if (cancelled) return;
            setTypedCount((count) => count + 1);
            setPartial('');
            lineIndex += 1;
            typeNextLine();
          }, 100);
        }
      };

      typeChar();
    };

    const startTimer = window.setTimeout(typeNextLine, 450);

    return () => {
      cancelled = true;
      window.clearTimeout(startTimer);
      window.clearTimeout(timer);
    };
  }, [reducedMotion]);

  const completedLines = LINES.slice(0, typedCount);
  const activeLine = LINES[typedCount];
  const finished = typedCount >= LINES.length;

  return (
    <div
      className="terminal"
      role="img"
      aria-label="Animated terminal profile: Karneish S, cybersecurity analyst based in Puducherry, India. Open to work. SIEM monitoring, vulnerability assessment, and incident response ready."
    >
      <div className="terminal__bar" aria-hidden="true">
        <span className="terminal__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="terminal__title">karneish@sec — zsh</span>
        <span className="terminal__lock">ENCRYPTED</span>
      </div>

      <div className="terminal__body" aria-hidden="true">
        {completedLines.map((line, index) => (
          <TerminalLine key={`${line.text}-${index}`} line={line} />
        ))}
        {activeLine ? <TerminalLine line={{ ...activeLine, text: partial }} typing /> : null}
        {finished ? (
          <div className="term-line term-line--cmd">
            <span className="term-prompt">karneish@sec:~$</span>
            <span className="term-cursor" />
          </div>
        ) : null}
      </div>

      <div className="terminal__foot" aria-hidden="true">
        <span className="terminal__status">
          <span className="terminal__pulse" /> SESSION SECURE
        </span>
        <span>AES-256 · TLS 1.3</span>
      </div>
    </div>
  );
}
