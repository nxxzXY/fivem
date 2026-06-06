import React from 'react';
import { MonitorSmartphone, Server, Users, Activity, Cpu, Database, Wifi } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

export default function Dashboard({ onClose }) {
  return (
    <PanelFrame icon={MonitorSmartphone} eyebrow="Server · Live Console" title="Dash board" onClose={onClose} width="980px">
      <div className="grid grid-cols-4 gap-3 mb-4">
        <T l="Spieler online" v="128 / 256" i={Users} c="var(--ac-primary)"/>
        <T l="CPU Last" v="42%" i={Cpu} c="var(--ac-cool)"/>
        <T l="RAM" v="6.2 / 16 GB" i={Database} c="var(--ac-warm)"/>
        <T l="Ping" v="34ms" i={Wifi} c="var(--st-success)"/>
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
        <div className="sv-card" style={{ padding: 18 }}>
          <div className="flex items-center gap-2 mb-3"><Activity size={14} color="var(--ac-primary)"/><div className="sv-eyebrow">Aktivität (24h)</div></div>
          <svg width="100%" height="120" viewBox="0 0 400 120">
            <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--ac-primary)" stopOpacity="0.6"/><stop offset="1" stopColor="var(--ac-primary)" stopOpacity="0"/></linearGradient></defs>
            <path d="M 0 80 L 40 60 L 80 70 L 120 40 L 160 50 L 200 30 L 240 45 L 280 25 L 320 35 L 360 20 L 400 30 L 400 120 L 0 120 Z" fill="url(#g)"/>
            <path d="M 0 80 L 40 60 L 80 70 L 120 40 L 160 50 L 200 30 L 240 45 L 280 25 L 320 35 L 360 20 L 400 30" stroke="var(--ac-primary)" strokeWidth="2" fill="none"/>
          </svg>
        </div>
        <div className="sv-card" style={{ padding: 18 }}>
          <div className="flex items-center gap-2 mb-3"><Server size={14} color="var(--ac-cool)"/><div className="sv-eyebrow">Server-Logs</div></div>
          <div className="space-y-1.5 text-[10.5px] font-mono">
            <div style={{ color: 'var(--st-success)' }}>[14:32:41] Player connected · ID 4711</div>
            <div style={{ color: 'var(--tx-secondary)' }}>[14:32:38] Vehicle spawned · Sultan RS</div>
            <div style={{ color: 'var(--ac-warm)' }}>[14:32:12] Warning: high CPU on script.lua</div>
            <div style={{ color: 'var(--st-success)' }}>[14:31:50] Job assigned · Mechanic</div>
            <div style={{ color: 'var(--tx-secondary)' }}>[14:31:42] Transaction · $320 salary</div>
            <div style={{ color: 'var(--st-danger)' }}>[14:30:18] Error: tx-failed retrying</div>
          </div>
        </div>
      </div>
    </PanelFrame>
  );
}
const T = ({ l, v, i: I, c }) => (<div className="sv-card" style={{ padding: 14 }}><div className="flex items-center gap-2 mb-2"><I size={12} color={c}/><span className="sv-eyebrow" style={{ color: 'var(--tx-muted)' }}>{l}</span></div><div className="font-display text-[20px] leading-none" style={{ color: c }}>{v}</div></div>);
