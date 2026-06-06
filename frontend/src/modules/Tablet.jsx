import React from 'react';
import { MonitorSmartphone, Phone, MessageCircle, Camera, Mail, Compass, Music, Calculator, Settings, ShieldHalf } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const APPS = [
  { id: 'phone',   l: 'Telefon',   icon: Phone, c: '#3bd671' },
  { id: 'msg',     l: 'Nachrichten',icon: MessageCircle, c: '#6e8eff' },
  { id: 'mail',    l: 'Mail',      icon: Mail, c: '#ff6b3d' },
  { id: 'map',     l: 'Karte',     icon: Compass, c: '#22d3ee' },
  { id: 'cam',     l: 'Kamera',    icon: Camera, c: '#a78bfa' },
  { id: 'music',   l: 'Musik',     icon: Music, c: '#ff4d8d' },
  { id: 'calc',    l: 'Rechner',   icon: Calculator, c: '#ffb83d' },
  { id: 'set',     l: 'Settings',  icon: Settings, c: '#9ca3af' },
  { id: 'gov',     l: 'Behörde',   icon: ShieldHalf,c: '#d4ff3a' },
];
export default function Tablet({ onClose }) {
  return (
    <PanelFrame icon={MonitorSmartphone} eyebrow="LifeInvader · Tablet" title="Tab let" onClose={onClose} width="640px">
      <div className="sv-card mb-3 flex items-center justify-between" style={{ padding: '8px 14px' }}>
        <span className="font-mono text-[12px] font-bold">14:32</span>
        <span className="font-mono text-[10.5px]" style={{ color: 'var(--tx-muted)' }}>Vinewood Hills · Wi-Fi</span>
        <span className="font-mono text-[12px] font-bold" style={{ color: 'var(--st-success)' }}>92%</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {APPS.map(a => (
          <button key={a.id} data-testid={`tb-${a.id}`} className="sv-card sv-card-interactive flex flex-col items-center" style={{ padding: 16 }}>
            <div className="flex items-center justify-center mb-2" style={{ width: 52, height: 52, borderRadius: 14, background: `linear-gradient(135deg, ${a.c}40, ${a.c}18)`, border: `1px solid ${a.c}66`, boxShadow: `0 8px 24px ${a.c}33` }}>
              <a.icon size={26} color={a.c} strokeWidth={1.8}/>
            </div>
            <span className="text-[11px] font-semibold">{a.l}</span>
          </button>
        ))}
      </div>
    </PanelFrame>
  );
}
