export type GameFact = {
  label: string;
  value: string;
  detail: string;
};

export type GuideStep = {
  title: string;
  body: string;
};

export const gameFacts: GameFact[] = [
  {
    label: "Mode",
    value: "Tower defense",
    detail: "The main Playgama game focuses on defending a kingdom route with smart tower placement and upgrades.",
  },
  {
    label: "Controls",
    value: "Mouse and touch",
    detail: "Desktop players use pointer controls; mobile players use the touch controls inside the Playgama frame.",
  },
  {
    label: "Goal",
    value: "Stop every wave",
    detail: "Build, upgrade, and adjust defenses so enemies cannot reach the end of the road.",
  },
];

export const howToPlaySteps: GuideStep[] = [
  {
    title: "Study the path",
    body: "Before spending resources, trace the enemy route and find bends, chokepoints, and long coverage zones.",
  },
  {
    title: "Place core towers",
    body: "Build early defenses where they can attack for the longest time, then watch how the first wave moves.",
  },
  {
    title: "Upgrade pressure points",
    body: "Spend earned resources on towers that are already stopping enemies instead of scattering weak upgrades everywhere.",
  },
  {
    title: "Patch the leak",
    body: "If enemies escape, identify whether the issue is speed, health, or lane coverage and reinforce that exact weakness.",
  },
];

export const strategyTips: GuideStep[] = [
  {
    title: "Build on bends",
    body: "A tower near a bend usually fires longer than a tower on a straight edge, which makes each coin more valuable.",
  },
  {
    title: "Upgrade before overbuilding",
    body: "A few strong towers in good positions often beat a map full of weak towers that only fire briefly.",
  },
  {
    title: "Read enemy types",
    body: "Fast enemies, heavy enemies, and groups ask for different counters. Let the wave tell you what your defense lacks.",
  },
  {
    title: "Keep exit coverage",
    body: "A backup tower near the end of the path can save runs when the first defense line misses a fast enemy.",
  },
];
