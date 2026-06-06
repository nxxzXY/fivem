import React, { useState, useMemo } from 'react';
import { Boxes, Search, Trash2, ArrowLeftRight, Weight } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

/**
 * Inventory — Original-Layout (siehe modules/inventory.js):
 *   - Player-Grid + optional Container-Grid (dual)
 *   - Slots mit Bild/Emoji, Menge, Kategorie
 *   - Gewichtsbalken (Slots x/y · kg x/y)
 *   - Suche + Drop-Menge
 *   - Aktions-Buttons: Benutzen / Geben / Wegwerfen
 */
const CAT_EMOJI = { food: '🍔', drink: '🥤', med: '💊', weapon: '🔫', ammo: '🔧', mat: '⚙️', drug: '🌿', doc: '📄', key: '🔑', misc: '📦' };
const CAT_COLOR = { food: '#ffb83d', drink: '#22d3ee', med: '#ff4d8d', weapon: '#ff4757', ammo: '#a78bfa', mat: '#ffb83d', drug: '#3bd671', doc: '#6e8eff', key: '#d4ff3a', misc: '#9ca3af' };

const PLAYER_ITEMS = [
  { slot: 0,  name: 'Wasser',     cat: 'drink',  qty: 4,  w: 0.5 },
  { slot: 1,  name: 'Burger',     cat: 'food',   qty: 2,  w: 0.4 },
  { slot: 2,  name: 'Verband',    cat: 'med',    qty: 6,  w: 0.1 },
  { slot: 3,  name: 'Handy',      cat: 'misc',   qty: 1,  w: 0.2 },
  { slot: 5,  name: 'Pistole',    cat: 'weapon', qty: 1,  w: 1.2 },
  { slot: 6,  name: 'Pistolen-Mun.', cat: 'ammo', qty: 60, w: 0.6 },
  { slot: 9,  name: 'Stahlteil',  cat: 'mat',    qty: 12, w: 0.4 },
  { slot: 12, name: 'Personalausweis', cat: 'doc', qty: 1, w: 0.05 },
  { slot: 14, name: 'Hausschlüssel', cat: 'key',  qty: 1, w: 0.05 },
];
const CONTAINER_ITEMS = [
  { slot: 0, name: 'Goldbarren', cat: 'mat', qty: 3, w: 1.0 },
  { slot: 1, name: 'Bargeld',    cat: 'misc', qty: 5400, w: 0 },
  { slot: 3, name: 'Munition',   cat: 'ammo', qty: 200, w: 1.2 },
  { slot: 7, name: 'Dokumente',  cat: 'doc',  qty: 1, w: 0.05 },
];
const PLAYER_SLOTS = 24;
const CONTAINER_SLOTS = 20;
const MAX_WEIGHT = 30;

