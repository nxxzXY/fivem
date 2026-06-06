import React, { useState } from 'react';
import { Shirt, ShoppingBag, Save, ChevronLeft, ChevronRight, Wallet, CreditCard } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const CATS = [
  { id: 'torso',  l: 'Torso' },  { id: 'hose', l: 'Hose' },  { id: 'shoes', l: 'Schuhe' },
  { id: 'hat',    l: 'Helm' },   { id: 'mask', l: 'Maske' }, { id: 'glasses', l: 'Brille' },
  { id: 'chain',  l: 'Kette' },  { id: 'watch',l: 'Uhr' },   { id: 'bag',     l: 'Rucksack' },
];

export default function Clotheshop({ onClose }) {
  const [cat, setCat] = useState('torso');
  const [vIdx, setVIdx] = useState({});
  const [tIdx, setTIdx] = useState({});
  const [tab, setTab] = useState('kleidung');

  const v = vIdx[cat] || 0, t = tIdx[cat] || 0;
  const max = 50;
  const total = Object.keys(vIdx).length * 250 + Object.keys(tIdx).length * 80;

  return (
    <PanelFrame icon={Shirt} eyebrow="Suburban · Outfit" title="Kleidungs laden" onClose={onClose} width="900px" maxHeight="80vh">
      <div className="flex gap-1 mb-4 p-1 rounded-lg" style={{ background: 'var(--bg-base)', border: '1px solid var(--bd-subtle)', width: 'fit-content' }}>
        {['kleidung', 'outfits', 'gefallt'].map(id => (
          <button key={id} data-testid={`cl-tab-${id}`} onClick={() => setTab(id)}
            className="px-3 py-1.5 rounded-md text-[11.5px] font-semibold transition-all"
            style={{ background: tab === id ? 'var(--ac-primary)' : 'transparent', color: tab === id ? '#0a0b0e' : 'var(--tx-secondary)', border: 'none', cursor: 'pointer' }}>
            {id === 'kleidung' ? 'Kleidung' : id === 'outfits' ? 'Outfits' : 'Gespeichert'}
          </button>
        ))}
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="grid grid-cols-3 gap-2">
          {CATS.map(c => (
            <button key={c.id} data-testid={`cl-${c.id}`} onClick={() => setCat(c.id)}
              className={`sv-card sv-card-interactive flex flex-col items-center justify-center ${cat === c.id ? 'sv-card-active' : ''}`}
              style={{ padding: '10px 6px', aspectRatio: '1' }}>
              <Shirt size={22} color={cat === c.id ? 'var(--ac-primary)' : 'var(--tx-secondary)'} strokeWidth={1.6}/>
              <span className="text-[10px] font-semibold mt-1.5 uppercase tracking-wide">{c.l}</span>
            </button>
          ))}
        </div>

        <div className="sv-card" style={{ padding: 18 }}>
          <div className="relative mb-4 flex items-center justify-center" style={{ height: 200, borderRadius: 10, background: 'linear-gradient(180deg, rgba(212,255,58,0.05), transparent)', border: '1px solid var(--bd-subtle)' }}>
            <div style={{ width: 90, height: 130, borderRadius: '40% 40% 24% 24%', background: 'linear-gradient(180deg, var(--ac-primary), #8aaa20)', opacity: 0.85 }}/>
            <div className="absolute top-2 left-2 sv-tag">{CATS.find(c => c.id === cat).l.toUpperCase()}</div>
          </div>

          <div className="space-y-3">
            <Slider label="Variante" value={v} max={max} onChange={(n) => setVIdx(o => ({ ...o, [cat]: n }))} testId="cl-var"/>
            <Slider label="Textur"   value={t} max={20} onChange={(n) => setTIdx(o => ({ ...o, [cat]: n }))} testId="cl-tex"/>
          </div>

          <div className="flex items-center justify-between mt-5 pt-3" style={{ borderTop: '1px solid var(--bd-subtle)' }}>
            <div>
              <div className="sv-eyebrow">Gesamt</div>
              <div className="font-display text-[22px] leading-none mt-1"><Money value={total} accent="var(--ac-warm)" /></div>
            </div>
            <div className="flex gap-1.5">
              <button data-testid="cl-cash" className="sv-btn"><Wallet size={12} /> Bar</button>
              <button data-testid="cl-card" className="sv-btn sv-btn-primary"><CreditCard size={12} /> Karte</button>
            </div>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}

const Slider = ({ label, value, max, onChange, testId }) => (
  <div>
    <div className="flex items-center justify-between mb-1.5">
      <span className="text-[11px]" style={{ color: 'var(--tx-muted)' }}>{label}</span>
      <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--ac-primary)' }}>{value} <span style={{ color: 'var(--tx-muted)' }}>/ {max}</span></span>
    </div>
    <div className="flex items-center gap-2">
      <button data-testid={`${testId}-prev`} onClick={() => onChange(Math.max(0, value - 1))} className="sv-btn sv-btn-sm" style={{ padding: 5 }}><ChevronLeft size={12} /></button>
      <input type="range" min="0" max={max} value={value} onChange={e => onChange(Number(e.target.value))} style={{ flex: 1, accentColor: 'var(--ac-primary)' }}/>
      <button data-testid={`${testId}-next`} onClick={() => onChange(Math.min(max, value + 1))} className="sv-btn sv-btn-sm" style={{ padding: 5 }}><ChevronRight size={12} /></button>
    </div>
  </div>
);
