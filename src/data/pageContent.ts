import { siteConfig } from "@/data/siteConfig";

export type ContentSection = {
  heading: string;
  body?: string;
  items?: string[];
};

export type ContentPage = {
  title: string;
  description: string;
  seoTitle?: string;
  keywords?: string[];
  schemaType?: "AboutPage" | "Article" | "Blog" | "ContactPage" | "FAQPage" | "HowTo" | "PrivacyPolicy" | "TermsOfService" | "WebPage";
  eyebrow?: string;
  updated?: string;
  intro: string;
  sections: ContentSection[];
};

const gameName = siteConfig.name;
const contact = siteConfig.contactEmail;
const updated = "June 26, 2026";
const gtmText = "Google Tag Manager is configured for this project with container GTM-ND3RPB6K. The tag may load analytics or advertising-related scripts according to the configured container settings.";

export const pageContent = {
  about: {
    title: "About Kingdom Rush",
    seoTitle: `About ${gameName} - Free Tower Defense Game`,
    description: `Learn about ${gameName}, a free browser site for Playgama tower-defense strategy and related defense games.`,
    keywords: ["about Kingdom Rush", "tower defense game", "browser strategy game"],
    schemaType: "AboutPage",
    intro: "A fast-loading place to play a kingdom-defense game in the browser.",
    sections: [
      {
        heading: "What We Built",
        body: "Kingdom Rush is a standalone Astro game site centered on a Playgama tower-defense embed. The main game was selected because it matches the domain identity: kingdom defense, tower placement, upgrades, and enemy waves.",
      },
      {
        heading: "Why It Works",
        body: "Tower-defense games are easy to start but reward careful planning. Strong runs come from reading the road, building on high-coverage positions, upgrading before pressure spikes, and correcting weak lanes after each wave.",
      },
      {
        heading: "What Players Can Expect",
        items: [
          "Instant browser play with no app download.",
          "A Playgama tower-defense iframe on the home and play routes.",
          "Related Playgama games built around kingdom defense, lane defense, and wave control.",
          "Simple guides, support pages, and strategy notes written for real players.",
        ],
      },
      {
        heading: "Contact",
        body: `Questions, corrections, and partnership notes can be sent to ${contact}.`,
      },
    ],
  },
  accessibility: {
    title: "Accessibility Statement",
    seoTitle: `Accessibility Statement | ${gameName}`,
    description: `${gameName} explains current accessibility support and known limitations for the site and embedded Playgama game.`,
    keywords: ["Kingdom Rush accessibility", "accessible tower defense", "browser game accessibility"],
    updated,
    intro: "We want the surrounding website to be clear, responsive, and usable across modern devices.",
    sections: [
      {
        heading: "Website Accessibility",
        body: "The site uses semantic page structure, readable text contrast, keyboard-accessible links, responsive layouts, and descriptive page titles.",
      },
      {
        heading: "Embedded Game Limitations",
        body: "The playable game is embedded from Playgama. Some controls, labels, or assistive technology behavior inside that frame may be outside our direct control.",
      },
      {
        heading: "Current Measures",
        items: [
          "Clear navigation and skip-to-content support.",
          "Text-based guides for rules and strategy.",
          "Responsive layout checks for desktop and mobile screens.",
          "Descriptive links around the related Playgama game cards.",
        ],
      },
      {
        heading: "Feedback",
        body: `Report accessibility barriers to ${contact}. Include the page URL, device, browser, and what blocked you.`,
      },
    ],
  },
  blog: {
    title: "Blog",
    seoTitle: `Kingdom Rush Blog - Tower Defense Guides and Strategy`,
    description: `Read ${gameName} guides covering tower placement, upgrades, enemy waves, chokepoints, and related Playgama defense games.`,
    keywords: ["Kingdom Rush blog", "tower defense guides", "strategy game tips"],
    schemaType: "Blog",
    intro: "Guides for stronger tower placement, cleaner upgrades, and better wave control.",
    sections: [
      {
        heading: "What We Cover",
        items: [
          "Beginner placement and first-wave advice.",
          "Tower upgrade timing and chokepoint control.",
          "Short strategy notes for cleaner defense sessions.",
          "Related Playgama game recommendations.",
        ],
      },
    ],
  },
  contact: {
    title: "Contact Us",
    seoTitle: `Contact ${gameName} Support`,
    description: `Contact ${gameName} for support, feedback, corrections, accessibility issues, and partnership questions.`,
    keywords: ["contact Kingdom Rush", "Kingdom Rush support", "tower defense feedback"],
    schemaType: "ContactPage",
    intro: "Send feedback, bug reports, accessibility notes, or business questions.",
    sections: [
      {
        heading: "Email",
        items: [`Email: ${contact}`, "Response time: usually within 48 hours.", "Best for: support, corrections, feedback, and partnerships."],
      },
      {
        heading: "What To Include",
        items: [
          "The page or game screen you were using.",
          "Your browser, device, and operating system.",
          "A short description of the issue or request.",
          "Screenshots or exact steps when reporting a bug.",
        ],
      },
      {
        heading: "Scope",
        body: "We can help with site pages, loading issues, broken links, content corrections, privacy questions, and accessibility reports. Playgama frame behavior may require coordination with the game provider.",
      },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    seoTitle: `${gameName} Cookie Policy`,
    description: `Learn how ${gameName} uses cookies, local storage, analytics options, and advertising-related technologies.`,
    keywords: ["Kingdom Rush cookies", "cookie policy", "browser game privacy"],
    updated,
    intro: "This policy explains cookie and storage use on the website.",
    sections: [
      {
        heading: "Essential Storage",
        body: "The website may use browser storage for normal page behavior. The embedded Playgama game may also use browser storage for settings, progress, or playback preferences.",
      },
      {
        heading: "Analytics",
        body: gtmText,
      },
      {
        heading: "Advertising",
        body: "Advertising partners or the embedded game provider may use cookies or similar technologies according to their own policies.",
      },
      {
        heading: "Managing Cookies",
        body: "Most browsers let you block, delete, or review cookies and local storage from browser settings. Blocking storage may reset game preferences.",
      },
      {
        heading: "Questions",
        body: `Cookie questions can be sent to ${contact}.`,
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    seoTitle: `${gameName} Disclaimer`,
    description: `Read the ${gameName} disclaimer for third-party game embeds, availability, content, and external links.`,
    keywords: ["Kingdom Rush disclaimer", "game website disclaimer", "third-party iframe game"],
    updated,
    intro: `${gameName} is provided for entertainment and general information.`,
    sections: [
      {
        heading: "Game Availability",
        body: "The playable game is served through a Playgama embed. We work to keep the play route available, but we cannot guarantee uninterrupted provider uptime.",
      },
      {
        heading: "Unofficial Site",
        body: "This site is an independent browser game site and does not claim to be an official owner or publisher of any third-party game, brand, or provider content.",
      },
      {
        heading: "External Services",
        body: "The site may link to or embed external services. Those services control their own content, performance, privacy practices, and terms.",
      },
      {
        heading: "Contact",
        body: `Report broken pages or inaccurate content to ${contact}.`,
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    seoTitle: `${gameName} FAQ - Controls, Playgama Embed and Mobile Play`,
    description: `Find answers about ${gameName} controls, mobile support, safety, related games, and game loading.`,
    keywords: ["Kingdom Rush FAQ", "tower defense controls", "kingdom defense questions"],
    schemaType: "FAQPage",
    intro: "Quick answers before you start defending the road.",
    sections: [
      {
        heading: "Is Kingdom Rush free?",
        body: "Yes. The game is free to play in the browser with no account and no app download.",
      },
      {
        heading: "What game is embedded?",
        body: "The main playable frame uses the Playgama export for Kingdom Rush Tower Defense TD, the closest Playgama match found for the Kingdom Rush domain identity.",
      },
      {
        heading: "How do I control the game?",
        body: "Use mouse or pointer controls on desktop. On mobile, use the touch controls provided inside the embedded Playgama game.",
      },
      {
        heading: "Does it work on phones?",
        body: "Yes. The site and play frame are responsive for modern mobile browsers, tablets, laptops, and desktops.",
      },
      {
        heading: "Why are there other defense games in /games?",
        body: "They are related Playgama games selected by theme and mechanics: tower placement, kingdom defense, lane control, and wave survival.",
      },
      {
        heading: "Why did the game frame fail to load?",
        body: "The game is provided by Playgama. If it does not load, refresh the page, check your connection, and make sure your browser is not blocking embedded game frames.",
      },
    ],
  },
  "how-to-play": {
    title: "How To Play",
    seoTitle: `How to Play ${gameName} - Tower Defense Basics`,
    description: `Learn how to play ${gameName}, including tower placement, upgrade timing, chokepoints, and wave-defense habits.`,
    keywords: ["how to play Kingdom Rush", "tower defense rules", "kingdom defense controls"],
    schemaType: "HowTo",
    intro: "The idea is simple: read the path, place towers where they work longest, and stop every enemy wave.",
    sections: [
      {
        heading: "Start",
        body: "Open the play page and let the Playgama game load inside the frame. Watch the route before spending your first resources.",
      },
      {
        heading: "Place",
        body: "Build early towers near bends, intersections, or long stretches where they can attack enemies for several seconds.",
      },
      {
        heading: "Upgrade",
        body: "Use resources from defeated enemies to strengthen the towers that are already doing the most work.",
      },
      {
        heading: "Adjust",
        body: "If enemies leak through, identify the weakness. Fast enemies need better exit coverage; heavy enemies need stronger damage.",
      },
      {
        heading: "Improve",
        items: [
          "Study the whole path before wave one.",
          "Upgrade strong positions before overbuilding.",
          "Keep backup coverage near the exit.",
          "Use each failed wave to identify the missing counter.",
        ],
      },
    ],
  },
  parents: {
    title: "Parents & Safety Guide",
    seoTitle: `Parents & Safety Guide | ${gameName}`,
    description: `${gameName} explains what parents should know about the browser game, embedded content, ads, and safe play habits.`,
    keywords: ["Kingdom Rush parents", "safe browser game", "kids strategy game"],
    intro: "A quick guide for parents and guardians.",
    sections: [
      {
        heading: "Game Content",
        body: "The site focuses on fantasy tower-defense strategy. It does not require chat, account creation, or social posting.",
      },
      {
        heading: "Embedded Provider",
        body: "The playable game is embedded from Playgama. Parents may want to review browser ad settings, privacy settings, and any network-level filters used at home.",
      },
      {
        heading: "Healthy Play",
        items: [
          "Use short sessions for quick breaks.",
          "Encourage players to pause after frustration instead of replaying angrily.",
          "Play together when younger children are exploring browser games.",
          "Use device parental controls when needed.",
        ],
      },
      {
        heading: "Contact",
        body: `Safety concerns can be sent to ${contact}.`,
      },
    ],
  },
  strategy: {
    title: "Strategy Guide",
    seoTitle: `${gameName} Strategy Guide - Better Towers and Wave Control`,
    description: `Learn practical ${gameName} strategy for tower placement, chokepoints, upgrades, and enemy-wave control.`,
    keywords: ["Kingdom Rush strategy", "tower defense strategy", "wave defense guide"],
    schemaType: "Article",
    intro: "Kingdom Rush rewards patient placement more than random building.",
    sections: [
      {
        heading: "Own The Chokepoint",
        body: "The best tower positions attack enemies for a long time. Bends, corners, and long straight approaches usually create better value than isolated edge positions.",
      },
      {
        heading: "Upgrade What Works",
        body: "Watch which tower handles the most enemies. Upgrading that position often gives stronger returns than buying another weak tower elsewhere.",
      },
      {
        heading: "Prepare The Exit",
        body: "A small backup defense near the end of the path prevents one fast enemy from ruining a strong wave.",
      },
      {
        heading: "Practice One Habit",
        items: [
          "One session focused on building only high-coverage positions.",
          "One session focused on upgrading before overbuilding.",
          "One session focused on identifying enemy type weaknesses.",
          "One session focused on exit coverage and recovery.",
        ],
      },
    ],
  },
  "difficulty-guide": {
    title: "Difficulty Guide",
    seoTitle: `${gameName} Difficulty Guide - Why Tower Defense Waves Get Harder`,
    description: `Understand how ${gameName} gets harder through enemy speed, health scaling, mixed waves, and tighter resource choices.`,
    keywords: ["Kingdom Rush difficulty", "tower defense difficulty", "wave defense progression"],
    schemaType: "Article",
    intro: "The difficulty comes from stronger waves, limited resources, and mistakes that compound over time.",
    sections: [
      {
        heading: "Early Waves",
        body: "Enemies are easier to stop and the route is easier to read. Use this phase to find your highest-value tower positions.",
      },
      {
        heading: "Middle Waves",
        body: "More enemies appear, and some survive longer. Upgrade timing starts to matter because weak coverage can fall behind quickly.",
      },
      {
        heading: "Late Waves",
        body: "Fast or heavy enemies punish gaps in your defense. The best response is targeted reinforcement, not random building.",
      },
      {
        heading: "How To Train",
        body: "After every leak, ask what got through: speed, health, or route coverage. Fix that one issue before the next wave.",
      },
    ],
  },
  "game-mechanics": {
    title: "Game Mechanics",
    seoTitle: `${gameName} Mechanics - Towers, Waves and Upgrades`,
    description: `Learn the core ${gameName} mechanics: route reading, tower placement, upgrades, enemy waves, and defensive coverage.`,
    keywords: ["Kingdom Rush mechanics", "tower defense mechanics", "tower defense rules"],
    schemaType: "Article",
    intro: "A few clear mechanics create a deep defense loop.",
    sections: [
      {
        heading: "Route Reading",
        body: "Every useful defense starts by understanding where enemies enter, where they turn, and where they leave.",
      },
      {
        heading: "Tower Placement",
        body: "A tower is strongest where it can keep attacking for several seconds. Coverage time matters as much as raw damage.",
      },
      {
        heading: "Upgrades",
        body: "Resources earned from defeated enemies should strengthen proven positions before waves outscale your early setup.",
      },
      {
        heading: "Why It Stays Interesting",
        body: "The rules are readable, but the mix of enemy types, route pressure, and upgrade timing keeps each wave tactical.",
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    seoTitle: `${gameName} Privacy Policy`,
    description: `Read the ${gameName} Privacy Policy for contact messages, browser data, third-party embeds, ads, and analytics configuration.`,
    keywords: ["Kingdom Rush privacy", "browser game privacy policy", "game embed privacy"],
    updated,
    schemaType: "PrivacyPolicy",
    intro: "This policy explains the data practices for the website.",
    sections: [
      {
        heading: "Information You Provide",
        body: "If you contact us, you may provide your email address, message content, and any optional details you choose to include.",
      },
      {
        heading: "Automatically Collected Data",
        body: "Hosting systems, browsers, advertising partners, or Playgama may process technical data such as device type, browser, IP-derived region, pages visited, and loading diagnostics.",
      },
      {
        heading: "Third-Party Game Frame",
        body: "The playable game is embedded from Playgama. Playgama may process data according to its own policies.",
      },
      {
        heading: "Analytics",
        body: gtmText,
      },
      {
        heading: "Children",
        body: "The site does not require account creation or knowingly request personal information from children. Parents can contact us with privacy concerns.",
      },
      {
        heading: "Contact",
        body: `Privacy questions can be sent to ${contact}.`,
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    seoTitle: `Terms of Service | ${gameName}`,
    description: `Read the ${gameName} Terms of Service for acceptable use, third-party game embeds, ads, and limitations.`,
    keywords: ["Kingdom Rush terms", "browser game terms", "strategy game website terms"],
    updated,
    schemaType: "TermsOfService",
    intro: `By using ${gameName}, you agree to these terms.`,
    sections: [
      {
        heading: "Use of the Site",
        body: "You may use the site for personal entertainment and informational purposes. Do not interfere with the website, game frame, servers, or other visitors.",
      },
      {
        heading: "Third-Party Game",
        body: "The playable game is provided through a Playgama HTML5 game embed. Playgama may have separate terms that apply to its content and services.",
      },
      {
        heading: "Intellectual Property",
        body: "Website text, layout, and branding belong to the site owner or licensors. The embedded game and provider assets remain with their respective rights holders.",
      },
      {
        heading: "Advertisements and Links",
        body: "The site may include advertisements or links to external services. We are not responsible for third-party content, policies, or availability.",
      },
      {
        heading: "Changes",
        body: "We may update these terms as the site changes. Continued use after updates means you accept the revised terms.",
      },
      {
        heading: "Questions",
        body: `Terms questions can be sent to ${contact}.`,
      },
    ],
  },
} satisfies Record<string, ContentPage>;

export type PageKey = keyof typeof pageContent;
