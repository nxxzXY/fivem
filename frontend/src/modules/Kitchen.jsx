import React, { useState } from 'react';
import { ChefHat, Pizza, Sandwich, Coffee, Salad, Soup, Cake, Check, X, Loader } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const RECIPES = [
  { id: 'burger', name: 'Cheeseburger',  icon: Sandwich, time: 25, ings: [['Brötchen', 1, true], ['Fleisch', 1, true], ['Käse', 1, true]] },
  { id: 'pizza',  name: 'Pizza Margherita', icon: Pizza,  time: 40, ings: [['Teig', 1, true], ['Tomaten', 2, true], ['Käse', 2, false]] },
  { id: 'coffee', name: 'Espresso',      icon: Coffee, time: 15, ings: [['Bohnen', 1, true], ['Wasser', 1, true]] },
  { id: 'salad',  name: 'Caesar Salat',  icon: Salad, time: 18, ings: [['Salat', 1, true], ['Tomaten', 1, true], ['Hähnchen', 1, false]] },
  { id: 'soup',   name: 'Tomatensuppe',  icon: Soup, time: 22, ings: [['Tomaten', 3, true], ['Sahne', 1, true]] },
  { id: 'cake',   name: 'Schokokuchen',  icon: Cake, time: 45, ings: [['Mehl', 2, true], ['Eier', 3, false], ['Kakao', 1, true]] },
];

export default function Kitchen({ onClose }) {
  const [sel, setSel] = useState(RECIPES[0]);
  const [cooking, setCooking] = useState(null);
  const canCook = sel.ings.every(([, , has]) => has);

  const startCook = () => {
    if (!canCook) return;
    setCooking(sel.id);
    setTimeout(() => setCooking(null), 2500);
  };

  return (
    <PanelFrame icon={ChefHat} eyebrow="Küche · Zubereitung" title="Cook ing" onClose={onClose} width="900px">
      <div className="grid gap-4" style={{ gridTemplateColumns: '1.1fr 1fr' }}>
        <div>
          <div className="sv-eyebrow mb-3">Rezeptbuch</div>
          <div className="grid grid-cols-2 gap-2.5">
            {RECIPES.map(r => {
              const ok = r.ings.every(([,,h]) => h);
              const active = sel.id === r.id;
              return (
                <button key={r.id} data-testid={`kt-${r.id}`} onClick={() => setSel(r)}
                  className={`sv-card sv-card-interactive text-left ${active ? 'sv-card-active' : ''}`}
                  style={{ padding: 12 }}>
                  <div className="flex items-center justify-center mb-2" style={{
                    width: '100%', height: 60, borderRadius: 6,
                    background: ok ? 'linear-gradient(135deg, rgba(212,255,58,0.08), transparent)' : 'rgba(20,23,29,0.5)',
                    opacity: ok ? 1 : 0.5,
                  }}>
                    <r.icon size={28} color={ok ? 'var(--ac-primary)' : 'var(--tx-muted)'} strokeWidth={1.6} />
                  </div>
                  <div className="flex items-start justify-between gap-1">
                    <div className="text-[12px] font-semibold">{r.name}</div>
                    {!ok && <span className="sv-tag sv-tag-danger" style={{ fontSize: 8, padding: '1px 4px' }}>FEHLT</span>}
                  </div>
                  <div className="text-[10px] font-mono mt-0.5" style={{ color: 'var(--tx-muted)' }}>{r.time}s</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="sv-card" style={{ padding: 22, display: 'flex', flexDirection: 'column' }}>
          <div className="flex items-center justify-center mb-4" style={{
            width: '100%', height: 130, borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(212,255,58,0.10), rgba(255,107,61,0.08))',
            border: '1px solid var(--bd-default)'
          }}>
            {cooking === sel.id ? <Loader size={48} className="sv-spin" color="var(--ac-primary)" /> : <sel.icon size={64} color="var(--ac-primary)" strokeWidth={1.2} />}
          </div>
          <div className="sv-eyebrow mb-1">Rezept</div>
          <div className="font-display text-[26px] uppercase leading-none mb-4">{sel.name}</div>

          <div className="sv-eyebrow mb-2">Zutaten</div>
          <div className="space-y-1.5 mb-5">
            {sel.ings.map(([n, c, has], i) => (
              <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-md" style={{
                background: has ? 'rgba(59,214,113,0.06)' : 'rgba(255,71,87,0.06)',
                border: `1px solid ${has ? 'rgba(59,214,113,0.2)' : 'rgba(255,71,87,0.25)'}`,
              }}>
                {has ? <Check size={13} color="var(--st-success)" /> : <X size={13} color="var(--st-danger)" />}
                <span className="text-[12px] flex-1">{n}</span>
                <span className="font-mono text-[12px] font-semibold" style={{ color: has ? 'var(--st-success)' : 'var(--st-danger)' }}>{c}×</span>
              </div>
            ))}
          </div>

          <button data-testid="kt-cook-btn" onClick={startCook} disabled={!canCook || cooking} className="sv-btn sv-btn-primary sv-btn-lg w-full" style={{ opacity: canCook ? 1 : 0.4 }}>
            {cooking === sel.id ? 'Zubereiten…' : canCook ? 'Zubereiten' : 'Zutaten fehlen'}
          </button>
        </div>
      </div>
    </PanelFrame>
  );
}
