# ARKANA handoff (CP20 release candidate)

## Present
- Home with five-act Viaduct sequence, menu, EN/ID switch. Project directory with search, sector filter, index/editorial views.
- Local-only four-stage inquiry with project reference, validation, text export.
- Six procedural project models (Viaduct.tsx, Model.tsx), one canvas per page; SVG previews and WebGL fallback (Art.tsx).
- CP07 Explorer.tsx: component index, info panel, toolbar, zoom, rotate, layers, explode, wireframe, trace with progress, expanded mode, keyboard controls, mobile layout. Scene pauses when offscreen or document hidden.
- CP08 lib/cases.ts: bilingual case studies, different section order and lead styling per project, capabilities, related studies, inquiry CTA.
- CP09 Diagram.tsx: one annotated interactive schematic plus one staged sequence per project; sticky section links, reading progress, CSS scroll reveals where supported.
- All projects are fictional concept studies.

## Run and verify
Node 20+: `npm install`, `npm run dev`, `npm run build`. CI workflow in .github/workflows/qa.yml.
Verified: `npm run build` passes, including type check. No dependencies added; lockfile and routes unchanged.

## Not verified
No browser or device testing: layout, framing, diagram label overlap, touch, keyboard, contrast, pause/resume, fallback and frame rate.

## Limitations and unfinished
- Case-study text is concise (about one or two sentences per topic); needs editorial and Indonesian review.
- Diagrams are schematic: one drawing per project, not separate drawings for every topic.
- Expanded mode is a CSS overlay without focus trapping, not the Fullscreen API.
- Active section is not highlighted in the section links.
- No zoom gesture by pinch; no surface textures on the five newer models. Insights pages are not built.

## CP10–12
- New routes: /capabilities, /capabilities/[slug] (6), /industries, /industries/[slug] (6), /about, /hse-quality.
- lib/corporate.ts: bilingual disciplines, sectors, discipline links. components/Corporate.tsx: all new pages.
- Capability network and index, six drawings, sector atlas, about framework, HSE workflow (two examples, explicitly not certified).
- Menu and footer link the seven sections; homepage links to new pages. Contact preselects from ?capability= or ?industry= once on load.
- No dependencies added. `npm run build` passed (28 static pages, includes type check).
- Not browser-tested: layouts at 360px and desktop, label overlap, menu fit, keyboard and preselection.
- Limitations: text is concise and needs editorial/Indonesian review; industry diagrams and plates reuse the matching project's Diagram and Art (no new sector artwork); case-study capability chips are not linked; no per-page metadata; Insights not built.

## Instant CP13–15
- Added three bilingual field notes and static article routes, editorial journal index, related concept links, homepage teaser and global navigation.
- Added article metadata, global description, skip link, visible focus styling and scrollable mobile menu.
- No dependency changes. Browser QA and independent build pending at time of writing.

## Instant CP16–20
- CP16: active case section, capability cross-links, expanded explorer focus management and translated controls. GitHub Actions build for 14af107 passed (run 52156837745).
- CP17–18: corporate spacing, mobile menu and hero framing, WebGL error boundary, DPR cap and detail metadata. No runtime dependencies added.
- CP19: browser smoke suite at 1440px and 360px, route checks, directory search, language persistence, menu dismissal, local inquiry export, project/article routes, page exceptions and screenshots. CI installs pinned Playwright separately from app lockfile.
- CP20: release candidate only. Latest browser CI and Vercel build must pass before acceptance. Manual visual review, real-device GPU/touch testing, performance measurement, accessibility review and commercial approval remain pending. No 95/100 score claimed. Keep fictional disclosures, noindex and local-only inquiry.

## CP24–26 visual evidence and dependency review
CP23 exact SHA b08fc807155cf2612411e5b2c566fc88365fb51a: CI run 52157445284, 30/30 browser checks passed. Artifact 17994269458 reviewed: 16 initial viewport captures; home 3D absent at capture time on both sizes, cause not proven. Added loading illustration, explorer underlay, later screenshots and six explorer captures per viewport. Directory/atlas/journal illustration framing refined. No claim of live 3D visual acceptance yet.
Runtime audit reports Next.js via PostCSS (moderate/high), affected PostCSS <=8.5.22, audit proposes Next 16.5.3 major migration. No unverified lockfile edits or forced audit fix; security gate remains open until compatible upgrade tested. Test-only Playwright audit separately. Vercel daily deployment limit previously reached; avoid repeated manual deployments. No commercial release or 95/100 claim.

## CP29–31 dual-host regression gate
CP28 8ee16e2662be26831f2a47ff43f05b68a08b6dd3: GitHub Pages build and deploy success (52159027086), Next server regression 30/30 (52159027043). CP29 adapts smoke suite to a repository base path; CP30 runs it against exported files before Pages deployment; CP31 adds local script/style/font/image HTTP failure detection and captures evidence. Expected 32 checks per hosting mode, not yet verified. No live-browser or commercial clearance claim. Runtime audit remains open; public repository history has not undergone exhaustive secret scanning. Vercel config unchanged.

## CP32–34 visual audit response
Actually inspected CP28 artifact 17995432147: 28 viewport screenshots (8 routes and 6 explorer views per viewport). All six typologies visibly render; mobile hero gap and horizontally hidden explorer controls, repetitive monochrome editorial layouts, simplistic directory plates identified. CP32 adds technical plate grid, figure labels and NTS annotation; CP33 adds chapter index and contrasting editorial sections; CP34 wraps mobile explorer controls and adjusts hero composition. New screenshots and regression pending. CP28 dependency-audit.json independently inspected: Next via PostCSS, one moderate and one high, PostCSS affected <=8.5.22; npm proposes major Next 16.5.3 upgrade. No dependency changes in this batch; commercial clearance remains pending.

## CP35–37 editorial differentiation
CP31 verified 32/32 Next server + 32/32 static browser checks, 30 exported routes and Pages deploy success (52159385090, 52159385047). CP34 runs still in progress at start. CP35 differentiates capability network and sector atlas, CP36 numbers manifesto principles and frames HSE walkthrough with accessible stage controls, CP37 links three substantive existing field notes from home with editorial plates. No new factual project claims. Regression and visual review pending.

## CP38–40 navigation and mobile feedback
CP34 workflows cancelled by newer pushes; CP37 was still running when this batch began. CP38 adds route-aware navigation, menu state, scroll locking and focus return. CP39 exposes explorer explosion percentage and mobile touch affordances. CP40 adds navigation and HSE interaction checks to both hosting modes (expected 36 each). No claim of verified new build or visual score. Last fully verified dual-host release CP31. Avoid further main pushes until current regression completes.

## CP41–43 candidate branch (not merged)
CP40 main regression was still running at branch creation. CP41 exposes exact runtime audit findings in CI logs; no forced dependency upgrade or security clearance. CP42 adds axe WCAG A/AA automated scans across nine routes at two widths, report-only pending remediation. CP43 reduces mobile canvas DPR cap to 1 and shadow maps to 512 while retaining desktop quality and existing offscreen pause. Performance impact not measured. Branch work/cp41-cp43 must pass regression and findings review before merge. No new Pages production deployment from this branch.
