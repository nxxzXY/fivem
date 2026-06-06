import React, { useState } from 'react';
import { Car, Star, Pencil, Fuel } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

/**
 * Garage — Original-Aufbau aus modules/garage.js:
 *  - 3 Tabs: Einparken | Ausparken | Favoriten
 *  - Item: label + plate + image, Favoriten-Stern, Bearbeiten-Stift,
 *    Button "Ausparken" / "Einparken" (kontextabhängig)
 */
const INIT = [
  { plate: 'SV-731-RS', label: 'Sultan RS',    klasse: 'Sport',    fuel: 78, favorite: true,  stored: true,  near: false },
  { plate: 'KZ-001-AD', label: 'Adder',        klasse: 'Super',    fuel: 42, favorite: true,  stored: true,  near: false },
  { plate: '49-XR-8B',  label: 'Sandking XL',  klasse: 'Off-Road', fuel: 65, favorite: false, stored: false, near: true  },
  { plate: 'MV-22-BT',  label: 'Bati 801',     klasse: 'Motorrad', fuel: 91, favorite: false, stored: true,  near: false },
  { plate: 'YO-99-SE',  label: 'Yosemite',     klasse: 'Pickup',   fuel: 55, favorite: false, stored: true,  near: false },
  { plate: 'TR-88-CN',  label: 'Tornado',      klasse: 'Klassiker',fuel: 12, favorite: false, stored: false, near: true  },
];

