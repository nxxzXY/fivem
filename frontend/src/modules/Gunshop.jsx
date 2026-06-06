import React, { useState, useMemo } from 'react';
import { Crosshair, ShoppingCart, Trash2, Plus } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const ITEMS = [
  { id: 'p1', cat: 'pistol', name: 'Pistole',        price: 2500,  ammo: 12 },
  { id: 'p2', cat: 'pistol', name: 'Combat Pistol',  price: 3200,  ammo: 12 },
  { id: 'p3', cat: 'pistol', name: 'AP Pistol',      price: 4100,  ammo: 18 },
  { id: 'r1', cat: 'rifle',  name: 'SMG',            price: 9500,  ammo: 30 },
  { id: 'r2', cat: 'rifle',  name: 'Carbine',        price: 18500, ammo: 30 },
  { id: 'r3', cat: 'rifle',  name: 'AK-47',          price: 24000, ammo: 30 },
  { id: 'a1', cat: 'ammo',   name: 'Pistolen-Mun.',  price: 120,   ammo: 50 },
  { id: 'a2', cat: 'ammo',   name: 'Gewehr-Mun.',    price: 280,   ammo: 50 },
];
const CATS = [{ id: 'all', label: 'Alle' }, { id: 'pistol', label: 'Pistolen' }, { id: 'rifle', label: 'Gewehre' }, { id: 'ammo', label: 'Munition' }];

export default function Gunshop({ onClose }) {
  const [cat, setCat] = useState('all');
  const [cart, setCart] = useState({});

  const list = useMemo(() => cat === 'all' ? ITEMS : ITEMS.filter(i => i.cat === cat), [cat]);
  const add = (it) => setCart(c => ({ ...c, [it.id]: { ...it, count: (c[it.id]?.count || 0) + 1 } }));
  const remove = (id) => setCart(c => { const nc = { ...c }; if (--nc[id].count <= 0) delete nc[id]; return nc; });
  const total = Object.values(cart).reduce((a, b) => a + b.price * b.count, 0);

  return (
    <PanelFrame icon={Crosshair} eyebrow="Ammu-Nation" title="Waffen laden" onClose={onClose} width="1000px">
      <div className="flex gap-1 mb-4 p-1 rounded-lg" style={{ background: 'var(--bg-base)', border: '1px solid var(--bd-subtle)', width: 'fit-content' }}>
        {CATS.map(c => (
          <button key={c.id} data-testid={`gs-cat-${c.id}`} onClick={() => setCat(c.id)}
            className="px-3.5 py-1.5 rounded-md text-[12px] font-semibold transition-all"
            style={{
              background: cat === c.id ? 'var(--ac-primary)' : 'transparent',
              color: cat === c.id ? '#0a0b0e' : 'var(--tx-secondary)',
              border: 'none', cursor: 'pointer'
            }}>{c.label}</button>
        ))}
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
        <div className="grid grid-cols-2 gap-2" style={{ alignContent: 'start' }}>
          {list.map(it => (
            <div key={it.id} className="sv-card" style={{ padding: 14 }}>
              <div className="flex items-center justify-center mb-3" style={{
                width: '100%', height: 80, borderRadius: 8,
                background: 'linear-gradient(135deg, rgba(212,255,58,0.08), transparent)',
                border: '1px solid var(--bd-subtle)'
              }}>
                <Crosshair size={36} color="var(--ac-primary)" strokeWidth={1.6} />
              </div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="text-[13px] font-bold">{it.name}</div>
                  <div className="text-[10px] font-mono" style={{ color: 'var(--tx-muted)' }}>{it.cat.toUpperCase()}{it.cat !== 'ammo' && ` · ${it.ammo} Schuss`}</div>
                </div>
                <div className="sv-tag sv-tag-primary"><Money value={it.price} /></div>
              </div>
              <button data-testid={`gs-buy-${it.id}`} onClick={() => add(it)} className="sv-btn sv-btn-primary w-full" style={{ padding: '8px 12px', fontSize: 11 }}>
                <Plus size={11} /> Warenkorb
              </button>
            </div>
          ))}
        </div>

        <div className="sv-card" style={{ padding: 18, display: 'flex', flexDirection: 'column' }}>
          <div className="flex items-center gap-2 mb-3">
            <ShoppingCart size={14} color="var(--ac-primary)" />
            <div className="sv-eyebrow">Warenkorb</div>
            <div className="text-[10.5px] font-mono ml-auto" style={{ color: 'var(--tx-muted)' }}>{Object.keys(cart).length} Items</div>
          </div>
          <div className="overflow-y-auto" style={{ flex: 1, maxHeight: '38vh' }}>
            {Object.values(cart).length === 0 && (
              <div className="text-center py-12 text-[12px]" style={{ color: 'var(--tx-muted)' }}>Warenkorb ist leer.</div>
            )}
            {Object.values(cart).map(it => (
              <div key={it.id} className="flex items-center gap-3 py-2.5" style={{ borderBottom: '1px solid var(--bd-subtle)' }}>
                <div className="flex items-center justify-center" style={{ width: 32, height: 32, borderRadius: 6, background: 'var(--bg-base)' }}>
                  <Crosshair size={14} color="var(--ac-primary)" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[12px] font-semibold truncate">{it.name}</div>
                  <div className="text-[10px] font-mono" style={{ color: 'var(--tx-muted)' }}>{it.count}× {it.price.toLocaleString('de-DE')}$</div>
                </div>
                <div className="font-mono font-bold text-[12px]" style={{ color: 'var(--ac-primary)' }}>{(it.count * it.price).toLocaleString('de-DE')}$</div>
                <button onClick={() => remove(it.id)} className="sv-btn sv-btn-sm" style={{ padding: '4px 6px', borderColor: 'rgba(255,71,87,0.3)', color: 'var(--st-danger)' }}><Trash2 size={11} /></button>
              </div>
            ))}
          </div>
          <div className="pt-4 mt-3" style={{ borderTop: '1px solid var(--bd-default)' }}>
            <div className="flex items-center justify-between mb-3">
              <span className="sv-eyebrow">Summe</span>
              <span className="font-display text-[26px] leading-none"><Money value={total} /></span>
            </div>
            <button data-testid="gs-checkout-btn" disabled={!total} className="sv-btn sv-btn-primary w-full sv-btn-lg" style={{ opacity: total ? 1 : 0.4 }}>
              Kasse
            </button>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}
