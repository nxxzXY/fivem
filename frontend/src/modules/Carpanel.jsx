import React from 'react';
import { Settings, Lock, Power, Lightbulb, Snowflake, Volume2, Radio, Disc3, Sun } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const TOGGLES = [
  { id: 'lock',   l: 'Türen',    icon: Lock,        on: true },
  { id: 'engine', l: 'Motor',    icon: Power,       on: true },
  { id: 'lights', l: 'Licht',    icon: Lightbulb,   on: false },
  { id: 'ac',     l: 'Klima',    icon: Snowflake,   on: false },
  { id: 'horn',   l: 'Hupe',     icon: Volume2,     on: false },
  { id: 'radio',  l: 'Radio',    icon: Radio,       on: true },
  { id: 'trunk',  l: 'Kofferr.', icon: Disc3,       on: false },
  { id: 'roof',   l: 'Verdeck',  icon: Sun,         on: false },
];
export default function Carpanel({ onClose }) {
  const [state, setState] = React.useState(Object.fromEntries(TOGGLES.map(t => [t.id, t.on])));
  return (
    <PanelFrame icon={Settings} eyebrow="Fahrzeug-Steuerung" title="Car panel" onClose={onClose} width="640px">
      <div className="grid grid-cols-4 gap-2.5">
        {TOGGLES.map(t => {
          const on = state[t.id];
          return (
            <button key={t.id} data-testid={`cp-${t.id}`} onClick={() => setState(s => ({ ...s, [t.id]: !s[t.id] }))}
              className="sv-card sv-card-interactive flex flex-col items-center justify-center transition-all"
              style={{ padding: '16px 6px', aspectRatio: 1,
                background: on ? 'rgba(212,255,58,0.10)' : 'var(--bg-raised)',
                borderColor: on ? 'rgba(212,255,58,0.4)' : 'var(--bd-subtle)',
                boxShadow: on ? 'inset 0 0 16px rgba(212,255,58,0.08), 0 0 16px rgba(212,255,58,0.15)' : 'none' }}>
              <t.icon size={26} color={on ? 'var(--ac-primary)' : 'var(--tx-muted)'} strokeWidth={1.8}/>
              <span className="text-[10.5px] font-bold mt-2">{t.l}</span>
              <span className="text-[9px] font-mono mt-1" style={{ color: on ? 'var(--st-success)' : 'var(--tx-muted)' }}>{on ? 'AN' : 'AUS'}</span>
            </button>
          );
        })}
      </div>
    </PanelFrame>
  );
}