export default function Inventory({ onClose }) {
  const [dual, setDual] = useState(true);
  const [sel, setSel] = useState({ panel: 'p', slot: 0 });
  const [query, setQuery] = useState('');
  const [amount, setAmount] = useState(1);

  const pItems = useMemo(() => PLAYER_ITEMS.filter(it => !query || it.name.toLowerCase().includes(query.toLowerCase())), [query]);
  const pMap = useMemo(() => Object.fromEntries(pItems.map(i => [i.slot, i])), [pItems]);
  const cMap = useMemo(() => Object.fromEntries(CONTAINER_ITEMS.map(i => [i.slot, i])), []);

  const pWeight = PLAYER_ITEMS.reduce((a, b) => a + b.w * b.qty, 0);
  const cWeight = CONTAINER_ITEMS.reduce((a, b) => a + b.w * b.qty, 0);
  const selItem = sel.panel === 'p' ? pMap[sel.slot] : cMap[sel.slot];

  return (
    <PanelFrame icon={Boxes} eyebrow={dual ? 'Inventar · Behälter geöffnet' : 'Persönliches Inventar'} title="Inven tar" onClose={onClose} width="1040px" maxHeight="84vh">
      {/* Top toolbar: search + dual toggle + amount */}
      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1">
          <Search size={13} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--tx-muted)' }}/>
          <input data-testid="inv-search" placeholder="Suchen…" value={query} onChange={e => setQuery(e.target.value)} className="sv-input" style={{ paddingLeft: 34 }}/>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-md" style={{ background: 'var(--bg-raised)', border: '1px solid var(--bd-subtle)' }}>
          <span className="text-[11px]" style={{ color: 'var(--tx-muted)' }}>Menge</span>
          <input data-testid="inv-amount" type="number" min="1" value={amount} onChange={e => setAmount(Math.max(1, Number(e.target.value)||1))} style={{ width: 50, background: 'transparent', border: 'none', color: 'var(--tx-primary)', fontFamily: 'JetBrains Mono', fontWeight: 700, textAlign: 'center', outline: 'none' }}/>
        </div>
        <button data-testid="inv-dual" onClick={() => setDual(d => !d)} className="sv-btn" style={{ borderColor: dual ? 'rgba(212,255,58,0.4)' : 'var(--bd-default)', color: dual ? 'var(--ac-primary)' : 'var(--tx-primary)' }}>
          <ArrowLeftRight size={13} /> Behälter
        </button>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: dual ? '1fr 1fr 280px' : '1.4fr 280px' }}>
        {/* Player Panel */}
        <Panel
          title="Spieler"
          subtitle={`${pItems.length} / ${PLAYER_SLOTS}`}
          weight={pWeight}
          maxWeight={MAX_WEIGHT}
          slots={PLAYER_SLOTS}
          items={pMap}
          panel="p"
          sel={sel}
          onSel={setSel}
        />

        {/* Container Panel */}
        {dual && (
          <Panel
            title="Tresor · A1"
            subtitle={`${CONTAINER_ITEMS.length} / ${CONTAINER_SLOTS}`}
            weight={cWeight}
            maxWeight={50}
            slots={CONTAINER_SLOTS}
            items={cMap}
            panel="c"
            sel={sel}
            onSel={setSel}
            accent="var(--ac-cool)"
          />
        )}

        {/* Detail */}
        <div className="sv-card" style={{ padding: 18, display: 'flex', flexDirection: 'column' }}>
          {selItem ? (
            <>
              <div className="flex items-center justify-center mb-4" style={{
                width: '100%', height: 130, borderRadius: 10,
                background: `linear-gradient(135deg, ${CAT_COLOR[selItem.cat]}22, transparent)`,
                border: `1px solid ${CAT_COLOR[selItem.cat]}55`,
                fontSize: 52,
              }}>{CAT_EMOJI[selItem.cat]}</div>
              <div className="sv-eyebrow mb-1" style={{ color: CAT_COLOR[selItem.cat] }}>{selItem.cat.toUpperCase()}</div>
              <div className="font-display text-[22px] uppercase leading-tight mb-3">{selItem.name}</div>
              <div className="grid grid-cols-2 gap-2 mb-4 text-center">
                <div className="sv-card" style={{ padding: 8 }}>
                  <div className="sv-eyebrow" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>Menge</div>
                  <div className="font-mono font-bold text-[14px]">{selItem.qty}</div>
                </div>
                <div className="sv-card" style={{ padding: 8 }}>
                  <div className="sv-eyebrow" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>Gewicht</div>
                  <div className="font-mono font-bold text-[14px]">{(selItem.w * selItem.qty).toFixed(1)} kg</div>
                </div>
              </div>
              <div className="space-y-1.5 mt-auto">
                <button className="sv-btn sv-btn-primary w-full" data-testid="inv-use">Benutzen</button>
                <button className="sv-btn w-full"><ArrowLeftRight size={11} /> Verschieben</button>
                <button className="sv-btn sv-btn-danger w-full" data-testid="inv-drop"><Trash2 size={11} /> Wegwerfen</button>
              </div>
            </>
          ) : (
            <div className="text-center py-12" style={{ color: 'var(--tx-muted)' }}>
              <Boxes size={32} className="mx-auto mb-2" />
              <div className="text-[12px]">Slot auswählen</div>
            </div>
          )}
        </div>
      </div>
    </PanelFrame>
  );
}

const Panel = ({ title, subtitle, weight, maxWeight, slots, items, panel, sel, onSel, accent = 'var(--ac-primary)' }) => {
  const wPct = Math.min(100, (weight / maxWeight) * 100);
  const wColor = wPct > 90 ? 'var(--st-danger)' : wPct > 70 ? 'var(--ac-warm)' : accent;
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span style={{ width: 6, height: 6, borderRadius: 99, background: accent, boxShadow: `0 0 8px ${accent}` }}/>
          <span className="sv-eyebrow">{title}</span>
          <span className="text-[10px] font-mono" style={{ color: 'var(--tx-muted)' }}>· {subtitle}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Weight size={11} color="var(--tx-muted)" />
          <span className="font-mono text-[10px] font-bold" style={{ color: wColor }}>{weight.toFixed(1)} <span style={{ color: 'var(--tx-muted)' }}>/ {maxWeight} kg</span></span>
        </div>
      </div>
      <div className="mb-3" style={{ height: 3, background: 'var(--bg-base)', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ width: `${wPct}%`, height: '100%', background: wColor, transition: 'width 0.5s', boxShadow: `0 0 6px ${wColor}88` }}/>
      </div>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
        {Array.from({ length: slots }).map((_, i) => {
          const it = items[i];
          const active = sel.panel === panel && sel.slot === i;
          return (
            <button
              key={i} data-testid={`inv-${panel}-${i}`}
              onClick={() => onSel({ panel, slot: i })}
              className="relative aspect-square rounded-md p-1 transition-all cursor-pointer flex items-center justify-center"
              style={{
                background: it ? 'var(--bg-raised)' : 'rgba(20,23,29,0.4)',
                border: `1px solid ${active ? (it ? CAT_COLOR[it.cat] : accent) : (it ? 'var(--bd-subtle)' : 'transparent')}`,
                boxShadow: active ? `0 0 0 1px ${it ? CAT_COLOR[it.cat] : accent}, 0 0 12px ${it ? CAT_COLOR[it.cat] : accent}55` : 'none',
              }}>
              {it && (
                <>
                  <span style={{ fontSize: 22 }}>{CAT_EMOJI[it.cat]}</span>
                  <span className="absolute bottom-0.5 right-1 text-[9.5px] font-mono font-bold leading-none" style={{ color: 'var(--tx-primary)' }}>{it.qty}</span>
                </>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
