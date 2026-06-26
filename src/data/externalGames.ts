export type ExternalGame = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  seoOverview: string;
  howToPlay: string;
  strategyGuide: string;
  playerTips: string[];
  category: string;
  thumbnail: string;
  iframeUrl: string;
  playgamaPageUrl: string;
  accent: string;
  accentClass: string;
};

export const playgamaCatalogId = "p_eb5ee739-3023-44bb-875d-81fe60b91666";

const playgamaIframeUrl = (slug: string) => `https://playgama.com/export/game/${slug}?clid=${playgamaCatalogId}`;
const playgamaPageUrl = (slug: string) => `https://playgama.com/game/${slug}`;

export const mainPlaygamaGame = {
  slug: "kingdom-rush-tower-defense-td",
  title: "Kingdom Rush Tower Defense TD",
  shortTitle: "Kingdom Rush TD",
  category: "Main Playgama game",
  thumbnail: "https://static.playgama.com/p-img/ph/kingdom-rush-tower-defense-td/preview/0126b8c156f144b593bb2a81966ef590?width=448",
  iframeUrl: playgamaIframeUrl("kingdom-rush-tower-defense-td"),
  playgamaPageUrl: playgamaPageUrl("kingdom-rush-tower-defense-td"),
  accent: "#256f3f",
  accentClass: "accent-green",
};

