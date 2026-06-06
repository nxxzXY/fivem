import React, { useState } from 'react';
import { Sprout, Apple, Wheat, TreePine, Package } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const CROPS = [
  { id: 'wheat',  l: 'Weizen',       icon: Wheat,    time: 90,  yield: 8,  price: 12 },
  { id: 'apple',  l: 'Äpfel',        icon: Apple,    time: 120, yield: 6,  price: 18 },
  { id: 'pine',   l: 'Holz',         icon: TreePine, time: 240, yield: 4,  price: 45 },
  { id: 'herb',   l: 'Kräuter',      icon: Sprout,   time: 60,  yield: 12, price: 6 },
];

export default function Farming({ onClose }) {
  const [sel, setSel] = useState(CROPS[0]);
  const [stock, setStock] = useState({});
  const [qty, setQty] = useState(5);
  const total = sel.price * sel.yield * qty;

  return (
    <PanelFrame icon={Sprout} eyebrow="Landwirtschaft" title="Farm ing" onClose={onClose} width="860px">
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1.2fr' }}>
        <div>
          <div className="sv-eyebrow mb-3">Pflanzen</div>
          <div className="space-y-2">
            {CROPS.map(c => (
              <button key={c.id} data-testid={`fm-${c.id}`} onClick={() => setSel(c)}
                className={`sv-card sv-card-interactive w-full flex items-center gap-3 ${sel.id === c.id ? 'sv-card-active' : ''}`} style={{ padding: 12 }}>
                <c.icon size={22} color="var(--st-success)" />
                <div className="flex-1 text-left">
                  <div className="text-[13px] font-bold">{c.l}</div>
                  <div className="text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>{c.time}s · Ø {c.yield}x</div>
                </div>
                <div className="font-mono text-[12px] font-bold" style={{ color: 'var(--ac-primary)' }}>{c.price}$/Stück</div>
              </button>
            ))}
          </div>
        </div>
        <div className="sv-card" style={{ padding: 22 }}>
          <div className="relative flex items-center justify-center mb-4" style={{ height: 140, borderRadius: 10, background: 'linear-gradient(180deg, rgba(59,214,113,0.10), transparent), linear-gradient(135deg, rgba(20,23,29,0.6), transparent)', border: '1px solid var(--bd-subtle)' }}>
            <sel.icon size={72} color="var(--st-success)" strokeWidth={1.2} />
          </div>
          <div className="font-display text-[26px] uppercase leading-none mb-4">{sel.l}</div>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <Stat label="Anbau-Zeit" v={`${sel.time}s`} />
            <Stat label="Ø Ertrag" v={`${sel.yield}x`} />
            <Stat label="Preis" v={`${sel.price}$`} />
          </div>
          <div className="sv-eyebrow mb-2">Pflanzen-Menge</div>
          <input data-testid="fm-qty" type="number" min="1" value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value)||1))} className="sv-input mb-4 text-center" style={{ fontSize: 16, fontWeight: 700 }}/>
          <div className="flex items-center justify-between mb-4 pt-3" style={{ borderTop: '1px solid var(--bd-subtle)' }}>
            <span className="sv-eyebrow">Geschätzter Erlös</span>
            <span className="font-display text-[24px] leading-none"><Money value={total} /></span>
          </div>
          <button data-testid="fm-plant" className="sv-btn sv-btn-primary w-full"><Sprout size={14} /> Pflanzen</button>
        </div>
      </div>
    </PanelFrame>
  );
}
const Stat = ({ label, v }) => (
  <div className="sv-card text-center" style={{ padding: 10 }}>
    <div className="font-mono font-bold text-[14px]">{v}</div>
    <div className="text-[9.5px] mt-1" style={{ color: 'var(--tx-muted)' }}>{label}</div>
  </div>
);
