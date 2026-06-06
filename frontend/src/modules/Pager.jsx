import React, { useState } from 'react';
import { Bell, ChevronLeft, ChevronRight, Send } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const MSGS = [
  { sender: 'DISPATCH', tag: 'danger',  time: '14:30', text: '10-71 Raubüberfall · Fleeca Bank Vinewood. Einheiten bitte ausrücken. Verdächtige bewaffnet.' },
  { sender: 'EMS',      tag: 'info',    time: '14:12', text: 'Verkehrsunfall Route 68. Zwei Verletzte, Rettungsdienst angefordert.' },
  { sender: 'MECHANIC', tag: 'warning', time: '13:58', text: 'Abschleppauftrag: Sandy Shores. Blauer Sultan, Kennzeichen 49KZ112. Kunde wartet.' },
  { sender: 'BOSS',     tag: 'primary', time: '13:30', text: 'Meeting heute 16:00 im Büro. Anwesenheit Pflicht für alle Officer.' },
];

export default function Pager({ onClose }) {
  const [idx, setIdx] = useState(0);
  const m = MSGS[idx];

  return (
    <PanelFrame icon={Bell} eyebrow="LSPD · Funkmeldung" title="Pa ger" onClose={onClose} width="520px">
      <div className="sv-card" style={{ padding: 20, background: 'linear-gradient(180deg, var(--bg-raised), var(--bg-base))' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className={`sv-tag sv-tag-${m.tag}`}>{m.sender}</div>
            <div className="text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>{m.time}</div>
          </div>
          <div className="text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>{idx + 1} / {MSGS.length}</div>
        </div>
        <div className="text-[13.5px] leading-relaxed py-3" style={{ color: 'var(--tx-primary)' }}>
          {m.text}
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <button data-testid="pg-prev" className="sv-btn" onClick={() => setIdx(i => (i - 1 + MSGS.length) % MSGS.length)}>
          <ChevronLeft size={13} /> Zurück
        </button>
        <button className="sv-btn sv-btn-primary" data-testid="pg-reply">
          <Send size={13} /> Antworten
        </button>
        <button data-testid="pg-next" className="sv-btn" onClick={() => setIdx(i => (i + 1) % MSGS.length)}>
          Weiter <ChevronRight size={13} />
        </button>
      </div>
    </PanelFrame>
  );
}
