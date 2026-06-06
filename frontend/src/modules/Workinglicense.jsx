import React, { useState } from 'react';
import { IdCard, Check, X } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const LIC = [
  { id: 'drive',      l: 'PKW-Führerschein',    own: true },
  { id: 'drive_bike', l: 'Motorrad-Führerschein',own: true },
  { id: 'truck',      l: 'LKW-Führerschein',     own: false },
  { id: 'boat',       l: 'Bootsführerschein',    own: true },
  { id: 'pilot',      l: 'Pilotenschein',        own: false },
  { id: 'weapon',     l: 'Waffenschein',         own: false },
  { id: 'fish',       l: 'Angelschein',          own: false },
  { id: 'taxi',       l: 'Taxi-Lizenz',          own: true },
];

export default function Workinglicense({ onClose }) {
  const [list, setList] = useState(LIC);
  const toggle = (id) => setList(l => l.map(x => x.id === id ? { ...x, own: !x.own } : x));
  return (
    <PanelFrame icon={IdCard} eyebrow="DMV · Behörde" title="Lizenzen" onClose={onClose} width="780px">
      <div className="grid grid-cols-2 gap-2.5">
        {list.map(l => (
          <div key={l.id} className="sv-card flex items-center gap-3" style={{ padding: 14, borderColor: l.own ? 'rgba(59,214,113,0.3)' : 'var(--bd-subtle)' }}>
            <div className="flex items-center justify-center" style={{ width: 38, height: 38, borderRadius: 8, background: l.own ? 'rgba(59,214,113,0.10)' : 'rgba(255,71,87,0.08)', border: `1px solid ${l.own ? 'rgba(59,214,113,0.4)' : 'rgba(255,71,87,0.3)'}` }}>
              {l.own ? <Check size={16} color="var(--st-success)" /> : <X size={16} color="var(--st-danger)" />}
            </div>
            <div className="flex-1">
              <div className="text-[13px] font-bold">{l.l}</div>
              <div className="text-[10.5px] font-mono mt-0.5" style={{ color: l.own ? 'var(--st-success)' : 'var(--st-danger)' }}>{l.own ? 'Vorhanden' : 'Nicht vorhanden'}</div>
            </div>
            <button data-testid={`wl-${l.id}`} onClick={() => toggle(l.id)} className="sv-btn sv-btn-sm">{l.own ? 'Entziehen' : 'Beantragen'}</button>
          </div>
        ))}
      </div>
    </PanelFrame>
  );
}
