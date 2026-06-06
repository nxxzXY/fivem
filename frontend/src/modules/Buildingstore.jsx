import React from 'react';
import { Building2, Hammer, Plus } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const ITEMS = [
  { id: 'wood',  l: 'Holz',     p: 4,  unit: 'Brett' },
  { id: 'stone', l: 'Stein',    p: 6,  unit: 'Block' },
  { id: 'metal', l: 'Metall',   p: 12, unit: 'Stab' },
  { id: 'nail',  l: 'Nägel',    p: 1,  unit: 'Packung' },
  { id: 'paint', l: 'Farbe',    p: 18, unit: 'Eimer' },
  { id: 'glue',  l: 'Klebstoff',p: 8,  unit: 'Tube' },
  { id: 'pipe',  l: 'Rohre',    p: 14, unit: 'Stück' },
  { id: 'cable', l: 'Kabel',    p: 9,  unit: 'Meter' },
];
export default function Buildingstore({ onClose }) {
  const [cart, setCart] = React.useState({});
  const add = (it) => setCart(c => ({ ...c, [it.id]: { ...it, n: (c[it.id]?.n || 0) + 1 } }));
  const total = Object.values(cart).reduce((a, b) => a + b.p * b.n, 0);
  return (
    <PanelFrame icon={Building2} eyebrow="Hardware & Materials" title="Bau markt" onClose={onClose} width="900px">
      <div className="grid grid-cols-4 gap-2.5 mb-4">
        {ITEMS.map(it => (
          <div key={it.id} className="sv-card" style={{ padding: 12 }}>
            <div className="flex items-center justify-center mb-2" style={{ height: 60, borderRadius: 6, background: 'rgba(255,184,61,0.06)' }}><Hammer size={26} color="var(--ac-warm)"/></div>
            <div className="text-[12px] font-bold">{it.l}</div>
            <div className="text-[10px]" style={{ color: 'var(--tx-muted)' }}>pro {it.unit}</div>
            <div className="flex items-center justify-between mt-2">
              <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--ac-primary)' }}>{it.p}$</span>
              <button data-testid={`bs-${it.id}`} onClick={() => add(it)} className="sv-btn sv-btn-sm sv-btn-primary" style={{ padding: '4px 8px' }}><Plus size={10}/></button>
            </div>
            {cart[it.id] && <div className="sv-eyebrow mt-1" style={{ color: 'var(--ac-primary)' }}>{cart[it.id].n}× im Korb</div>}
          </div>
        ))}
      </div>
      <div className="sv-card flex items-center justify-between" style={{ padding: 14 }}>
        <div><div className="sv-eyebrow">Warenkorb</div><div className="font-display text-[22px] leading-none mt-1"><Money value={total} /></div></div>
        <button className="sv-btn sv-btn-primary sv-btn-lg" disabled={!total} style={{ opacity: total ? 1 : 0.4 }}>Kasse</button>
      </div>
    </PanelFrame>
  );
}
