import React from 'react';
import { Swords, Users, Trophy, Skull, Timer } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const MAPS = [
  { id: 'wh',   l: 'Warehouse',   players: 8 },
  { id: 'park', l: 'Vespucci',    players: 12 },
  { id: 'air',  l: 'Airport',     players: 16 },
];
const LB = [
  { name: 'M. Torres', k: 18, d: 4 },
  { name: 'A. Weber',  k: 14, d: 6 },
  { name: 'S. Lopez',  k: 11, d: 9 },
  { name: 'J. Carter', k: 7,  d: 10 },
];

export default function Ffa({ onClose }) {
  const [sel, setSel] = React.useState(MAPS[0]);
  return (
    <PanelFrame icon={Swords} eyebrow="Free For All · Arena" title="FFA combat" onClose={onClose} width="880px">
      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div>
          <div className="sv-eyebrow mb-3">Maps</div>
          <div className="space-y-2 mb-5">
            {MAPS.map(m => (
              <button key={m.id} data-testid={`ffa-${m.id}`} onClick={() => setSel(m)} className={`sv-card sv-card-interactive w-full flex items-center gap-3 ${sel.id === m.id ? 'sv-card-active' : ''}`} style={{ padding: 12 }}>
                <Swords size={20} color="var(--st-danger)" />
                <div className="flex-1 text-left">
                  <div className="text-[13px] font-bold">{m.l}</div>
                  <div className="text-[10px] font-mono" style={{ color: 'var(--tx-muted)' }}>{m.players} Spieler</div>
                </div>
                <Users size={12} color="var(--tx-muted)"/>
              </button>
            ))}
          </div>
          <button className="sv-btn sv-btn-primary sv-btn-lg w-full" data-testid="ffa-join"><Swords size={14}/> Lobby beitreten</button>
        </div>
        <div className="sv-card" style={{ padding: 18 }}>
          <div className="flex items-center gap-2 mb-3"><Trophy size={14} color="var(--st-warning)" /><div className="sv-eyebrow">Bestenliste</div></div>
          <div className="space-y-1">
            {LB.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3 px-3 py-2 rounded-md" style={{ background: i === 0 ? 'rgba(255,184,61,0.08)' : 'var(--bg-base)' }}>
                <span className="font-mono font-bold text-[12px] w-4" style={{ color: i === 0 ? 'var(--st-warning)' : 'var(--tx-muted)' }}>#{i+1}</span>
                <span className="text-[12px] font-semibold flex-1">{p.name}</span>
                <div className="flex items-center gap-1"><Swords size={10} color="var(--ac-primary)"/><span className="font-mono text-[11px] font-bold">{p.k}</span></div>
                <div className="flex items-center gap-1"><Skull size={10} color="var(--tx-muted)"/><span className="font-mono text-[11px]" style={{ color: 'var(--tx-muted)' }}>{p.d}</span></div>
              </div>
            ))}
          </div>
          <div className="sv-divider"/>
          <div className="flex items-center justify-between text-[11.5px]"><span style={{ color: 'var(--tx-muted)' }}>Nächste Runde</span><span className="font-mono font-bold"><Timer size={11} className="inline mb-0.5"/> 02:14</span></div>
        </div>
      </div>
    </PanelFrame>
  );
}
