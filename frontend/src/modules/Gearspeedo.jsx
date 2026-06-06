import React, { useState, useEffect } from 'react';
import '@/styles/hud-original.css';

/**
 * Gearspeedo / Car-HUD — 1:1 Original-Markup (modules/hud.js → speedo).
 * Klassen identisch zur Vorlage; nur Farben/Fonts via CSS-Variablen ersetzt.
 */
export default function Gearspeedo() {
  const [speed, setSpeed] = useState(105);
  const [gear, setGear]   = useState(2);
  const [fuel, setFuel]   = useState(65);
  const [locked, setLocked] = useState(true);
  const [engine, setEngine] = useState(true);
  const [lights, setLights] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setSpeed(s => Math.max(0, Math.min(220, s + (Math.random() - 0.45) * 9)));
      setFuel(f => Math.max(0, f - 0.04));
    }, 220);
    return () => clearInterval(t);
  }, []);

  useEffect(() => { setGear(Math.min(6, Math.max(1, Math.round(speed / 35)))); }, [speed]);

  return (
    <div data-testid="speedo-root" className="main__final-carhud-container" style={{ transform: 'translateY(0vh) scale(1) translateZ(0px)', display: 'flex' }}>
      <div className="react-draggable" style={{ transform: 'translate(0px, 0px)' }}>
        <div className="main__final-carhud-flex">
          <div className="main__final-carhud-flex-top">
            <div className="main__final-carhud-flex-top-left">
              <p>{Math.round(speed)} <span>km/h</span></p>
            </div>
            <div className="main__final-carhud-flex-top-right">
              <div className="main__final-carhud-flex-top-right-gear">
                <div className="main__final-carhud-flex-top-right-gear-icon"><i className="fa-sharp fa-solid fa-gear" /></div>
                <div className="main__final-carhud-flex-top-right-gear-text">
                  <p>{gear}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="main__final-carhud-fuel-container">
            <div className="main__final-carhud-fuel-progress">
              <div className="main__final-carhud-fuel-progress-fill" style={{ width: `${fuel}%` }}></div>
            </div>
          </div>
          <div className="main__final-carhud-flex-bottom">
            <button data-testid="car-lock" onClick={() => setLocked(v => !v)} className={`main__final-carhud-flex-bottom-item ${locked ? 'active' : ''}`}>
              <i className="fa-sharp fa-solid fa-lock" />
              <div className={`main__final-carhud-flex-bottom-item-stripe ${locked ? 'active' : ''}`}></div>
            </button>
            <button data-testid="car-engine" onClick={() => setEngine(v => !v)} className={`main__final-carhud-flex-bottom-item ${engine ? 'active' : ''}`}>
              <i className="fa-sharp fa-solid fa-car-battery" />
              <div className={`main__final-carhud-flex-bottom-item-stripe ${engine ? 'active' : ''}`}></div>
            </button>
            <button data-testid="car-lights" onClick={() => setLights(v => !v)} className={`main__final-carhud-flex-bottom-item ${lights ? 'active' : ''}`}>
              <i className="fa-sharp fa-solid fa-gauge" />
              <div className={`main__final-carhud-flex-bottom-item-stripe ${lights ? 'active' : ''}`}></div>
            </button>
            <div className="main__final-carhud-fuel-icon">
              <i className="fa-sharp fa-solid fa-gas-pump" />
              <p>{Math.round(fuel)}L</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
