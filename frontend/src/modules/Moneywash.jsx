import React, { useState, useEffect, useRef } from 'react';
import { CircleDollarSign, Wallet, Loader, Check } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

export default function Moneywash({ onClose }) {
  const [amount, setAmount] = useState('');
  const [progress, setProgress] = useState(0);
  const [washing, setWashing] = useState(false);
  const [done, setDone] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => () => clearInterval(timerRef.current), []);

  const start = () => {
    const a = Number(amount);
    if (!a || washing) return;
    setWashing(true); setProgress(0);
    timerRef.current = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(timerRef.current); setWashing(false); setDone(d => d + a * 0.75); setAmount(''); return 100; }
        return p + 2;
      });
    }, 80);
  };

  const dirty = Number(amount) || 0;
  const clean = (dirty * 0.75).toFixed(0);

  return (
    <PanelFrame icon={CircleDollarSign} eyebrow="Untergrund · Finanzen" title="Geld wäsche" onClose={onClose} width="780px">
      <div className="grid grid-cols-3 gap-3">
        <Card step="01" title="Waschen">
          <input data-testid="mw-amount" type="number" className="sv-input mb-3" placeholder="Betrag …" value={amount} onChange={e => setAmount(e.target.value)} disabled={washing} />
          <div className="flex items-center justify-between mb-3 text-[11px]" style={{ color: 'var(--tx-muted)' }}>
            <span>Gebühr</span><span className="font-mono font-semibold" style={{ color: 'var(--ac-warm)' }}>25%</span>
          </div>
          <button data-testid="mw-start-btn" onClick={start} disabled={washing || !dirty} className="sv-btn sv-btn-primary w-full">
            {washing ? <><Loader size={13} className="sv-spin" />Wäsche läuft</> : <><Check size={13} />Starten</>}
          </button>
        </Card>

        <Card step="02" title="Status">
          <div className="flex flex-col items-center justify-center py-3" style={{ flex: 1 }}>
            <div className="relative" style={{ width: 110, height: 110 }}>
              <svg width="110" height="110" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" stroke="var(--bd-default)" strokeWidth="6" fill="none" />
                <circle cx="50" cy="50" r="42" stroke="var(--ac-primary)"
                  strokeWidth="6" fill="none" strokeLinecap="round"
                  strokeDasharray={`${(progress/100)*264} 264`}
                  transform="rotate(-90 50 50)"
                  style={{ filter: 'drop-shadow(0 0 8px var(--ac-primary-glow))', transition: 'stroke-dasharray 0.1s' }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="font-display text-[24px] leading-none">{progress}<span className="text-[14px]">%</span></div>
                <div className="sv-eyebrow mt-1" style={{ fontSize: 8 }}>{washing ? 'Läuft' : 'Bereit'}</div>
              </div>
            </div>
          </div>
        </Card>

        <Card step="03" title="Konto">
          <div className="mb-4">
            <div className="sv-eyebrow mb-1.5" style={{ color: 'var(--tx-muted)' }}>Schwarzgeld</div>
            <div className="font-mono text-[18px] font-bold" style={{ color: 'var(--ac-warm)' }}>{dirty.toLocaleString('de-DE')} $</div>
          </div>
          <div className="sv-divider" />
          <div className="mb-3">
            <div className="sv-eyebrow mb-1.5" style={{ color: 'var(--tx-muted)' }}>Auszahlung (geschätzt)</div>
            <div className="font-mono text-[18px] font-bold" style={{ color: 'var(--ac-primary)' }}>{Number(clean).toLocaleString('de-DE')} $</div>
          </div>
          <div className="sv-divider" />
          <div>
            <div className="sv-eyebrow mb-1.5" style={{ color: 'var(--tx-muted)' }}>Bereits gewaschen</div>
            <div className="font-mono text-[14px] font-semibold flex items-center gap-2"><Wallet size={12} />{done.toLocaleString('de-DE')} $</div>
          </div>
        </Card>
      </div>

      <div className="mt-5 sv-card flex items-center gap-3" style={{ padding: 14, borderColor: 'rgba(255,107,61,0.2)' }}>
        <div className="flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(255,107,61,0.10)', color: 'var(--ac-warm)' }}>!</div>
        <div className="text-[11.5px]" style={{ color: 'var(--tx-secondary)' }}>
          Diese Tätigkeit ist <span style={{ color: 'var(--ac-warm)', fontWeight: 600 }}>illegal</span>. Polizeikontrollen während des Vorgangs erhöhen das Entdeckungsrisiko erheblich.
        </div>
      </div>
    </PanelFrame>
  );
}

const Card = ({ step, title, children }) => (
  <div className="sv-card" style={{ padding: 18, display: 'flex', flexDirection: 'column' }}>
    <div className="sv-eyebrow mb-1">Schritt {step}</div>
    <div className="font-display text-[22px] uppercase leading-none mb-4">{title}</div>
    {children}
  </div>
);
