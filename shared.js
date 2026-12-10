/* Commun à l'app des scouts (index.html) et à la boutique (shop.html) */
/* =====================================================================
   CONFIGURATION — à compléter (voir README)
   ===================================================================== */
const CONFIG = {
  SUPABASE_URL: "https://bnczxupdzfqthsewttfm.supabase.co",
  SUPABASE_KEY: "sb_publishable_MmBLHEnypxvMt71GOae9wQ_X7IBKolh",
  PATROUILLE: "Les Kangourous",
  OPERATION: "Opération chaussettes",
  MIN_PAR_SCOUT: 20,         // minimum de paires par scout (le challenge)
  NB_SCOUTS: 8,              // pour l'objectif de la patrouille (8 × 20 = 160)
  SCOUTS: ["Appaloosa", "Kotiya", "Gaspard", "Timo", "Alice", "Hyla", "Juliette", "Martin"],  // Appaloosa = CP
  IBAN: "",                  // ex. "BE12 3456 7890 1234" → affiché pour les virements
  BENEFICIAIRE: "",          // ex. "Unité scoute de …"
  UNITE: "Scouts de Sprimont",      // mentions légales de la boutique
  RESPONSABLE: "Félix Luthers",
  CHEFS: ["Appaloosa", "Kotiya"],   // seuls à voir l'espace CP : commande groupée et bénéfice
  BENEFICE_PAR_PAIRE: 3,           // ce que la patrouille gagne par paire vendue (€)
  BOUTIQUE: true,            // affiche le bouton « Partager ma boutique » dans l'app
};
/* Sans URL : mode démo (données gardées sur ce téléphone uniquement, code « demo »). */

/* =====================================================================
   CATALOGUE Pom de Pin — collection 2026-2027
   [référence, modèle, coloris, tailles (facultatif : sinon celles de la catégorie)]
   ===================================================================== */
