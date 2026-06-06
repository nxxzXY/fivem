import React, { useState } from 'react';
import { Trophy, MapPin, Timer, Flag, Users } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const RACES = [
  { id: 'circuit', name: 'Vinewood Circuit', laps: 3, dist: '8.4 km', rec: '4:12', prize: 5000, type: 'Rundkurs' },
  { id: 'sprint',  name: 'Coastal Sprint',   laps: 1, dist: '14.2 km',rec: '7:48', prize: 8000, type: 'Sprint' },
  { id: 'drag',    name: 'Drag Strip',       laps: 1, dist: '0.8 km', rec: '14.8', prize: 2500, type: 'Drag' },
  { id: 'desert',  name: 'Desert Rally',     laps: 2, dist: '22 km',  rec: '11:35',prize: 12000,type: 'Offroad' },
];

export default function Races({ onClose }) {
  const [sel, setSel] = useState(RACES[0]);
  return (
    <PanelFrame icon={Trophy} eyebrow="Race Lobby" title="Strassen rennen" onClose={onClose} width="940px">
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="space-y-2">
          {RACES.map(r => (
            <button key={r.id} data-testid={`rc-${r.id}`} onClick={() => setSel(r)}
              className={`sv-card sv-card-interactive w-full ${sel.id === r.id ? 'sv-card-active' : ''}`} style={{ padding: 14 }}>
              <div className="flex items-center justify-between mb-1">
                <div className="font-display text-[18px] uppercase">{r.name}</div>
                <div className="sv-tag sv-tag-primary">{r.type}</div>
              </div>
              <div className="flex items-center gap-4 text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>
                <span><MapPin size={9} className="inline mb-0.5" /> {r.dist}</span>
                <span><Flag size={9} className="inline mb-0.5" /> {r.laps} Runden</span>
                <span><Timer size={9} className="inline mb-0.5" /> Best: {r.rec}</span>
              </div>
            </button>
          ))}
        </div>
        <div className="sv-card" style={{ padding: 22 }}>
          <div className="font-display text-[28px] uppercase leading-none mb-1">{sel.name}</div>
          <div className="sv-eyebrow mb-4" style={{ color: 'var(--tx-muted)' }}>{sel.type}</div>
          <div className="grid grid-cols-2 gap-2 mb-4">
            <St label="Distanz" v={sel.dist} />
            <St label="Runden" v={sel.laps} />
            <St label="Bestzeit" v={sel.rec} />
            <St label="Preisgeld" v={<Money value={sel.prize} />} />
          </div>
          <div className="sv-card mb-4" style={{ padding: 12 }}>
            <div className="sv-eyebrow mb-2">Teilnehmer · 8 / 12</div>
            <div className="flex gap-1">{Array.from({ length: 8 }).map((_, i) => (<div key={i} style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--bg-base)', border: '1px solid var(--bd-default)', fontSize: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'var(--ac-primary)' }}>{i+1}</div>))}</div>
          </div>
          <button data-testid="rc-join" className="sv-btn sv-btn-primary sv-btn-lg w-full"><Trophy size={14} /> Beitreten</button>
        </div>
      </div>
    </PanelFrame>
  );
}
const St = ({ label, v }) => (<div className="sv-card text-center" style={{ padding: 10 }}><div className="font-mono font-bold text-[13px]">{v}</div><div className="text-[9.5px] mt-1" style={{ color: 'var(--tx-muted)' }}>{label}</div></div>);
