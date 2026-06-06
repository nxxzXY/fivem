import React, { useState } from 'react';
import { Wrench, Settings, Palette, Disc, Zap, Volume2, Check } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const CATS = [
  { id: 'engine', label: 'Motor',     icon: Zap,      stats: [['Performance', '+12%']] },
  { id: 'brakes', label: 'Bremsen',   icon: Disc,     stats: [['Bremsweg', '-18%']] },
  { id: 'trans',  label: 'Getriebe',  icon: Settings, stats: [['Beschleunigung', '+9%']] },
  { id: 'paint',  label: 'Lackierung',icon: Palette,  stats: [['Style', '+10%']] },
  { id: 'wheels', label: 'Felgen',    icon: Disc,     stats: [['Style', '+7%']] },
  { id: 'audio',  label: 'Soundsystem',icon: Volume2, stats: [['Bass', '+99%']] },
];
const LVL = ['Stock', 'Level 1', 'Level 2', 'Level 3', 'Level 4', 'Race'];

export default function Tuning({ onClose }) {
  const [cat, setCat] = useState(CATS[0]);
  const [level, setLevel] = useState({});
  const total = Object.values(level).reduce((a, b) => a + b * 1200, 0);

  return (
    <PanelFrame icon={Wrench} eyebrow="LS Customs · Tuning" title="Mod shop" onClose={onClose} width="980px">
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1.4fr' }}>
        <div>
          <div className="sv-eyebrow mb-3">Kategorien</div>
          <div className="space-y-1.5">
            {CATS.map(c => (
              <button key={c.id} data-testid={`tn-cat-${c.id}`} onClick={() => setCat(c)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-all text-left ${cat.id === c.id ? 'sv-card-active' : ''}`}
                style={{
                  background: cat.id === c.id ? 'rgba(212,255,58,0.08)' : 'var(--bg-raised)',
                  border: cat.id === c.id ? '1px solid rgba(212,255,58,0.4)' : '1px solid var(--bd-subtle)',
                  cursor: 'pointer'
                }}>
                <c.icon size={16} color={cat.id === c.id ? 'var(--ac-primary)' : 'var(--tx-secondary)'} />
                <span className="text-[12.5px] font-semibold flex-1">{c.label}</span>
                {level[c.id] > 0 && <span className="sv-tag sv-tag-primary" style={{ padding: '1px 5px', fontSize: 9 }}>L{level[c.id]}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="sv-card" style={{ padding: 22 }}>
          <div className="flex items-center gap-3 mb-5">
            <cat.icon size={24} color="var(--ac-primary)" />
            <div>
              <div className="sv-eyebrow">Auswahl</div>
              <div className="font-display text-[22px] uppercase leading-none">{cat.label}</div>
            </div>
          </div>

          <div className="sv-eyebrow mb-2">Tuning-Stufe</div>
          <div className="grid grid-cols-6 gap-1.5 mb-5">
            {LVL.map((l, i) => (
              <button key={i} data-testid={`tn-lvl-${i}`} onClick={() => setLevel(p => ({ ...p, [cat.id]: i }))}
                className="px-2 py-2.5 rounded-md text-[11px] font-bold text-center transition-all"
                style={{
                  background: level[cat.id] === i ? 'var(--ac-primary)' : 'var(--bg-base)',
                  color: level[cat.id] === i ? '#0a0b0e' : 'var(--tx-secondary)',
                  border: '1px solid var(--bd-subtle)', cursor: 'pointer'
                }}>{l}</button>
            ))}
          </div>

          <div className="sv-divider" />
          <div className="sv-eyebrow mb-2">Effekt</div>
          {cat.stats.map(([k, v], i) => (
            <div key={i} className="flex items-center justify-between py-2">
              <span className="text-[12px]" style={{ color: 'var(--tx-secondary)' }}>{k}</span>
              <span className="font-mono text-[14px] font-bold" style={{ color: 'var(--ac-primary)' }}>{v}</span>
            </div>
          ))}

          <div className="sv-divider" />
          <div className="flex items-center justify-between mt-1">
            <div>
              <div className="sv-eyebrow">Kosten gesamt</div>
              <div className="font-display text-[26px] leading-none mt-1"><Money value={total} /></div>
            </div>
            <button data-testid="tn-apply-btn" className="sv-btn sv-btn-primary sv-btn-lg"><Check size={14} /> Anwenden</button>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}