const T2 = ["35-39", "40-45"], T40 = ["40-45"];
const CATALOGUE = [
  { cat: "Motifs", court: "🎨 Motifs", prix: 8.90, tailles: T2, items: [
    ["G84-07","Rouge Amour","Rouge"], ["G85-15","Vert Pomme","Vert"],
    ["V25-13","Feuilles de chêne","Bleu"], ["G90-13","Bleu Ciel","Bleu ciel chiné"],
    ["V30-13","Chaud Lapin","Bleu"], ["V30-NO","Chaud Lapin","Marron chiné"],
    ["G86-JP","Jaune Poussin","Jaune"], ["V24-13","À bicyclette","Bleu"],
    ["V24-02","À bicyclette","Écru"], ["G87-05","Rose Bonbon","Rose"],
    ["V12-YW","Petites fleurs","Rouge anémone"], ["H97-51","Orange","Orange"],
    ["V98-02","Lignes Marin-Mouette","Écru"], ["V28-40","Bavard·e comme une Pie","Bleu azur"],
    ["V86-52","Quartiers d'oranges","Fuchsia-Orange-Vert"], ["V23-VP","Mouton noir","Vert tendre"],
    ["G89-M2","Bleu Nuit","Bleu marine chiné"], ["V27-13","Cœurs colorés","Bleu"],
    ["V27-02","Cœurs colorés","Écru"], ["G88-G2","Gris Souris","Anthracite chiné"],
    ["V05-07","4, 5, 6 Cueillir des cerises","Écru chiné"], ["H98-52","Fuchsia","Fuchsia"],
  ]},
  { cat: "Motifs enfants", court: "🧒 Enfants", prix: 7.90, tailles: ["30-34"], items: [
    ["V05-07","4, 5, 6 Cueillir des cerises","Écru chiné"], ["V24-13","À bicyclette","Bleu"],
    ["V28-40","Bavard·e comme une Pie","Bleu azur"], ["V27-02","Cœurs colorés","Écru"],
    ["V98-02","Lignes Marin-Mouette","Écru"], ["V23-VP","Mouton noir","Vert tendre"],
    ["G87-05","Rose Bonbon","Rose"], ["G84-07","Rouge Amour","Rouge"],
  ]},
  { cat: "Unies coton super renforcées", court: "⚫ Unies coton", prix: 8.90, tailles: T2, items: [
    ["USR-19","Unie coton","Noir"], ["USR-NO","Unie coton","Brun",T40],
    ["USR-18","Unie coton","Anthracite",T40], ["USR-F4","Unie coton","Écru chiné"],
    ["USR-14","Unie coton","Bleu marine navy",T40],
  ]},
  { cat: "Losanges", court: "🔷 Losanges", prix: 8.90, tailles: T40, items: [
    ["024-G4","Losanges","Anthracite/noir/gris"], ["024-20","Losanges","Brun/brun/brun"],
    ["024-13","Losanges","Bleu/bleu/écru"], ["024-G2","Losanges","Gris/anthracite/écru"],
    ["024-15","Losanges","Vert/vert/vert"], ["024-B9","Losanges","Beige/marron/écru"],
    ["024-M2","Losanges","Bleu/bleu/bleu"],
  ]},
  { cat: "Croisillons", court: "✖️ Croisillons", prix: 9.90, tailles: T40, items: [
    ["161-14","Croisillons","Bleu marine"], ["161-F3","Croisillons","Anthracite chiné"],
  ]},
  { cat: "Non comprimantes", court: "🫶 Non comprimantes", prix: 9.99, tailles: T40, items: [
    ["119-G4","Non comprimantes","Anthracite chiné"], ["119-14","Non comprimantes","Bleu marine"],
  ]},
  { cat: "Invisibles en tactel", court: "👻 Invisibles", prix: 7.90, tailles: T2, items: [
    ["174-19","Invisibles sous-cheville","Noir"], ["174-01","Invisibles sous-cheville","Blanc"],
  ]},
  { cat: "Sport Coolmax", court: "⚽ Sport", prix: 9.99, tailles: ["35-38","39-42","43-46"], items: [
    ["SPO-19","Sport Coolmax","Noir"], ["SPO-01","Sport Coolmax","Blanc"],
  ]},
  { cat: "Randonnée & Nature", court: "🥾 Rando", prix: 12.90, tailles: T2, items: [
    ["RAN-19","Randonnée & Nature","Noir",["40-45","46-48"]], ["RAN-14","Randonnée & Nature","Bleu"],
    ["RAN-V8","Randonnée & Nature","Vert",T40],
  ]},
  { cat: "Unies laine", court: "🐑 Laine", prix: 11.90, tailles: T2, items: [
    ["112-18","Uni laine","Anthracite"], ["112-11","Uni laine","Brun",T40], ["112-14","Uni laine","Bleu marine"],
  ]},
  { cat: "Laine Grand Froid", court: "🥶 Grand froid", prix: 14.99, tailles: T2, items: [
    ["B10-18","Laine Grand Froid","Anthracite chiné"], ["B10-V8","Laine Grand Froid","Vert chiné",T40],
  ]},
  { cat: "Chaussettes de travail ultra-résistantes", court: "🔨 Travail", prix: 11.90, tailles: T40, items: [
    ["TRA-19","Chaussettes de travail","Noir",["40-45","46-48"]], ["TRA-V8","Chaussettes de travail","Vert"],
    ["TRA-14","Chaussettes de travail","Bleu"],
  ]},
  { cat: "Bottes Dames", court: "👢 Bottes dames", prix: 9.90, tailles: ["37-41"], items: [
    ["H93-19","Bottes Dames","Noir"], ["H93-NO","Bottes Dames","Marron chiné"],
  ]},
  { cat: "Norvégiennes", court: "❄️ Norvégiennes", prix: 9.90, tailles: ["37-43"], items: [
    ["NOR-02","Norvégiennes","Écru"],
  ]},
  { cat: "Chaussettes à paillettes", court: "✨ Paillettes", prix: 8.90, tailles: ["37-41"], items: [
    ["LUR-40","Paillettes","Noir scintillant + bord argenté"], ["LUR-19","Paillettes","Noir-Argent"],
    ["LUR-50","Paillettes","Gris-Argent"], ["LUR-12","Paillettes","Bordeaux-Argent"],
    ["LUR-39","Paillettes","Bleu marine + étoiles argentées"],
  ]},
  { cat: "Collants opaques 50 deniers", court: "🦵 Collants", prix: 10.90, tailles: ["S-M","M-L","XL"], items: [
    ["KHO-S1","Collants","Vieux rose"], ["KHO-99","Collants","Anis"], ["KHO-52","Collants","Fuchsia"],
    ["KHO-51","Collants","Orange"], ["KHO-40","Collants","Canard"], ["KHO-39","Collants","Kaki"],
    ["KHO-33","Collants","Mauve"], ["KHO-19","Collants","Noir"], ["KHO-18","Collants","Anthracite"],
    ["KHO-14","Collants","Marine"], ["KHO-13","Collants","Bleu"], ["KHO-12","Collants","Brown"],
    ["KHO-08","Collants","Bordeaux"], ["KHO-07","Collants","Rouge"], ["KHO-MO","Collants","Moutarde"],
    ["KHO-VN","Collants","Violine"], ["KHO-PE","Collants","Pétroline"],
  ]},
  { cat: "Cocooning super chaud", court: "🛋️ Cocooning", prix: 19.99, tailles: ["35-45"], items: [
    ["COC-02","Cocooning (taille unique)","Molletonné écru"],
  ]},
  { cat: "Chaussettes-pantoufles", court: "🏠 Pantoufles", prix: 9.90, tailles: ["30-35","36-41"], items: [
    ["D26-C4","Chaussettes-pantoufles","Bleu ciel chiné/écru"],
  ]},
];

