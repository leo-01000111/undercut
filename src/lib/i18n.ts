export type Lang = "en" | "fr";

// Path of the same page in a language: EN at the root, FR under /fr/.
export function href(lang: Lang, path: string): string {
  return lang === "fr" ? "/fr" + path : path;
}

const en = {
  locale: "en-GB",
  tagline: "Podium predictions, scored in public.",
  intro: "We publish a podium prediction for every Grand Prix when qualifying ends, then score it against the result.",
  navSeason: (y: number) => `${y} season`,
  navHow: "How it works",
  otherLang: "Français",
  footNote: "Undercut is not affiliated with Formula 1, the FIA or any team. Data from FastF1, OpenF1, Jolpica and Open-Meteo; market prices from Kalshi.",
  footMade: "Made by Leon Górecki",
  footCode: "Source on GitHub",

  // hub
  nextRace: "Next race",
  seasonOver: (y: number) => `The ${y} season is over. The next prediction comes after the first qualifying of ${y + 1}.`,
  awaiting: (when: string) => `The prediction goes up when qualifying ends: ${when}.`,
  round: (r: number) => `Round ${r}`,
  wet: "Rain is forecast.",
  lead: (name: string, p: string) => `${name} has a ${p} chance to win.`,
  bet: "Bet against the model",
  lastRace: "Last race",
  seeRace: (gp: string) => `See the ${gp} prediction`,
  seasonSoFar: (y: number) => `The ${y} season`,
  seasonSentence: (w: number, n: number, gw: number, pod: string, gpod: string) =>
    `The model called ${w} of ${n} winners; picking the pole sitter every time would have called ${gw}. ` +
    `On average ${pod} of the 3 drivers on each podium were on the predicted podium, against ${gpod} for the top three on the grid.`,
  allSeasons: "Every season",
  seeSeason: "See season predictions",
  statWinners: "winners called",
  statPodium: "podium finishers predicted, per race",
  statSweeps: (n: number) => (n === 1 ? "podium sweep: all three right" : "podium sweeps: all three right"),
  circuitOf: (gp: string) => `Circuit of the ${gp}`,
  seasonRow: (w: number, n: number, pod: string) => `${w} of ${n} winners called, ${pod} podium drivers per race`,
  complete: "complete",
  inProgress: "in progress",

  // tables
  driver: "Driver", grid: "Grid", win: "Win", podium: "Podium", top10: "Top 10", finished: "Finished",
  pitLane: "Pit lane",
  colRound: "Round", colGp: "Grand Prix", colPred: "Predicted podium", colAct: "Result", colHits: "On both",
  winnerCalled: "Winner called", winnerMissed: "Winner missed", toCome: "To come",
  standings: "Final standings", titleOdds: "Championship odds",
  titleAfter: (r: number, n: number) => `After round ${r}, ${n} ${n === 1 ? "race" : "races"} left.`,
  drivers: "Drivers", teams: "Constructors", pts: "Points", champ: "Title", top3: "Top 3",

  // season
  seasonTitle: (y: number) => `${y} season`,
  seasonStatus: (s: string, n: number, total: number) =>
    s === "complete" ? "" : `${n} of ${total} races so far.`,
  scoreTitle: "Against the starting grid",
  scoreText: "The simplest forecast: the pole sitter wins, the top three make the podium.",
  scoreModel: "Model", scoreGrid: "Starting grid",
  rowWinners: "Winners called", rowPodium: "Podium drivers per race (of 3)", rowExact: "Podiums exactly right",
  brier: (v: string) => `Brier score (win): ${v}, lower is better.`,
  highlights: "Two races that stood out",
  bestCall: (d: string, p: string, gp: string, g: string) => `The most confident call that came true: ${d} at the ${gp}, ${p} to win from ${g}.`,
  upset: (d: string, p: string, gp: string, g: string) => `The biggest surprise: ${d} won the ${gp} from ${g} with a ${p} chance.`,
  fromGrid: (g: number) => (g === 0 ? "the pit lane" : "P" + g),
  calTitle: "Does 30% mean 30%?",
  calText: "Points on the diagonal: it happened as often as predicted. Bigger points, more cases.",
  calWin: "Win chances", calPod: "Podium chances", calX: "Predicted", calY: "Happened",
  calRow: (lo: string, hi: string, n: number, p: string, o: string) => `${lo} to ${hi}: ${n} driver-races, predicted ${p}, happened ${o}`,
  everyRace: "Every race",
  modelLine: (f: string, rs: string) => `Model ${f}, rounds ${rs}.`,

  // race
  meta: (r: number, loc: string, date: string) => `Round ${r}, ${loc}, ${date}`,
  verdict: (hit: boolean, n: number) =>
    (hit ? "Winner called. " : "Winner missed. ") +
    (n === 3 ? "All three podium drivers were on the predicted podium." :
     n === 0 ? "None of the podium drivers were on the predicted podium." :
     `${n === 1 ? "One" : "Two"} of the three drivers on the podium ${n === 1 ? "was" : "were"} on the predicted podium.`),
  notRun: "Result after the chequered flag.",
  predPodium: "Predicted podium", result: "Result",
  fullField: "The whole field",
  whyTitle: "What moved the top five",
  whyText: "How each group of inputs moved a driver against the field average.",
  groups: {
    qualifying: "Qualifying", car: "Car and team", driver: "Driver form", championship: "Championship",
    circuit: "Circuit history", reliability: "Reliability", weather: "Weather", sprint: "Sprint", practice: "Practice long runs",
  } as Record<string, string>,
  inputsTitle: "What went into the prediction",
  gridUsed: "Grid used",
  gridSrc: { starting_grid: "official starting grid", qualifying: "qualifying order (grid not out yet)" } as Record<string, string>,
  inputNames: { starting_grid: "Starting grid", quali: "Qualifying", weather: "Weather", practice: "Practice laps", sprint: "Sprint" } as Record<string, string>,
  noSource: "none this weekend",
  weatherLbl: "Forecast",
  weatherLine: (wet: boolean, t: string, r: string, w: string, h: string) => `${wet ? "Wet" : "Dry"}, ${t} °C, ${r} mm of rain, wind ${w} m/s, humidity ${h}%`,
  modelLbl: "Model",
  marketTitle: "Model against the market",
  marketText: "Kalshi prices when the prediction went up.",
  mModel: "Model", mMarket: "Market",
  prev: "Previous race", next: "Next race", backSeason: (y: number) => `${y} season`,

  // how
  howTitle: "How it works",
  howIntro: "What goes in, how the model works, how it is tested.",
  looksAt: "What the model looks at",
  testScore: (w: string, p: string, n: number, y: number[]) =>
    `On a test set of ${n} races from ${y.join(" and ")} it called the winner ${w} of the time and ${p} of the podium drivers.`,
  repo: "Model code on GitHub",

  notFound: "Page not found",
  notFoundText: "This page does not exist.",
};

