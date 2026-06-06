import React, { useState } from 'react';
import { Layers, Phone, Wrench, Heart, ShieldHalf, Briefcase, Car, Mic } from 'lucide-react';

const SLICES = [
  { id: 'phone',    label: 'Handy',     icon: Phone,       angle: 0 },
  { id: 'inv',      label: 'Inventar',  icon: Layers,      angle: 45 },
  { id: 'fix',      label: 'Reparatur', icon: Wrench,      angle: 90 },
  { id: 'med',      label: 'Erste Hilfe',icon: Heart,      angle: 135 },
  { id: 'sec',      label: 'Schutz',    icon: ShieldHalf,  angle: 180 },
  { id: 'job',      label: 'Job-Aktion',icon: Briefcase,   angle: 225 },
  { id: 'car',      label: 'Fahrzeug',  icon: Car,         angle: 270 },
  { id: 'voice',    label: 'Voice',     icon: Mic,         angle: 315 },
];

export default function Radial() {
  const [hover, setHover] = useState(null);
  const R = 160;

  return (
    <div data-testid="radial-root" className="flex flex-col items-center justify-center sv-anim-pop">
      <div className="relative" style={{ width: R * 2 + 60, height: R * 2 + 60 }}>
        <div className="absolute rounded-full" style={{
          inset: 30, border: '1px dashed rgba(212,255,58,0.2)',
          background: 'radial-gradient(circle, rgba(212,255,58,0.04), transparent 70%)',
        }}/>
        <div className="absolute rounded-full flex items-center justify-center" style={{
          left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
          width: 110, height: 110,
          background: 'linear-gradient(135deg, var(--bg-elevated), var(--bg-raised))',
          border: '1px solid var(--bd-default)',
          boxShadow: 'inset 0 0 24px rgba(0,0,0,0.6), 0 0 40px rgba(212,255,58,0.15)',
        }}>
          <div className="text-center">
            <div className="sv-eyebrow mb-1">Aktion</div>
            <div className="font-display text-[18px] uppercase leading-none" style={{ color: hover ? 'var(--ac-primary)' : 'var(--tx-secondary)' }}>
              {hover ? SLICES.find(s => s.id === hover).label : 'Wählen'}
            </div>
          </div>
        </div>

        {SLICES.map(s => {
          const rad = (s.angle - 90) * Math.PI / 180;
          const cx = R + 30 + Math.cos(rad) * R;
          const cy = R + 30 + Math.sin(rad) * R;
          const active = hover === s.id;
          return (
            <button key={s.id} data-testid={`rad-${s.id}`}
              onMouseEnter={() => setHover(s.id)}
              onMouseLeave={() => setHover(null)}
              className="absolute flex flex-col items-center justify-center transition-all"
              style={{
                width: 76, height: 76, left: cx - 38, top: cy - 38,
                borderRadius: '50%', cursor: 'pointer',
                background: active ? 'rgba(212,255,58,0.16)' : 'var(--bg-raised)',
                border: active ? '1px solid var(--ac-primary)' : '1px solid var(--bd-default)',
                boxShadow: active ? '0 0 24px var(--ac-primary-glow)' : '0 4px 16px rgba(0,0,0,0.5)',
                transform: active ? 'scale(1.1)' : 'scale(1)',
              }}>
              <s.icon size={22} color={active ? 'var(--ac-primary)' : 'var(--tx-secondary)'} strokeWidth={1.8} />
              <span className="text-[9px] font-mono mt-1 font-bold" style={{ color: active ? 'var(--ac-primary)' : 'var(--tx-muted)' }}>{s.label}</span>
            </button>
          );
        })}
      </div>
      <div className="sv-eyebrow mt-4" style={{ color: 'var(--tx-muted)' }}>Hover · Klicken zum Auswählen</div>
    </div>
  );
}