/* Pastille de couleur approximative à partir du coloris (ordre = priorité) */
const COULEURS = [["vieux rose","#c98a94"],["rouge anémone","#9e2d3c"],["bleu ciel","#9ec3e6"],["bleu azur","#3a8cc2"],
  ["bleu marine","#1f2f55"],["marine","#1f2f55"],["navy","#1f2f55"],["bleu","#2d5aa8"],["vert tendre","#8fb996"],["anis","#c3d35a"],
  ["vert","#3f8a4a"],["kaki","#6f6b3a"],["jaune","#f2c94c"],["moutarde","#c99a1e"],["fuchsia","#d6307a"],["orange","#ef7d22"],
  ["rose","#f2a6c0"],["bordeaux","#7a1f2b"],["violine","#7d2a63"],["mauve","#b39ad6"],["canard","#1f6f78"],["pétroline","#1d5a6b"],
  ["rouge","#cf3030"],["anthracite","#3e4146"],["gris","#9a9ea3"],["noir","#1b1b1b"],["blanc","#ffffff"],["écru","#efe7d2"],
  ["beige","#d8c3a0"],["marron","#7a5236"],["brun","#6b4a2f"],["brown","#6b4a2f"]];
const colorOf = c => { const s = (c || "").toLowerCase(); const m = COULEURS.find(([k]) => s.includes(k)); return m ? m[1] : "#ccc"; };

/* Photo d'un article (photos © Pom de Pin) */
const photoOf = (cat, ref) => "photos/" + (cat === "Motifs enfants" ? "e-" : "") + (String(ref).startsWith("KHO") ? "KHO" : ref) + ".jpg";

/* Lien court de la boutique d'un scout (ex. …/kangourou/kotia/) */
const shopLink = name => {
  const known = CONFIG.SCOUTS.find(s => s.toLowerCase() === String(name || "").toLowerCase());
  const slug = known ? known.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "") : "";
  return new URL(slug ? slug + "/" : "shop.html" + (name ? "?s=" + encodeURIComponent(name) : ""), location.href).href;
};

/* Icônes (dessinées, pour ne pas dépendre des flèches de la police) */
const ICON_BACK = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style="vertical-align:-4px"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICON_NEXT = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style="vertical-align:-4px"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* Anciennes orthographes → bonnes (pour les téléphones déjà connectés et les vieux liens) */
const RENOMMAGES = { kotia: "Kotiya" };
const bonNom = n => RENOMMAGES[String(n || "").toLowerCase()] || n;