const fr: typeof en = {
  locale: "fr-FR",
  tagline: "Pronostics de podium, notés en public.",
  intro: "Nous publions un pronostic de podium pour chaque Grand Prix à la fin des qualifications, puis nous le comparons au résultat.",
  navSeason: (y) => `Saison ${y}`,
  navHow: "Comment ça marche",
  otherLang: "English",
  footNote: "Undercut n'est affilié ni à la Formule 1, ni à la FIA, ni à aucune écurie. Données FastF1, OpenF1, Jolpica et Open-Meteo ; prix du marché Kalshi.",
  footMade: "Réalisé par Leon Górecki",
  footCode: "Code source sur GitHub",

  nextRace: "Prochaine course",
  seasonOver: (y) => `La saison ${y} est terminée. Le prochain pronostic arrive après les premières qualifications de ${y + 1}.`,
  awaiting: (when) => `Le pronostic sera publié à la fin des qualifications : ${when}.`,
  round: (r) => `Manche ${r}`,
  wet: "De la pluie est annoncée.",
  lead: (name, p) => `${name} a ${p} de chances de gagner.`,
  bet: "Pariez contre le modèle",
  lastRace: "Dernière course",
  seeRace: (gp) => `Voir le pronostic du ${gp}`,
  seasonSoFar: (y) => `La saison ${y}`,
  seasonSentence: (w, n, gw, pod, gpod) =>
    `Le modèle a trouvé ${w} vainqueurs sur ${n} ; prendre le poleman à chaque fois en aurait trouvé ${gw}. ` +
    `En moyenne, ${pod} des 3 pilotes de chaque podium étaient sur le podium prédit, contre ${gpod} pour les trois premiers de la grille.`,
  allSeasons: "Toutes les saisons",
  seeSeason: "Voir les pronostics de la saison",
  statWinners: "vainqueurs trouvés",
  statPodium: "pilotes du podium prédits, par course",
  statSweeps: (n) => (n === 1 ? "podium exact : les trois trouvés" : "podiums exacts : les trois trouvés"),
  circuitOf: (gp) => `Tracé du ${gp}`,
  seasonRow: (w, n, pod) => `${w} vainqueurs trouvés sur ${n}, ${pod} pilotes du podium par course`,
  complete: "terminée",
  inProgress: "en cours",

  driver: "Pilote", grid: "Grille", win: "Victoire", podium: "Podium", top10: "Top 10", finished: "Arrivée",
  pitLane: "Stands",
  colRound: "Manche", colGp: "Grand Prix", colPred: "Podium prédit", colAct: "Résultat", colHits: "Communs",
  winnerCalled: "Vainqueur trouvé", winnerMissed: "Vainqueur manqué", toCome: "À venir",
  standings: "Classement final", titleOdds: "Probabilités du titre",
  titleAfter: (r, n) => `Après la manche ${r}, ${n} ${n === 1 ? "course restante" : "courses restantes"}.`,
  drivers: "Pilotes", teams: "Constructeurs", pts: "Points", champ: "Titre", top3: "Top 3",

  seasonTitle: (y) => `Saison ${y}`,
  seasonStatus: (s, n, total) =>
    s === "complete" ? "" : `${n} courses sur ${total} pour l'instant.`,
  scoreTitle: "Face à la grille de départ",
  scoreText: "La prévision la plus simple : le poleman gagne, les trois premiers font le podium.",
  scoreModel: "Modèle", scoreGrid: "Grille de départ",
  rowWinners: "Vainqueurs trouvés", rowPodium: "Pilotes du podium par course (sur 3)", rowExact: "Podiums exacts",
  brier: (v) => `Score de Brier (victoire) : ${v}, plus bas est meilleur.`,
  highlights: "Deux courses à retenir",
  bestCall: (d, p, gp, g) => `Le pronostic le plus sûr qui s'est réalisé : ${d} au ${gp}, ${p} de chances de gagner depuis ${g}.`,
  upset: (d, p, gp, g) => `La plus grosse surprise : ${d} a gagné le ${gp} depuis ${g} avec ${p} de chances.`,
  fromGrid: (g) => (g === 0 ? "la voie des stands" : "la P" + g),
  calTitle: "Est-ce que 30 % veut dire 30 % ?",
  calText: "Sur la diagonale : c'est arrivé aussi souvent que prédit. Plus le point est gros, plus il compte de cas.",
  calWin: "Chances de victoire", calPod: "Chances de podium", calX: "Prédit", calY: "Réalisé",
  calRow: (lo, hi, n, p, o) => `${lo} à ${hi} : ${n} cas, prédit ${p}, réalisé ${o}`,
  everyRace: "Toutes les courses",
  modelLine: (f, rs) => `Modèle ${f}, manches ${rs}.`,

  meta: (r, loc, date) => `Manche ${r}, ${loc}, ${date}`,
  verdict: (hit, n) =>
    (hit ? "Vainqueur trouvé. " : "Vainqueur manqué. ") +
    (n === 3 ? "Les trois pilotes du podium étaient sur le podium prédit." :
     n === 0 ? "Aucun pilote du podium n'était sur le podium prédit." :
     `${n === 1 ? "Un" : "Deux"} des trois pilotes du podium ${n === 1 ? "était" : "étaient"} sur le podium prédit.`),
  notRun: "Résultat après le drapeau à damier.",
  predPodium: "Podium prédit", result: "Résultat",
  fullField: "Tout le plateau",
  whyTitle: "Ce qui a placé les cinq premiers",
  whyText: "Ce que chaque groupe d'entrées a changé pour un pilote, face à la moyenne du plateau.",
  groups: {
    qualifying: "Qualifications", car: "Voiture et équipe", driver: "Forme du pilote", championship: "Championnat",
    circuit: "Historique du circuit", reliability: "Fiabilité", weather: "Météo", sprint: "Sprint", practice: "Longs relais aux essais",
  },
  inputsTitle: "Ce qui a servi au pronostic",
  gridUsed: "Grille utilisée",
  gridSrc: { starting_grid: "grille de départ officielle", qualifying: "ordre des qualifications (grille pas encore publiée)" },
  inputNames: { starting_grid: "Grille de départ", quali: "Qualifications", weather: "Météo", practice: "Tours d'essais", sprint: "Sprint" },
  noSource: "aucun ce week-end",
  weatherLbl: "Prévision",
  weatherLine: (wet, t, r, w, h) => `${wet ? "Pluie" : "Sec"}, ${t} °C, ${r} mm de pluie, vent ${w} m/s, humidité ${h} %`,
  modelLbl: "Modèle",
  marketTitle: "Le modèle face au marché",
  marketText: "Prix Kalshi au moment du pronostic.",
  mModel: "Modèle", mMarket: "Marché",
  prev: "Course précédente", next: "Course suivante", backSeason: (y) => `Saison ${y}`,

  howTitle: "Comment ça marche",
  howIntro: "Ce qui entre, comment marche le modèle, comment il est évalué.",
  looksAt: "Ce que regarde le modèle",
  testScore: (w, p, n, y) =>
    `Sur un jeu de test de ${n} courses (${y.join(" et ")}), il a trouvé le vainqueur ${w} du temps et ${p} des pilotes du podium.`,
  repo: "Code du modèle sur GitHub",

  notFound: "Page introuvable",
  notFoundText: "Cette page n'existe pas.",
};

export const copy = { en, fr };
export type Copy = typeof en;
