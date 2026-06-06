import React, { useState, useEffect } from 'react';
import { Sprout, Wheat, Apple, TreePine, Carrot, Cherry, Trash2, Hand, Droplet } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

/**
 * Farming — Original-Referenz: 12 Felder im Grid, jedes Feld hat State
 *   (empty | planted | growing | ready), Saat-Auswahl unten, Aktionen pro Feld
 */
const SEEDS = [
  { id: 'wheat',  l: 'Weizen',   icon: Wheat,    time: 30, price: 12, color: '#ffb83d' },
  { id: 'apple',  l: 'Äpfel',    icon: Apple,    time: 45, price: 18, color: '#ff4757' },
  { id: 'carrot', l: 'Möhren',   icon: Carrot,   time: 20, price: 8,  color: '#ff6b3d' },
  { id: 'cherry', l: 'Kirschen', icon: Cherry,   time: 50, price: 22, color: '#ff4d8d' },
  { id: 'tree',   l: 'Holz',     icon: TreePine, time: 90, price: 45, color: '#3bd671' },
];

const NOW = () => Date.now();

export default function Farming({ onClose }) {
  const [seed, setSeed] = useState(SEEDS[0]);
  const [plots, setPlots] = useState(() => Array(12).fill({ state: 'empty' }));
  const [stock, setStock] = useState({});
  const [tick, setTick] = useState(0);

  useEffect(() => { const t = setInterval(() => setTick(x => x + 1), 1000); return () => clearInterval(t); }, []);

  const plant = (i) => setPlots(ps => ps.map((p, idx) => idx === i && p.state === 'empty' ? { state: 'growing', seed, plantedAt: NOW() } : p));
  const water = (i) => setPlots(ps => ps.map((p, idx) => idx === i && p.state === 'growing' ? { ...p, plantedAt: p.plantedAt - 5000 } : p));
  const harvest = (i) => {
    const p = plots[i]; if (p.state !== 'ready') return;
    setPlots(ps => ps.map((pp, idx) => idx === i ? { state: 'empty' } : pp));
    setStock(s => ({ ...s, [p.seed.id]: (s[p.seed.id] || 0) + Math.ceil(Math.random() * 3 + 2) }));
  };
  const clear = (i) => setPlots(ps => ps.map((p, idx) => idx === i ? { state: 'empty' } : p));

  // Update growth state
  useEffect(() => {
    setPlots(ps => ps.map(p => p.state === 'growing' && NOW() - p.plantedAt >= p.seed.time * 1000 ? { ...p, state: 'ready' } : p));
  }, [tick]);

  const sellAll = () => setStock({});
  const totalSell = Object.entries(stock).reduce((a, [id, n]) => a + n * SEEDS.find(s => s.id === id).price, 0);

  return (
    <PanelFrame icon={Sprout} eyebrow="Landwirtschaft · Plots" title="Farm ing" onClose={onClose} width="980px" maxHeight="84vh">
      <div className="grid gap-4" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
        {/* Plots grid */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="sv-eyebrow">Felder · {plots.filter(p => p.state !== 'empty').length} / {plots.length} bepflanzt</div>
            <div className="text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>Klick = pflanzen · 💧 = wässern · ⛏ = ernten</div>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {plots.map((p, i) => {
              const isEmpty = p.state === 'empty';
              const isGrowing = p.state === 'growing';
              const isReady = p.state === 'ready';
              const Icon = p.seed?.icon;
              const elapsed = isGrowing ? Math.min(1, (NOW() - p.plantedAt) / (p.seed.time * 1000)) : isReady ? 1 : 0;
              return (
                <div key={i} className="sv-card sv-card-interactive aspect-square flex flex-col items-center justify-center p-2 relative"
                  style={{
                    background: isReady ? 'linear-gradient(180deg, rgba(212,255,58,0.10), transparent)' : 'var(--bg-raised)',
                    borderColor: isReady ? 'rgba(212,255,58,0.5)' : isGrowing ? `${p.seed.color}55` : 'var(--bd-subtle)',
                    boxShadow: isReady ? 'inset 0 0 18px rgba(212,255,58,0.10), 0 0 16px rgba(212,255,58,0.15)' : 'none',
                  }}
                  onClick={() => isEmpty && plant(i)}
                  data-testid={`fm-p-${i}`}>
                  {isEmpty && <span className="text-[10px]" style={{ color: 'var(--tx-faint)' }}>Leer · klicken</span>}
                  {!isEmpty && (
                    <>
                      <Icon size={28} color={isReady ? 'var(--ac-primary)' : p.seed.color} strokeWidth={1.6} style={{ opacity: isReady ? 1 : 0.6 }} />
                      <div className="text-[9px] font-mono font-bold mt-1" style={{ color: isReady ? 'var(--ac-primary)' : 'var(--tx-secondary)' }}>{isReady ? 'BEREIT' : `${Math.round(elapsed * 100)}%`}</div>
                      <div className="absolute bottom-1 left-1 right-1" style={{ height: 2, background: 'var(--bg-base)', borderRadius: 1 }}>
                        <div style={{ width: `${elapsed * 100}%`, height: '100%', background: isReady ? 'var(--ac-primary)' : p.seed.color, borderRadius: 1 }}/>
                      </div>
                      <div className="absolute top-0.5 right-0.5 flex gap-0.5">
                        {isGrowing && <button onClick={(e) => { e.stopPropagation(); water(i); }} className="flex items-center justify-center" style={{ width: 16, height: 16, borderRadius: 3, background: 'var(--bg-base)', color: 'var(--ac-cool)' }}><Droplet size={9}/></button>}
                        {isReady && <button onClick={(e) => { e.stopPropagation(); harvest(i); }} className="flex items-center justify-center" style={{ width: 16, height: 16, borderRadius: 3, background: 'var(--ac-primary)', color: '#0a0b0e' }}><Hand size={9}/></button>}
                        <button onClick={(e) => { e.stopPropagation(); clear(i); }} className="flex items-center justify-center" style={{ width: 16, height: 16, borderRadius: 3, background: 'var(--bg-base)', color: 'var(--st-danger)' }}><Trash2 size={9}/></button>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Seed selector + stock */}
        <div>
          <div className="sv-eyebrow mb-2">Saatgut auswählen</div>
          <div className="space-y-1.5 mb-4">
            {SEEDS.map(s => (
              <button key={s.id} onClick={() => setSeed(s)} data-testid={`fm-s-${s.id}`}
                className={`sv-card sv-card-interactive w-full flex items-center gap-3 ${seed.id === s.id ? 'sv-card-active' : ''}`} style={{ padding: 10 }}>
                <s.icon size={18} color={s.color} />
                <div className="flex-1 text-left">
                  <div className="text-[12px] font-bold">{s.l}</div>
                  <div className="text-[10px] font-mono" style={{ color: 'var(--tx-muted)' }}>{s.time}s · {s.price}$/St</div>
                </div>
              </button>
            ))}
          </div>

          <div className="sv-card" style={{ padding: 14 }}>
            <div className="flex items-center justify-between mb-2"><span className="sv-eyebrow">Lager · Ernte</span><span className="text-[10px] font-mono" style={{ color: 'var(--tx-muted)' }}>{Object.values(stock).reduce((a, b) => a + b, 0)} Stück</span></div>
            {Object.entries(stock).length === 0 && <div className="text-center py-3 text-[11px]" style={{ color: 'var(--tx-muted)' }}>Noch nichts geerntet</div>}
            {Object.entries(stock).map(([id, n]) => {
              const s = SEEDS.find(x => x.id === id);
              return (
                <div key={id} className="flex items-center gap-2 py-1.5" style={{ borderBottom: '1px solid var(--bd-subtle)' }}>
                  <s.icon size={13} color={s.color} />
                  <span className="text-[11.5px] flex-1">{s.l}</span>
                  <span className="font-mono text-[11px] font-bold">{n}×</span>
                  <span className="font-mono text-[11px]" style={{ color: 'var(--ac-primary)' }}>{(n * s.price).toLocaleString('de-DE')}$</span>
                </div>
              );
            })}
            <div className="flex items-center justify-between mt-3 pt-2" style={{ borderTop: '1px solid var(--bd-default)' }}>
              <span className="sv-eyebrow">Erlös</span>
              <span className="font-display text-[20px] leading-none"><Money value={totalSell} /></span>
            </div>
            <button data-testid="fm-sell" onClick={sellAll} disabled={!totalSell} className="sv-btn sv-btn-primary w-full mt-3" style={{ opacity: totalSell ? 1 : 0.4 }}>Alles verkaufen</button>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}
