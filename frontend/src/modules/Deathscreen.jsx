import React, { useState, useEffect } from 'react';
import { Skull, Heart, Clock, Phone } from 'lucide-react';

export default function Deathscreen() {
  const [time, setTime] = useState(180);
  useEffect(() => { const t = setInterval(() => setTime(x => Math.max(0, x - 1)), 1000); return () => clearInterval(t); }, []);
  const mm = String(Math.floor(time / 60)).padStart(2, '0');
  const ss = String(time % 60).padStart(2, '0');

  return (
    <div data-testid="death-root" className="absolute inset-0 flex flex-col items-center justify-center sv-anim-pop"
      style={{ background: 'radial-gradient(60% 80% at 50% 50%, rgba(0,0,0,0.85), rgba(0,0,0,0.95))' }}>
      <div className="text-center" style={{ maxWidth: 720 }}>
        <Skull size={88} color="var(--st-danger)" className="mx-auto mb-6" style={{ filter: 'drop-shadow(0 0 24px rgba(255,71,87,0.5))' }}/>
        <div className="sv-eyebrow mb-2" style={{ color: 'var(--st-danger)', fontSize: 11 }}>Du wurdest schwer verletzt</div>
        <div className="font-display uppercase leading-none mb-4" style={{ fontSize: 88, color: 'var(--tx-primary)', textShadow: '0 4px 32px rgba(255,71,87,0.4)' }}>
          Wasted
        </div>
        <p className="text-[14px] mb-8" style={{ color: 'var(--tx-secondary)', maxWidth: 480, margin: '0 auto 32px' }}>
          Bleib ruhig liegen. Sanitäter sind unterwegs. Du kannst auch <span style={{ color: 'var(--ac-primary)', fontWeight: 600 }}>respawnen</span>, verlierst dabei aber Geld.
        </p>

        <div className="flex items-center justify-center gap-5 mb-8">
          <div className="sv-card flex flex-col items-center" style={{ padding: '14px 28px' }}>
            <Clock size={14} color="var(--ac-primary)" className="mb-1.5" />
            <div className="font-mono text-[24px] font-bold leading-none">{mm}:{ss}</div>
            <div className="sv-eyebrow mt-1" style={{ color: 'var(--tx-muted)' }}>Bis Respawn</div>
          </div>
          <div className="sv-card flex flex-col items-center" style={{ padding: '14px 28px' }}>
            <Heart size={14} color="var(--st-danger)" className="mb-1.5" />
            <div className="font-mono text-[24px] font-bold leading-none">0<span className="text-[14px]">%</span></div>
            <div className="sv-eyebrow mt-1" style={{ color: 'var(--tx-muted)' }}>Gesundheit</div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3">
          <button data-testid="dx-medic-btn" className="sv-btn"><Phone size={13} /> Sanitäter rufen</button>
          <button data-testid="dx-respawn-btn" className="sv-btn sv-btn-danger sv-btn-lg">Respawn (−500 $)</button>
        </div>
      </div>
    </div>
  );
}
