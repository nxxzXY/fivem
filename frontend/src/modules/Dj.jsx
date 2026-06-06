import React, { useState, useEffect } from 'react';
import { Music2, Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

const QUEUE = [
  { title: 'Midnight City', artist: 'M83',         dur: 248 },
  { title: 'One More Time', artist: 'Daft Punk',   dur: 320 },
  { title: 'Strobe',        artist: 'Deadmau5',    dur: 633 },
  { title: 'Hotel California',artist:'Eagles',     dur: 391 },
];

export default function Dj({ onClose }) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [vol, setVol] = useState(70);
  const [pos, setPos] = useState(0);
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setPos(p => p >= QUEUE[idx].dur ? 0 : p + 1), 1000);
    return () => clearInterval(t);
  }, [playing, idx]);

  const mm = (s) => `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;

  return (
    <PanelFrame icon={Music2} eyebrow="DJ-Pult · Sound System" title="Mixer" onClose={onClose} width="780px">
      <div className="sv-card" style={{ padding: 22, background: 'linear-gradient(135deg, rgba(212,255,58,0.06), rgba(110,142,255,0.05))' }}>
        {/* Now playing */}
        <div className="flex items-center gap-4 mb-5">
          <div className="flex items-center justify-center sv-spin" style={{
            width: 84, height: 84, borderRadius: '50%',
            background: 'radial-gradient(circle, #0a0b0e 25%, var(--ac-primary) 28%, #0a0b0e 35%, var(--bg-elevated) 100%)',
            border: '2px solid var(--bd-default)',
            animationPlayState: playing ? 'running' : 'paused',
          }}>
            <Music2 size={20} color="var(--ac-primary)" />
          </div>
          <div className="flex-1">
            <div className="sv-eyebrow mb-1">Now Playing</div>
            <div className="font-display text-[24px] uppercase leading-none">{QUEUE[idx].title}</div>
            <div className="text-[12px] mt-1" style={{ color: 'var(--tx-secondary)' }}>{QUEUE[idx].artist}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[11px]" style={{ color: 'var(--tx-muted)' }}>{mm(pos)} / {mm(QUEUE[idx].dur)}</div>
          </div>
        </div>

        <div className="sv-progress mb-4"><div className="sv-progress-bar" style={{ width: `${(pos / QUEUE[idx].dur) * 100}%` }}/></div>

        <div className="flex items-center justify-center gap-2 mb-5">
          <button data-testid="dj-prev" onClick={() => { setIdx(i => (i - 1 + QUEUE.length) % QUEUE.length); setPos(0); }} className="sv-btn"><SkipBack size={14} /></button>
          <button data-testid="dj-play" onClick={() => setPlaying(p => !p)} className="sv-btn sv-btn-primary sv-btn-lg" style={{ width: 56, height: 56, borderRadius: 99, padding: 0 }}>
            {playing ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button data-testid="dj-next" onClick={() => { setIdx(i => (i + 1) % QUEUE.length); setPos(0); }} className="sv-btn"><SkipForward size={14} /></button>
        </div>

        <div className="flex items-center gap-3 mb-5">
          <Volume2 size={14} color="var(--tx-secondary)" />
          <input type="range" min="0" max="100" value={vol} onChange={e => setVol(Number(e.target.value))} data-testid="dj-vol" style={{ flex: 1, accentColor: 'var(--ac-primary)' }}/>
          <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--ac-primary)', minWidth: 30 }}>{vol}%</span>
        </div>

        <div className="flex gap-2">
          <input data-testid="dj-url" placeholder="YouTube URL einfügen…" value={url} onChange={e => setUrl(e.target.value)} className="sv-input"/>
          <button className="sv-btn sv-btn-primary">+ Hinzufügen</button>
        </div>

        <div className="mt-4">
          <div className="sv-eyebrow mb-2">Warteschlange</div>
          {QUEUE.map((t, i) => (
            <div key={i} className="flex items-center gap-3 py-2" style={{ borderBottom: '1px solid var(--bd-subtle)' }}>
              <span className="text-[10px] font-mono w-5" style={{ color: 'var(--tx-muted)' }}>{i + 1}</span>
              <Music2 size={11} color={i === idx ? 'var(--ac-primary)' : 'var(--tx-muted)'} />
              <div className="flex-1">
                <div className="text-[12px] font-semibold" style={{ color: i === idx ? 'var(--ac-primary)' : 'var(--tx-primary)' }}>{t.title}</div>
                <div className="text-[10px]" style={{ color: 'var(--tx-muted)' }}>{t.artist}</div>
              </div>
              <span className="text-[10px] font-mono" style={{ color: 'var(--tx-muted)' }}>{mm(t.dur)}</span>
            </div>
          ))}
        </div>
      </div>
    </PanelFrame>
  );
}