export const externalGames = [
  {
    slug: "king-rugni-tower-defense",
    title: "King Rugni Tower Defense",
    shortTitle: "King Rugni",
    description: "Play King Rugni Tower Defense online, a Playgama defense game about holding roads with towers and upgrades.",
    seoOverview:
      "King Rugni Tower Defense is the closest companion to Kingdom Rush for players who enjoy medieval path defense. It keeps attention on tower coverage, wave pressure, and spending upgrades before enemies break through.",
    howToPlay:
      "Place towers near enemy paths, start waves, earn resources from defeated enemies, and upgrade defenses before the next group arrives.",
    strategyGuide:
      "Build around bends and long path coverage first. Upgrade towers that fire for the longest time before spreading resources across weaker spots.",
    playerTips: [
      "Start with positions that cover the longest route section.",
      "Upgrade a strong tower before filling every build slot.",
      "Watch which enemy type survives and counter that weakness.",
      "Save resources before difficult waves instead of spending randomly.",
    ],
    category: "Tower Defense",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-123006/preview/61bacf201eeb3ea3a857cf1b8d892b2653bb059fd960f9ded6547d523a2a3bbf?width=448",
    iframeUrl: playgamaIframeUrl("king-rugni-tower-defense"),
    playgamaPageUrl: playgamaPageUrl("king-rugni-tower-defense"),
    accent: "#ef4444",
    accentClass: "accent-red",
  },
  {
    slug: "kingdom-defender-tower-defense",
    title: "Kingdom Defender - Tower Defense",
    shortTitle: "Kingdom Defender",
    description: "Play Kingdom Defender - Tower Defense online, a Playgama strategy game built around castle defense and wave control.",
    seoOverview:
      "Kingdom Defender - Tower Defense fits the Kingdom Rush theme through castle protection, timed upgrades, and readable lanes. It is a strong pick for players who want another defense route with clear medieval identity.",
    howToPlay:
      "Build and upgrade defensive positions, read the incoming lane, and stop enemies before they can damage the kingdom.",
    strategyGuide:
      "Avoid buying too many low-level defenses. A compact set of upgraded towers can control early waves better than scattered weak placements.",
    playerTips: [
      "Protect the longest lanes first.",
      "Use upgrades when enemy health starts scaling.",
      "Balance early damage with enough coverage near the exit.",
      "Review leaks after each wave and reinforce that lane.",
    ],
    category: "Castle Defense",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-99706/preview/9404319a74eff04a96032a437f84af92b077e0de05d82ed41fbfd22d369c3a5f?width=448",
    iframeUrl: playgamaIframeUrl("kingdom-defender-tower-defense"),
    playgamaPageUrl: playgamaPageUrl("kingdom-defender-tower-defense"),
    accent: "#f97316",
    accentClass: "accent-orange",
  },
  {
    slug: "tower-defense",
    title: "Tower Defense",
    shortTitle: "Tower Defense",
    description: "Play Tower Defense online, a Playgama game with path reading, tower placement, and wave survival.",
    seoOverview:
      "Tower Defense is a direct strategy pick for Kingdom Rush players. It keeps the genre fundamentals visible: place defenses, watch routes, improve the line, and keep enemies from reaching the exit.",
    howToPlay:
      "Place defensive towers around the path, begin each wave, and use earned resources to upgrade or expand the defense.",
    strategyGuide:
      "Prioritize bends, intersections, and any tile where towers attack for several seconds. Upgrade proven positions before adding low-value coverage.",
    playerTips: [
      "Build where towers attack for the longest time.",
      "Upgrade reliable spots before covering every empty slot.",
      "Keep some resources ready for hard waves.",
      "Use failed waves to identify the missing counter.",
    ],
    category: "Tower Defense",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-112273/preview/89affa3529567b4a9e08292903aa2ad2f656ef87735049da4615f48032a381c3?width=448",
    iframeUrl: playgamaIframeUrl("tower-defense"),
    playgamaPageUrl: playgamaPageUrl("tower-defense"),
    accent: "#23cc88",
    accentClass: "accent-green",
  },
  {
    slug: "kingdom-defense-mega",
    title: "Kingdom Defense Mega",
    shortTitle: "Defense Mega",
    description: "Play Kingdom Defense Mega online, a Playgama kingdom-defense game about stopping waves with smart upgrades.",
    seoOverview:
      "Kingdom Defense Mega extends the same kingdom-under-siege idea with faster pressure and clear defense decisions. It is useful for players who want a broader fantasy-defense variation after the main game.",
    howToPlay:
      "Watch the enemy path, strengthen defensive positions, and spend resources when a wave shows a weak point in your line.",
    strategyGuide:
      "Treat every leak as information. If fast enemies escape, add coverage near exits; if heavy enemies survive, invest in stronger damage positions.",
    playerTips: [
      "Study the route before spending resources.",
      "Strengthen exit coverage before a risky wave.",
      "Upgrade damage when heavy enemies appear.",
      "Do not ignore early leaks; they reveal the weak lane.",
    ],
    category: "Kingdom Defense",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-121933/preview/9ffae5b70092900f0923d737c706fe67027cfd5f6bf4a52586332cb15d6c2225?width=448",
    iframeUrl: playgamaIframeUrl("kingdom-defense-mega"),
    playgamaPageUrl: playgamaPageUrl("kingdom-defense-mega"),
    accent: "#8b5cf6",
    accentClass: "accent-violet",
  },
  {
    slug: "epic-empire-tower-defense",
    title: "Epic Empire: Tower Defense",
    shortTitle: "Epic Empire",
    description: "Play Epic Empire: Tower Defense online, a Playgama defense game about placement, upgrades, and wave control.",
    seoOverview:
      "Epic Empire: Tower Defense is a strong related game because it keeps the fantasy defense rhythm intact. Players read paths, build around pressure points, and adjust upgrades as enemy waves change.",
    howToPlay:
      "Place towers near the route, start waves, earn resources, and upgrade the positions that stop the most enemies.",
    strategyGuide:
      "Use early waves to find the best coverage zones. Invest in reliable chokepoints, then add support where enemies survive past your strongest damage.",
    playerTips: [
      "Build around chokepoints and bends.",
      "Upgrade towers with the longest attack windows.",
      "Add support after watching where enemies survive.",
      "Keep one eye on the exit during every wave.",
    ],
    category: "Empire Defense",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-121001/preview/096aab2f556cbda6be705e42525cc92035862bd575a195dd3023825bae540ba8?width=448",
    iframeUrl: playgamaIframeUrl("epic-empire-tower-defense"),
    playgamaPageUrl: playgamaPageUrl("epic-empire-tower-defense"),
    accent: "#2563eb",
    accentClass: "accent-blue",
  },
  {
    slug: "hero-defense-king",
    title: "Hero Defense King",
    shortTitle: "Hero Defense",
    description: "Play Hero Defense King online, a Playgama defense game where hero timing and lane control protect the kingdom.",
    seoOverview:
      "Hero Defense King adds a hero-forward version of kingdom defense. It belongs near Kingdom Rush because it still rewards lane reading, timed upgrades, and responding to the wave that is currently breaking through.",
    howToPlay:
      "Use defensive tools and hero pressure to stop incoming enemies. Reinforce the lane that is closest to failing before the next wave escalates.",
    strategyGuide:
      "Do not spend all resources on one idea. Pair steady lane coverage with timely hero pressure so heavy enemies do not walk through the defense.",
    playerTips: [
      "Use hero pressure where the lane is weakest.",
      "Keep basic coverage active while upgrading.",
      "Respond to enemy type, not only enemy count.",
      "Pause mentally between waves and plan the next defense.",
    ],
    category: "Hero Defense",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-118083/preview/99fc3bc953ff7bf840af14a06d73b3eb831497871eff22c4c290c1530eba2c78?width=448",
    iframeUrl: playgamaIframeUrl("hero-defense-king"),
    playgamaPageUrl: playgamaPageUrl("hero-defense-king"),
    accent: "#f6b63d",
    accentClass: "accent-gold",
  },
  {
    slug: "plants-vs-zombies-fusion-mode",
    title: "Plants vs Zombies Fusion Mode",
    shortTitle: "PVZ Fusion",
    description: "Play Plants vs Zombies Fusion Mode online, a Playgama lane-defense game with placement and wave pressure.",
    seoOverview:
      "Plants vs Zombies Fusion Mode is included because lane defense uses many of the same habits as tower defense: read the path, place the right counter, and prevent enemies from crossing the board.",
    howToPlay:
      "Place defenders in the correct lanes, respond to enemy pressure, and reinforce weak rows before the wave overwhelms the board.",
    strategyGuide:
      "Balance lane coverage before chasing expensive upgrades. A single unprotected lane can fail even when another lane is heavily defended.",
    playerTips: [
      "Scan every lane before spending.",
      "Cover weak rows before upgrading strong rows.",
      "Save counters for enemies that break your usual setup.",
      "Treat each wave as a test of lane balance.",
    ],
    category: "Lane Defense",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-119616/preview/e3235c88142598ddb254da17eee0874c5304f43688809662f464514fa8948502?width=448",
    iframeUrl: playgamaIframeUrl("plants-vs-zombies-fusion-mode"),
    playgamaPageUrl: playgamaPageUrl("plants-vs-zombies-fusion-mode"),
    accent: "#0ea5e9",
    accentClass: "accent-sky",
  },
  {
    slug: "plants-vs-zombies-fusion-edition",
    title: "Plants vs Zombies Fusion Edition",
    shortTitle: "PVZ Edition",
    description: "Play Plants vs Zombies Fusion Edition online, a Playgama lane-defense game with strategic placement choices.",
    seoOverview:
      "Plants vs Zombies Fusion Edition gives Kingdom Rush players another placement-driven defense route. It is less medieval, but the tactical loop is familiar: protect lanes, read waves, and choose counters carefully.",
    howToPlay:
      "Build defenders by lane, watch enemy patterns, and adjust your setup before pressure reaches the back line.",
    strategyGuide:
      "Start with stable lane coverage, then add specialized counters once enemy patterns become clear. Do not leave a route empty just because another route feels urgent.",
    playerTips: [
      "Keep each lane protected before investing heavily.",
      "React to enemy patterns instead of memorizing one build.",
      "Use upgrades where waves are actually reaching deep.",
      "Reset the plan when a lane starts leaking.",
    ],
    category: "Lane Defense",
    thumbnail:
      "https://static.playgama.com/p-img/pg/backfill/game-120415/preview/1595d7bf168fd25359fb9ad9227121fb473174c1094602cbaeefe3144b1dd18d?width=448",
    iframeUrl: playgamaIframeUrl("plants-vs-zombies-fusion-edition"),
    playgamaPageUrl: playgamaPageUrl("plants-vs-zombies-fusion-edition"),
    accent: "#ff5e4d",
    accentClass: "accent-coral",
  },
] satisfies ExternalGame[];

export const getExternalGameBySlug = (slug: string) => externalGames.find((game) => game.slug === slug);
