import React, { useState } from 'react';
import { Warehouse as WIcon, Lock, KeyRound, Boxes, X } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

export default function Warehouse({ onClose }) {
  const [pin, setPin] = useState('');
  const [auth, setAuth] = useState(false);
  const [error, setError] = useState(false);

  const submit = () => {
    if (pin === '1337') { setAuth(true); setError(false); }
    else { setError(true); setPin(''); }
  };

  if (!auth) {
    return (
      <PanelFrame icon={Lock} eyebrow="Sicherheitsbereich" title="Lager auth" onClose={onClose} width="440px">
        <div className="text-center py-2">
          <div className="flex items-center justify-center mx-auto mb-5" style={{ width: 72, height: 72, borderRadius: 18, background: 'linear-gradient(180deg, rgba(212,255,58,0.10), transparent)', border: '1px solid rgba(212,255,58,0.3)' }}>
            <KeyRound size={32} color="var(--ac-primary)" />
          </div>
          <div className="font-display text-[22px] uppercase mb-2">PIN eingeben</div>
          <div className="text-[12px] mb-5" style={{ color: 'var(--tx-secondary)' }}>Sicherheitscode für Zugang zur Lagerhalle (PIN: 1337)</div>
          <div className="flex justify-center gap-2 mb-4">
            {[0,1,2,3].map(i => (
              <div key={i} className="flex items-center justify-center font-mono font-bold" style={{
                width: 42, height: 50, borderRadius: 8, fontSize: 18,
                background: 'var(--bg-base)',
                border: `1px solid ${error ? 'var(--st-danger)' : pin[i] ? 'rgba(212,255,58,0.4)' : 'var(--bd-default)'}`,
                color: 'var(--ac-primary)',
              }}>{pin[i] ? '•' : ''}</div>
            ))}
          </div>
          {error && <div className="sv-eyebrow mb-3" style={{ color: 'var(--st-danger)' }}>Falscher PIN</div>}
          <div className="grid grid-cols-3 gap-1.5">
            {[1,2,3,4,5,6,7,8,9].map(n => (
              <button key={n} data-testid={`wh-${n}`} onClick={() => pin.length < 4 && setPin(p => p + n)}
                className="sv-btn" style={{ padding: '12px 0', fontSize: 16 }}>{n}</button>
            ))}
            <button onClick={() => setPin(p => p.slice(0, -1))} className="sv-btn"><X size={14} /></button>
            <button onClick={() => pin.length < 4 && setPin(p => p + '0')} className="sv-btn" style={{ padding: '12px 0', fontSize: 16 }}>0</button>
            <button data-testid="wh-ok" onClick={submit} className="sv-btn sv-btn-primary">OK</button>
          </div>
        </div>
      </PanelFrame>
    );
  }

  return (
    <PanelFrame icon={WIcon} eyebrow="Lagerhalle · Inhalte" title="Ware house" onClose={onClose} width="780px">
      <div className="grid grid-cols-6 gap-2">
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="sv-card aspect-square flex flex-col items-center justify-center" style={{ padding: 8 }}>
            {i < 7 ? <>
              <Boxes size={22} color="var(--ac-primary)" />
              <span className="text-[10px] font-mono mt-1" style={{ color: 'var(--tx-muted)' }}>×{[12,3,8,5,20,2,15][i]}</span>
            </> : <span className="text-[9px]" style={{ color: 'var(--tx-faint)' }}>leer</span>}
          </div>
        ))}
      </div>
    </PanelFrame>
  );
}
