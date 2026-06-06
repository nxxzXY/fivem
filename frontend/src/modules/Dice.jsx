import React, { useState } from 'react';
import { Dice5, Coins } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const DICE_ICONS = ['fa-1', 'fa-2', 'fa-3', 'fa-4', 'fa-5', 'fa-6'];

export default function Dice({ onClose }) {
  const [bet, setBet] = useState(50);
  const [d1, setD1] = useState(1);
  const [d2, setD2] = useState(6);
  const [rolling, setRolling] = useState(false);
  const [last, setLast] = useState(null);
  const [balance, setBalance] = useState(2500);

  const roll = () => {
    if (rolling || bet <= 0 || bet > balance) return;
    setRolling(true);
    const start = Date.now();
    const tick = () => {
      const elapsed = Date.now() - start;
      setD1(1 + Math.floor(Math.random() * 6));
      setD2(1 + Math.floor(Math.random() * 6));
      if (elapsed < 1200) requestAnimationFrame(tick);
      else {
        const r1 = 1 + Math.floor(Math.random() * 6);
        const r2 = 1 + Math.floor(Math.random() * 6);
        setD1(r1); setD2(r2);
        const sum = r1 + r2;
        const won = sum >= 7;
        setBalance(b => won ? b + bet : b - bet);
        setLast({ won, sum, payout: won ? bet : -bet });
        setRolling(false);
      }
    };
    tick();
  };

  return (
    <PanelFrame icon={Dice5} eyebrow="Casino · Würfeln" title="Roll dice" onClose={onClose} width="640px">
      <div className="text-center">
        <div className="flex items-center justify-center gap-6 my-6">
          <Die value={d1} rolling={rolling} />
          <Die value={d2} rolling={rolling} />
        </div>

        <div className="font-display text-[44px] leading-none mb-2" style={{ color: last?.won ? 'var(--st-success)' : last?.won === false ? 'var(--st-danger)' : 'var(--tx-primary)' }}>
          {d1 + d2}
        </div>
        <div className="sv-eyebrow mb-6">{rolling ? 'Würfelt…' : last ? (last.won ? 'Gewonnen!' : 'Verloren') : 'Setze deinen Einsatz'}</div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="sv-card" style={{ padding: 12 }}>
            <div className="sv-eyebrow mb-1">Einsatz</div>
            <input type="number" data-testid="dc-bet" value={bet} onChange={e => setBet(Number(e.target.value) || 0)} className="sv-input" style={{ textAlign: 'center', fontSize: 16, fontWeight: 700 }} disabled={rolling} />
          </div>
          <div className="sv-card" style={{ padding: 12 }}>
            <div className="sv-eyebrow mb-1">Guthaben</div>
            <div className="font-display text-[20px] leading-tight"><Money value={balance} /></div>
          </div>
        </div>

        <div className="flex gap-2 mb-3 justify-center">
          {[10, 50, 100, 500].map(v => (
            <button key={v} onClick={() => setBet(v)} className="sv-btn sv-btn-sm" data-testid={`dc-q-${v}`}>{v}$</button>
          ))}
        </div>

        <button data-testid="dc-roll-btn" onClick={roll} disabled={rolling || bet <= 0 || bet > balance} className="sv-btn sv-btn-primary sv-btn-lg w-full" style={{ opacity: rolling ? 0.7 : 1 }}>
          <Coins size={14} /> {rolling ? 'Würfelt…' : 'Würfeln'}
        </button>

        <div className="text-[11px] mt-3" style={{ color: 'var(--tx-muted)' }}>
          Summe ≥ 7 = du gewinnst · Auszahlung 1:1
        </div>
      </div>
    </PanelFrame>
  );
}

const Die = ({ value, rolling }) => (
  <div
    className="sv-card flex items-center justify-center"
    style={{
      width: 84, height: 84, fontSize: 44, fontFamily: 'Anton, sans-serif',
      background: 'linear-gradient(135deg, var(--bg-raised), var(--bg-elevated))',
      borderColor: rolling ? 'var(--ac-primary)' : 'var(--bd-default)',
      transform: rolling ? `rotate(${Math.random() * 360}deg)` : 'rotate(0deg)',
      transition: 'all 0.06s linear',
      color: 'var(--ac-primary)',
      boxShadow: rolling ? '0 0 24px var(--ac-primary-glow)' : 'inset 0 0 16px rgba(0,0,0,0.4)',
    }}
  >
    {value}
  </div>
);
