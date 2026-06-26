export type Article = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  keywords: string[];
  category: string;
  readTime: string;
  html: string;
};

export const articles = [
  {
    slug: "getting-started",
    title: "Getting Started with Kingdom Rush",
    description: "Learn the basic path reading, tower placement, and upgrade habits that make Kingdom Rush easy to start and satisfying to replay.",
    datePublished: "2026-06-26",
    dateModified: "2026-06-26",
    keywords: ["Kingdom Rush guide", "how to play Kingdom Rush", "tower defense controls"],
    category: "Guide",
    readTime: "5 min read",
    html: `<p>Kingdom Rush is a browser tower-defense site built around quick strategic decisions. The main Playgama game gives you a route to defend, limited resources, and enemy waves that punish weak coverage. You do not need an account or a download, so the best way to learn is to open the play page and study the path before spending anything.</p>
<h2>The first wave</h2>
<p>Start by watching where enemies enter, turn, and leave. On desktop, use the pointer controls inside the frame. On mobile, use the touch controls provided by the embedded game. Your early goal is to build where towers can attack for the longest time.</p>
<h2>What improves your defense</h2>
<p>Strong runs come from building on bends, upgrading proven towers, and adding exit coverage before a fast enemy slips through. A misplaced tower often costs more than a short pause to read the map.</p>
<h2>How to practice</h2>
<p>After each wave, notice what survived. If fast enemies escaped, improve coverage near the end. If heavy enemies survived, upgrade damage at your strongest chokepoint. Fix one weakness at a time and the defense becomes much cleaner.</p>`,
  },
  {
    slug: "tips-and-tricks",
    title: "Kingdom Rush Tips and Tricks",
    description: "Practical Kingdom Rush tactics for better tower positions, cleaner upgrades, stronger chokepoints, and fewer leaked enemies.",
    datePublished: "2026-06-26",
    dateModified: "2026-06-26",
    keywords: ["Kingdom Rush tips", "tower defense tips", "kingdom defense strategy"],
    category: "Strategy",
    readTime: "7 min read",
    html: `<p>Good Kingdom Rush play is not only about placing many towers. The most consistent defense comes from reading the route, picking high-value positions, and upgrading the towers that are already doing useful work.</p>
<h2>Build where enemies stay in range</h2>
<p>A tower near a bend or long approach usually attacks for several seconds. That extra time is worth more than a tower that only fires once as enemies pass by.</p>
<h2>Upgrade before spreading too thin</h2>
<p>A few strong towers can stop early pressure better than a wide line of weak ones. Upgrade a reliable chokepoint before buying low-impact coverage.</p>
<h2>Keep a backup near the exit</h2>
<p>Even strong front lines miss fast enemies sometimes. Exit coverage gives you a second chance and turns a failed wave into a recoverable wave.</p>`,
  },
  {
    slug: "tower-defense-strategy",
    title: "Tower Defense Strategy for Better Waves",
    description: "A focused strategy guide for Kingdom Rush players who want stronger wave control, better upgrade timing, and cleaner route coverage.",
    datePublished: "2026-06-26",
    dateModified: "2026-06-26",
    keywords: ["tower defense strategy", "Kingdom Rush strategy", "wave defense guide"],
    category: "Strategy",
    readTime: "8 min read",
    html: `<p>Tower-defense games reward a balance of planning and response. If you build randomly, resources disappear before the hard waves arrive. If you wait too long, early enemies slip through. The strongest approach is to build a core defense, watch the wave, and upgrade the exact point that needs help.</p>
<h2>Map the route first</h2>
<p>Check the entrance, corners, intersections, and exit. Corners are usually valuable because enemies stay in range longer. Exits are useful because they catch mistakes from the first line.</p>
<h2>Group threats by weakness</h2>
<p>Fast enemies need coverage and slows. Heavy enemies need stronger damage. Large groups need splash, area control, or enough firing time. Naming the weakness makes the next upgrade clearer.</p>
<h2>Recover after leaks</h2>
<p>A leaked enemy is not a reason to rebuild everything. It is a signal. Identify where the enemy escaped, then patch that route with one useful placement or upgrade.</p>
<h2>Practice in short loops</h2>
<p>Play a few focused waves where you only care about one skill: better chokepoints, fewer weak towers, stronger exit coverage, or cleaner upgrade timing. This makes improvement easier to see than chasing every metric at once.</p>`,
  },
] satisfies Article[];
