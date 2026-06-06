import React, { useState, useEffect, useCallback } from 'react';
import '@/index.css';
import { Sidebar } from '@/components/shell/Sidebar';
import { MODULES, MODULE_BY_ID } from '@/modules/registry';
import { PlaceholderModule } from '@/modules/PlaceholderModule';

// real modules
import Jobcenter from '@/modules/Jobcenter';
import Banking from '@/modules/Banking';
import Garage from '@/modules/Garage';
import Inventory from '@/modules/Inventory';
import Moneywash from '@/modules/Moneywash';
import Carwash from '@/modules/Carwash';
import Gunshop from '@/modules/Gunshop';
import Shop from '@/modules/Shop';
import Kitchen from '@/modules/Kitchen';
import Tuning from '@/modules/Tuning';
import Dice from '@/modules/Dice';
import Pager from '@/modules/Pager';
import Hud from '@/modules/Hud';
import Killfeed from '@/modules/Killfeed';
import Gearspeedo from '@/modules/Gearspeedo';
import Fuel from '@/modules/Fuel';
import Crafting from '@/modules/Crafting';
import Property from '@/modules/Property';
import Charcreator from '@/modules/Charcreator';
import Saltychat from '@/modules/Saltychat';
import Radial from '@/modules/Radial';
import Progress from '@/modules/Progress';
import Deathscreen from '@/modules/Deathscreen';
import Confirm from '@/modules/Confirm';
import Gangwar from '@/modules/Gangwar';
import Giveaway from '@/modules/Giveaway';
import Vehicleshop from '@/modules/Vehicleshop';
import Clotheshop from '@/modules/Clotheshop';
import Dj from '@/modules/Dj';
import Weaponcrafter from '@/modules/Weaponcrafter';
import Fractionmanagement from '@/modules/Fractionmanagement';
import Warehouse from '@/modules/Warehouse';
import Register from '@/modules/Register';
import Workinglicense from '@/modules/Workinglicense';
import Farming from '@/modules/Farming';
import Races from '@/modules/Races';
import Driftmode from '@/modules/Driftmode';
import CaseM from '@/modules/Case';
import Scratchcard from '@/modules/Scratchcard';
import Ffa from '@/modules/Ffa';
import Arcade from '@/modules/Arcade';
import Taxi from '@/modules/Taxi';
import Buildingstore from '@/modules/Buildingstore';
import Housing from '@/modules/Housing';
import Fuelmanagement from '@/modules/Fuelmanagement';
import Dashboard from '@/modules/Dashboard';
import Tablet from '@/modules/Tablet';
import Vehiclepaper from '@/modules/Vehiclepaper';
import Carpanel from '@/modules/Carpanel';
import Driving from '@/modules/Driving';

const REAL = {
  jobcenter: Jobcenter, banking: Banking, garage: Garage, inventory: Inventory,
  moneywash: Moneywash, carwash: Carwash, gunshop: Gunshop, shop: Shop,
  kitchen: Kitchen, tuning: Tuning, dice: Dice, pager: Pager,
  hud: Hud, killfeed: Killfeed, gearspeedo: Gearspeedo, fuel: Fuel,
  crafting: Crafting, property: Property, charcreator: Charcreator, saltychat: Saltychat,
  radial: Radial, progress: Progress, deathscreen: Deathscreen, confirm: Confirm,
  gangwar: Gangwar, giveaway: Giveaway,
  vehicleshop: Vehicleshop, clotheshop: Clotheshop, dj: Dj, weaponcrafter: Weaponcrafter,
  fractionmanagement: Fractionmanagement, warehouse: Warehouse, register: Register,
  workinglicense: Workinglicense, farming: Farming, races: Races, driftmode: Driftmode,
  case: CaseM, scratchcard: Scratchcard, ffa: Ffa, arcade: Arcade, taxi: Taxi,
  buildingstore: Buildingstore, housing: Housing, fuelmanagement: Fuelmanagement,
  dashboard: Dashboard, tablet: Tablet, vehiclepaper: Vehiclepaper, carpanel: Carpanel,
  driving: Driving,
};

function App() {
  const [activeId, setActiveId] = useState('jobcenter');
  const [closed, setClosed] = useState(false);

  const handleSelect = useCallback((id) => {
    setActiveId(id);
    setClosed(false);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      const i = MODULES.findIndex(m => m.id === activeId);
      if (e.key === 'ArrowDown') { e.preventDefault(); handleSelect(MODULES[(i + 1) % MODULES.length].id); }
      if (e.key === 'ArrowUp')   { e.preventDefault(); handleSelect(MODULES[(i - 1 + MODULES.length) % MODULES.length].id); }
      if (e.key === 'Escape')    { setClosed(c => !c); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeId, handleSelect]);

  const mod = MODULE_BY_ID[activeId];
  const Component = REAL[activeId];

  return (
    <div data-testid="app-root" className="flex h-screen w-screen relative">
      <Sidebar active={activeId} onSelect={handleSelect} />

      <main className="flex-1 relative">
        {/* Game backdrop */}
        <div className="sv-stage" />
        <div className="sv-noise" />
        <div className="sv-vignette" />

        {/* Caption: top-left meta */}
        <div className="absolute z-30 flex items-center gap-3" style={{ top: 28, left: 36 }}>
          <div className="sv-tag sv-tag-primary">PREVIEW</div>
          <div className="sv-eyebrow" style={{ color: 'var(--tx-muted)' }}>{mod.eyebrow}</div>
          <div className="text-[12px] font-mono" style={{ color: 'var(--tx-muted)' }}>·</div>
          <div className="text-[12px] font-mono" style={{ color: 'var(--tx-secondary)' }}>
            {MODULES.findIndex(m => m.id === activeId) + 1} / {MODULES.length}
          </div>
        </div>

        {/* Hint bottom-right */}
        <div className="absolute z-30 flex items-center gap-2 text-[11px] font-mono" style={{ bottom: 28, right: 36, color: 'var(--tx-muted)' }}>
          <kbd style={{ padding: '3px 8px', borderRadius: 5, background: 'rgba(20,23,29,0.6)', border: '1px solid var(--bd-default)' }}>↑</kbd>
          <kbd style={{ padding: '3px 8px', borderRadius: 5, background: 'rgba(20,23,29,0.6)', border: '1px solid var(--bd-default)' }}>↓</kbd>
          <span>Wechseln</span>
          <span style={{ margin: '0 8px', color: 'var(--tx-faint)' }}>·</span>
          <kbd style={{ padding: '3px 8px', borderRadius: 5, background: 'rgba(20,23,29,0.6)', border: '1px solid var(--bd-default)' }}>ESC</kbd>
          <span>Schließen</span>
        </div>

        {/* Module render area */}
        <div className="absolute inset-0 z-20 flex items-center justify-center p-8 overflow-auto">
          {!closed && (
            Component
              ? <Component key={activeId} onClose={() => setClosed(true)} />
              : <PlaceholderModule key={activeId} mod={mod} onClose={() => setClosed(true)} />
          )}
          {closed && (
            <button
              onClick={() => setClosed(false)}
              data-testid="reopen-btn"
              className="sv-btn sv-btn-primary"
            >
              {mod.title} öffnen
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
