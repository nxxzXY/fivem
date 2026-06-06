import React, { useState } from 'react';
import { Sparkles, Droplet, Gem, ArrowRight, Check } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

/**
 * Carwash — Original-Aufbau (siehe screens/carwash.html):
 *   3 Pakete: Standard / Premium / Ultimate
 *   Pro Paket: Icon, Title, Description, Tags (Feature + Dauer), Preis + "PREIS"-Label, "Auswählen →"
 */
const PKGS = [
  { id: 'std',  icon: Sparkles, name: 'Standard Wäsche', desc: 'Schnelle oberflächliche Reinigung', price: 50,  color: '#6e8eff',         tags: ['Karosserie', '~30 Sek'] },
  { id: 'prem', icon: Droplet,  name: 'Premium Wäsche',  desc: 'Lackpolitur & Felgenreinigung',     price: 100, color: 'var(--ac-primary)', tags: ['Politur', 'Felgen', '~60 Sek'] },
  { id: 'ult',  icon: Gem,      name: 'Ultimate Wäsche', desc: 'Komplettwäsche + Unterboden + Wachs', price: 200, color: 'var(--ac-warm)',  tags: ['Unterboden', 'Wachs', '~90 Sek'] },
];

export default function Carwash({ onClose }) {
  const [paid, setPaid] = useState(null);

  const select = (p) => { setPaid(p); setTimeout(() => setPaid(null), 2200); };

  return (
    <PanelFrame icon={Sparkles} eyebrow="Auto · Reinigung" title="Auto wäsche" onClose={onClose} width="720px">
      <div className="space-y-3">
        {PKGS.map(p => (
          <div key={p.id} data-testid={`cw-${p.id}`} className="sv-card flex items-center gap-4 p-4"
            style={{ borderColor: paid?.id === p.id ? p.color : 'var(--bd-subtle)' }}>
            {/* Icon */}
            <div className="flex items-center justify-center shrink-0" style={{
              width: 64, height: 64, borderRadius: 14,
              background: `linear-gradient(180deg, ${p.color}28, transparent)`,
              border: `1px solid ${p.color}66`,
              boxShadow: `inset 0 0 18px ${p.color}22`,
            }}>
              <p.icon size={30} color={p.color} strokeWidth={1.6} />
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <div className="font-display text-[22px] uppercase leading-tight">{p.name}</div>
              <div className="text-[12px] mt-1 mb-2" style={{ color: 'var(--tx-secondary)' }}>{p.desc}</div>
              <div className="flex flex-wrap gap-1.5">
                {p.tags.map(t => (
                  <span key={t} className="sv-tag" style={{ fontSize: 9 }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Preis */}
            <div className="text-right shrink-0" style={{ minWidth: 100 }}>
              <div className="sv-eyebrow mb-1" style={{ color: 'var(--tx-muted)' }}>Preis</div>
              <div className="font-display text-[28px] leading-none" style={{ color: p.color }}>
                {p.price}<span className="text-[14px] ml-0.5">$</span>
              </div>
            </div>

            {/* CTA */}
            <button data-testid={`cw-go-${p.id}`} onClick={() => select(p)}
              className="sv-btn shrink-0"
              style={{
                borderColor: p.color, color: paid?.id === p.id ? '#0a0b0e' : p.color,
                background: paid?.id === p.id ? p.color : 'transparent',
                fontWeight: 700,
              }}>
              {paid?.id === p.id ? <><Check size={13} /> OK</> : <>Auswählen <ArrowRight size={13} /></>}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-4 text-center text-[10.5px]" style={{ color: 'var(--tx-muted)' }}>
        Hinweis · Fahrzeug muss in der Wasch-Spur stehen.
      </div>
    </PanelFrame>
  );
}
