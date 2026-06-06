import React, { useState, useEffect } from 'react';
import { KeyRound, Wrench, Hammer } from 'lucide-react';

/**
 * Progress — HUD-Overlay (unten am Bildschirm, schmale Bar)
 * Referenz: aktion-progress.js · zentrierter Balken mit Label + %
 */
const TASKS = [
  { id: 'lockpick', label: 'Schloss knacken', icon: KeyRound, color: '#ff4d8d', dur: 6000 },
  { id: 'repair',   label: 'Reparieren',      icon: Wrench,   color: 'var(--ac-primary)', dur: 4000 },
  { id: 'craft',    label: 'Verarbeiten',     icon: Hammer,   color: 'var(--ac-warm)', dur: 8000 },
];

export default function Progress() {
  const [task, setTask] = useState(TASKS[0]);
  const [pct, setPct] = useState(0);
  useEffect(() => {
    setPct(0);
    const t = setInterval(() => setPct(p => (p >= 100 ? 0 : p + 1.4)), task.dur / 70);
    return () => clearInterval(t);
  }, [task]);

  return (
    <div data-testid="prog-root" className="absolute" style={{ left: '50%', bottom: 90, transform: 'translateX(-50%)', pointerEvents: 'auto', width: 520 }}>
      <div className="sv-card sv-anim-pop" style={{ padding: '14px 18px' }}>
        <div className="flex items-center gap-3 mb-2">
          <task.icon size={16} color={task.color} />
          <span className="text-[12px] font-semibold flex-1">{task.label}</span>
          <span className="font-mono text-[12px] font-bold" style={{ color: task.color }}>{Math.round(pct)}%</span>
        </div>
        <div className="relative" style={{ height: 5, background: 'var(--bg-base)', borderRadius: 99, overflow: 'hidden' }}>
          <div className="absolute inset-y-0 left-0" style={{
            width: `${pct}%`, borderRadius: 99,
            background: `linear-gradient(90deg, ${task.color}, ${task.color}cc)`,
            boxShadow: `0 0 10px ${task.color}88`, transition: 'width 0.1s linear',
          }}/>
        </div>
      </div>
      <div className="flex gap-2 mt-3 justify-center">
        {TASKS.map(t => (
          <button key={t.id} onClick={() => setTask(t)} data-testid={`pg-${t.id}`} className="sv-btn sv-btn-sm"
            style={{ borderColor: task.id === t.id ? t.color : 'var(--bd-default)', color: task.id === t.id ? t.color : 'var(--tx-secondary)' }}>
            <t.icon size={11} /> {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
