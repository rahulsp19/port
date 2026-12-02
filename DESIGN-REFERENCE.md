# Reference design

Live Home and Projects pages inspected on 11 October 2026 at desktop 1440×1000 and mobile 390×844. Screenshots of both themes and computed style measurements are saved in ../design-reference.

| Role | Font | Size / line height |
| --- | --- | --- |
| Body base | Geist | 16 / 24 px |
| Home biography | Geist | 14 / 19.25 px |
| Navigation | Geist Mono | 14 / 20 px, weight 500 |
| Page / section headings | Space Grotesk | Desktop 30 / 36 px, mobile 24 / 32 px |
| Profile name | Space Grotesk | Desktop 30 / 30 px, mobile 20 / 20 px |
| Project titles | Inter | 16 / 22 px, weight 600 |
| Experience organization | Inter | 16 / 22 px, weight 500 |
| Projects introduction | Host Grotesk | 14 / 22.75 px |

All five families are locally served; JetBrains Mono was removed.

The reference main column is 760 px at 1440 px, and 374 px at 390 px. The brief requested approximately 900 px, which our foundation currently retains; revisit this in Phase 2. The header is 56 px high including an 8 px top offset.

Structural details: neutral thin vertical boundaries, viewport-spanning horizontal rules, dotted hero band, striped separators, two-column desktop project panels stacked on mobile, fine dashed panel borders, rounded image corners, compact tags, and divided link rows. Mobile uses compact search, theme, and menu controls.

Reference identity, branding, portraits, and project images will not be copied. Captures are design evidence; later structural phases remain pending.

Sources: https://withaarzoo.vercel.app/ and https://withaarzoo.vercel.app/projects

Phase 6: Connect SVGs inspected from the public reference DOM and stored in public/icons. Buttons match its 12px Geist type, 14px icons, 12px horizontal padding, and 13.44px corners; touch targets grow to 44px on mobile.
