import React from 'react';
import { Fuel as FIcon, TrendingUp, Users, Receipt } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

export default function Fuelmanagement({ onClose }) {
  const [price, setPrice] = React.useState(1.85);
  return (
    <PanelFrame icon={FIcon} eyebrow="Tankstellen Operationen" title="Fuel mgmt" onClose={onClose} width="900px">
      <div className="grid grid-cols-3 gap-3 mb-4">
        <Stat l="Einnahmen heute" v={<Money value={4280} />} i={TrendingUp} c="var(--st-success)"/>
        <Stat l="Kunden heute" v="42" i={Users} c="var(--ac-cool)"/>
        <Stat l="Verkauft" v="2.314 L" i={FIcon} c="var(--ac-primary)"/>
      </div>
      <div className="sv-card mb-4" style={{ padding: 20 }}>
        <div className="sv-eyebrow mb-3">Preis pro Liter festlegen</div>
        <div className="flex items-center gap-3">
          <input type="range" min="1.00" max="3.50" step="0.05" value={price} onChange={e => setPrice(Number(e.target.value))} className="flex-1" style={{ accentColor: 'var(--ac-primary)' }} data-testid="fm-price"/>
          <div className="font-display text-[28px] leading-none" style={{ color: 'var(--ac-primary)' }}>{price.toFixed(2)}<span className="text-[14px]"> $</span></div>
        </div>
        <div className="text-[10.5px] mt-2" style={{ color: 'var(--tx-muted)' }}>Marktpreis-Schnitt: 2.10$ · Konkurrenz: 1.95$</div>
      </div>
      <div className="sv-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="px-4 py-2.5 sv-eyebrow" style={{ background: 'var(--bg-base)', borderBottom: '1px solid var(--bd-default)' }}>Letzte Transaktionen</div>
        {[1,2,3,4].map(i => (
          <div key={i} className="flex items-center gap-3 px-4 py-2.5" style={{ borderBottom: '1px solid var(--bd-subtle)' }}>
            <Receipt size={12} color="var(--tx-muted)"/><span className="text-[12px] flex-1">Kunde #{1000+i} · {30+i*5}L · Premium</span>
            <span className="font-mono text-[12px] font-bold" style={{ color: 'var(--st-success)' }}>+{((30+i*5)*price).toFixed(2)} $</span>
          </div>
        ))}
      </div>
    </PanelFrame>
  );
}
const Stat = ({ l, v, i: I, c }) => (<div className="sv-card flex items-center gap-3" style={{ padding: 14 }}><div className="flex items-center justify-center" style={{ width: 36, height: 36, borderRadius: 8, background: `${c}18`, color: c }}><I size={16}/></div><div><div className="sv-eyebrow" style={{ color: 'var(--tx-muted)' }}>{l}</div><div className="font-display text-[20px] leading-none mt-1">{v}</div></div></div>);
