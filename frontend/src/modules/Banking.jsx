import React, { useState } from 'react';
import { Banknote, ArrowDownToLine, ArrowUpFromLine, Send, Copy, User } from 'lucide-react';
import { PanelFrame, Money } from '@/components/shell/Primitives';

/**
 * Banking — Original-Struktur (siehe modules/banking.js):
 *   - Header: Bank-Branding, Holder, IBAN
 *   - Mitte: 3 Aktions-Karten (Einzahlen / Auszahlen / Überweisen) – inline aufklappbar
 *   - Unten: Transaktions-Historie mit Spalten (Tx, Typ, Betrag, Datum)
 */
const TX = [
  { id: 'TX-9821', type: 'salary',       note: 'Gehalt Mechaniker',     amount:  320, date: 'Heute · 14:30' },
  { id: 'TX-9820', type: 'withdraw',     note: 'Bankautomat',           amount: -500, date: 'Heute · 13:12' },
  { id: 'TX-9819', type: 'transfer_out', note: 'an IBAN SV4711·M.Torres',amount: -500, date: 'Heute · 12:45' },
  { id: 'TX-9818', type: 'transfer_in',  note: 'von IBAN SV1009·Lopez', amount:  1200, date: 'Gestern' },
  { id: 'TX-9817', type: 'deposit',      note: 'Einzahlung Schalter',   amount: 18500, date: 'Gestern' },
  { id: 'TX-9816', type: 'salary',       note: 'Pizza Delivery Bonus',  amount:  150, date: 'Gestern' },
];

const TYPE_LABEL = {
  salary: 'Gehalt', deposit: 'Einzahlung', withdraw: 'Auszahlung',
  transfer_in: 'Eingang', transfer_out: 'Ausgang',
};

const TYPE_COLOR = {
  salary: 'success', deposit: 'success', transfer_in: 'success',
  withdraw: 'danger', transfer_out: 'warning',
};

