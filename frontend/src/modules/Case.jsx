import React, { useState } from 'react';
import { Package, Sparkles, Loader, Crosshair, Coins, Watch, Car as CarIcon, Diamond } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const BOXES = [
  { id: 'std',   l: 'Standard Case',  price: 250,    color: '#6e8eff' },
  { id: 'prem',  l: 'Premium Case',   price: 1500,   color: 'var(--ac-primary)' },
  { id: 'gold',  l: 'Golden Case',    price: 5000,   color: '#ffb83d' },
  { id: 'leg',   l: 'Legendary',      price: 25000,  color: 'var(--ac-pink)' },
];
const PRIZES = [
  { l: 'Pistole',     icon: Crosshair, rarity: 'rare',    color: '#6e8eff' },
  { l: 'Goldbarren',  icon: Coins,     rarity: 'epic',    color: '#ffb83d' },
  { l: 'Diamant',     icon: Diamond,   rarity: 'legend',  color: 'var(--ac-pink)' },
  { l: 'Sultan RS',   icon: CarIcon,   rarity: 'mythic',  color: 'var(--ac-primary)' },
  { l: 'Rolex',       icon: Watch,     rarity: 'epic',    color: 'var(--ac-warm)' },
  { l: '$500 Cash',   icon: Coins,     rarity: 'common',  color: 'var(--tx-secondary)' },
];

export default function Case({ onClose }) {
  const [sel, setSel] = useState(BOXES[1]);
  const [opening, setOpening] = useState(false);
  const [win, setWin] = useState(null);
  const open = () => { setOpening(true); setWin(null); setTimeout(() => { setWin(PRIZES[Math.floor(Math.random()*PRIZES.length)]); setOpening(false); }, 2400); };

  return (
    <PanelFrame icon={Package} eyebrow="Loot Crate" title="Mystery cases" onClose={onClose} width="780px">
      <div className="text-center mb-5">
        <div className="relative inline-flex items-center justify-center" style={{ width: 220, height: 180 }}>
          {!win && (
            <div className={opening ? 'sv-spin' : ''} style={{
              width: 130, height: 130, borderRadius: 16,
              background: `linear-gradient(135deg, ${sel.color}33, transparent), linear-gradient(180deg, var(--bg-elevated), var(--bg-raised))`,
              border: `2px solid ${sel.color}`,
              boxShadow: `0 0 40px ${sel.color}44`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {opening ? <Sparkles size={50} color={sel.color}/> : <Package size={56} color={sel.color} strokeWidth={1.4} />}
            </div>
          )}
          {win && (
            <div className="sv-anim-pop flex flex-col items-center justify-center" style={{
              width: 130, height: 130, borderRadius: 16,
              background: `radial-gradient(circle, ${win.color}33, transparent)`,
              border: `2px solid ${win.color}`,
              boxShadow: `0 0 60px ${win.color}`,
            }}>
              <win.icon size={48} color={win.color} />
            </div>
          )}
        </div>
        {win && (
          <div className="mt-3">
            <div className="sv-tag sv-tag-primary" style={{ background: `${win.color}22`, color: win.color, borderColor: `${win.color}55` }}>{win.rarity.toUpperCase()}</div>
            <div className="font-display text-[26px] uppercase mt-2">{win.l}</div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {BOXES.map(b => (
          <button key={b.id} data-testid={`cs-${b.id}`} onClick={() => setSel(b)}
            className={`sv-card sv-card-interactive ${sel.id === b.id ? 'sv-card-active' : ''}`} style={{ padding: 12, textAlign: 'center' }}>
            <Package size={26} color={b.color} className="mx-auto mb-2"/>
            <div className="text-[11px] font-semibold">{b.l}</div>
            <div className="text-[10.5px] font-mono mt-1 font-bold" style={{ color: b.color }}>{b.price.toLocaleString('de-DE')}$</div>
          </button>
        ))}
      </div>

      <button data-testid="cs-open" onClick={open} disabled={opening} className="sv-btn sv-btn-primary sv-btn-lg w-full">
        {opening ? <><Loader size={14} className="sv-spin"/> Öffnet…</> : <><Package size={14}/> Öffnen für {sel.price.toLocaleString('de-DE')}$</>}
      </button>
    </PanelFrame>
  );
}
