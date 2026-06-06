import React, { useState, useMemo } from 'react';
import { Search, ChevronRight, Command } from 'lucide-react';
import { MODULES, CATEGORIES } from '@/modules/registry';

export const Sidebar = ({ active, onSelect }) => {
  const [query, setQuery] = useState('');

  const grouped = useMemo(() => {
    const q = query.toLowerCase().trim();
    const filtered = q
      ? MODULES.filter(m =>
          m.title.toLowerCase().includes(q) ||
          m.id.toLowerCase().includes(q) ||
          m.eyebrow.toLowerCase().includes(q))
      : MODULES;
    const map = {};
    filtered.forEach(m => {
      if (!map[m.cat]) map[m.cat] = [];
      map[m.cat].push(m);
    });
    return map;
  }, [query]);

  return (
    <aside
      data-testid="sidebar"
      className="flex flex-col"
      style={{
        width: 280,
        background: 'linear-gradient(180deg, rgba(14,16,20,0.94), rgba(10,12,16,0.96))',
        borderRight: '1px solid var(--bd-default)',
        backdropFilter: 'blur(20px)',
        zIndex: 50,
      }}
    >
      {/* Brand */}
      <div className="px-5 py-5" style={{ borderBottom: '1px solid var(--bd-subtle)' }}>
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center"
            style={{
              width: 40, height: 40, borderRadius: 10,
              background: 'linear-gradient(135deg, var(--ac-primary), #b3e030)',
              boxShadow: '0 0 24px rgba(212,255,58,0.4)',
              color: '#0a0b0e', fontWeight: 800, fontSize: 18,
              fontFamily: 'Anton, sans-serif',
            }}
          >
            SV
          </div>
          <div>
            <div className="font-display text-[20px] leading-none uppercase">
              StationV<span style={{ color: 'var(--ac-primary)' }}>·</span>NXT
            </div>
            <div className="sv-eyebrow mt-1" style={{ color: 'var(--tx-muted)' }}>Redesign Preview · v2</div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="px-4 pt-4 pb-3">
        <div className="relative">
          <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--tx-muted)' }} />
          <input
            data-testid="sidebar-search"
            placeholder="Modul suchen…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="sv-input"
            style={{ paddingLeft: 34, paddingRight: 50, fontSize: 12 }}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none" style={{ color: 'var(--tx-muted)' }}>
            <kbd style={{ fontSize: 9, padding: '2px 5px', borderRadius: 4, background: 'var(--bg-raised)', border: '1px solid var(--bd-default)', fontFamily: 'JetBrains Mono' }}>⌘K</kbd>
          </div>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-3 pb-4">
        {Object.entries(CATEGORIES).map(([key, cat]) => {
          const items = grouped[key];
          if (!items?.length) return null;
          return (
            <div key={key} className="mb-4">
              <div className="flex items-center gap-2 px-2 mb-2">
                <span style={{ width: 6, height: 6, borderRadius: 99, background: cat.color, boxShadow: `0 0 8px ${cat.color}` }} />
                <span className="sv-eyebrow" style={{ color: 'var(--tx-muted)' }}>{cat.label}</span>
                <span className="text-[10px] font-mono ml-auto" style={{ color: 'var(--tx-faint)' }}>{items.length}</span>
              </div>
              {items.map(m => {
                const isActive = m.id === active;
                const Icon = m.icon;
                return (
                  <button
                    key={m.id}
                    data-testid={`sb-${m.id}`}
                    onClick={() => onSelect(m.id)}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md transition-all text-left mb-0.5"
                    style={{
                      background: isActive ? 'rgba(212,255,58,0.10)' : 'transparent',
                      border: isActive ? '1px solid rgba(212,255,58,0.4)' : '1px solid transparent',
                      color: isActive ? 'var(--tx-primary)' : 'var(--tx-secondary)',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = 'var(--bg-raised)'; }}
                    onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
                  >
                    <Icon size={14} strokeWidth={2} style={{ color: isActive ? 'var(--ac-primary)' : 'var(--tx-muted)' }} />
                    <span className="text-[12.5px] font-medium flex-1 truncate">{m.title}</span>
                    {isActive && <ChevronRight size={12} color="var(--ac-primary)" />}
                  </button>
                );
              })}
            </div>
          );
        })}
        {!Object.keys(grouped).length && (
          <div className="text-center py-12" style={{ color: 'var(--tx-muted)' }}>
            <div className="text-[12px]">Keine Module gefunden.</div>
          </div>
        )}
      </div>

      <div className="px-4 py-3 text-[10px] font-mono flex items-center gap-1.5" style={{ borderTop: '1px solid var(--bd-subtle)', color: 'var(--tx-muted)' }}>
        <Command size={10} /> + <kbd style={{ padding: '1px 5px', borderRadius: 4, background: 'var(--bg-raised)', border: '1px solid var(--bd-default)' }}>↑↓</kbd>
        <span className="ml-auto">{MODULES.length} Module</span>
      </div>
    </aside>
  );
};
