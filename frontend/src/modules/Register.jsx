import React, { useState } from 'react';
import { UserCog, IdCard, Calendar, Save } from 'lucide-react';
import { PanelFrame } from '@/components/shell/Primitives';

export default function Register({ onClose }) {
  const [form, setForm] = useState({ first: '', last: '', dob: '', gender: 'm' });
  return (
    <PanelFrame icon={UserCog} eyebrow="Bürgerregistratur" title="Registrierung" onClose={onClose} width="560px">
      <div className="text-center mb-5">
        <div className="flex items-center justify-center mx-auto mb-3" style={{ width: 64, height: 64, borderRadius: 16, background: 'linear-gradient(180deg, rgba(212,255,58,0.10), transparent)', border: '1px solid rgba(212,255,58,0.3)' }}>
          <IdCard size={28} color="var(--ac-primary)" />
        </div>
        <div className="text-[12px]" style={{ color: 'var(--tx-secondary)' }}>Trage deine persönlichen Daten ein. Dies ist nur einmal nötig.</div>
      </div>

      <div className="space-y-3">
        <Field label="Vorname"><input data-testid="rg-first" className="sv-input" value={form.first} onChange={e => setForm({ ...form, first: e.target.value })} placeholder="Max" /></Field>
        <Field label="Nachname"><input data-testid="rg-last" className="sv-input" value={form.last} onChange={e => setForm({ ...form, last: e.target.value })} placeholder="Mustermann" /></Field>
        <Field label="Geburtsdatum"><input data-testid="rg-dob" className="sv-input" type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })}/></Field>
        <Field label="Geschlecht">
          <div className="grid grid-cols-3 gap-1.5">
            {[['m', 'Männlich'], ['w', 'Weiblich'], ['d', 'Divers']].map(([id, l]) => (
              <button key={id} data-testid={`rg-g-${id}`} onClick={() => setForm({ ...form, gender: id })}
                className="sv-btn" style={{ background: form.gender === id ? 'var(--ac-primary)' : 'var(--bg-raised)', color: form.gender === id ? '#0a0b0e' : 'var(--tx-secondary)', borderColor: form.gender === id ? 'var(--ac-primary)' : 'var(--bd-default)' }}>{l}</button>
            ))}
          </div>
        </Field>
      </div>

      <button data-testid="rg-save" className="sv-btn sv-btn-primary sv-btn-lg w-full mt-5"><Save size={14} /> Personalausweis ausstellen</button>
    </PanelFrame>
  );
}

const Field = ({ label, children }) => (
  <div>
    <label className="text-[11px] block mb-1.5" style={{ color: 'var(--tx-muted)' }}>{label}</label>
    {children}
  </div>
);
