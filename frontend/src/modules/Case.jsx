import React, { useState, useEffect, useRef } from 'react';
import { Package, Crosshair, Watch, Car as CarIcon, Diamond, Coins, Gem, Loader } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

/**
 * Case — Original-Referenz: Loot Crate mit horizontaler Roulette-Spin-Lane,
 *   Pointer in der Mitte, Items unterschiedlicher Rarity, Inventar-Übersicht unten
 */
const BOXES = [
  { id: 'std',  l: 'Standard',  price: 250,    color: '#6e8eff' },
  { id: 'prem', l: 'Premium',   price: 1500,   color: 'var(--ac-primary)' },
  { id: 'gold', l: 'Golden',    price: 5000,   color: '#ffb83d' },
  { id: 'leg',  l: 'Legendary', price: 25000,  color: 'var(--ac-pink)' },
];
const RARITY = {
  common: { c: '#9ca3af', l: 'COMMON' },
  rare:   { c: '#6e8eff', l: 'RARE' },
  epic:   { c: '#a78bfa', l: 'EPIC' },
  legend: { c: '#ffb83d', l: 'LEGENDARY' },
  mythic: { c: 'var(--ac-pink)', l: 'MYTHIC' },
};
const PRIZES = [
  { l: '$500',         icon: Coins,     r: 'common' },
  { l: 'Pistole',      icon: Crosshair, r: 'rare' },
  { l: 'Rolex',        icon: Watch,     r: 'epic' },
  { l: 'Goldbarren',   icon: Coins,     r: 'epic' },
  { l: 'Diamant',      icon: Diamond,   r: 'legend' },
  { l: 'Smaragd',      icon: Gem,       r: 'legend' },
  { l: 'Sultan RS',    icon: CarIcon,   r: 'mythic' },
];

export default function Case({ onClose }) {
  const [sel, setSel] = useState(BOXES[1]);
  const [spinning, setSpinning] = useState(false);
  const [offset, setOffset] = useState(0);
  const [won, setWon] = useState(null);
  const [inv, setInv] = useState([]);
  const laneRef = useRef(null);

  const lane = Array.from({ length: 40 }, (_, i) => PRIZES[i % PRIZES.length]);

  const spin = () => {
    if (spinning) return;
    setSpinning(true); setWon(null);
    const winIdx = 32 + Math.floor(Math.random() * 4);
    setOffset(-(winIdx * 112) + 224);
    setTimeout(() => {
      const w = lane[winIdx];
      setWon(w); setInv(p => [w, ...p].slice(0, 6)); setSpinning(false);
    }, 4200);
  };

  return (
    <PanelFrame icon={Package} eyebrow="Loot Crate · Roulette" title="Mystery cases" onClose={onClose} width="900px">
      {/* Box selector */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {BOXES.map(b => (
          <button key={b.id} data-testid={`cs-${b.id}`} onClick={() => setSel(b)} disabled={spinning}
            className={`sv-card sv-card-interactive flex items-center gap-3 ${sel.id === b.id ? 'sv-card-active' : ''}`} style={{ padding: 12 }}>
            <Package size={26} color={b.color} />
            <div className="text-left flex-1">
              <div className="text-[12px] font-bold">{b.l}</div>
              <div className="text-[10.5px] font-mono font-bold" style={{ color: b.color }}>{b.price.toLocaleString('de-DE')}$</div>
            </div>
          </button>
        ))}
      </div>

      {/* Spin lane */}
      <div className="relative mb-4 overflow-hidden" style={{
        height: 130, borderRadius: 12,
        background: 'linear-gradient(180deg, var(--bg-base), var(--bg-raised))',
        border: '1px solid var(--bd-default)',
      }}>
        <div ref={laneRef} className="flex absolute top-1/2 -translate-y-1/2" style={{
          left: 0, gap: 12,
          transform: `translateY(-50%) translateX(${offset}px)`,
          transition: spinning ? 'transform 4s cubic-bezier(0.2,0.8,0.2,1)' : 'none',
        }}>
          {lane.map((p, i) => (
            <div key={i} className="flex flex-col items-center justify-center shrink-0" style={{
              width: 100, height: 100, borderRadius: 10,
              background: `linear-gradient(180deg, ${RARITY[p.r].c}28, transparent)`,
              border: `2px solid ${RARITY[p.r].c}66`, color: RARITY[p.r].c,
            }}>
              <p.icon size={36} strokeWidth={1.5} />
              <span className="text-[9px] font-bold mt-1 text-center">{p.l}</span>
            </div>
          ))}
        </div>
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-full w-[2px]" style={{
          background: 'var(--ac-primary)', boxShadow: '0 0 12px var(--ac-primary-glow)',
        }}/>
        <div className="absolute top-1 left-1/2 -translate-x-1/2" style={{
          width: 0, height: 0, borderLeft: '6px solid transparent', borderRight: '6px solid transparent', borderTop: '8px solid var(--ac-primary)',
        }}/>
      </div>

      {won && (
        <div className="sv-card sv-anim-pop flex items-center gap-3 mb-4" style={{ padding: 14, borderColor: RARITY[won.r].c, background: `linear-gradient(90deg, ${RARITY[won.r].c}18, transparent)` }}>
          <won.icon size={28} color={RARITY[won.r].c} />
          <div className="flex-1">
            <div className="sv-eyebrow" style={{ color: RARITY[won.r].c }}>{RARITY[won.r].l}</div>
            <div className="font-display text-[20px] uppercase leading-none mt-1">{won.l}</div>
          </div>
        </div>
      )}

      <button data-testid="cs-open" onClick={spin} disabled={spinning} className="sv-btn sv-btn-primary sv-btn-lg w-full mb-4">
        {spinning ? <><Loader size={14} className="sv-spin" /> Spinnt…</> : <><Package size={14} /> Öffnen für {sel.price.toLocaleString('de-DE')}$</>}
      </button>

      {/* Inventory */}
      <div>
        <div className="sv-eyebrow mb-2">Letzte Gewinne</div>
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 6 }).map((_, i) => {
            const it = inv[i];
            return (
              <div key={i} className="sv-card flex flex-col items-center justify-center aspect-square" style={{ padding: 8, borderColor: it ? RARITY[it.r].c + '66' : 'var(--bd-subtle)' }}>
                {it ? (<><it.icon size={20} color={RARITY[it.r].c}/><span className="text-[9px] mt-1 text-center" style={{ color: 'var(--tx-secondary)' }}>{it.l}</span></>) : (<span className="text-[9px]" style={{ color: 'var(--tx-faint)' }}>—</span>)}
              </div>
            );
          })}
        </div>
      </div>
    </PanelFrame>
  );
}