export default function Garage({ onClose }) {
  const [tab, setTab] = useState('ausparken'); // einparken | ausparken | favoriten
  const [cars, setCars] = useState(INIT);

  const list = cars.filter(v => {
    if (tab === 'ausparken') return v.stored;
    if (tab === 'einparken') return !v.stored && v.near;
    return v.favorite;
  });

  const action = (v) => {
    setCars(cs => cs.map(c => c.plate === v.plate ? { ...c, stored: !c.stored, near: c.stored ? true : false } : c));
  };
  const toggleFav = (plate) => setCars(cs => cs.map(c => c.plate === plate ? { ...c, favorite: !c.favorite } : c));

  return (
    <PanelFrame icon={Car} eyebrow="Mein Fuhrpark" title="Ga rage" onClose={onClose} width="940px">
      {/* Tabs */}
      <div className="flex gap-1 mb-5 p-1 rounded-lg" style={{ background: 'var(--bg-base)', border: '1px solid var(--bd-subtle)', width: 'fit-content' }}>
        {[
          { id: 'einparken',  label: 'Einparken',  count: cars.filter(c => !c.stored && c.near).length },
          { id: 'ausparken',  label: 'Ausparken',  count: cars.filter(c => c.stored).length },
          { id: 'favoriten',  label: 'Favoriten',  count: cars.filter(c => c.favorite).length },
        ].map(t => (
          <button key={t.id} data-testid={`gr-tab-${t.id}`} onClick={() => setTab(t.id)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-md text-[12px] font-semibold transition-all"
            style={{
              background: tab === t.id ? 'var(--ac-primary)' : 'transparent',
              color: tab === t.id ? '#0a0b0e' : 'var(--tx-secondary)',
              border: 'none', cursor: 'pointer',
            }}>
            {t.label}
            <span className="font-mono" style={{
              padding: '0 6px', borderRadius: 99, fontSize: 9,
              background: tab === t.id ? 'rgba(10,11,14,0.18)' : 'var(--bd-default)',
              color: 'inherit',
            }}>{t.count}</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      {list.length === 0 && (
        <div className="text-center py-16" style={{ color: 'var(--tx-muted)' }}>
          <Car size={32} className="mx-auto mb-3" />
          <div className="text-[13px]">Keine Fahrzeuge in diesem Tab</div>
          <div className="text-[11px] mt-1">
            {tab === 'einparken' ? 'Es ist kein Fahrzeug in deiner Nähe zum Einparken' :
             tab === 'favoriten' ? 'Markiere Fahrzeuge mit dem Stern' : '—'}
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-3">
        {list.map(v => (
          <div key={v.plate} data-testid={`gr-${v.plate}`} className="sv-card flex flex-col" style={{ padding: 14 }}>
            {/* Header: label + plate, actions */}
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="min-w-0">
                <div className="font-display text-[17px] leading-tight uppercase truncate">{v.label}</div>
                <div className="text-[10px] font-mono mt-0.5" style={{ color: 'var(--tx-muted)' }}>{v.plate}</div>
              </div>
              <div className="flex gap-1 shrink-0">
                <button onClick={() => alert('Umbenennen ' + v.plate)} className="flex items-center justify-center rounded transition-all"
                  data-testid={`gr-edit-${v.plate}`}
                  style={{ width: 24, height: 24, background: 'var(--bg-base)', border: '1px solid var(--bd-subtle)', color: 'var(--tx-muted)', cursor: 'pointer' }}>
                  <Pencil size={11} />
                </button>
                <button onClick={() => toggleFav(v.plate)} className="flex items-center justify-center rounded transition-all"
                  data-testid={`gr-star-${v.plate}`}
                  style={{
                    width: 24, height: 24, background: v.favorite ? 'rgba(255,184,61,0.12)' : 'var(--bg-base)',
                    border: `1px solid ${v.favorite ? 'rgba(255,184,61,0.4)' : 'var(--bd-subtle)'}`,
                    color: v.favorite ? 'var(--st-warning)' : 'var(--tx-muted)', cursor: 'pointer'
                  }}>
                  <Star size={11} fill={v.favorite ? 'var(--st-warning)' : 'transparent'} />
                </button>
              </div>
            </div>

            {/* Image preview */}
            <div className="relative mb-3 overflow-hidden" style={{
              height: 90, borderRadius: 8,
              background: 'linear-gradient(135deg, rgba(20,23,29,0.8), rgba(255,107,61,0.15))',
              border: '1px solid var(--bd-subtle)',
            }}>
              <div className="absolute inset-0 flex items-center justify-center">
                <Car size={56} color="var(--ac-warm)" strokeWidth={1.2} style={{ filter: 'drop-shadow(0 6px 16px rgba(255,107,61,0.4))' }} />
              </div>
              <div className="absolute top-2 left-2 sv-tag" style={{ padding: '1px 5px', fontSize: 8 }}>{v.klasse}</div>
              {/* status dot */}
              <div className="absolute top-2 right-2 flex items-center gap-1 px-1.5 py-0.5 rounded-full" style={{
                background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)',
              }}>
                <span className="rounded-full" style={{ width: 5, height: 5, background: v.stored ? 'var(--st-success)' : 'var(--st-warning)' }}/>
                <span className="text-[8.5px] font-mono font-bold" style={{ color: v.stored ? 'var(--st-success)' : 'var(--st-warning)' }}>
                  {v.stored ? 'GEPARKT' : 'AUSSEN'}
                </span>
              </div>
            </div>

            {/* Fuel mini */}
            <div className="flex items-center gap-2 mb-3">
              <Fuel size={11} color="var(--tx-muted)" />
              <div className="flex-1 relative" style={{ height: 3, background: 'var(--bg-base)', borderRadius: 99 }}>
                <div style={{
                  width: `${v.fuel}%`, height: '100%', borderRadius: 99,
                  background: v.fuel < 20 ? 'var(--st-danger)' : 'var(--ac-primary)',
                  boxShadow: '0 0 6px var(--ac-primary-glow)',
                }}/>
              </div>
              <span className="font-mono text-[9.5px] font-bold" style={{ color: v.fuel < 20 ? 'var(--st-danger)' : 'var(--tx-primary)' }}>{v.fuel}%</span>
            </div>

            {/* Action button */}
            <button data-testid={`gr-act-${v.plate}`} onClick={() => action(v)}
              className={v.stored ? "sv-btn sv-btn-primary w-full" : "sv-btn w-full"}
              style={!v.stored ? { borderColor: 'rgba(255,107,61,0.4)', color: 'var(--ac-warm)' } : {}}>
              {v.stored ? 'Ausparken' : 'Einparken'}
            </button>
          </div>
        ))}
      </div>
    </PanelFrame>
  );
}
