import React, { useState, useEffect, useRef } from 'react';
import { Fuel as FuelIcon, Loader, Check } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const PRICE_PER_L = 1.85;

export default function Fuel({ onClose }) {
  const [target, setTarget] = useState(50);
  const [current, setCurrent] = useState(20);
  const [pumping, setPumping] = useState(false);
  const [cost, setCost] = useState(0);
  const timer = useRef(null);

  useEffect(() => () => clearInterval(timer.current), []);

  const start = () => {
    if (pumping) return;
    setPumping(true); setCost(0);
    timer.current = setInterval(() => {
      setCurrent(c => {
        if (c >= target) { clearInterval(timer.current); setPumping(false); return c; }
        setCost(co => co + 0.25 * PRICE_PER_L);
        return Math.min(target, c + 0.25);
      });
    }, 30);
  };

  return (
    <PanelFrame icon={FuelIcon} eyebrow="Shell · Tankstelle" title="Re fuel" onClose={onClose} width="640px">
      <div className="text-center mb-5">
        <div className="relative inline-flex flex-col items-center justify-center mb-5" style={{ width: 180, height: 180 }}>
          <svg width="180" height="180" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--bd-default)" strokeWidth="5" />
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--ac-primary)"
              strokeWidth="5" strokeLinecap="round"
              strokeDasharray={`${(current / 100) * 264} 264`}
              transform="rotate(-90 50 50)"
              style={{ filter: 'drop-shadow(0 0 12px var(--ac-primary-glow))', transition: 'stroke-dasharray 0.3s' }}/>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <FuelIcon size={20} color="var(--ac-primary)" className="mb-1" />
            <div className="font-display text-[44px] leading-none">{Math.round(current)}<span className="text-[20px]">L</span></div>
            <div className="sv-eyebrow mt-1">{pumping ? 'TANKEN…' : 'STAND'}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {[25, 50, 75].map(v => (
            <button key={v} onClick={() => setTarget(v)} data-testid={`fl-q-${v}`}
              className="sv-btn"
              style={{
                background: target === v ? 'rgba(212,255,58,0.12)' : 'var(--bg-raised)',
                borderColor: target === v ? 'rgba(212,255,58,0.4)' : 'var(--bd-default)'
              }}>{v} L</button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="sv-card" style={{ padding: 12 }}>
            <div className="sv-eyebrow mb-1" style={{ color: 'var(--tx-muted)' }}>Preis / L</div>
            <div className="font-mono font-bold text-[16px]">{PRICE_PER_L.toFixed(2)} $</div>
          </div>
          <div className="sv-card" style={{ padding: 12 }}>
            <div className="sv-eyebrow mb-1" style={{ color: 'var(--tx-muted)' }}>Bisher</div>
            <div className="font-mono font-bold text-[16px]" style={{ color: 'var(--ac-primary)' }}>{cost.toFixed(2)} $</div>
          </div>
        </div>

        <button data-testid="fl-start-btn" onClick={start} disabled={pumping || current >= target} className="sv-btn sv-btn-primary sv-btn-lg w-full">
          {pumping ? <><Loader size={14} className="sv-spin" />Tankt…</> : <><Check size={14} />Tanken starten</>}
        </button>
      </div>
    </PanelFrame>
  );
}
