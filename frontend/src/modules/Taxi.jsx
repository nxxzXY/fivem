import React, { useState } from 'react';
import { CarFront, MapPin, Phone, Star, Clock } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const DRIVERS = [
  { n: 'A. Schmidt', rating: 4.9, eta: 3, plate: 'TX-491' },
  { n: 'M. Lopez',   rating: 4.7, eta: 6, plate: 'TX-208' },
  { n: 'J. Holland', rating: 4.8, eta: 9, plate: 'TX-733' },
];
export default function Taxi({ onClose }) {
  const [pickup, setPickup] = useState('Vinewood Hills 12');
  const [dest, setDest] = useState('LSIA Airport');
  return (
    <PanelFrame icon={CarFront} eyebrow="Downtown Cab Co." title="Taxi ruf" onClose={onClose} width="780px">
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1.1fr' }}>
        <div className="sv-card" style={{ padding: 18 }}>
          <div className="sv-eyebrow mb-3">Route planen</div>
          <div className="space-y-3">
            <div className="flex items-center gap-2"><span className="rounded-full" style={{ width: 8, height: 8, background: 'var(--ac-primary)' }}/><input data-testid="tx-from" className="sv-input" value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Abholort"/></div>
            <div className="flex items-center gap-2"><span className="rounded-full" style={{ width: 8, height: 8, background: 'var(--st-danger)' }}/><input data-testid="tx-to" className="sv-input" value={dest} onChange={e => setDest(e.target.value)} placeholder="Ziel"/></div>
          </div>
          <div className="sv-divider"/>
          <div className="space-y-2 mb-4">
            <Row l="Distanz" v="~ 18 km" /><Row l="Geschätzte Zeit" v="22 min" /><Row l="Grundpreis" v="15 $" /><Row l="Pro km" v="2.50 $" />
          </div>
          <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid var(--bd-subtle)' }}>
            <span className="sv-eyebrow">Total</span><span className="font-display text-[24px] leading-none"><Money value={60} /></span>
          </div>
        </div>
        <div>
          <div className="sv-eyebrow mb-3">Verfügbare Fahrer</div>
          <div className="space-y-2 mb-3">
            {DRIVERS.map(d => (
              <div key={d.plate} className="sv-card flex items-center gap-3" style={{ padding: 12 }}>
                <div className="flex items-center justify-center" style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--bg-base)' }}><CarFront size={16} color="var(--ac-warm)"/></div>
                <div className="flex-1">
                  <div className="text-[13px] font-bold">{d.n}</div>
                  <div className="flex items-center gap-2 text-[10px] font-mono mt-0.5" style={{ color: 'var(--tx-muted)' }}>
                    <span><Star size={9} className="inline mb-0.5" color="var(--st-warning)"/> {d.rating}</span>
                    <span><Clock size={9} className="inline mb-0.5"/> {d.eta} min</span>
                    <span>{d.plate}</span>
                  </div>
                </div>
                <button className="sv-btn sv-btn-sm sv-btn-primary"><Phone size={11}/></button>
              </div>
            ))}
          </div>
          <button data-testid="tx-call" className="sv-btn sv-btn-primary sv-btn-lg w-full"><Phone size={14}/> Taxi rufen</button>
        </div>
      </div>
    </PanelFrame>
  );
}
const Row = ({ l, v }) => (<div className="flex items-center justify-between text-[12px]"><span style={{ color: 'var(--tx-muted)' }}>{l}</span><span className="font-mono font-bold">{v}</span></div>);
