import React, { useState } from 'react';
import { Briefcase, Pizza, Wrench, Car, ShieldHalf, Truck, Hammer, Stethoscope, Check } from 'lucide-react';
import { PanelFrame, RowItem } from '@/components/shell/Primitives';

const JOBS = [
  { id: 'mechanic',  name: 'Mechaniker',     icon: Wrench, salary: 320, workers: 4, desc: 'Repariere defekte Fahrzeuge, tausche Teile und verdiene pro Auftrag. Schnelle Aufträge in der Stadt.' },
  { id: 'taxi',      name: 'Taxifahrer',     icon: Car, salary: 240, workers: 7, desc: 'Befördere Bürger durch die Stadt. Höhere Trinkgelder bei zügiger und sicherer Fahrweise.' },
  { id: 'pizza',     name: 'Pizzabote',      icon: Pizza, salary: 180, workers: 2, desc: 'Liefere Bestellungen an Kunden aus. Einsteiger-freundlich, viel Bewegung.' },
  { id: 'trucker',   name: 'LKW-Fahrer',     icon: Truck, salary: 410, workers: 3, desc: 'Lange Transportrouten quer durch San Andreas. Sehr profitabel auf hohem Level.' },
  { id: 'sec',       name: 'Security',       icon: ShieldHalf, salary: 380, workers: 5, desc: 'Sichere Werttransporte und Veranstaltungen. Bewaffnet, höheres Gefahrenrisiko.' },
  { id: 'medic',     name: 'Sanitäter',      icon: Stethoscope, salary: 460, workers: 6, desc: 'Versorge Verletzte und stelle Patienten wieder her. Whitelist-Fraktion.' },
  { id: 'builder',   name: 'Bauarbeiter',    icon: Hammer, salary: 290, workers: 2, desc: 'Errichte Strukturen auf der Baustelle. Körperlich anspruchsvoll, gute Bonuszahlungen.' },
];

export default function Jobcenter({ onClose }) {
  const [sel, setSel] = useState(JOBS[0]);
  const [current, setCurrent] = useState('Arbeitslos');

  return (
    <PanelFrame icon={Briefcase} eyebrow="Karriere & Anstellung" title="Job center" onClose={onClose} width="900px" maxHeight="80vh">
      <div className="grid gap-5" style={{ gridTemplateColumns: '1.05fr 1fr' }}>
        {/* Left: Detail */}
        <div className="sv-card" style={{ padding: 22, display: 'flex', flexDirection: 'column' }}>
          <div className="relative mb-5 overflow-hidden" style={{
            height: 130, borderRadius: 12,
            background: 'linear-gradient(135deg, rgba(212,255,58,0.18), rgba(110,142,255,0.12), rgba(255,107,61,0.16))',
            border: '1px solid var(--bd-default)',
          }}>
            <div className="absolute inset-0 flex items-center justify-center">
              <sel.icon size={56} color="var(--ac-primary)" strokeWidth={1.6} style={{ filter: 'drop-shadow(0 0 24px var(--ac-primary-glow))' }} />
            </div>
            <div className="absolute top-3 left-3 sv-tag sv-tag-primary">Beruf #{JOBS.indexOf(sel) + 1}</div>
            <div className="absolute top-3 right-3 sv-tag">{sel.workers} im Dienst</div>
          </div>
          <div className="sv-eyebrow mb-1">Berufsbild</div>
          <div className="font-display text-[30px] leading-none mb-3 uppercase">{sel.name}</div>
          <p className="text-[12.5px] leading-relaxed mb-5" style={{ color: 'var(--tx-secondary)' }}>{sel.desc}</p>

          <div className="grid grid-cols-2 gap-2 mb-5">
            <div className="sv-card" style={{ padding: 12 }}>
              <div className="sv-eyebrow mb-1" style={{ color: 'var(--tx-muted)' }}>Gehalt / Tag</div>
              <div className="font-mono text-[20px] font-semibold" style={{ color: 'var(--ac-primary)' }}>{sel.salary}$</div>
            </div>
            <div className="sv-card" style={{ padding: 12 }}>
              <div className="sv-eyebrow mb-1" style={{ color: 'var(--tx-muted)' }}>Arbeiter</div>
              <div className="font-mono text-[20px] font-semibold">{sel.workers}</div>
            </div>
          </div>

          <button data-testid="jc-sign-btn" onClick={() => setCurrent(sel.name)} className="sv-btn sv-btn-primary sv-btn-lg">
            <Check size={14} /> Vertrag unterschreiben
          </button>
        </div>

        {/* Right: List */}
        <div className="flex flex-col" style={{ minHeight: 0 }}>
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="sv-eyebrow">Verfügbare Berufe</div>
            <div className="text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>{JOBS.length} Berufe</div>
          </div>
          <div className="overflow-y-auto pr-1" style={{ flex: 1 }}>
            {JOBS.map(j => (
              <RowItem
                key={j.id}
                testId={`jc-job-${j.id}`}
                active={sel.id === j.id}
                onClick={() => setSel(j)}
                left={<j.icon size={18} strokeWidth={2} />}
                title={j.name}
                sub={`${j.workers} im Dienst · ${j.salary}$ / Tag`}
                right={<div className="sv-tag sv-tag-primary">{j.salary}$</div>}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-5 pt-4" style={{ borderTop: '1px solid var(--bd-subtle)' }}>
        <div>
          <div className="sv-eyebrow mb-1">Aktueller Beruf</div>
          <div className="font-display text-[18px] uppercase" style={{ color: current === 'Arbeitslos' ? 'var(--tx-muted)' : 'var(--ac-primary)' }}>{current}</div>
        </div>
        <div className="flex gap-2">
          <button className="sv-btn sv-btn-danger" data-testid="jc-quit-btn" onClick={() => setCurrent('Arbeitslos')}>Kündigen</button>
          <button className="sv-btn sv-btn-ghost" onClick={onClose}>Schließen</button>
        </div>
      </div>
    </PanelFrame>
  );
}
