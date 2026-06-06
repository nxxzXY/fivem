import React, { useState, useEffect } from 'react';
import { Flag, Crosshair, Users } from 'lucide-react';

export default function Gangwar() {
  const [score, setScore] = useState(58);
  const [time, setTime] = useState(420);

  useEffect(() => {
    const t = setInterval(() => {
      setScore(s => Math.max(15, Math.min(88, s + (Math.random() * 6 - 3))));
      setTime(t => Math.max(0, t - 1));
    }, 1500);
    return () => clearInterval(t);
  }, []);

  const mm = String(Math.floor(time / 60)).padStart(2, '0');
  const ss = String(time % 60).padStart(2, '0');

  return (
    <div data-testid="gw-root" className="flex flex-col items-center justify-center w-full sv-anim-pop">
      <div className="sv-card mb-3" style={{ padding: '8px 22px', display: 'flex', alignItems: 'center', gap: 18 }}>
        <div className="flex items-center gap-1.5">
          <Flag size={12} color="var(--ac-warm)" />
          <span className="sv-eyebrow">Territorialkampf</span>
        </div>
        <span style={{ color: 'var(--tx-faint)' }}>·</span>
        <span className="font-mono text-[12px]" style={{ color: 'var(--tx-secondary)' }}>Grove Street</span>
        <span style={{ color: 'var(--tx-faint)' }}>·</span>
        <span className="font-mono text-[12px] font-bold" style={{ color: 'var(--ac-primary)' }}>{mm}:{ss}</span>
      </div>

      <div className="sv-panel" style={{ padding: 28, width: 640 }}>
        <div className="grid grid-cols-3 items-center gap-4 mb-5">
          <div className="text-center">
            <div className="sv-tag mb-2 mx-auto" style={{ borderColor: 'rgba(255,71,87,0.4)', color: 'var(--st-danger)', background: 'rgba(255,71,87,0.08)' }}>BALLAS</div>
            <div className="font-display text-[36px] leading-none" style={{ color: 'var(--st-danger)' }}>{Math.round(score)}%</div>
            <div className="text-[10px] font-mono mt-1" style={{ color: 'var(--tx-muted)' }}>Angreifer</div>
          </div>
          <div className="text-center">
            <Users size={26} className="mx-auto mb-1" color="var(--ac-primary)" />
            <div className="sv-eyebrow">vs</div>
          </div>
          <div className="text-center">
            <div className="sv-tag sv-tag-success mb-2 mx-auto">FAMILIES</div>
            <div className="font-display text-[36px] leading-none" style={{ color: 'var(--st-success)' }}>{100 - Math.round(score)}%</div>
            <div className="text-[10px] font-mono mt-1" style={{ color: 'var(--tx-muted)' }}>Verteidiger</div>
          </div>
        </div>

        <div className="relative" style={{ height: 14, background: 'var(--bg-base)', borderRadius: 99, overflow: 'hidden', border: '1px solid var(--bd-default)' }}>
          <div className="absolute inset-y-0 left-0" style={{
            width: `${score}%`, background: 'linear-gradient(90deg, var(--st-danger), #ff8a98)',
            transition: 'width 1s ease', boxShadow: '0 0 12px rgba(255,71,87,0.5)',
          }}/>
          <div className="absolute inset-y-0 right-0" style={{
            width: `${100 - score}%`, background: 'linear-gradient(90deg, #5af0a3, var(--st-success))',
            transition: 'width 1s ease', boxShadow: '0 0 12px rgba(59,214,113,0.4)',
          }}/>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-5">
          <Stat icon={Crosshair} label="Kills" v="14" color="var(--ac-primary)" />
          <Stat icon={Users} label="Aktiv" v="12 / 18" color="var(--ac-cool)" />
          <Stat icon={Flag} label="Punkte" v={(Math.round(score * 12))} color="var(--ac-warm)" />
        </div>

        <div className="text-center mt-5 text-[12px]" style={{ color: 'var(--tx-secondary)' }}>
          {score > 55 ? 'Ballas erobern das Gebiet…' : score < 45 ? 'Families verteidigen erfolgreich…' : 'Umkämpft · Gleichstand!'}
        </div>
      </div>
    </div>
  );
}

const Stat = ({ icon: Icon, label, v, color }) => (
  <div className="sv-card flex items-center gap-2.5" style={{ padding: 12 }}>
    <Icon size={14} color={color} />
    <div>
      <div className="sv-eyebrow" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>{label}</div>
      <div className="font-mono font-bold text-[14px]" style={{ color }}>{v}</div>
    </div>
  </div>
);
