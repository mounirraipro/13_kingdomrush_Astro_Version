# Kingdom Rush Astro Version

Standalone Astro website for `kingdomrush.online`.

## Game

- Game name: Kingdom Rush
- Play route: `/play/`
- Related games route: `/games/`
- Static game wrapper: `/game/index.html`
- Playgama catalog ID: `p_eb5ee739-3023-44bb-875d-81fe60b91666`
- GTM ID: `GTM-ND3RPB6K`
- Remote embed used inside the wrapper: `https://playgama.com/export/game/kingdom-rush-tower-defense-td?clid=p_eb5ee739-3023-44bb-875d-81fe60b91666`
- Related game cards: King Rugni Tower Defense, Kingdom Defender - Tower Defense, Tower Defense, Kingdom Defense Mega, Epic Empire: Tower Defense, Hero Defense King, Plants vs Zombies Fusion Mode, and Plants vs Zombies Fusion Edition from Playgama.
- Reference repo: `mounirraipro/13_Kingdomrush`

## Development

```bash
npm install
npm run build
npm run preview
```

## Environment

```bash
SITE_URL=https://kingdomrush.online
PUBLIC_GA_MEASUREMENT_ID=
PUBLIC_GTM_ID=GTM-ND3RPB6K
```

GTM is also configured in `src/data/siteConfig.ts` so production builds include the tag.
