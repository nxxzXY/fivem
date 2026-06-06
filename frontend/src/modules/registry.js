// Central registry of all StationV modules with metadata
import {
  Briefcase, Banknote, Sparkles, Car, Wrench, Home, Building2, Warehouse,
  Fuel, Users, Crosshair, Hammer, ShoppingCart, ChefHat, Music2,
  IdCard, Radio, Mic, Joystick, Dice5, Swords, Trophy, Gift,
  Package, Sprout, Pizza, Shirt, ShoppingBag, MonitorSmartphone,
  Skull, Gauge, Activity, AlertCircle, Heart, KeyRound,
  UserCog, BookOpen, FileText, Flag, CarFront, Drama, Cpu, Coins,
  CircleDollarSign, Receipt, Layers, Bell, Zap, Settings, Camera, Boxes
} from 'lucide-react';

export const CATEGORIES = {
  hud:        { label: 'HUD & Overlay',   color: '#6e8eff' },
  economy:    { label: 'Wirtschaft',      color: '#d4ff3a' },
  vehicle:    { label: 'Fahrzeuge',       color: '#ff6b3d' },
  character:  { label: 'Charakter',       color: '#ff4d8d' },
  job:        { label: 'Jobs & Crafting', color: '#3bd671' },
  shop:       { label: 'Shops',           color: '#ffb83d' },
  mgmt:       { label: 'Management',      color: '#a78bfa' },
  activity:   { label: 'Aktivitäten',     color: '#22d3ee' },
};