export default function Banking({ onClose }) {
  const [panel, setPanel] = useState('deposit');
  const [amount, setAmount] = useState('');
  const [iban, setIban] = useState('');
  const [bank, setBank] = useState(42850);
  const [cash, setCash] = useState(1240);

  const submit = () => {
    const a = Number(amount) || 0;
    if (a <= 0) return;
    if (panel === 'deposit' && a <= cash)     { setBank(b => b + a); setCash(c => c - a); }
    if (panel === 'withdraw' && a <= bank)    { setBank(b => b - a); setCash(c => c + a); }
    if (panel === 'transfer' && a <= bank)    { setBank(b => b - a); }
    setAmount('');
  };

  return (
    <PanelFrame icon={Banknote} eyebrow="Maze Bank · Konto" title="Bank ing" onClose={onClose} width="940px">
      {/* TOP — Account info */}
      <div className="sv-card mb-4" style={{
        padding: 18, display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr',
        background: 'linear-gradient(135deg, rgba(212,255,58,0.10), transparent 60%)',
        borderColor: 'rgba(212,255,58,0.3)',
      }}>
        <div>
          <div className="sv-eyebrow mb-1.5" style={{ color: 'var(--ac-primary)' }}>Kontostand</div>
          <div className="font-display text-[40px] leading-none"><Money value={bank} /></div>
          <div className="flex items-center gap-2 mt-3 text-[11px]" style={{ color: 'var(--tx-muted)' }}>
            <span>Bargeld:</span><span className="font-mono font-bold" style={{ color: 'var(--tx-primary)' }}>{cash.toLocaleString('de-DE')} $</span>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-2 pl-5" style={{ borderLeft: '1px solid var(--bd-subtle)' }}>
          <div>
            <div className="sv-eyebrow mb-1" style={{ color: 'var(--tx-muted)' }}>Kontoinhaber</div>
            <div className="flex items-center gap-1.5 text-[13px] font-semibold"><User size={12} color="var(--tx-secondary)" /> Max Mustermann</div>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-2 pl-5" style={{ borderLeft: '1px solid var(--bd-subtle)' }}>
          <div>
            <div className="sv-eyebrow mb-1" style={{ color: 'var(--tx-muted)' }}>IBAN</div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[12.5px] font-bold">SV 4711 8842 0156</span>
              <button data-testid="bk-copy-iban" className="sv-btn sv-btn-sm" style={{ padding: '3px 5px' }}><Copy size={10} /></button>
            </div>
          </div>
        </div>
      </div>

      {/* MIDDLE — Action cards */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { id: 'deposit',  label: 'Einzahlen', icon: ArrowDownToLine, color: 'var(--st-success)' },
          { id: 'withdraw', label: 'Auszahlen', icon: ArrowUpFromLine, color: 'var(--ac-warm)' },
          { id: 'transfer', label: 'Überweisen',icon: Send,            color: 'var(--ac-cool)' },
        ].map(act => {
          const active = panel === act.id;
          return (
            <button key={act.id} data-testid={`bk-act-${act.id}`} onClick={() => setPanel(act.id)}
              className="sv-card sv-card-interactive text-left"
              style={{
                padding: 14,
                borderColor: active ? act.color : 'var(--bd-subtle)',
                background: active ? `linear-gradient(135deg, ${act.color}10, transparent)` : 'var(--bg-raised)',
                cursor: 'pointer',
              }}>
              <div className="flex items-center gap-3 mb-1">
                <div className="flex items-center justify-center" style={{ width: 36, height: 36, borderRadius: 8, background: `${act.color}18`, color: act.color, border: `1px solid ${act.color}55` }}>
                  <act.icon size={16} />
                </div>
                <div>
                  <div className="font-display text-[17px] uppercase leading-none">{act.label}</div>
                  <div className="text-[10.5px] font-mono mt-1" style={{ color: 'var(--tx-muted)' }}>
                    {act.id === 'deposit' ? 'Bargeld → Konto' : act.id === 'withdraw' ? 'Konto → Bargeld' : 'an andere IBAN'}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <div className="sv-card mb-4" style={{ padding: 16, background: 'linear-gradient(180deg, var(--bg-raised), transparent)' }}>
        <div className="grid gap-3" style={{ gridTemplateColumns: panel === 'transfer' ? '1.4fr 1fr auto' : '1fr auto' }}>
          {panel === 'transfer' && (
            <input data-testid="bk-iban" className="sv-input" placeholder="Ziel-IBAN (z.B. SV 1009 …)" value={iban} onChange={e => setIban(e.target.value)} />
          )}
          <input data-testid="bk-amount" type="number" className="sv-input" placeholder="Betrag in $" value={amount} onChange={e => setAmount(e.target.value)} />
          <button data-testid="bk-submit" onClick={submit} className="sv-btn sv-btn-primary">Bestätigen</button>
        </div>
      </div>

      {/* BOTTOM — Transaction history table */}
      <div className="sv-card" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="grid items-center px-4 py-2.5"
          style={{ gridTemplateColumns: '90px 110px 1fr 110px 110px', borderBottom: '1px solid var(--bd-default)', background: 'var(--bg-base)' }}>
          <div className="sv-eyebrow" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>Tx</div>
          <div className="sv-eyebrow" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>Typ</div>
          <div className="sv-eyebrow" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>Notiz</div>
          <div className="sv-eyebrow text-right" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>Menge</div>
          <div className="sv-eyebrow text-right" style={{ color: 'var(--tx-muted)', fontSize: 9 }}>Datum</div>
        </div>
        <div style={{ maxHeight: 220, overflowY: 'auto' }}>
          {TX.map((tx, i) => (
            <div key={tx.id} className="grid items-center px-4 py-2.5 transition-colors hover:bg-white/5"
              style={{ gridTemplateColumns: '90px 110px 1fr 110px 110px', borderBottom: i < TX.length - 1 ? '1px solid var(--bd-subtle)' : 'none' }}>
              <div className="font-mono text-[10.5px] font-bold" style={{ color: 'var(--tx-muted)' }}>{tx.id}</div>
              <div><span className={`sv-tag sv-tag-${TYPE_COLOR[tx.type]}`} style={{ fontSize: 9 }}>{TYPE_LABEL[tx.type]}</span></div>
              <div className="text-[12px] truncate" style={{ color: 'var(--tx-secondary)' }}>{tx.note}</div>
              <div className="font-mono font-bold text-[12.5px] text-right" style={{ color: tx.amount > 0 ? 'var(--st-success)' : 'var(--tx-primary)' }}>
                {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('de-DE')} $
              </div>
              <div className="text-[10.5px] font-mono text-right" style={{ color: 'var(--tx-muted)' }}>{tx.date}</div>
            </div>
          ))}
        </div>
      </div>
    </PanelFrame>
  );
}
