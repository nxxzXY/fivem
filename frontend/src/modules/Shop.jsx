import React, { useState } from 'react';
import { ShoppingCart, Pizza, Beer, Apple, Cookie, Cigarette, Phone, Sandwich, Coffee, Plus, Minus } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const ITEMS = [
  { id: 'water',  cat: 'drink', name: 'Wasser',   icon: Coffee,     price: 8 },
  { id: 'cola',   cat: 'drink', name: 'Cola',     icon: Coffee,     price: 12 },
  { id: 'beer',   cat: 'drink', name: 'Bier',     icon: Beer,       price: 18 },
  { id: 'coffee', cat: 'drink', name: 'Kaffee',   icon: Coffee,     price: 14 },
  { id: 'bread',  cat: 'food',  name: 'Brot',     icon: Sandwich,   price: 9 },
  { id: 'apple',  cat: 'food',  name: 'Apfel',    icon: Apple,      price: 4 },
  { id: 'cookie', cat: 'food',  name: 'Cookie',   icon: Cookie,     price: 6 },
  { id: 'pizza',  cat: 'food',  name: 'Pizza',    icon: Pizza,      price: 28 },
  { id: 'cig',    cat: 'misc',  name: 'Zigaretten', icon: Cigarette,price: 32 },
  { id: 'sim',    cat: 'misc',  name: 'SIM-Karte', icon: Phone,     price: 250 },
];
const CATS = [{ id: 'all', l: 'Alles' }, { id: 'drink', l: 'Getränke' }, { id: 'food', l: 'Snacks' }, { id: 'misc', l: 'Sonstiges' }];

export default function Shop({ onClose }) {
  const [cat, setCat] = useState('all');
  const [cart, setCart] = useState({});
  const list = cat === 'all' ? ITEMS : ITEMS.filter(i => i.cat === cat);
  const inc = (it) => setCart(c => ({ ...c, [it.id]: { ...it, count: (c[it.id]?.count || 0) + 1 } }));
  const dec = (id) => setCart(c => { const n = { ...c }; if (--n[id].count <= 0) delete n[id]; return n; });
  const total = Object.values(cart).reduce((a, b) => a + b.price * b.count, 0);

  return (
    <PanelFrame icon={ShoppingCart} eyebrow="24/7 Convenience" title="Mini market" onClose={onClose} width="940px">
      <div className="flex gap-1 mb-4 p-1 rounded-lg" style={{ background: 'var(--bg-base)', border: '1px solid var(--bd-subtle)', width: 'fit-content' }}>
        {CATS.map(c => (
          <button key={c.id} onClick={() => setCat(c.id)}
            className="px-3 py-1.5 rounded-md text-[11.5px] font-semibold transition-all"
            style={{ background: cat === c.id ? 'var(--ac-primary)' : 'transparent', color: cat === c.id ? '#0a0b0e' : 'var(--tx-secondary)', border: 'none', cursor: 'pointer' }}>{c.l}</button>
        ))}
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
        <div className="grid grid-cols-3 gap-2.5">
          {list.map(it => (
            <div key={it.id} className="sv-card sv-card-interactive" style={{ padding: 12 }} onClick={() => inc(it)} data-testid={`shop-${it.id}`}>
              <div className="flex items-center justify-center mb-2" style={{ width: '100%', height: 64, borderRadius: 6, background: 'linear-gradient(135deg, rgba(212,255,58,0.08), transparent)' }}>
                <it.icon size={28} color="var(--ac-primary)" strokeWidth={1.6} />
              </div>
              <div className="text-[12px] font-semibold mb-1">{it.name}</div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px]" style={{ color: 'var(--tx-muted)' }}>{it.price}$</span>
                {cart[it.id] && <span className="sv-tag sv-tag-primary" style={{ padding: '1px 6px' }}>{cart[it.id].count}×</span>}
              </div>
            </div>
          ))}
        </div>

        <div className="sv-card" style={{ padding: 16, display: 'flex', flexDirection: 'column' }}>
          <div className="sv-eyebrow mb-3">Warenkorb</div>
          <div className="overflow-y-auto" style={{ flex: 1, maxHeight: '36vh' }}>
            {Object.values(cart).length === 0 && <div className="text-center py-10 text-[12px]" style={{ color: 'var(--tx-muted)' }}>Leer</div>}
            {Object.values(cart).map(it => (
              <div key={it.id} className="flex items-center gap-2 py-2" style={{ borderBottom: '1px solid var(--bd-subtle)' }}>
                <it.icon size={14} color="var(--ac-primary)" />
                <div className="flex-1 text-[12px] truncate">{it.name}</div>
                <button onClick={() => dec(it.id)} className="sv-btn sv-btn-sm" style={{ padding: '2px 5px' }}><Minus size={10} /></button>
                <span className="font-mono text-[11px] w-5 text-center">{it.count}</span>
                <button onClick={() => inc(it)} className="sv-btn sv-btn-sm" style={{ padding: '2px 5px' }}><Plus size={10} /></button>
              </div>
            ))}
          </div>
          <div className="pt-3 mt-3 flex items-center justify-between" style={{ borderTop: '1px solid var(--bd-default)' }}>
            <span className="sv-eyebrow">Total</span>
            <span className="font-display text-[22px] leading-none"><Money value={total} /></span>
          </div>
          <button className="sv-btn sv-btn-primary w-full mt-3" disabled={!total} style={{ opacity: total ? 1 : 0.4 }}>Kaufen</button>
        </div>
      </div>
    </PanelFrame>
  );
}
