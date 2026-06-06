import React, { useState } from 'react';
import { AlertCircle, Check, X } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

export default function Confirm({ onClose }) {
  const [done, setDone] = useState(null);
  return (
    <PanelFrame icon={AlertCircle} eyebrow="Bestätigung erforderlich" title="Sind sicher?" onClose={onClose} width="480px">
      <div className="text-center py-2">
        <div className="flex items-center justify-center mx-auto mb-4" style={{
          width: 72, height: 72, borderRadius: 18,
          background: 'linear-gradient(180deg, rgba(255,184,61,0.16), transparent)',
          border: '1px solid rgba(255,184,61,0.4)',
        }}>
          <AlertCircle size={32} color="var(--st-warning)" />
        </div>
        <div className="font-display text-[22px] uppercase mb-2 leading-tight">Aktion bestätigen</div>
        <p className="text-[13px] mb-6" style={{ color: 'var(--tx-secondary)' }}>
          Du bist dabei, dein <span style={{ color: 'var(--ac-primary)' }}>Fahrzeug Sultan RS</span> zu verkaufen.<br />
          Diese Aktion kann <span style={{ color: 'var(--st-danger)' }}>nicht rückgängig</span> gemacht werden.
        </p>
        <div className="sv-card mb-5" style={{ padding: 14 }}>
          <div className="flex items-center justify-between">
            <span className="text-[12px]" style={{ color: 'var(--tx-muted)' }}>Verkaufspreis</span>
            <span className="font-mono font-bold text-[18px]" style={{ color: 'var(--ac-primary)' }}>14.500 $</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button data-testid="cf-cancel" className="sv-btn" onClick={() => setDone('cancel')}><X size={13} /> Abbrechen</button>
          <button data-testid="cf-ok" className="sv-btn sv-btn-primary" onClick={() => setDone('ok')}><Check size={13} /> Bestätigen</button>
        </div>
        {done && <div className="mt-3 sv-eyebrow" style={{ color: done === 'ok' ? 'var(--st-success)' : 'var(--st-danger)' }}>{done === 'ok' ? 'Aktion ausgeführt' : 'Aktion abgebrochen'}</div>}
      </div>
    </PanelFrame>
  );
}
