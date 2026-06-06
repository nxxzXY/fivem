import React from 'react';
import { Home as HIcon, Boxes, Users, Settings2, KeyRound, Lock, DoorOpen } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const ACTIONS = [
  { id: 'inv',   l: 'Inventar',       icon: Boxes,    desc: 'Hausschrank durchsuchen' },
  { id: 'door',  l: 'Tür öffnen',     icon: DoorOpen, desc: 'Eingangstür freischalten' },
  { id: 'lock',  l: 'Abschließen',    icon: Lock,     desc: 'Schließe das Schloss' },
  { id: 'keys',  l: 'Schlüssel-Mgmt', icon: KeyRound, desc: 'Schlüssel an Bewohner geben' },
  { id: 'guest', l: 'Bewohner',       icon: Users,    desc: 'Mitbewohner verwalten' },
  { id: 'sell',  l: 'Verkaufen',      icon: Settings2,desc: 'Immobilie veräußern' },
];
export default function Housing({ onClose }) {
  return (
    <PanelFrame icon={HIcon} eyebrow="Hausmenü" title="Mein zuhause" onClose={onClose} width="780px">
      <div className="sv-card mb-4 flex items-center gap-4" style={{ padding: 18 }}>
        <HIcon size={40} color="var(--ac-primary)" />
        <div className="flex-1">
          <div className="sv-eyebrow mb-1">Adresse</div>
          <div className="font-display text-[22px] uppercase leading-none">Vinewood Hills 12</div>
          <div className="text-[11px] mt-1" style={{ color: 'var(--tx-muted)' }}>4 Zimmer · 220 m² · Garage 2 Plätze</div>
        </div>
        <div className="sv-tag sv-tag-success">EIGENTUM</div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {ACTIONS.map(a => (
          <button key={a.id} data-testid={`hs-${a.id}`} className="sv-card sv-card-interactive text-left" style={{ padding: 14 }}>
            <a.icon size={22} color="var(--ac-primary)" />
            <div className="text-[13px] font-bold mt-2">{a.l}</div>
            <div className="text-[10.5px] mt-1" style={{ color: 'var(--tx-muted)' }}>{a.desc}</div>
          </button>
        ))}
      </div>
    </PanelFrame>
  );
}
