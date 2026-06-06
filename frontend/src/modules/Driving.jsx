import React, { useEffect, useState } from 'react';
import { CarFront, Navigation, Gauge, Compass } from 'lucide-react';

/** Driving HUD — minimaler Overlay: Tacho-Ring, Kompass, Distanz-Indikator */
export default function Driving() {
  const [speed, setSpeed] = useState(82);
  const [heading, setHeading] = useState(124);
  useEffect(() => {
    const t = setInterval(() => {
      setSpeed(s => Math.max(0, Math.min(220, s + (Math.random() - 0.45) * 10)));
      setHeading(h => (h + 1) % 360);
    }, 200);
    return () => clearInterval(t);
  }, []);
  const dir = heading > 315 || heading <= 45 ? 'N' : heading <= 135 ? 'O' : heading <= 225 ? 'S' : 'W';
  return (
    <div data-testid="dr-root" className="absolute inset-0" style={{ pointerEvents: 'none' }}>
      <div className="absolute top-1/2 -translate-y-1/2 flex items-center gap-3" style={{ right: 60, pointerEvents: 'auto' }}>
        <div className="sv-card relative flex items-center justify-center" style={{ width: 140, height: 140, padding: 0 }}>
          <svg width="140" height="140" viewBox="0 0 100 100" className="absolute">
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--bd-default)" strokeWidth="3"/>
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--ac-primary)" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${(speed/220)*264} 264`} transform="rotate(-90 50 50)" style={{ filter: 'drop-shadow(0 0 8px var(--ac-primary-glow))', transition: 'stroke-dasharray 0.2s' }}/>
          </svg>
          <div className="text-center">
            <div className="font-display text-[42px] leading-none" style={{ color: 'var(--ac-primary)' }}>{Math.round(speed)}</div>
            <div className="sv-eyebrow mt-1">km/h</div>
          </div>
        </div>
        <div className="sv-card relative flex flex-col items-center justify-center" style={{ width: 96, height: 96, padding: 0 }}>
          <Compass size={56} color="var(--ac-cool)" style={{ transform: `rotate(${heading}deg)`, transition: 'transform 0.2s' }}/>
          <div className="absolute" style={{ top: 6 }}>
            <span className="font-display text-[14px]" style={{ color: 'var(--ac-primary)' }}>{dir}</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 sv-card flex items-center gap-3" style={{ padding: '10px 18px', pointerEvents: 'auto' }}>
        <Navigation size={14} color="var(--ac-primary)"/>
        <span className="text-[12px]" style={{ color: 'var(--tx-secondary)' }}>In 200m</span>
        <span className="text-[12px] font-bold">rechts abbiegen</span>
        <span className="sv-tag sv-tag-primary" style={{ marginLeft: 8 }}>2.1 km</span>
      </div>
    </div>
  );
}
