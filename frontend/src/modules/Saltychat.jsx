import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Volume2 } from 'lucide-react';

const PLAYERS = [
  { name: 'M. Torres', team: 'cop', range: 'normal' },
  { name: 'A. Weber', team: 'civil', range: 'normal' },
  { name: 'J. Carter', team: 'cop', range: 'whisper' },
  { name: 'L. Frank', team: 'civil', range: 'shout' },
];

export default function Saltychat() {
  const [me, setMe] = useState({ talking: false, range: 'normal', muted: false });

  useEffect(() => {
    const t = setInterval(() => setMe(m => ({ ...m, talking: Math.random() > 0.5 })), 1100);
    return () => clearInterval(t);
  }, []);

  return (
    <div data-testid="salty-root" className="absolute" style={{ bottom: 100, left: 100, pointerEvents: 'auto' }}>
      {/* Voice indicator + players */}
      <div className="sv-card" style={{ padding: 14, width: 280 }}>
        <div className="flex items-center gap-3 mb-3 pb-3" style={{ borderBottom: '1px solid var(--bd-subtle)' }}>
          <div className="flex items-center justify-center" style={{
            width: 42, height: 42, borderRadius: 10,
            background: me.muted ? 'rgba(255,71,87,0.10)' : me.talking ? 'rgba(59,214,113,0.14)' : 'var(--bg-base)',
            border: `1px solid ${me.muted ? 'rgba(255,71,87,0.3)' : me.talking ? 'rgba(59,214,113,0.4)' : 'var(--bd-default)'}`,
            boxShadow: me.talking ? '0 0 18px rgba(59,214,113,0.4)' : 'none',
            transition: 'all 0.2s',
          }}>
            {me.muted ? <MicOff size={18} color="var(--st-danger)" /> : <Mic size={18} color={me.talking ? 'var(--st-success)' : 'var(--tx-secondary)'} />}
          </div>
          <div className="flex-1">
            <div className="text-[12px] font-bold">Ich</div>
            <div className="text-[10px] font-mono" style={{ color: 'var(--tx-muted)' }}>
              {me.muted ? 'Stumm' : `${me.range === 'whisper' ? 'Flüstern' : me.range === 'shout' ? 'Rufen' : 'Normal'} · ${me.range === 'shout' ? '40m' : me.range === 'whisper' ? '5m' : '15m'}`}
            </div>
          </div>
          {!me.muted && me.talking && (
            <div className="flex gap-0.5 items-end">
              {[1,2,3,4].map(i => <span key={i} className="sv-pulse" style={{ width: 3, height: 4 + i*3, borderRadius: 1, background: 'var(--st-success)', animationDelay: `${i*0.1}s` }} />)}
            </div>
          )}
        </div>

        <div className="sv-eyebrow mb-2">In Reichweite ({PLAYERS.length})</div>
        <div className="space-y-1.5">
          {PLAYERS.map(p => (
            <div key={p.name} className="flex items-center gap-2 px-2 py-1.5 rounded-md" style={{ background: 'var(--bg-base)' }}>
              <Volume2 size={11} color={p.team === 'cop' ? 'var(--ac-cool)' : 'var(--tx-secondary)'} />
              <span className="text-[11.5px] font-semibold flex-1">{p.name}</span>
              <span className="sv-tag" style={{ padding: '1px 5px', fontSize: 8 }}>{p.range === 'whisper' ? 'W' : p.range === 'shout' ? 'S' : 'N'}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-1.5 mt-3 pt-3" style={{ borderTop: '1px solid var(--bd-subtle)' }}>
          <button data-testid="salty-range" onClick={() => setMe(m => ({ ...m, range: m.range === 'normal' ? 'shout' : m.range === 'shout' ? 'whisper' : 'normal' }))} className="sv-btn sv-btn-sm flex-1">
            Reichweite
          </button>
          <button data-testid="salty-mute" onClick={() => setMe(m => ({ ...m, muted: !m.muted }))} className="sv-btn sv-btn-sm" style={{ color: me.muted ? 'var(--st-danger)' : 'var(--tx-primary)' }}>
            {me.muted ? <MicOff size={12} /> : <Mic size={12} />}
          </button>
        </div>
      </div>
    </div>
  );
}
