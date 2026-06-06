# StationV · NXT — Redesign Preview

## Problem Statement
Redesign aller ~50 UI-Module eines FiveM/RAGE Roleplay UI-Kits (StationV) in einem **einheitlichen, neuen Design-System**. Preview-Shell mit Sidebar-Switcher, interaktive Mock-Demos.

## Architektur
- React 19 + Tailwind + framer-motion + lucide-react + Font Awesome (für Original-HUD-Icons)
- Eine Preview-Shell (Sidebar + Stage + Caption + Shortcuts) lädt einzelne Module als Komponenten

## Design-System (Theme "Obsidian + Citron")
- Background `#07080a` / Surface `#0e1014`
- Akzent: Electric Citron `#d4ff3a` · Warm `#ff6b3d` · Cool `#6e8eff` · Pink `#ff4d8d`
- Typo: **Anton** (Display) · **Manrope** (Body) · **JetBrains Mono** (Data)

## Module (50 / 50) — alle implementiert
- **HUD**: hud, killfeed, gearspeedo, saltychat, radial, progress, pager, deathscreen, confirm, gangwar
- **Economy**: banking, moneywash, carwash, fuel, giveaway, case
- **Vehicle**: garage, tuning, vehicleshop, vehiclepaper, carpanel, driving, driftmode, taxi
- **Character**: register, charcreator, inventory, workinglicense, clotheshop
- **Job/Craft**: jobcenter, crafting, weaponcrafter, kitchen, farming
- **Shop**: shop, gunshop, buildingstore
- **Management**: property, housing, warehouse, fuelmanagement, fractionmanagement, dashboard, tablet, dj
- **Activity**: dice, scratchcard, ffa, races, arcade

## Besonderheiten
- **HUD & Car-HUD** sind **1:1 vom Original** übernommen (Original-Markup + Original-Klassen) und nur via CSS-Variablen-Overrides auf das neue Theme remappt (`/app/frontend/src/styles/hud-original.css`)
- Sidebar gruppiert Module nach Kategorie · Suche · Pfeiltasten-Navigation · ⌘K
- ESC schließt aktuelles Modul, Wiederöffnen via Button

## Implementiert (Stand)
- Iteration 1 · 06.06.2026: Design-System, Preview-Shell, alle 50 Module mit interaktiven Mock-Demos

## Next / Backlog
- HUD/Inventory weiter angleichen an Original-CSS-Vorlagen (Settings-Modal, Drag-and-Drop im Inventar)
- Eigene Originalbilder einbinden statt Icon-Platzhaltern
- Light-Theme-Variante als Alternative
