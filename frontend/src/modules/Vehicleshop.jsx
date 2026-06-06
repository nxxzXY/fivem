import React, { useState } from 'react';
import { CarFront, Fuel, Gauge, ShieldHalf, ShoppingCart } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const CATS = [{ id: 'sport', l: 'Sport' }, { id: 'super', l: 'Super' }, { id: 'sedan', l: 'Limousine' }, { id: 'suv', l: 'SUV' }, { id: 'bike', l: 'Motorrad' }];
const CARS = [
  { id: 'sultan', cat: 'sport', name: 'Sultan RS', price: 95000,  top: 220, acc: 8.4, fuel: 7.2 },
  { id: 'kuruma', cat: 'sport', name: 'Kuruma',    price: 125000, top: 215, acc: 8.0, fuel: 7.8 },
  { id: 'adder',  cat: 'super', name: 'Adder',     price: 1000000,top: 320, acc: 9.6, fuel: 12.5 },
  { id: 'zentno', cat: 'super', name: 'Zentorno',  price: 725000, top: 305, acc: 9.3, fuel: 11.2 },
  { id: 'asea',   cat: 'sedan', name: 'Asea',      price: 18000,  top: 165, acc: 5.4, fuel: 5.6 },
  { id: 'huntley',cat: 'suv',   name: 'Huntley S', price: 195000, top: 195, acc: 7.6, fuel: 9.4 },
  { id: 'bati',   cat: 'bike',  name: 'Bati 801',  price: 32000,  top: 245, acc: 9.1, fuel: 4.5 },
];

export default function Vehicleshop({ onClose }) {
  const [cat, setCat] = useState('sport');
  const [sel, setSel] = useState(CARS[0]);
  const list = CARS.filter(c => c.cat === cat);

  return (
    <PanelFrame icon={CarFront} eyebrow="Premium Deluxe Motorsport" title="Auto haus" onClose={onClose} width="1000px">
      <div className="flex gap-1 mb-4 p-1 rounded-lg" style={{ background: 'var(--bg-base)', border: '1px solid var(--bd-subtle)', width: 'fit-content' }}>
        {CATS.map(c => (
          <button key={c.id} data-testid={`vs-cat-${c.id}`} onClick={() => { setCat(c.id); const f = CARS.find(x => x.cat === c.id); if (f) setSel(f); }}
            className="px-3 py-1.5 rounded-md text-[11.5px] font-semibold transition-all"
            style={{ background: cat === c.id ? 'var(--ac-primary)' : 'transparent', color: cat === c.id ? '#0a0b0e' : 'var(--tx-secondary)', border: 'none', cursor: 'pointer' }}>{c.l}</button>
        ))}
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: '300px 1fr' }}>
        <div className="space-y-2">
          {list.map(c => (
            <button key={c.id} data-testid={`vs-${c.id}`} onClick={() => setSel(c)}
              className={`sv-card sv-card-interactive w-full text-left ${sel.id === c.id ? 'sv-card-active' : ''}`} style={{ padding: 10 }}>
              <div className="flex items-center justify-between">
                <div className="font-display text-[16px] uppercase leading-tight">{c.name}</div>
                <div className="font-mono text-[11.5px] font-bold" style={{ color: 'var(--ac-primary)' }}>{c.price.toLocaleString('de-DE')}$</div>
              </div>
            </button>
          ))}
        </div>
        <div className="sv-card" style={{ padding: 20 }}>
          <div className="relative mb-4 overflow-hidden" style={{ height: 200, borderRadius: 10, background: 'linear-gradient(135deg, rgba(20,23,29,0.8), rgba(255,107,61,0.18))', border: '1px solid var(--bd-default)' }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <CarFront size={120} color="var(--ac-warm)" strokeWidth={1.1} style={{ filter: 'drop-shadow(0 8px 32px rgba(255,107,61,0.4))' }}/>
            </div>
            <div className="absolute top-3 left-3 sv-tag sv-tag-primary">{CATS.find(x => x.id === sel.cat).l}</div>
          </div>
          <div className="font-display text-[30px] uppercase leading-none mb-3">{sel.name}</div>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <Stat icon={Gauge} label="Vmax"   value={`${sel.top} km/h`} />
            <Stat icon={Gauge} label="0-100"  value={`${sel.acc}s`} />
            <Stat icon={Fuel}  label="Ø Verbr." value={`${sel.fuel} L`} />
          </div>
          <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid var(--bd-subtle)' }}>
            <div>
              <div className="sv-eyebrow">Preis</div>
              <div className="font-display text-[30px] leading-none mt-1"><Money value={sel.price} /></div>
            </div>
            <button data-testid="vs-buy-btn" className="sv-btn sv-btn-primary sv-btn-lg"><ShoppingCart size={14} /> Kaufen</button>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}
const Stat = ({ icon: Icon, label, value }) => (
  <div className="sv-card text-center" style={{ padding: 10 }}>
    <Icon size={13} className="mx-auto mb-1" color="var(--tx-muted)" />
    <div className="font-mono font-bold text-[13px]">{value}</div>
    <div className="text-[10px] mt-0.5" style={{ color: 'var(--tx-muted)' }}>{label}</div>
  </div>
);
