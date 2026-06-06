import React, { useState } from 'react';
import { Zap, Trophy, Timer, TrendingUp } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

export default function Driftmode({ onClose }) {
  const [score, setScore] = useState(0);
  const [mult, setMult] = useState(1);
  const [running, setRunning] = useState(false);

  React.useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setScore(s => s + Math.floor(Math.random() * 50 + 20));
      setMult(m => Math.min(8, m + 0.15));
    }, 600);
    return () => clearInterval(t);
  }, [running]);

  return (
    <PanelFrame icon={Zap} eyebrow="Drift Score System" title="Drift mode" onClose={onClose} width="640px">
      <div className="text-center">
        <div className="flex items-center justify-center mx-auto mb-3" style={{
          width: 110, height: 110, borderRadius: '50%',
          background: 'conic-gradient(from 0deg, var(--ac-warm), var(--ac-primary), var(--ac-warm))',
          padding: 4,
        }}>
          <div className="flex flex-col items-center justify-center" style={{ background: 'var(--bg-base)', width: '100%', height: '100%', borderRadius: '50%' }}>
            <span className="font-display text-[28px] leading-none" style={{ color: 'var(--ac-primary)' }}>×{mult.toFixed(1)}</span>
            <span className="sv-eyebrow mt-1">Multi</span>
          </div>
        </div>

        <div className="sv-eyebrow mb-1" style={{ color: 'var(--ac-warm)' }}>Drift Score</div>
        <div className="font-display leading-none mb-5" style={{ fontSize: 64, color: 'var(--ac-primary)', textShadow: '0 0 32px var(--ac-primary-glow)' }}>{score.toLocaleString('de-DE')}</div>

        <div className="grid grid-cols-3 gap-2 mb-5">
          <S icon={Timer} label="Zeit" v={running ? '0:42' : '0:00'}/>
          <S icon={TrendingUp} label="Bester Drift" v="2.4k"/>
          <S icon={Trophy} label="Rang" v="#14"/>
        </div>

        <button data-testid="dr-toggle" onClick={() => setRunning(r => !r)} className={running ? "sv-btn sv-btn-danger sv-btn-lg w-full" : "sv-btn sv-btn-primary sv-btn-lg w-full"}>
          {running ? 'Stoppen' : 'Drift starten'}
        </button>
      </div>
    </PanelFrame>
  );
}
const S = ({ icon: I, label, v }) => (<div className="sv-card flex flex-col items-center" style={{ padding: 10 }}><I size={13} color="var(--tx-muted)" /><div className="font-mono font-bold text-[14px] mt-1">{v}</div><div className="text-[10px]" style={{ color: 'var(--tx-muted)' }}>{label}</div></div>);
