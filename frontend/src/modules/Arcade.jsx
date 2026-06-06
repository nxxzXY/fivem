import React, { useState } from 'react';
import { Joystick, Trophy, Coins, Play } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

const GAMES = [
  { id: 'pac',   l: 'Pac-Maze',       price: 5, high: 4820 },
  { id: 'rac',   l: 'Mini Racing',    price: 8, high: 9120 },
  { id: 'box',   l: 'Boxer',          price: 6, high: 12 },
  { id: 'shoot', l: 'Galaxy Shooter', price: 10,high: 7340 },
  { id: 'tetris',l: 'Block Stacker',  price: 5, high: 145 },
  { id: 'crane', l: 'Greifautomat',   price: 3, high: 6 },
];
export default function Arcade({ onClose }) {
  return (
    <PanelFrame icon={Joystick} eyebrow="Pier 7 · Arcade" title="Arcade halle" onClose={onClose} width="880px">
      <div className="grid grid-cols-3 gap-3">
        {GAMES.map(g => (
          <div key={g.id} className="sv-card" style={{ padding: 14 }}>
            <div className="flex items-center justify-center mb-3" style={{ height: 80, borderRadius: 8, background: 'linear-gradient(135deg, var(--ac-primary)22, transparent)', border: '1px solid var(--bd-subtle)' }}>
              <Joystick size={36} color="var(--ac-primary)" />
            </div>
            <div className="font-display text-[16px] uppercase leading-none mb-2">{g.l}</div>
            <div className="flex items-center justify-between text-[10.5px] font-mono mb-3" style={{ color: 'var(--tx-muted)' }}>
              <span><Trophy size={9} className="inline mb-0.5" color="var(--st-warning)"/> {g.high}</span>
              <span style={{ color: 'var(--ac-primary)' }}>{g.price}$</span>
            </div>
            <button data-testid={`ar-${g.id}`} className="sv-btn sv-btn-primary w-full"><Play size={12}/> Spielen</button>
          </div>
        ))}
      </div>
    </PanelFrame>
  );
}
