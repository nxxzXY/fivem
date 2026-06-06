import React, { useState } from 'react';
import { Hammer, ArrowRight, Loader, Check, Package, Pickaxe, Flame } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const RECIPES = [
  { id: 'steel',  name: 'Stahlbarren',     time: 5,  in: [['Eisenerz', 8, Pickaxe], ['Kohle', 12, Flame]], out: ['2× Stahlbarren', Package] },
  { id: 'gear',   name: 'Zahnrad',         time: 8,  in: [['Stahlbarren', 3, Package], ['Kupfer', 2, Package]], out: ['1× Zahnrad', Package] },
  { id: 'tool',   name: 'Werkzeugkopf',    time: 12, in: [['Zahnrad', 4, Package], ['Holz', 2, Package]], out: ['1× Werkzeugkopf', Package] },
  { id: 'wire',   name: 'Kupferdraht',     time: 6,  in: [['Kupfer', 3, Package]], out: ['5× Kupferdraht', Package] },
  { id: 'screws', name: 'Schrauben-Set',   time: 10, in: [['Stahlbarren', 2, Package]], out: ['20× Schrauben', Package] },
];

export default function Crafting({ onClose }) {
  const [sel, setSel] = useState(RECIPES[0]);
  const [qty, setQty] = useState(3);
  const [crafting, setCrafting] = useState(false);
  const Output = sel.out[1];

  const start = () => { setCrafting(true); setTimeout(() => setCrafting(false), 2200); };

  return (
    <PanelFrame icon={Hammer} eyebrow="Werkbank · Verarbeitung" title="Craft ing" onClose={onClose} width="940px">
      {/* Chips */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {RECIPES.map(r => (
          <button key={r.id} onClick={() => setSel(r)} data-testid={`cf-r-${r.id}`}
            className="px-3.5 py-2 rounded-full text-[11.5px] font-bold whitespace-nowrap transition-all"
            style={{
              background: sel.id === r.id ? 'var(--ac-primary)' : 'var(--bg-raised)',
              color: sel.id === r.id ? '#0a0b0e' : 'var(--tx-secondary)',
              border: sel.id === r.id ? '1px solid var(--ac-primary)' : '1px solid var(--bd-default)',
              cursor: 'pointer',
            }}>{r.name}</button>
        ))}
      </div>

      <div className="grid gap-3 items-stretch" style={{ gridTemplateColumns: '1fr auto 1fr auto 1fr' }}>
        {/* Input */}
        <div className="sv-card flex flex-col items-center justify-center" style={{ padding: 20, minHeight: 220 }}>
          <div className="sv-eyebrow mb-3">Benötigt</div>
          <div className="flex gap-3 mb-2">
            {sel.in.map(([n, c, Icon], i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="flex items-center justify-center" style={{ width: 52, height: 52, borderRadius: 10, background: 'var(--bg-base)', border: '1px solid var(--bd-default)' }}>
                  <Icon size={22} color="var(--ac-primary)" />
                </div>
                <div className="text-[10px] font-mono mt-1.5 font-bold" style={{ color: 'var(--st-success)' }}>{c * qty}/{c * qty}</div>
                <div className="text-[10px] mt-0.5" style={{ color: 'var(--tx-muted)' }}>{n}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center" style={{ color: 'var(--tx-muted)' }}>
          <ArrowRight size={24} />
        </div>

        {/* Process */}
        <div className="sv-card flex flex-col items-center justify-center text-center" style={{
          padding: 20, minHeight: 220,
          background: 'linear-gradient(180deg, rgba(212,255,58,0.06), transparent)',
          borderColor: 'rgba(212,255,58,0.3)',
        }}>
          <div className="sv-eyebrow mb-3">Prozess</div>
          <div className="flex items-center justify-center mb-2" style={{ width: 72, height: 72 }}>
            {crafting ? <Loader size={42} className="sv-spin" color="var(--ac-primary)" />
                      : <Hammer size={42} color="var(--ac-primary)" />}
          </div>
          <div className="font-mono font-bold text-[16px]" style={{ color: 'var(--ac-primary)' }}>{sel.time * qty}s</div>
          <div className="sv-eyebrow mt-1" style={{ color: 'var(--tx-muted)' }}>Dauer</div>
        </div>

        <div className="flex items-center justify-center" style={{ color: 'var(--tx-muted)' }}>
          <ArrowRight size={24} />
        </div>

        {/* Output */}
        <div className="sv-card flex flex-col items-center justify-center" style={{ padding: 20, minHeight: 220 }}>
          <div className="sv-eyebrow mb-3">Ergebnis</div>
          <div className="flex items-center justify-center mb-3" style={{
            width: 64, height: 64, borderRadius: 12,
            background: 'linear-gradient(180deg, rgba(212,255,58,0.16), transparent)',
            border: '1px solid rgba(212,255,58,0.4)',
          }}>
            <Output size={30} color="var(--ac-primary)" />
          </div>
          <div className="font-display text-[18px] uppercase text-center leading-none">{sel.out[0].replace(/^\d+×\s/, '')}</div>
          <div className="text-[10.5px] mt-1.5 font-mono" style={{ color: 'var(--tx-muted)' }}>{sel.out[0].match(/^\d+/)} × {qty}</div>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-5 pt-4" style={{ borderTop: '1px solid var(--bd-subtle)' }}>
        <div className="sv-card flex-1" style={{ padding: 14 }}>
          <div className="text-[11px]" style={{ color: 'var(--tx-secondary)' }}>
            <span style={{ color: 'var(--ac-primary)', fontWeight: 700 }}>Hinweis:</span> Aufträge laufen weiter, auch wenn das Menü geschlossen ist. Komm später zum Abholen zurück.
          </div>
        </div>
        <input type="number" min="1" value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value)||1))} className="sv-input" style={{ width: 70, textAlign: 'center' }} />
        <button onClick={() => setQty(10)} className="sv-btn">Alle</button>
        <button data-testid="cf-craft-btn" onClick={start} disabled={crafting} className="sv-btn sv-btn-primary sv-btn-lg">
          {crafting ? 'Verarbeitet…' : <><Check size={14} /> Bestätigen</>}
        </button>
      </div>
    </PanelFrame>
  );
}
