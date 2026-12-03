# Project content and screenshots

Edit `app/data/project.ts`. Each project has optional fields for role, responsibilities,
implementation, challenges (challenge/solution pairs), technologies, and multiple images.
Unconfirmed optional sections are hidden. Do not infer personal contributions from visible features.

## Screenshot handoff

The two images supplied in chat were visually reviewed, but no image files were exposed
in the attachment directory. Save approved, original-resolution PNGs at:

- `public/projects/retrkit/board-desktop.png` (1898 x 926 supplied preview)
- `public/projects/empire-of-gold/home-desktop.png` (1915 x 931 supplied preview)
- `public/projects/79pay/login-desktop.png` (actual dimensions to be confirmed)

Then add `src` to the corresponding image record, matching its `file` URL, for example:
`src: "/projects/retrkit/board-desktop.png"`.
Update width/height to the actual source dimensions. For 79Pay, 16:9 is a provisional
placeholder ratio only, not a claim about its screen. PNG, JPEG, and WebP work;
update the filename and src together if the format changes.

For extra desktop or mobile views, append image records with unique file paths,
meaningful alt text, actual width/height, caption, and src. Portrait images render
in narrower columns. Original aspect ratios are preserved with contain sizing.
Missing src renders a deliberate placeholder without a failed network request;
failed image requests render an accessible fallback. Never include credentials,
tokens, personal account details, or internal trading data in screenshots.

## Content still needed

For each project: exact role, responsibilities, confirmed technologies, implementation
details, and any challenges with their actual solutions. Optional measured results
must have supporting evidence before they are added to the model or presentation.

## Evidence

- RetrKit: user-supplied Agile Board screenshot. URL requires sign-in per the brief;
  web retrieval was unavailable. No private application exploration was attempted.
- Empire of Gold: https://empireofgold.co/ and https://empireofgold.co/shop reviewed
  3 December 2026. Public pricing displays, charts, catalogue filters/search/sort,
  language controls, and contact information were visible. No backend or author claims.
  Articles and detailed-price pages could not be retrieved by the web tool.
- 79Pay: project name and exact UAT URL supplied by user. Web retrieval unavailable;
  no authenticated feature claims.

## Verification commands and results

- `npm run lint`: passed.
- `npm run build`: passed, including Next.js TypeScript validation and all three
  statically generated case-study routes.
- `npx playwright test --config playwright.projects.config.ts`: 8 passed.
  Includes existing route smoke tests, all project routes at 1440/768/390px,
  overflow, internal links, exact external hrefs and secure new-tab attributes,
  previous/next navigation, 404s, hidden unconfirmed sections, console errors,
  screenshot placeholders, mobile menu, Escape, and keyboard skip link.
- `node --test tests/project-gallery.test.mjs`: 3 passed. Tests missing image,
  error fallback/replacement recovery, portrait ratio, and multiple-image support
  at the component boundary with Next Image stubbed. These do not verify real
  screenshot requests; approved local image files are still needed for that.
- Chromium visual captures: `.next/qa--projects-{1440,768,390}.png`, plus each
  case study at the same widths. Desktop, tablet, and mobile archive reviewed.
- Unauthenticated Chromium external checks: all three URLs returned 200;
  RetrKit redirected to `/en/login?callbackUrl=...`; Empire of Gold stayed on
  its public homepage; 79Pay stayed at its exact supplied UAT login URL.
  79Pay currently has browser title "Empire of Gold". Keep the user-specified
  project name until its intended public branding is confirmed.
- External authentication and private workflows were not tested.
