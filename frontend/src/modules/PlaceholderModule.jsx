import React from 'react';
import { Wrench } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

export const PlaceholderModule = ({ mod, onClose }) => {
  const Icon = mod.icon;
  return (
    <PanelFrame icon={Icon} eyebrow={mod.eyebrow} title={mod.title} onClose={onClose} width="560px">
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div
          className="flex items-center justify-center mb-6"
          style={{
            width: 80, height: 80, borderRadius: 20,
            background: 'linear-gradient(180deg, rgba(212,255,58,0.08), transparent)',
            border: '1px dashed rgba(212,255,58,0.3)',
          }}
        >
          <Wrench size={32} color="var(--ac-primary)" strokeWidth={1.5} />
        </div>
        <div className="font-display text-[22px] uppercase mb-2">In Arbeit</div>
        <p className="text-[13px] max-w-[380px]" style={{ color: 'var(--tx-secondary)' }}>
          Das Modul <span style={{ color: 'var(--ac-primary)', fontWeight: 600 }}>{mod.title}</span> wird gerade im neuen
          Design-System umgesetzt. Die Sidebar zeigt schon alle ~50 Module die folgen.
        </p>
        <div className="flex gap-2 mt-5">
          <div className="sv-tag sv-tag-info">{mod.cat}</div>
          <div className="sv-tag">Coming Next</div>
        </div>
      </div>
    </PanelFrame>
  );
};
