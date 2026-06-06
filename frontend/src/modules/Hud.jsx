import React, { useState, useEffect } from 'react';
import '@/styles/hud-original.css';

/**
 * Hud — Layout 1:1 aus dem Original übernommen (modules/hud.js).
 * Klassen, DOM-Struktur und Anordnung sind unverändert.
 * Farben & Fonts werden via CSS-Variablen in hud-original.css gemappt.
 */
export default function Hud() {
  const [time, setTime] = useState(() => new Date());
  const [hunger, setHunger] = useState(96);
  const [thirst, setThirst] = useState(60);
  const [voice, setVoice] = useState(100); // 33 | 66 | 100
  const [notes, setNotes] = useState([
    { id: 1, type: 'info',    title: '[Business Meldung: Casino]', msg: 'Kostenloser Eintritt.', dur: 7000 },
    { id: 2, type: 'success', title: 'Banking',                    msg: 'Du hast 320$ von deinem Konto abgehoben.', dur: 4000 },
    { id: 3, type: 'error',   title: 'Information',                msg: 'Fahrzeug abgeschlossen!', dur: 4000 },
  ]);

  useEffect(() => {
    const t = setInterval(() => {
      setTime(new Date());
      setHunger(h => Math.max(0, h - 0.18));
      setThirst(t => Math.max(0, t - 0.26));
    }, 1500);
    return () => clearInterval(t);
  }, []);

  const hh = String(time.getHours()).padStart(2, '0');
  const mm = String(time.getMinutes()).padStart(2, '0');
  const dateStr = time.toLocaleDateString('de-DE');

  const pip = (val) => Math.max(0, Math.min(5, Math.round(val / 20)));

  const addNote = () => {
    const types = ['info', 'success', 'error'];
    const t = types[Math.floor(Math.random() * 3)];
    setNotes(ns => [{ id: Date.now(), type: t, title: 'Neue Meldung', msg: 'Dies ist eine Test-Benachrichtigung', dur: 5000 }, ...ns].slice(0, 4));
  };

  return (
    <div data-testid="hud-root" className="main__stationv-hud-container" style={{ display: 'block' }}>

      {/* Notify Stack */}
      <div className="main__final-hud-notify-container">
        {notes.map(n => (
          <div key={n.id} className="main__final-hud-notify-item-bg notify" style={{ transform: 'translateX(0vh) translateZ(0px)' }}>
            <div className="main__final-hud-notify-item">
              <div className="main__final-hud-notify-item-flex announce">
                <div className={`main__final-hud-notify-item-icon ${n.type}`}>
                  <i className={`fa-sharp fa-solid fa-${n.type === 'success' ? 'circle-check' : n.type === 'error' ? 'circle-xmark' : 'circle-exclamation'}`} />
                </div>
                <div className="main__final-hud-notify-item-info">
                  <p>{n.title}</p>
                  <p>{n.msg}</p>
                </div>
              </div>
              <div className={`main__final-hud-notify-stripe ${n.type}`}></div>
              <div className="main__final-hud-notify-progress">
                <div className={`main__final-hud-notify-progress-fill ${n.type}`} style={{ animation: `${n.dur}ms linear 0s 1 normal none running hud-progress` }} />
              </div>
            </div>
          </div>
        ))}
        <button data-testid="hud-notify-btn" onClick={addNote} className="sv-btn sv-btn-sm" style={{ marginTop: '1vh', alignSelf: 'flex-start' }}>+ Notify</button>
      </div>

      {/* Top-Left: Time + Date */}
      <div className="main__final-hud-top-left-information-container">
        <div className="main__final-hud-top-left-information-item">
          <div className="main__final-hud-top-left-information-item-icon"><i className="fa-sharp fa-solid fa-clock" /></div>
          <p>{hh}:{mm}</p>
        </div>
        <div className="main__final-hud-top-left-information-item">
          <div className="main__final-hud-top-left-information-item-icon"><i className="fa-sharp fa-solid fa-calendar" /></div>
          <p>{dateStr}</p>
        </div>
      </div>

      {/* Top-Right: Logo + ID + Walkie + Voice + Money + Bank */}
      <div className="main__final-hud-top-right-container">
        <div className="main__final__hud-top-right-logo">
          <p>Station<span>V</span></p>
        </div>
        <div className="main__final-hud-top-right-information-container">
          <div className="main__fional__hud-top-right-information-item">
            <div className="main__final-hud-top-right-information-top-flex">
              <div className="main__stationv-hud-top-right-information-top-flex-item-id">
                <p>1898</p>
                <div className="main__stationv-hud-top-right-information-top-flex-item-id-icon">
                  <p>ID</p>
                </div>
              </div>
              <div className="main__final-hud-top-right-information-top-flex-item false">
                <i className="fa-sharp fa-solid fa-walkie-talkie" />
              </div>
              <button data-testid="hud-voice-btn" onClick={() => setVoice(v => v === 33 ? 66 : v === 66 ? 100 : 33)}
                className="main__final-hud-top-right-information-top-flex-item false" style={{ border: 'none', cursor: 'pointer' }}>
                <i className="fa-sharp fa-solid fa-microphone" />
                <div className="main__final-hud-top-right-information-top-flex-item-range">
                  <div className="main__final-hud-top-right-information-top-flex-item-range-fill" style={{ width: `${voice}%` }} />
                </div>
              </button>
            </div>
            <div className="main__v3-hud-kino-container-disable-shit">
              <div className="main__final-hud-top-right-information-money">
                <p>1.240€</p>
                <div className="main__final-hud-top-right-information-money-icon green">
                  <i className="fa-sharp fa-solid fa-wallet" />
                </div>
              </div>
              <div className="main__final-hud-top-right-information-black-money">
                <p>42.850€</p>
                <div className="main__final-hud-top-right-information-money-icon red">
                  <i className="fa-sharp fa-solid fa-building-columns" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Job */}
      <div className="main__final-hud-job-container react-draggable">
        <div className="main__final-hud-bottom-information-item">
          <div className="main__final-hud-bottom-information-item-icon">
            <i className="fa-sharp fa-solid fa-user" />
          </div>
          <div className="main__final-hud-bottom-information-item-text">
            <p>Mechaniker</p>
            <p>Senior</p>
          </div>
        </div>
      </div>

      {/* Street */}
      <div className="main__final-hud-location-container react-draggable">
        <div className="main__final-hud-bottom-information-item">
          <div className="main__final-hud-bottom-information-item-icon">
            <i className="fa-sharp fa-solid fa-location-crosshairs" />
          </div>
          <div className="main__final-hud-bottom-information-item-text">
            <p id="streetA">Vinewood Boulevard</p>
            <p id="streetB">Textilbezirk 90021</p>
          </div>
        </div>
      </div>

      {/* Food container (Thirst + Hunger, 5 pips) */}
      <div className="main__final-food-container">
        <div className="main__stationv-hud-bottom-information-food-5-item react-draggable" data-testid="hud-thirst">
          <div className="main__stationv-hud-bottom-information-food-5-item-icon blue">
            <i className="fa-sharp fa-solid fa-glass-water" />
          </div>
          <div className="main__stationv-hud-bottom-information-food-5-item-content">
            <div className="main__stationv-hud-bottom-information-food-5-item-percent drink5">
              <p>{Math.round(thirst)}%</p>
            </div>
            <div className="main__stationv-hud-bottom-information-food-5-item-percent-item-container">
              {[0,1,2,3,4].map(i => (
                <div key={i} className={`main__stationv-hud-bottom-information-food-5-item-percent-item ${i < pip(thirst) ? 'active_drink5' : 'false'}`}></div>
              ))}
            </div>
          </div>
        </div>
        <div className="main__stationv-hud-bottom-information-food-5-item react-draggable" data-testid="hud-hunger">
          <div className="main__stationv-hud-bottom-information-food-5-item-icon orange">
            <i className="fa-sharp fa-solid fa-utensils" />
          </div>
          <div className="main__stationv-hud-bottom-information-food-5-item-content">
            <div className="main__stationv-hud-bottom-information-food-5-item-percent">
              <p>{Math.round(hunger)}%</p>
            </div>
            <div className="main__stationv-hud-bottom-information-food-5-item-percent-item-container">
              {[0,1,2,3,4].map(i => (
                <div key={i} className={`main__stationv-hud-bottom-information-food-5-item-percent-item ${i < pip(hunger) ? 'active' : 'false'}`}></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interaction Prompt */}
      <div className="main__v3-hud-interaction-container" style={{ transform: 'translateX(-50%) translateY(0vh) scale(1) translateZ(0px)' }}>
        <div className="main__v3-hud-interaction-press-container">
          <div className="main__v3-hud-interaction-press-icon-container">
            <div style={{
              width: '4vh', height: '4vh', borderRadius: '0.6vh',
              background: 'var(--ac-primary)', color: '#0a0b0e',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Anton, sans-serif', fontSize: '2vh', fontWeight: 700,
              boxShadow: '0 0 1.5vh var(--ac-primary-glow)',
            }}>E</div>
          </div>
        </div>
        <div className="main__v3-hud-interaction-information-container">
          <p>Drücke E um auf die Auto Garage zuzugreifen</p>
        </div>
      </div>
    </div>
  );
}
