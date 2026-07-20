# Warehouse SOP Copilot — Demo Storyboard

**Message:** Warehouse teams can verify procedures quickly with grounded answers and visible SOP evidence.
**Arc:** Demonstration — establish the operational question, show retrieval and a structured answer, prove grounding with citations, then demonstrate safe abstention.
**Audience:** Recruiters and technical portfolio reviewers watching on LinkedIn, YouTube, or an embedded portfolio page.
**Brand voice:** Calm, confident, procedural, safety-aware.
**Why this matters now:** Portfolio proof that the application combines practical warehouse-domain expertise with production-minded AWS retrieval-augmented generation.

**Pacing: Moderate** — 5 independent compositions, 4–7 seconds each, clean velocity-matched transitions.
**Format:** 1920×1080, 30 fps, 16:9.
**Target duration:** 28 seconds.
**Audio:** Minimal professional narration, restrained electronic underscore, three quiet UI accents.
**VO direction:** Warm, confident, technically credible; economical phrasing with brief pauses after key claims.
**Style basis:** `DESIGN.md` — dock green, paper white, safety amber, Georgia headlines, Inter operational UI.

## Capabilities Discovery

- Installed shader transitions: none at discovery time.
- Installed VFX blocks: none at discovery time.
- Available catalog highlights: `ui-3d-reveal`, `logo-outro`, `domain-warp-dissolve`, `ridged-burn`, `whip-pan`.
- Build choice: no registry dependency required; use GSAP, CSS 3D, SVG paths, character typing, kinetic typography, and velocity-matched transitions.

## Asset Audit

Capture contains no image, SVG, Lottie, or video assets. This is expected: the application’s identity is entirely CSS, typography, and component geometry.

Contact sheet reviewed: `capture/screenshots/contact-sheet.jpg` (1 page of 1).

- Visible brand elements: amber `N` block, deep-green radial field, off-white login card, Georgia product title, amber action button.
- **USE as visual reference only:** palette, logo geometry, card radius/shadow, typography hierarchy.
- **SKIP raw screenshot:** the workflow forbids embedding scroll/contact screenshots, and the screenshot contains login fields. The composition reconstructs the authenticated application from project-owned CSS/components with no credentials.
- Signature visual requirement is satisfied through a composed amber `N` brand block over the captured green field in Beats 1 and 5.

## Beat 1 — Verify the Procedure (0.00–4.20s)

**Purpose:** Hook operational viewers with the practical job the product performs.

**On screen:** Deep Warehouse background with a moving radial pool of Operations Green. The amber `N` block snaps into the upper-left registration rail. Large Georgia headline builds in three kinetic lines: “Verify the procedure.” A smaller Inter line completes the thought: “Before the next warehouse move.” A thin amber path draws toward a stylized document card.

**VO:** “Warehouse decisions move fast. The procedure still has to be right.”

**Techniques:**

1. Per-word kinetic typography with decaying x-offsets and `power3.out`.
2. SVG path drawing from the title to the document card.
3. Deterministic radial-background drift via GSAP proxy.
4. Clip-path reveal on the amber `N` block.

**Text effect IDs:** `kinetic-center-build` for headline; `soft-blur-in` for subline.

**Motion:** Logo enters from x=-80 with `back.out(1.7)` at 0.15s. Headline words stagger from 0.45–1.25s. Amber connector draws 1.4–2.1s. Background glow drifts slowly for the full beat. Exit accelerates upward with blur during the final 0.35s.

**SFX:** `impact-bass-1.mp3` at 0.15s, volume 0.22, full 2.12s duration.

## Beat 2 — Ask in Operational Language (4.20–8.90s)

**Purpose:** Show that users ask natural, domain-specific questions rather than searching documents manually.

**On screen:** Reconstructed authenticated workspace: dark header, process sidebar, and a large paper-white composer card. The question types character-by-character: “What should happen to a damaged inbound pallet?” Domain selector visibly locks to “Inbound.” A small “Searching 24 SOPs” chip activates as amber document tiles flow along an SVG path into a search node.

**VO:** “Ask in operational language, and search the curated SOP library.”

**Techniques:**

1. Character-by-character typing with discrete cursor blink.
2. MotionPath document tiles converging on the search node.
3. Layered reconstructed UI panels with CSS 3D perspective.
4. Counter/chip state swap from “Ready” to “Searching 24 SOPs.”

**Text effect IDs:** `typewriter` for query; `mask-slide-up` for domain label.

**Motion:** UI settles from rotationX=7deg/y=90 with `power2.out`. Query types from 0.7–2.5s. Domain chip pops at 2.1s. Document tiles travel 2.6–4.4s. Velocity-matched horizontal exit.

**SFX:** `typing.mp3` at 0.75s, volume 0.18, full 1.5s duration.

## Beat 3 — Structured, Grounded Answer (8.90–14.30s)

**Purpose:** Deliver the main product proof: a readable answer, not a wall of Markdown.

**On screen:** The answer card expands into focus. Markdown becomes styled content: heading “Damaged inbound pallet,” then numbered steps animate sequentially—Stop processing, mark `HOLD-DAMAGE`, move to `QH-INBOUND`, record the exception, route to Quality. Bold labels and inline code render visibly. A green grounded state counts from zero to three sources; latency lands at 3.5 seconds.

