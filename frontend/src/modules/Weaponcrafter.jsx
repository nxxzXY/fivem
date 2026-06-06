import React, { useState } from 'react';
import { Crosshair, Loader, Wrench, Check } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const RECIPES = [
  { id: 'pistol',  name: 'Pistole',       time: 8,  mats: [['Stahlteil', 3, 3], ['Lauf', 1, 1], ['Magazin', 1, 0]] },
  { id: 'smg',     name: 'SMG',           time: 14, mats: [['Stahlteil', 6, 6], ['Lauf', 1, 1], ['Feder', 2, 1]] },
  { id: 'carbine', name: 'Carbine Rifle', time: 18, mats: [['Stahlteil', 8, 8], ['Lauf', 2, 2], ['Schaft', 1, 1]] },
  { id: 'shotgun', name: 'Schrotflinte',  time: 16, mats: [['Stahlteil', 5, 4], ['Lauf', 1, 1]] },
];

export default function Weaponcrafter({ onClose }) {
  const [sel, setSel] = useState(RECIPES[0]);
  const [crafting, setCrafting] = useState(false);
  const [pct, setPct] = useState(0);
  const ok = sel.mats.every(([,n,h]) => h >= n);

  const craft = () => {
    if (!ok || crafting) return;
    setCrafting(true); setPct(0);
    const t = setInterval(() => setPct(p => {
      if (p >= 100) { clearInterval(t); setCrafting(false); return 100; }
      return p + 100 / (sel.time * 5);
    }), 200);
  };

  return (
    <PanelFrame icon={Crosshair} eyebrow="Untergrund · Werkstatt" title="Waffen schmiede" onClose={onClose} width="900px">
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1.4fr' }}>
        <div>
          <div className="sv-eyebrow mb-3">Rezepte</div>
          <div className="space-y-2">
            {RECIPES.map(r => (
              <button key={r.id} data-testid={`wc-${r.id}`} onClick={() => setSel(r)}
                className={`sv-card sv-card-interactive w-full ${sel.id === r.id ? 'sv-card-active' : ''}`} style={{ padding: 12 }}>
                <div className="flex items-center gap-3">
                  <Crosshair size={20} color="var(--ac-primary)" />
                  <div className="flex-1 text-left">
                    <div className="text-[13px] font-bold">{r.name}</div>
                    <div className="text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>{r.time}s · {r.mats.length} Mats</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
        <div className="sv-card" style={{ padding: 22 }}>
          <div className="relative flex items-center justify-center mb-5" style={{ height: 140, borderRadius: 10, background: 'linear-gradient(135deg, rgba(255,71,87,0.10), transparent)', border: '1px solid var(--bd-subtle)' }}>
            <Crosshair size={72} color={ok ? 'var(--ac-primary)' : 'var(--tx-muted)'} strokeWidth={1.2} style={{ filter: 'drop-shadow(0 0 18px var(--ac-primary-glow))' }}/>
            {crafting && <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(0,0,0,0.5)' }}><Loader size={40} className="sv-spin" color="var(--ac-primary)" /></div>}
          </div>
          <div className="font-display text-[26px] uppercase leading-none mb-4">{sel.name}</div>

          <div className="sv-eyebrow mb-2">Material-Bedarf</div>
          <div className="space-y-1.5 mb-4">
            {sel.mats.map(([n, need, have], i) => (
              <div key={i} className="flex items-center justify-between px-3 py-2 rounded-md" style={{ background: have >= need ? 'rgba(59,214,113,0.06)' : 'rgba(255,71,87,0.06)', border: `1px solid ${have >= need ? 'rgba(59,214,113,0.2)' : 'rgba(255,71,87,0.25)'}` }}>
                <span className="text-[12px]">{n}</span>
                <span className="font-mono text-[11.5px] font-bold" style={{ color: have >= need ? 'var(--st-success)' : 'var(--st-danger)' }}>{have} / {need}</span>
              </div>
            ))}
          </div>

          <div className="sv-progress mb-3"><div className="sv-progress-bar" style={{ width: `${pct}%` }}/></div>
          <button data-testid="wc-craft" onClick={craft} disabled={!ok || crafting} className="sv-btn sv-btn-primary sv-btn-lg w-full" style={{ opacity: ok ? 1 : 0.4 }}>
            {crafting ? <><Loader size={13} className="sv-spin" /> Schmiedet…</> : <><Wrench size={13} /> Schmieden</>}
          </button>
        </div>
      </div>
    </PanelFrame>
  );
}
