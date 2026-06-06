import React from 'react';
import { FileText, Calendar, User, ShieldHalf, CheckCircle2 } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

export default function Vehiclepaper({ onClose }) {
  return (
    <PanelFrame icon={FileText} eyebrow="Fahrzeugbrief · LSC Behörde" title="Fz papiere" onClose={onClose} width="560px">
      <div className="sv-card mb-4" style={{ padding: 18, background: 'linear-gradient(135deg, rgba(212,255,58,0.08), transparent)', borderColor: 'rgba(212,255,58,0.3)' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="sv-eyebrow">Kennzeichen</div>
          <div className="sv-tag sv-tag-success">GÜLTIG</div>
        </div>
        <div className="font-display text-[36px] uppercase leading-none tracking-wider text-center py-2" style={{ background: 'var(--bg-base)', borderRadius: 6, border: '1px solid var(--bd-default)', color: 'var(--ac-primary)' }}>SV · 731 · RS</div>
      </div>
      <div className="space-y-2.5">
        <R icon={User} l="Halter" v="Max Mustermann"/>
        <R icon={Calendar} l="Erstzulassung" v="14.08.2024"/>
        <R icon={ShieldHalf} l="HU/AU bis" v="14.08.2026"/>
        <R icon={FileText} l="Modell" v="Sultan RS · Sport"/>
        <R icon={CheckCircle2} l="Versicherung" v="Premium · 1.245 $ / Jahr" c="var(--st-success)"/>
      </div>
      <div className="grid grid-cols-2 gap-2 mt-5">
        <button className="sv-btn">Drucken</button>
        <button className="sv-btn sv-btn-primary">An Polizei zeigen</button>
      </div>
    </PanelFrame>
  );
}
const R = ({ icon: I, l, v, c }) => (<div className="flex items-center gap-3 px-3 py-2.5 rounded-md" style={{ background: 'var(--bg-raised)' }}><I size={14} color="var(--tx-muted)"/><span className="text-[12px] flex-1" style={{ color: 'var(--tx-muted)' }}>{l}</span><span className="font-mono text-[12px] font-bold" style={{ color: c || 'var(--tx-primary)' }}>{v}</span></div>);
