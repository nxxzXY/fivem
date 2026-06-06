import React, { useState, useEffect } from 'react';
import { Activity as Act, Wrench as Wr, Hammer as Hm, KeyRound } from 'lucide-react';

const TASKS = [
  { id: 'lockpick', label: 'Schloss knacken', icon: KeyRound, color: '#ff4d8d', dur: 6000 },
  { id: 'repair',   label: 'Reparieren',      icon: Wr,       color: 'var(--ac-primary)', dur: 4000 },
  { id: 'craft',    label: 'Verarbeiten',     icon: Hm,       color: 'var(--ac-warm)', dur: 8000 },
];

export default function Progress() {
  const [task, setTask] = useState(TASKS[0]);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    setPct(0);
    const t = setInterval(() => setPct(p => p >= 100 ? 0 : p + 1.4), task.dur / 70);
    return () => clearInterval(t);
  }, [task]);

  return (
    <div data-testid="prog-root" className="flex flex-col items-center justify-center w-full sv-anim-pop">
      <div className="sv-card mb-6" style={{ padding: 28, width: 560 }}>
        <div className="flex items-center gap-4 mb-5">
          <div className="flex items-center justify-center" style={{
            width: 52, height: 52, borderRadius: 12,
            background: `linear-gradient(180deg, ${task.color}22, transparent)`,
            border: `1px solid ${task.color}66`,
          }}>
            <task.icon size={24} color={task.color} strokeWidth={1.8} />
          </div>
          <div className="flex-1">
            <div className="sv-eyebrow mb-1">Vorgang läuft</div>
            <div className="font-display text-[22px] uppercase leading-none">{task.label}</div>
          </div>
          <div className="font-mono font-bold text-[26px]" style={{ color: task.color }}>{Math.round(pct)}%</div>
        </div>
        <div className="relative" style={{ height: 8, background: 'var(--bg-base)', borderRadius: 99, overflow: 'hidden' }}>
          <div className="absolute inset-y-0 left-0" style={{
            width: `${pct}%`, borderRadius: 99,
            background: `linear-gradient(90deg, ${task.color}, ${task.color}cc)`,
            boxShadow: `0 0 12px ${task.color}88`,
            transition: 'width 0.1s linear',
          }}/>
          <div className="absolute inset-0 sv-shimmer" style={{ opacity: 0.15 }}/>
        </div>
        <div className="flex justify-between mt-3 text-[10.5px] font-mono" style={{ color: 'var(--tx-muted)' }}>
          <span>00:00</span>
          <span>{Math.round(task.dur / 1000)}s</span>
        </div>
      </div>

      <div className="flex gap-2">
        {TASKS.map(t => (
          <button key={t.id} onClick={() => setTask(t)} data-testid={`pg-${t.id}`}
            className="sv-btn"
            style={{ borderColor: task.id === t.id ? t.color : 'var(--bd-default)' }}>
            <t.icon size={13} color={t.color} /> {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
