# ARKANA release acceptance — CP44
Status: HOLD for commercial release; CP40 public portfolio demo remains deployed.

## Verified baseline
- Main 629f7c8eb48d58a3a36b4d14c3c7a396a794fd73.
- Next server 36/36 (52159968285), static Pages 36/36 (52159968275), 30 exported routes, deployment success.
- Artifact 17996360855: ZIP integrity checked; 28 viewport screenshots visually inspected, including six distinct 3D models at 1440 and 360 widths.
- CP43 f9aaf83da9a41b40e6f7c5093c2983e8670532cc: build and browser smoke steps successful; axe scan pending at review time.

## Visual findings
- Distinct 3D typologies, readable hero, chapter marker, annotated plates and mobile wrapped controls are visible.
- Mobile hero retains a substantial gap above model; desktop headline overlaps model silhouette. Secondary pages remain text-heavy; first viewport of contact is form-heavy.
- Mobile Explorer controls are visible, but component list sits below model and toolbar. Validate touch rotation and real-device ergonomics.
- Captures are reduced-motion viewport samples, not full-page or animation review. No 95/100 certification.

## Security findings
CP40 audit artifact identifies next moderate (transitive) and postcss high. PostCSS affected <=8.5.22; advisories GHSA-qx2v-qp2m-jg93, GHSA-6g55-p6wh-862q, GHSA-fxqj-rqcc-2cmp, GHSA-r28c-9q8g-f849. npm proposes Next 16.5.3 major upgrade. Test a supported patched dependency tree in isolation; regenerate lockfile, npm ci, both hosting regressions and npm audit. Do not use audit fix --force on main. Static export does not establish absence of build-time exposure. Public repository history secret scan remains outstanding.

## CP45 gates
- [ ] Review CP43 axe report; fix material findings and rerun.
- [ ] Verify patched dependency tree and audit; document remaining risks.
- [ ] Validate full-motion scroll choreography, real mobile touch, keyboard, fallback, and language coverage.
- [ ] Measure performance on representative mobile and desktop; compare baseline.
- [ ] Verify asset/dependency licensing and repository history.
- [ ] Merge only tested candidate, confirm Pages deployment and regression; Vercel separately when quota permits.
- [ ] Keep concept disclosures and local-only inquiry. No commercial use of GitHub Pages as business hosting.
- [ ] Record evidence-based visual review; no arbitrary score.

Rollback: preserve last verified main SHA and use a reviewed revert if necessary.
