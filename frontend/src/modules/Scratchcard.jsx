import React, { useState } from 'react';
import { Sparkles, Coins } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';
const SYMS = ['💰', '💎', '⭐', '🍀', '7', '🔔', '🍒'];
export default function Scratchcard({ onClose }) {
  const [grid, setGrid] = useState(() => Array(9).fill(null));
  const [scratched, setScratched] = useState(new Set());
  const [reveal, setReveal] = useState(false);
  const init = () => { setGrid(Array.from({length:9}, () => SYMS[Math.floor(Math.random()*SYMS.length)])); setScratched(new Set()); setReveal(false); };
  React.useEffect(init, []);
  const scratch = (i) => { if (reveal) return; setScratched(s => new Set([...s, i])); };
  const counts = grid.reduce((a, s) => { if (s) a[s] = (a[s]||0)+1; return a; }, {});
  const win = Object.values(counts).some(v => v >= 3);
  return (
    <PanelFrame icon={Sparkles} eyebrow="Rubbel-Los" title="Scratch card" onClose={onClose} width="500px">
      <div className="text-center">
        <div className="font-display text-[18px] uppercase mb-1">Mega Million Karte</div>
        <div className="text-[11px] mb-4" style={{ color: 'var(--tx-secondary)' }}>3 gleiche Symbole = Gewinn!</div>
        <div className="grid grid-cols-3 gap-2 mb-4 mx-auto" style={{ maxWidth: 280 }}>
          {grid.map((s, i) => (
            <button key={i} data-testid={`sc-${i}`} onClick={() => scratch(i)}
              className="sv-card flex items-center justify-center" style={{ aspectRatio: 1, padding: 0, fontSize: 32, background: scratched.has(i) || reveal ? 'var(--bg-elevated)' : 'linear-gradient(135deg, var(--ac-primary), #b3e030)' }}>
              {(scratched.has(i) || reveal) ? s : ''}
            </button>
          ))}
        </div>
        {reveal && <div className={`sv-eyebrow mb-3 ${win ? 'sv-anim-pop' : ''}`} style={{ color: win ? 'var(--st-success)' : 'var(--st-danger)' }}>{win ? '🎉 GEWONNEN!' : 'Leider verloren'}</div>}
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => setReveal(true)} className="sv-btn" data-testid="sc-reveal">Alles aufdecken</button>
          <button onClick={init} className="sv-btn sv-btn-primary" data-testid="sc-new"><Coins size={12}/> Neue Karte · 25$</button>
        </div>
      </div>
    </PanelFrame>
  );
}