export const MODULES = [
  // HUD
  { id: 'hud',            cat: 'hud',       icon: Activity,      title: 'HUD',                eyebrow: 'In-Game HUD' },
  { id: 'killfeed',       cat: 'hud',       icon: Crosshair,     title: 'Killfeed',           eyebrow: 'Combat Log' },
  { id: 'gearspeedo',     cat: 'hud',       icon: Gauge,         title: 'Tacho',              eyebrow: 'Vehicle Speedometer' },
  { id: 'saltychat',      cat: 'hud',       icon: Mic,           title: 'Voice HUD',          eyebrow: 'SaltyChat' },
  { id: 'radial',         cat: 'hud',       icon: Layers,        title: 'Radialmenü',         eyebrow: 'Quick Actions' },
  { id: 'progress',       cat: 'hud',       icon: Activity,      title: 'Progressbar',        eyebrow: 'Action Progress' },
  { id: 'pager',          cat: 'hud',       icon: Bell,          title: 'Pager',              eyebrow: 'Emergency Calls' },
  { id: 'deathscreen',    cat: 'hud',       icon: Skull,         title: 'Death Screen',       eyebrow: 'Player Down' },
  { id: 'confirm',        cat: 'hud',       icon: AlertCircle,   title: 'Confirm Dialog',     eyebrow: 'User Action' },
  { id: 'gangwar',        cat: 'hud',       icon: Flag,          title: 'Gangwar',            eyebrow: 'Territory Battle' },

  // Economy
  { id: 'banking',        cat: 'economy',   icon: Banknote,      title: 'Banking',            eyebrow: 'Finanzen' },
  { id: 'moneywash',      cat: 'economy',   icon: CircleDollarSign, title: 'Geldwäsche',      eyebrow: 'Untergrund' },
  { id: 'carwash',        cat: 'economy',   icon: Sparkles,      title: 'Autowäsche',         eyebrow: 'Fahrzeugpflege' },
  { id: 'fuel',           cat: 'economy',   icon: Fuel,          title: 'Tankstelle',         eyebrow: 'Refuel' },
  { id: 'giveaway',       cat: 'economy',   icon: Gift,          title: 'Giveaway',           eyebrow: 'Server Event' },
  { id: 'case',           cat: 'economy',   icon: Package,       title: 'Cases',              eyebrow: 'Loot Boxes' },

  // Vehicle
  { id: 'garage',         cat: 'vehicle',   icon: Car,           title: 'Garage',             eyebrow: 'Fuhrpark' },
  { id: 'tuning',         cat: 'vehicle',   icon: Wrench,        title: 'Tuning',             eyebrow: 'Mod Shop' },
  { id: 'vehicleshop',    cat: 'vehicle',   icon: CarFront,      title: 'Autohaus',           eyebrow: 'Vehicle Dealer' },
  { id: 'vehiclepaper',   cat: 'vehicle',   icon: FileText,      title: 'Fahrzeugpapiere',    eyebrow: 'Documents' },
  { id: 'carpanel',       cat: 'vehicle',   icon: Settings,      title: 'Carpanel',           eyebrow: 'Vehicle Controls' },
  { id: 'driving',        cat: 'vehicle',   icon: CarFront,      title: 'Driving HUD',        eyebrow: 'Speedo Plus' },
  { id: 'driftmode',      cat: 'vehicle',   icon: Zap,           title: 'Drift Mode',         eyebrow: 'Score System' },
  { id: 'taxi',           cat: 'vehicle',   icon: CarFront,      title: 'Taxi',               eyebrow: 'Ride Booking' },

  // Character
  { id: 'register',       cat: 'character', icon: UserCog,       title: 'Registrierung',      eyebrow: 'Account Erstellen' },
  { id: 'charcreator',    cat: 'character', icon: Drama,         title: 'Charakter-Editor',   eyebrow: 'Appearance' },
  { id: 'inventory',      cat: 'character', icon: Boxes,         title: 'Inventar',           eyebrow: 'Items' },
  { id: 'workinglicense', cat: 'character', icon: IdCard,        title: 'Lizenzen',           eyebrow: 'Permits' },
  { id: 'clotheshop',     cat: 'character', icon: Shirt,         title: 'Kleidung',           eyebrow: 'Outfits' },

  // Job
  { id: 'jobcenter',      cat: 'job',       icon: Briefcase,     title: 'Jobcenter',          eyebrow: 'Karriere' },
  { id: 'crafting',       cat: 'job',       icon: Hammer,        title: 'Crafting',           eyebrow: 'Werkbank' },
  { id: 'weaponcrafter',  cat: 'job',       icon: Crosshair,     title: 'Waffenschmiede',     eyebrow: 'Weapon Crafting' },
  { id: 'kitchen',        cat: 'job',       icon: ChefHat,       title: 'Küche',              eyebrow: 'Cooking' },
  { id: 'farming',        cat: 'job',       icon: Sprout,        title: 'Farming',            eyebrow: 'Harvest' },

  // Shop
  { id: 'shop',           cat: 'shop',      icon: ShoppingCart,  title: '24/7 Shop',          eyebrow: 'Convenience' },
  { id: 'gunshop',        cat: 'shop',      icon: Crosshair,     title: 'Waffenladen',        eyebrow: 'Weapon Store' },
  { id: 'buildingstore',  cat: 'shop',      icon: Building2,     title: 'Baumarkt',           eyebrow: 'Materials' },

  // Management
  { id: 'property',       cat: 'mgmt',      icon: Home,          title: 'Immobilien',         eyebrow: 'Real Estate' },
  { id: 'housing',        cat: 'mgmt',      icon: Home,          title: 'Hausmenü',           eyebrow: 'Property Control' },
  { id: 'warehouse',      cat: 'mgmt',      icon: Warehouse,     title: 'Lagerhalle',         eyebrow: 'Secure Storage' },
  { id: 'fuelmanagement', cat: 'mgmt',      icon: Fuel,          title: 'Tankstellen-Mgmt',   eyebrow: 'Gas Station Ops' },
  { id: 'fractionmanagement', cat: 'mgmt',  icon: Users,         title: 'Fraktionsverwaltung',eyebrow: 'Boss Menu' },
  { id: 'dashboard',      cat: 'mgmt',      icon: MonitorSmartphone, title: 'Dashboard',      eyebrow: 'Server Console' },
  { id: 'tablet',         cat: 'mgmt',      icon: MonitorSmartphone, title: 'Tablet',         eyebrow: 'Mobile Device' },
  { id: 'dj',             cat: 'mgmt',      icon: Music2,        title: 'DJ-Pult',            eyebrow: 'Music Control' },

  // Activity
  { id: 'dice',           cat: 'activity',  icon: Dice5,         title: 'Würfeln',            eyebrow: 'Dice Game' },
  { id: 'scratchcard',    cat: 'activity',  icon: Sparkles,      title: 'Rubbellos',          eyebrow: 'Scratch Card' },
  { id: 'ffa',            cat: 'activity',  icon: Swords,        title: 'FFA Arena',          eyebrow: 'Combat Lobby' },
  { id: 'races',          cat: 'activity',  icon: Trophy,        title: 'Rennen',             eyebrow: 'Racing' },
  { id: 'arcade',         cat: 'activity',  icon: Joystick,      title: 'Arcade',             eyebrow: 'Mini Games' },
];

export const MODULE_BY_ID = Object.fromEntries(MODULES.map(m => [m.id, m]));
