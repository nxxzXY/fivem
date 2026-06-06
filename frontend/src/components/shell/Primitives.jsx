import React from 'react';
import { X } from 'lucide-react';

export const PanelFrame = ({ icon: Icon, eyebrow, title, onClose, children, className = '', width = '760px', maxHeight = '78vh' }) => {
  // Split title to bold last word like "Job{center}"
  const words = String(title).split(' ');
  const head = words.slice(0, -1).join(' ');
  const tail = words[words.length - 1];
  return (
    <div
      className={`sv-panel sv-anim-pop ${className}`}
      style={{ width, maxWidth: '92vw', maxHeight, display: 'flex', flexDirection: 'column' }}
    >
      <div className="flex items-center justify-between px-6 pt-5 pb-4" style={{ borderBottom: '1px solid var(--bd-subtle)' }}>
        <div className="flex items-center gap-4">
          {Icon && (
            <div
              className="flex items-center justify-center"
              style={{
                width: 44, height: 44, borderRadius: 10,
                background: 'linear-gradient(180deg, rgba(212,255,58,0.16), transparent)',
                border: '1px solid rgba(212,255,58,0.35)',
                boxShadow: 'inset 0 0 16px rgba(212,255,58,0.18)',
              }}
            >
              <Icon size={20} color="var(--ac-primary)" strokeWidth={2.2} />
            </div>
          )}
          <div>
            {eyebrow && <div className="sv-eyebrow mb-1">{eyebrow}</div>}
            <div className="font-display text-[28px] leading-none uppercase">
              {head && <span style={{ color: 'var(--tx-secondary)' }}>{head} </span>}
              <span style={{ color: 'var(--ac-primary)' }}>{tail}</span>
            </div>
          </div>
        </div>
        {onClose && (
          <button
            data-testid="panel-close-btn"
            onClick={onClose}
            className="flex items-center justify-center transition-all"
            style={{
              width: 36, height: 36, borderRadius: 8,
              background: 'var(--bg-raised)', border: '1px solid var(--bd-default)',
              color: 'var(--tx-secondary)', cursor: 'pointer'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,71,87,0.12)'; e.currentTarget.style.color = 'var(--st-danger)'; e.currentTarget.style.borderColor = 'rgba(255,71,87,0.3)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--bg-raised)'; e.currentTarget.style.color = 'var(--tx-secondary)'; e.currentTarget.style.borderColor = 'var(--bd-default)'; }}
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        )}
      </div>
      <div className="px-6 py-5 overflow-auto" style={{ flex: 1 }}>
        {children}
      </div>
    </div>
  );
};

export const StatTile = ({ label, value, hint, accent, icon: Icon, testId }) => (
  <div className="sv-card" data-testid={testId} style={{ padding: 14 }}>
    <div className="flex items-center gap-2 mb-2">
      {Icon && <Icon size={12} color="var(--tx-muted)" />}
      <div className="sv-eyebrow" style={{ color: 'var(--tx-muted)' }}>{label}</div>
    </div>
    <div className="font-display text-[26px] leading-none" style={{ color: accent || 'var(--tx-primary)' }}>
      {value}
    </div>
    {hint && <div className="text-[11px] mt-1.5" style={{ color: 'var(--tx-muted)' }}>{hint}</div>}
  </div>
);

export const RowItem = ({ active, onClick, left, title, sub, right, testId }) => (
  <div
    data-testid={testId}
    onClick={onClick}
    className={`sv-card sv-card-interactive ${active ? 'sv-card-active' : ''}`}
    style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 12, marginBottom: 8 }}
  >
    {left && (
      <div className="flex items-center justify-center shrink-0" style={{
        width: 40, height: 40, borderRadius: 8,
        background: 'var(--bg-base)', border: '1px solid var(--bd-subtle)',
        color: active ? 'var(--ac-primary)' : 'var(--tx-secondary)'
      }}>
        {left}
      </div>
    )}
    <div style={{ flex: 1, minWidth: 0 }}>
      <div className="text-[13px] font-semibold truncate" style={{ color: 'var(--tx-primary)' }}>{title}</div>
      {sub && <div className="text-[11px] truncate" style={{ color: 'var(--tx-muted)' }}>{sub}</div>}
    </div>
    {right && <div style={{ flexShrink: 0 }}>{right}</div>}
  </div>
);

export const Money = ({ value, accent = 'var(--ac-primary)' }) => (
  <span className="font-mono font-semibold" style={{ color: accent }}>
    {(value || 0).toLocaleString('de-DE')} <span style={{ fontSize: '0.78em', opacity: 0.7 }}>$</span>
  </span>
);
