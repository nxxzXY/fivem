import React, { useState, useEffect } from 'react';
import { Flag, Crosshair, Users, Shield } from 'lucide-react';

/**
 * Gangwar — HUD-Overlay (oben am Bildschirm) wie Referenz
 * Original (modules/gangwar.js): kompakter Stripe oben mit Score-Bar links/rechts,
 *   Faction-Logos, Timer in der Mitte, Status-Text darunter
 */
export default function Gangwar() {
  const [score, setScore] = useState(58);
  const [time, setTime] = useState(420);

  useEffect(() => {
    const t = setInterval(() => {
      setScore(s => Math.max(15, Math.min(88, s + (Math.random() * 6 - 3))));
      setTime(t => Math.max(0, t - 1));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const mm = String(Math.floor(time / 60)).padStart(2, '0');
  const ss = String(time % 60).padStart(2, '0');
  const status = score > 55 ? 'Ballas erobern…' : score < 45 ? 'Families verteidigen…' : 'Umkämpft · Gleichstand!';

  return (
    <div data-testid="gw-root" className="absolute" style={{ top: 32, left: '50%', transform: 'translateX(-50%)', pointerEvents: 'auto', width: 720 }}>
      <div className="sv-card sv-anim-pop" style={{ padding: '14px 22px', background: 'linear-gradient(180deg, rgba(20,23,29,0.95), rgba(14,16,20,0.95))' }}>
        {/* Top row: faction tags + timer */}
        <div className="grid items-center mb-3" style={{ gridTemplateColumns: '1fr auto 1fr' }}>
          <div className="flex items-center gap-2 justify-start">
            <Crosshair size={14} color="var(--st-danger)" />
            <div>
              <div className="font-display text-[15px] leading-none uppercase" style={{ color: 'var(--st-danger)' }}>Ballas</div>
              <div className="text-[9px] font-mono" style={{ color: 'var(--tx-muted)' }}>Angreifer · {Math.round(score)}%</div>
            </div>
          </div>
          <div className="text-center px-4">
            <div className="sv-eyebrow mb-1" style={{ color: 'var(--ac-warm)' }}>Grove Street</div>
            <div className="font-display text-[20px] leading-none font-mono" style={{ color: 'var(--ac-primary)', textShadow: '0 0 12px var(--ac-primary-glow)' }}>{mm}:{ss}</div>
          </div>
          <div className="flex items-center gap-2 justify-end">
            <div className="text-right">
              <div className="font-display text-[15px] leading-none uppercase" style={{ color: 'var(--st-success)' }}>Families</div>
              <div className="text-[9px] font-mono" style={{ color: 'var(--tx-muted)' }}>Verteidiger · {100 - Math.round(score)}%</div>
            </div>
            <Shield size={14} color="var(--st-success)" />
          </div>
        </div>

        {/* Score bar */}
        <div className="relative mb-2" style={{ height: 10, background: 'var(--bg-base)', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--bd-subtle)' }}>
          <div className="absolute inset-y-0 left-0" style={{
            width: `${score}%`, background: 'linear-gradient(90deg, var(--st-danger), #ff8a98)',
            boxShadow: '0 0 12px rgba(255,71,87,0.5)', transition: 'width 0.8s ease',
          }}/>
          <div className="absolute inset-y-0 right-0" style={{
            width: `${100 - score}%`, background: 'linear-gradient(90deg, #5af0a3, var(--st-success))',
            boxShadow: '0 0 12px rgba(59,214,113,0.4)', transition: 'width 0.8s ease',
          }}/>
          <div className="absolute inset-y-0" style={{ left: `${score}%`, width: 2, background: 'var(--bg-base)' }}/>
        </div>

        {/* Status row */}
        <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--tx-secondary)' }}>
          <span className="flex items-center gap-1.5"><Users size={11} color="var(--tx-muted)" /> 12 / 18 aktiv</span>
          <span className="font-semibold" style={{ color: 'var(--ac-primary)' }}>{status}</span>
          <span className="flex items-center gap-1.5"><Flag size={11} color="var(--tx-muted)" /> {Math.round(score * 12)} Pkt</span>
        </div>
      </div>
    </div>
  );
}
