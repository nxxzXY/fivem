import React, { useState } from 'react';
import { Drama, User, Palette, Shirt, Eye, Save } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const SECTIONS = [
  { id: 'face',  label: 'Gesicht',  icon: User },
  { id: 'hair',  label: 'Haare',    icon: Drama },
  { id: 'eyes',  label: 'Augen',    icon: Eye },
  { id: 'skin',  label: 'Haut',     icon: Palette },
  { id: 'cloth', label: 'Kleidung', icon: Shirt },
];

const SLIDERS = {
  face:  [['Gesichtsform', 50], ['Wangen', 30], ['Kiefer', 60], ['Nase', 45], ['Mund', 55]],
  hair:  [['Schnitt', 12], ['Farbe', 8], ['Strähnen', 30]],
  eyes:  [['Größe', 50], ['Position', 40], ['Augenbraue', 60]],
  skin:  [['Hautton', 35], ['Sommersprossen', 10], ['Falten', 0]],
  cloth: [['Oberteil', 4], ['Hose', 7], ['Schuhe', 2]],
};

const PRESETS = ['#f4e0c8', '#dcc0a0', '#c89878', '#a87858', '#785840', '#503828'];

export default function Charcreator({ onClose }) {
  const [sec, setSec] = useState('face');
  const [skin, setSkin] = useState(PRESETS[1]);
  const [vals, setVals] = useState(() => Object.fromEntries(Object.entries(SLIDERS).map(([k, arr]) => [k, arr.map(a => a[1])])));

  const updateSlider = (i, v) => setVals(o => ({ ...o, [sec]: o[sec].map((x, idx) => idx === i ? v : x) }));

  return (
    <PanelFrame icon={Drama} eyebrow="Charakter-Editor" title="Char editor" onClose={onClose} width="1020px" maxHeight="84vh">
      <div className="grid gap-4" style={{ gridTemplateColumns: '180px 1fr 1.3fr' }}>
        {/* Sections */}
        <div className="space-y-1.5">
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => setSec(s.id)} data-testid={`cc-${s.id}`}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-left transition-all ${sec === s.id ? 'sv-card-active' : ''}`}
              style={{
                background: sec === s.id ? 'rgba(212,255,58,0.08)' : 'var(--bg-raised)',
                border: sec === s.id ? '1px solid rgba(212,255,58,0.4)' : '1px solid var(--bd-subtle)',
                cursor: 'pointer'
              }}>
              <s.icon size={14} color={sec === s.id ? 'var(--ac-primary)' : 'var(--tx-secondary)'} />
              <span className="text-[12px] font-semibold">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Avatar preview */}
        <div className="sv-card flex flex-col items-center justify-center" style={{ padding: 20 }}>
          <div className="relative flex items-center justify-center mb-3" style={{
            width: '100%', height: 280, borderRadius: 12,
            background: `linear-gradient(180deg, ${skin}33, transparent), linear-gradient(135deg, var(--bg-raised), var(--bg-base))`,
            border: '1px solid var(--bd-default)',
          }}>
            <div style={{
              width: 110, height: 110, borderRadius: '50%',
              background: `radial-gradient(circle at 35% 30%, ${skin}, ${skin}aa 60%, ${skin}55 100%)`,
              boxShadow: '0 12px 40px rgba(0,0,0,0.5), inset -8px -16px 32px rgba(0,0,0,0.25)',
            }}/>
            <div className="absolute bottom-3 left-3 sv-tag">PREVIEW</div>
          </div>
          <div className="sv-eyebrow mb-2">Hautton</div>
          <div className="flex gap-1.5">
            {PRESETS.map(c => (
              <button key={c} onClick={() => setSkin(c)} data-testid={`cc-skin-${c}`}
                className="rounded-full transition-all"
                style={{
                  width: 26, height: 26, background: c, cursor: 'pointer',
                  border: skin === c ? '2px solid var(--ac-primary)' : '2px solid var(--bd-default)',
                  boxShadow: skin === c ? '0 0 12px var(--ac-primary-glow)' : 'none',
                }}/>
            ))}
          </div>
        </div>

        {/* Sliders */}
        <div className="sv-card" style={{ padding: 22, display: 'flex', flexDirection: 'column' }}>
          <div className="sv-eyebrow mb-1">Bereich</div>
          <div className="font-display text-[24px] uppercase leading-none mb-4">{SECTIONS.find(s => s.id === sec).label}</div>
          <div className="space-y-4" style={{ flex: 1 }}>
            {SLIDERS[sec].map(([label], i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px]" style={{ color: 'var(--tx-secondary)' }}>{label}</span>
                  <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--ac-primary)' }}>{vals[sec][i]}</span>
                </div>
                <input type="range" min="0" max="100" value={vals[sec][i]} onChange={e => updateSlider(i, Number(e.target.value))}
                  className="w-full"
                  style={{ accentColor: 'var(--ac-primary)' }}/>
              </div>
            ))}
          </div>
          <button className="sv-btn sv-btn-primary mt-5" data-testid="cc-save"><Save size={14} /> Charakter speichern</button>
        </div>
      </div>
    </PanelFrame>
  );
}
