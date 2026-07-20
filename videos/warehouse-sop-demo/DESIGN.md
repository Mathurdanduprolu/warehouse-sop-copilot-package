# Warehouse SOP Copilot — Video Design System

## 1. Visual Theme

Warehouse SOP Copilot uses a restrained industrial-operations visual language: deep warehouse green surrounds warm off-white work surfaces, while amber marks actions, focus, and system identity. The interface feels trustworthy and procedural rather than futuristic, with sparse shadows and clear information hierarchy. Georgia headlines add institutional authority; Inter carries operational UI and metadata. The distinctive signature is the amber `N` block against dark green, supported by thin borders, compact uppercase labels, and roomy document-like answer cards.

## 2. Quick Reference

### Colors

- **Dock Green** (`#102F2B`): primary dark surface, headers, logo text; white on Dock Green is 13.9:1 ✅
- **Deep Warehouse** (`#0C2925`): gradient endpoint and cinematic background; off-white on Deep Warehouse is 14.7:1 ✅
- **Operations Green** (`#24564D`): lighter gradient endpoint and secondary dark panel
- **Safety Amber** (`#E6A82F`): action buttons, timeline accents, focus, logo block; Dock Green on amber is 7.0:1 ✅
- **Paper White** (`#F8F9F6`): primary card and document surface; Ink on Paper White is 15.0:1 ✅
- **Floor Gray** (`#EDF0EB`): workspace background and quiet transition surface
- **Operational Ink** (`#17211F`): primary text on light surfaces
- **Muted Slate** (`#687773`): secondary text on light surfaces only; 4.6:1 on Paper White ✅; never use on dark surfaces
- **Pure White** (`#FFFFFF`): text and diagram strokes on deep green
- **Success Green** (`#13734C`): grounded answer status on light surfaces
- **Warning Brown** (`#9A5A14`): abstention/status warning on light surfaces
- **Divider Gray** (`#DCE1DE`): borders and evidence-card dividers; never body text

### Fonts

- **Display:** Georgia, 700 — opening title and major beat headings. System font; no captured font file required.
- **Body/UI:** Inter, 400/700/800/900 — answers, controls, labels, metrics. System/web fallback; no captured font files were downloaded.
- **Fallback:** `Inter, ui-sans-serif, system-ui, sans-serif`
- **Display fallback:** `Georgia, "Times New Roman", serif`
- Major title: Georgia 64–78px / 700 / 1.05
- Beat heading: Georgia 42–54px / 700 / 1.12
- UI heading: Inter 26–32px / 800
- Body: Inter 22–28px / 400 / 1.5 for video legibility
- Label: Inter 15–18px / 800 / uppercase / 0.14em tracking
- Metadata: Inter 14–16px / 700

## 3. Component Stylings

### Amber Primary Button

- Background: `#E6A82F`
- Text: `#102F2B`
- Font: Inter 16px / 900
- Height: 44px in UI captures; 52px minimum in reconstructed video UI
- Padding: 13px 22px
- Radius: 7px
- Border/shadow: none

### Dark Header

- Background: `#102F2B`
- Bottom border: 4px solid `#E6A82F`
- Height: 76px
- Primary text: white
- Secondary badge: pale slate `#CAD7D3`, 11px uppercase

### Answer Card

- Background: white
- Border-left: 4px solid `#E6A82F`
- Radius: 10px
- Padding: 22px
- Shadow: `0 2px 10px rgba(24,60,53,.06)`
- Maximum reading width: 760px in application; enlarge proportionally in video framing

### Evidence Card

- Background: `#F8FAF8`
- Border: 1px solid `#DCE1DE`
- Radius: 6px
- Padding: 9px 12px
- SOP ID/title: Inter 13px / 700
- Evidence excerpt: Inter 13px / 400 / `#52615E`

### Grounded Status

- Top border: 1px solid `#E1E5E2`
- Text: `#13734C`
- Font: Inter 12px / 700
- Layout: status left, latency right

### Process Sidebar

- Background: `#F7F8F5`
- Right border: 1px solid `#D6DCD7`
- Width: 285px in the live UI
- Labels: Inter 11px / 800 / uppercase / .14em
- Quick-question rows: transparent with 1px bottom dividers

### Login/Feature Card

- Background: `#F8F9F6`
- Radius: 12px
- Padding: 38px
- Shadow: `0 20px 60px rgba(0,26,22,.4)`
- Use only as an opening brand motif; never show populated credential fields

### Logo Block

- Square amber field `#E6A82F`
- Dark green `N`, Inter 900
- Radius: 6–10px depending on scale

## 4. Spacing & Layout

**Base unit:** 8px, with captured exceptions at 11px and 13px for compact UI controls.

| Token | Value | Use |
|---|---:|---|
| xs | 4px | hairline offsets |
| sm | 8px | inline icon and metadata gaps |
| md | 16px | list rhythm, control gaps |
| lg | 24px | answer card internal spacing |
| xl | 32px | panel spacing |
| 2xl | 48px | scene-safe margins around UI |
| 3xl | 72px | title/hero separation |

Radius scale: 6px controls/evidence, 7px actions, 10px answers/logo, 12px hero cards. Avoid pills except tiny status badges.

The brand uses centered negative space for authentication and denser left-aligned information once inside the workspace. Video compositions should retain broad dark-green margins around UI crops, keeping important text inside a 96px safe area. Do not fill every corner with decoration.

## 5. Iteration Guide

1. Use Dock Green (`#102F2B`) and Paper White (`#F8F9F6`) as the dominant pair; Safety Amber (`#E6A82F`) is the only strong accent.
2. Use Georgia 700 only for major narrative headings; all operational detail stays in Inter.
3. Preserve the amber `N` block in the opening and closing frames as the brand anchor.
4. Reconstruct UI cards with 6–12px radii and thin gray dividers; never use glassmorphism, neon glows, or oversized pill components.
5. Keep operational copy left-aligned and break procedures into visibly separated numbered steps.
6. Use amber for actions and motion paths, success green only for grounded/citation confirmation.
7. Place light UI surfaces over deep-green fields so screenshots remain legible in compressed GIF output.
8. Never show real usernames, passwords, tokens, AWS account identifiers, bucket names, or Cognito IDs.
9. The login screen may appear only with empty fields or as an abstracted card; the demo itself starts after authentication.
10. End on the explicit value statement: “24 SOPs. Grounded answers. Visible evidence.”