**VO:** “The answer returns as clear steps—formatted for action, and grounded in retrieved evidence.”

**Techniques:**

1. CSS 3D answer-card reveal with subtle perspective settle.
2. Staggered numbered-list choreography using three easing families.
3. Count-up grounded/source metric.
4. Clip-path highlight sweep behind `HOLD-DAMAGE` and `QH-INBOUND`.

**Text effect IDs:** `line-mask-reveal` for heading; `word-rise-stagger` for step labels.

**Motion:** Card grows from scale .86/rotationY=-6 at 0.0–0.65s. Heading reveals at 0.45s. Five steps stagger every .42s. Green status line draws at 3.4s; count hits three at 4.15s. Card remains readable through 6.3s before a short downward blur exit.

**SFX:** `ping.mp3` at 3.55s, volume 0.20, full 1.32s duration.

## Beat 4 — Evidence and Safe Boundaries (14.30–20.50s)

**Purpose:** Prove traceability and demonstrate that unsupported questions are handled safely.

**On screen:** Three citation cards fan into a tidy evidence stack: `SOP-006 Damaged or Short Shipment Handling`, `SOP-004 Unloading Inbound Shipments`, and a short supporting excerpt. The stack slides left while a second query appears on the right: “What is tomorrow’s weather?” The response resolves to the exact abstention: “I couldn’t verify that from the NCDC SOP library.” An amber “Evidence not verified” status replaces green.

**VO:** “Every answer exposes its SOP evidence. Outside that evidence, the copilot abstains.”

**Techniques:**

1. FLIP-style citation-card fan into stacked alignment.
2. SVG connector lines from operational claims to SOP IDs.
3. Split-frame comparison with velocity-matched panel transition.
4. Character typing for the unsupported question, followed by amber mask reveal.

**Text effect IDs:** `staggered-words` for citation titles; `soft-blur-in` for abstention.

**Motion:** Citations fan in 0.0–1.4s using `back.out(1.4)`. Connectors draw 1.1–2.0s. Split frame opens at 2.4s. Weather query types 3.0–4.1s. Abstention lands at 4.4s and holds through beat end.

**SFX:** `click-soft.mp3` at 2.4s, volume 0.16, full .37s duration.

## Beat 5 — Portfolio Close (20.50–28.00s)

**Purpose:** Leave viewers with the architecture-level value proposition and a memorable brand sign-off.

**On screen:** The amber `N` block assembles from four quadrants at center-left. Three proof lines enter on the right: “24 synthetic SOPs.” “Grounded answers.” “Visible evidence.” A thin architecture rail connects Bedrock, S3 Vectors, Cognito, Lambda, and CloudFront as small text nodes—no account or resource identifiers. Final footer: “Warehouse SOP Copilot · AWS Generative AI Portfolio.”

**VO:** “Warehouse SOP Copilot. Twenty-four SOPs, grounded answers, and visible evidence.”

**Techniques:**

1. Piece-by-piece logo assembly with overshoot.
2. Kinetic three-line proof statement.
3. SVG architecture rail drawing with sequential service-node illumination.
4. Subtle audio-reactive glow on the amber mark if music analysis is available; otherwise deterministic breathing.

**Text effect IDs:** `kinetic-center-build` for proof lines; `tracking-expand` for footer.

**Motion:** Logo pieces converge 0.0–0.7s. Proof lines enter at .65, 1.15, and 1.65s. Architecture rail draws 1.9–2.8s. Footer appears at 2.7s. All elements hold with gentle ambient drift until 4.5s.

**SFX:** `chime.mp3` at 0.65s, volume 0.22, full 2.5s duration.

## Transitions

- Beat 1→2: velocity-matched vertical push; no shader.
- Beat 2→3: amber diagonal clip wipe, 0.4s.
- Beat 3→4: focused blur crossfade, 0.45s.
- Beat 4→5: deep-green color dip, 0.35s.
- GIF loop: final green field crossfades into Beat 1’s matching green field over 0.4s.

## Brand Accents Pass

| Asset | Type | Where | Role |
|---|---|---|---|
| Amber `N` block | Composed brand mark | Beats 1 and 5 | Opening identity and closing sign-off |
| Login screenshot | Raw capture | SKIP | Contains authentication UI and is forbidden as a placed scroll screenshot |
| Deep-green radial field | Composed from captured CSS | Beats 1 and 5 | Signature visual continuity and GIF loop seam |
| Live application cards | Reconstructed UI | Beats 2–4 | Credential-free demonstration using project-owned components and synthetic content |

## Production Architecture

```text
warehouse-sop-demo/
├── index.html
├── DESIGN.md
├── SCRIPT.md
├── STORYBOARD.md
├── narration.wav
├── transcript.json
├── capture/
├── sfx/
├── compositions/
│   ├── beat-1-hook.html
│   ├── beat-2-query.html
│   ├── beat-3-answer.html
│   ├── beat-4-evidence.html
│   └── beat-5-close.html
├── snapshots/
└── renders/
    ├── warehouse-sop-copilot-demo.mp4
    └── warehouse-sop-copilot-demo.gif
```
