import React, { useState } from 'react';
import { Home, MapPin, Bath, BedDouble, Maximize2, Lock } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const PROPS = [
  { id: 1, addr: 'Vinewood Hills 12',     dist: 'Vinewood',   price: 850000,  rooms: 4, baths: 3, sqm: 220, type: 'Villa', avail: true },
  { id: 2, addr: 'Mirror Park 7',         dist: 'Mirror Park',price: 280000,  rooms: 2, baths: 1, sqm: 90, type: 'Apt',    avail: true },
  { id: 3, addr: 'Rockford Hills 24',     dist: 'Rockford',   price: 1450000, rooms: 5, baths: 4, sqm: 340, type: 'Villa', avail: false },
  { id: 4, addr: 'Del Perro Beach 3',     dist: 'Del Perro',  price: 620000,  rooms: 3, baths: 2, sqm: 145, type: 'House', avail: true },
  { id: 5, addr: 'Strawberry Ave 88',     dist: 'Strawberry', price: 110000,  rooms: 1, baths: 1, sqm: 48, type: 'Apt',    avail: true },
];

export default function Property({ onClose }) {
  const [sel, setSel] = useState(PROPS[0]);

  return (
    <PanelFrame icon={Home} eyebrow="Immobilienmakler · Dynasty 8" title="Real estate" onClose={onClose} width="980px">
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1.3fr' }}>
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="sv-eyebrow">Angebote</div>
            <div className="text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>{PROPS.length} Listings</div>
          </div>
          <div className="space-y-2">
            {PROPS.map(p => (
              <button key={p.id} onClick={() => setSel(p)} data-testid={`pr-${p.id}`}
                className={`w-full text-left sv-card sv-card-interactive ${sel.id === p.id ? 'sv-card-active' : ''}`}
                style={{ padding: 12, opacity: p.avail ? 1 : 0.5 }}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="text-[12.5px] font-bold">{p.addr}</div>
                  {p.avail ? <span className="sv-tag sv-tag-success">FREI</span> : <span className="sv-tag sv-tag-danger">VERKAUFT</span>}
                </div>
                <div className="flex items-center gap-2 text-[10.5px] font-mono mb-1.5" style={{ color: 'var(--tx-muted)' }}>
                  <MapPin size={10} /> {p.dist} · {p.type}
                </div>
                <div className="font-mono text-[13px] font-bold" style={{ color: 'var(--ac-primary)' }}>{p.price.toLocaleString('de-DE')} $</div>
              </button>
            ))}
          </div>
        </div>

        <div className="sv-card" style={{ padding: 22 }}>
          <div className="relative mb-5 overflow-hidden" style={{
            height: 200, borderRadius: 12,
            background: `linear-gradient(135deg, rgba(212,255,58,0.10), rgba(110,142,255,0.10))`,
            border: '1px solid var(--bd-default)',
          }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <Home size={88} color="var(--ac-primary)" strokeWidth={1.1} style={{ filter: 'drop-shadow(0 8px 32px var(--ac-primary-glow))' }} />
            </div>
            <div className="absolute top-3 left-3 sv-tag sv-tag-primary">{sel.type.toUpperCase()}</div>
            <div className="absolute top-3 right-3 sv-tag">{sel.dist}</div>
          </div>
          <div className="sv-eyebrow mb-1">Adresse</div>
          <div className="font-display text-[26px] uppercase leading-none mb-4">{sel.addr}</div>

          <div className="grid grid-cols-3 gap-2 mb-5">
            <Stat icon={BedDouble} label="Zimmer" value={sel.rooms} />
            <Stat icon={Bath} label="Bäder" value={sel.baths} />
            <Stat icon={Maximize2} label="m²" value={sel.sqm} />
          </div>

          <div className="flex items-center justify-between mt-1 pt-3" style={{ borderTop: '1px solid var(--bd-subtle)' }}>
            <div>
              <div className="sv-eyebrow">Kaufpreis</div>
              <div className="font-display text-[32px] leading-none mt-1"><Money value={sel.price} /></div>
            </div>
            <button data-testid="pr-buy-btn" disabled={!sel.avail} className="sv-btn sv-btn-primary sv-btn-lg" style={{ opacity: sel.avail ? 1 : 0.4 }}>
              <Lock size={14} /> Kaufen
            </button>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}

const Stat = ({ icon: Icon, label, value }) => (
  <div className="sv-card" style={{ padding: 12, textAlign: 'center' }}>
    <Icon size={14} className="mx-auto mb-1.5" color="var(--tx-muted)" />
    <div className="font-display text-[18px] leading-none">{value}</div>
    <div className="text-[10px] mt-1" style={{ color: 'var(--tx-muted)' }}>{label}</div>
  </div>
);
