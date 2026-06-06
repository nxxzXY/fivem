import React, { useState, useEffect } from 'react';
import { Crosshair, Skull } from 'lucide-react';

const NAMES = ['M. Torres', 'A. Weber', 'S. Lopez', 'J. Carter', 'T. Becker', 'L. Frank', 'R. Sanchez', 'D. Costa', 'K. Mueller', 'P. Holland'];
const WEAPONS = ['Pistol', 'Combat Pistol', 'SMG', 'Carbine', 'AK-47', 'Pump Shotgun', 'Sniper', 'Knife'];

export default function Killfeed() {
  const [feed, setFeed] = useState(() => [randomKill(0), randomKill(1), randomKill(2)]);
  useEffect(() => {
    const t = setInterval(() => setFeed(f => [randomKill(Date.now()), ...f].slice(0, 8)), 2400);
    return () => clearInterval(t);
  }, []);

  return (
    <div data-testid="kf-root" className="absolute" style={{ top: 32, left: 32, pointerEvents: 'auto' }}>
      <div className="sv-eyebrow mb-2" style={{ color: 'var(--ac-primary)' }}>Combat Log</div>
      <div className="space-y-1.5">
        {feed.map((k, i) => (
          <div key={k.id} className="sv-card sv-anim-slide flex items-center gap-2.5" style={{
            padding: '7px 12px', opacity: 1 - i * 0.1,
            borderLeft: k.team === 'cop' ? '2px solid var(--ac-cool)' : '2px solid var(--st-danger)',
          }}>
            <span className="font-mono text-[12px] font-semibold" style={{ color: k.team === 'cop' ? 'var(--ac-cool)' : 'var(--tx-primary)' }}>{k.killer}</span>
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded" style={{ background: 'rgba(255,71,87,0.10)' }}>
              <Crosshair size={10} color="var(--st-danger)" />
              <span className="text-[10px] font-mono" style={{ color: 'var(--tx-secondary)' }}>{k.weapon}</span>
              {k.headshot && <span style={{ color: 'var(--ac-warm)', fontSize: 10, fontWeight: 700 }}>HS</span>}
            </div>
            <Skull size={10} color="var(--tx-muted)" />
            <span className="font-mono text-[12px] font-semibold" style={{ color: 'var(--tx-secondary)' }}>{k.victim}</span>
            <span className="font-mono text-[9px] ml-1" style={{ color: 'var(--tx-faint)' }}>{k.dist}m</span>
          </div>
        ))}
      </div>
    </div>
  );
}
function randomKill(id) {
  const k = NAMES[Math.floor(Math.random() * NAMES.length)];
  let v = NAMES[Math.floor(Math.random() * NAMES.length)];
  while (v === k) v = NAMES[Math.floor(Math.random() * NAMES.length)];
  return { id: `${id}-${Math.random()}`, killer: k, victim: v, weapon: WEAPONS[Math.floor(Math.random() * WEAPONS.length)], headshot: Math.random() > 0.7, dist: Math.floor(Math.random() * 180) + 5, team: Math.random() > 0.5 ? 'cop' : 'crim' };
}
