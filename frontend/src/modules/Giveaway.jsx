import React, { useState, useEffect } from 'react';
import { Gift, Users, Trophy, Timer } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

export default function Giveaway({ onClose }) {
  const [joined, setJoined] = useState(false);
  const [count, setCount] = useState(42);
  const [seconds, setSeconds] = useState(127);

  useEffect(() => {
    const t = setInterval(() => {
      setCount(c => c + Math.floor(Math.random() * 2));
      setSeconds(s => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <PanelFrame icon={Gift} eyebrow="Server Event" title="Give away" onClose={onClose} width="560px">
      <div className="text-center py-3">
        <Gift size={56} color="var(--ac-primary)" className="mx-auto mb-3" style={{ filter: 'drop-shadow(0 8px 24px var(--ac-primary-glow))' }}/>
        <div className="font-display text-[36px] uppercase leading-none mb-3"><Money value={50000} /></div>
        <div className="sv-eyebrow mb-1" style={{ color: 'var(--tx-muted)' }}>Hauptpreis · Gestiftet von</div>
        <div className="text-[13px] mb-5" style={{ color: 'var(--tx-secondary)' }}>M. Torres · Maze Bank CEO</div>

        <div className="grid grid-cols-3 gap-2 mb-5">
          <div className="sv-card" style={{ padding: 12 }}>
            <Users size={14} className="mx-auto mb-1" color="var(--ac-cool)" />
            <div className="font-mono font-bold text-[16px]">{count}</div>
            <div className="sv-eyebrow mt-1" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>Teilnehmer</div>
          </div>
          <div className="sv-card" style={{ padding: 12 }}>
            <Timer size={14} className="mx-auto mb-1" color="var(--ac-warm)" />
            <div className="font-mono font-bold text-[16px]">{Math.floor(seconds/60)}:{String(seconds%60).padStart(2,'0')}</div>
            <div className="sv-eyebrow mt-1" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>Verbleibend</div>
          </div>
          <div className="sv-card" style={{ padding: 12 }}>
            <Trophy size={14} className="mx-auto mb-1" color="var(--ac-primary)" />
            <div className="font-mono font-bold text-[16px]">1</div>
            <div className="sv-eyebrow mt-1" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>Gewinner</div>
          </div>
        </div>

        <button data-testid="gv-join-btn" onClick={() => setJoined(j => !j)}
          className={joined ? "sv-btn w-full sv-btn-lg" : "sv-btn sv-btn-primary w-full sv-btn-lg"}
          style={joined ? { borderColor: 'rgba(59,214,113,0.4)', color: 'var(--st-success)' } : {}}>
          {joined ? '✓ Teilgenommen' : 'Teilnehmen · gratis'}
        </button>
        <p className="text-[10.5px] mt-3" style={{ color: 'var(--tx-muted)' }}>Gewinnchance: 1 zu {count}</p>
      </div>
    </PanelFrame>
  );
}
