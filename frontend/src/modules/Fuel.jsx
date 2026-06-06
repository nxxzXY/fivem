import React, { useState, useEffect, useRef } from 'react';
import { Fuel as FIcon, X, Check } from 'lucide-react';

/**
 * Fuel — HUD-Overlay (Original-Referenz): kompakter Stripe rechts-mitte,
 *   großer Tankzeiger + Preis-Counter + 3 Mengen-Tasten + Abbrechen
 */
const PRICE = 1.85;
export default function Fuel() {
  const [target, setTarget] = useState(50);
  const [current, setCurrent] = useState(20);
  const [pumping, setPumping] = useState(false);
  const [cost, setCost] = useState(0);
  const timer = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  const start = () => {
    if (pumping) return;
    setPumping(true);
    timer.current = setInterval(() => {
      setCurrent(c => {
        if (c >= target) { clearInterval(timer.current); setPumping(false); return c; }
        setCost(co => co + 0.4 * PRICE);
        return Math.min(target, c + 0.4);
      });
    }, 60);
  };
  const stop = () => { clearInterval(timer.current); setPumping(false); };

  const liters = Math.round(current);
  return (
    <div data-testid="fl-root" className="absolute" style={{ right: 32, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'auto', width: 280 }}>
      <div className="sv-card sv-anim-pop" style={{ padding: 18 }}>
        <div className="flex items-center gap-2 mb-3">
          <FIcon size={14} color="var(--ac-primary)" />
          <span className="sv-eyebrow">Shell · Pumpe 03</span>
          {pumping && <span className="sv-tag sv-tag-success ml-auto sv-pulse" style={{ padding: '1px 5px', fontSize: 8 }}>LÄUFT</span>}
        </div>

        <div className="text-center my-4">
          <div className="font-display leading-none" style={{ fontSize: 52, color: 'var(--ac-primary)', textShadow: '0 0 18px var(--ac-primary-glow)' }}>
            {liters}<span className="text-[18px]">L</span>
          </div>
          <div className="text-[10px] font-mono mt-1" style={{ color: 'var(--tx-muted)' }}>von {target}L · {PRICE.toFixed(2)}$/L</div>
        </div>

        <div className="relative mb-4" style={{ height: 6, background: 'var(--bg-base)', borderRadius: 99, overflow: 'hidden' }}>
          <div className="absolute inset-y-0 left-0" style={{
            width: `${(current / target) * 100}%`, borderRadius: 99,
            background: 'linear-gradient(90deg, var(--ac-primary), #b3e030)',
            boxShadow: '0 0 8px var(--ac-primary-glow)', transition: 'width 0.15s linear',
          }}/>
        </div>

        <div className="grid grid-cols-3 gap-1 mb-3">
          {[25, 50, 75].map(v => (
            <button key={v} onClick={() => setTarget(v)} data-testid={`fl-q-${v}`} className="sv-btn sv-btn-sm"
              style={{ background: target === v ? 'rgba(212,255,58,0.12)' : 'var(--bg-base)', borderColor: target === v ? 'rgba(212,255,58,0.4)' : 'var(--bd-default)' }}>{v}L</button>
          ))}
        </div>

        <div className="flex items-center justify-between mb-3 px-2 py-2 rounded-md" style={{ background: 'var(--bg-base)' }}>
          <span className="sv-eyebrow" style={{ color: 'var(--tx-muted)' }}>Zwischensumme</span>
          <span className="font-mono font-bold text-[14px]" style={{ color: 'var(--ac-primary)' }}>{cost.toFixed(2)} $</span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button data-testid="fl-stop" onClick={stop} className="sv-btn"><X size={12} /> Abbrechen</button>
          <button data-testid="fl-start" onClick={start} disabled={pumping || current >= target} className="sv-btn sv-btn-primary">
            <Check size={12} /> Tanken
          </button>
        </div>
      </div>
    </div>
  );
}
