import React, { useState } from 'react';
import { Users, ArrowDownToLine, ArrowUpFromLine, FileText, UserPlus, ChevronUp, ChevronDown } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const MEMBERS = [
  { name: 'M. Torres',  rank: 'Boss',     online: true },
  { name: 'A. Weber',   rank: 'Officer',  online: true },
  { name: 'S. Lopez',   rank: 'Officer',  online: false },
  { name: 'J. Carter',  rank: 'Senior',   online: true },
  { name: 'T. Becker',  rank: 'Member',   online: true },
  { name: 'L. Frank',   rank: 'Cadet',    online: false },
];
const LOGS = [
  { t: 'Mike Torres hat Anna Weber befördert (Officer)', time: 'vor 5 Min' },
  { t: 'Sarah Lopez hat $5.000 ausgezahlt',              time: 'vor 22 Min' },
  { t: 'James Carter hat Tom Becker eingestellt',        time: 'vor 1 Std' },
  { t: 'Mike Torres hat $20.000 eingezahlt',             time: 'vor 3 Std' },
];

export default function Fractionmanagement({ onClose }) {
  const [tab, setTab] = useState('dash');
  return (
    <PanelFrame icon={Users} eyebrow="Boss-Menü · Fraktionsverwaltung" title="Fraktion mgmt" onClose={onClose} width="980px" maxHeight="82vh">
      <div className="flex gap-1 mb-4 p-1 rounded-lg" style={{ background: 'var(--bg-base)', border: '1px solid var(--bd-subtle)', width: 'fit-content' }}>
        {[['dash', 'Dashboard'], ['mem', 'Mitglieder'], ['fin', 'Finanzen'], ['log', 'Logs']].map(([id, l]) => (
          <button key={id} data-testid={`fr-${id}`} onClick={() => setTab(id)}
            className="px-3 py-1.5 rounded-md text-[11.5px] font-semibold transition-all"
            style={{ background: tab === id ? 'var(--ac-primary)' : 'transparent', color: tab === id ? '#0a0b0e' : 'var(--tx-secondary)', border: 'none', cursor: 'pointer' }}>{l}</button>
        ))}
      </div>

      {tab === 'dash' && (
        <div className="grid grid-cols-3 gap-3">
          <div className="sv-card" style={{ padding: 16 }}>
            <div className="sv-eyebrow mb-2">Fraktionskasse</div>
            <div className="font-display text-[28px] leading-none"><Money value={245800} /></div>
          </div>
          <div className="sv-card" style={{ padding: 16 }}>
            <div className="sv-eyebrow mb-2">Mitglieder</div>
            <div className="font-display text-[28px] leading-none">{MEMBERS.length}<span className="text-[14px]" style={{ color: 'var(--tx-muted)' }}> · {MEMBERS.filter(m => m.online).length} online</span></div>
          </div>
          <div className="sv-card" style={{ padding: 16 }}>
            <div className="sv-eyebrow mb-2">Letzte Aktion</div>
            <div className="text-[12px] mt-1">{LOGS[0].t}</div>
            <div className="text-[10px] font-mono mt-1" style={{ color: 'var(--tx-muted)' }}>{LOGS[0].time}</div>
          </div>
        </div>
      )}

      {tab === 'mem' && (
        <div className="space-y-2">
          {MEMBERS.map(m => (
            <div key={m.name} className="sv-card flex items-center gap-3" style={{ padding: 12 }}>
              <span className="rounded-full" style={{ width: 8, height: 8, background: m.online ? 'var(--st-success)' : 'var(--tx-faint)', boxShadow: m.online ? '0 0 6px var(--st-success)' : 'none' }}/>
              <div className="flex-1">
                <div className="text-[13px] font-bold">{m.name}</div>
                <div className="text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>{m.rank}</div>
              </div>
              <button className="sv-btn sv-btn-sm"><ChevronUp size={11} /> Befördern</button>
              <button className="sv-btn sv-btn-sm"><ChevronDown size={11} /> Degr.</button>
              <button className="sv-btn sv-btn-sm sv-btn-danger">Kick</button>
            </div>
          ))}
          <button className="sv-btn sv-btn-primary w-full mt-3" data-testid="fr-add"><UserPlus size={13} /> Mitglied einstellen</button>
        </div>
      )}

      {tab === 'fin' && (
        <div className="grid grid-cols-2 gap-3">
          <div className="sv-card" style={{ padding: 18 }}>
            <div className="sv-eyebrow mb-3">Einzahlen</div>
            <input className="sv-input mb-3" placeholder="Betrag" type="number" />
            <button className="sv-btn sv-btn-primary w-full"><ArrowDownToLine size={13} /> Einzahlen</button>
          </div>
          <div className="sv-card" style={{ padding: 18 }}>
            <div className="sv-eyebrow mb-3">Auszahlen</div>
            <input className="sv-input mb-3" placeholder="Betrag" type="number" />
            <button className="sv-btn w-full" style={{ borderColor: 'rgba(255,107,61,0.4)', color: 'var(--ac-warm)' }}><ArrowUpFromLine size={13} /> Auszahlen</button>
          </div>
        </div>
      )}

      {tab === 'log' && (
        <div className="space-y-2">
          {LOGS.map((l, i) => (
            <div key={i} className="sv-card flex items-center gap-3" style={{ padding: 10 }}>
              <FileText size={14} color="var(--ac-primary)" />
              <div className="flex-1 text-[12px]">{l.t}</div>
              <div className="text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>{l.time}</div>
            </div>
          ))}
        </div>
      )}
    </PanelFrame>
  );
}
