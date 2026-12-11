---
name: Thank Me Later Board
description: A live leaderboard of X's "<audience> thank me later" posts, ranked by views and built like a well-made product page.
colors:
  accent: "#2563eb"
  accent-ink: "#1d4ed8"
  accent-soft: "#eef4ff"
  accent-line: "#c7d8fe"
  up: "#15803d"
  up-soft: "#dcfce7"
  down: "#b91c1c"
  bg: "#ffffff"
  bg-sunken: "#f8fafc"
  hover: "#f5f7fa"
  lead: "#f7f9ff"
  skeleton: "#eef1f5"
  border: "#e6e8ec"
  border-strong: "#d3d8df"
  ink: "#0f172a"
  ink-2: "#334155"
  muted: "#64748b"
  icon: "#748196"
  dark-accent: "#5b8cff"
  dark-accent-ink: "#8fb0ff"
  dark-accent-soft: "#131b2e"
  dark-accent-line: "#24345c"
  dark-up: "#4ade80"
  dark-up-soft: "#0f2a1a"
  dark-down: "#f87171"
  dark-bg: "#0b0d12"
  dark-bg-sunken: "#0f1218"
  dark-hover: "#12161e"
  dark-lead: "#0f1420"
  dark-skeleton: "#161a22"
  dark-border: "#1e232d"
  dark-border-strong: "#2c3340"
  dark-ink: "#e9edf4"
  dark-ink-2: "#c4cbd7"
  dark-muted: "#8b95a7"
  dark-icon: "#667085"
typography:
  display:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"
    fontSize: "clamp(26px, 3.6vw, 34px)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  wordmark:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 650
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 108"
  headline:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.4
  body:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 500
    lineHeight: 1.5
  caption:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "'tnum' 1"
  numeral:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
    fontFeature: "'tnum' 1"
rounded:
  sm: "8px"
  md: "10px"
  lg: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  row: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "56px"
components:
  button:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "34px"
  button-hover:
    backgroundColor: "{colors.hover}"
  button-active:
    backgroundColor: "{colors.border}"
  tab:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    padding: "0 0 11px"
    height: "40px"
  tab-active:
    textColor: "{colors.ink}"
  select:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0 30px 0 11px"
    height: "34px"
  input-search:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 34px 0 32px"
    height: "34px"
  row:
    backgroundColor: "transparent"
    rounded: "{rounded.lg}"
    padding: "16px 12px"
  row-hover:
    backgroundColor: "{colors.hover}"
  row-lead:
    backgroundColor: "{colors.lead}"
  views-box:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.md}"
    padding: "8px 6px"
    width: "76px"
  views-box-lead:
    textColor: "{colors.accent-ink}"
  views-box-rising:
    textColor: "{colors.up}"
  avatar:
    backgroundColor: "{colors.skeleton}"
    rounded: "{rounded.full}"
    size: "44px"
  avatar-featured:
    size: "56px"
  example-card:
    backgroundColor: "{colors.bg-sunken}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 14px"
---

# Design System: Thank Me Later Board

## Overview

**Creative North Star: "The Straight Scoreboard"**

A leaderboard built like a well-made product page and played completely straight. The ranked list of real posts is the page; everything else (nav, title, controls, sidebar) is quiet chrome that frames it. The quality bar is Linear/Vercel product UI and Product Hunt's leaderboard: neutral white and slate, one blue accent, hairline borders, tabular numbers, and nothing decorative competing with the one-liners.

Density is that of a working product list: 15px body, compact 34px controls, rows that separate by hairline and hover tint rather than by cards. Depth comes from tone, never from shadow. The one expressive moment is motion: when the board refreshes, rows that changed rank slide to their new places and their view counts tint green once.

Confirmed rejections from the direction: no gamer podium, no neon glow, no cream editorial look, no novelty themes.

**Key Characteristics:**
- White and near-black slate, light and dark themes with identical roles.
- One blue accent for links, verification, focus, and the #1 row; green and red only for movement.
- Mona Sans throughout, widened (wdth 112) on the H1 and (wdth 108) on the wordmark; tabular numerals on every number.
- 1px hairlines, 8/10/12px radii, round avatars, flat surfaces.
- A bordered views box on every row, like a vote box.
- Authored SVG icons in one 1.5px stroke on a 16px grid.

## Colors

A cool, near-monochrome slate palette with a single blue voice and two movement colors. Every role has a light and a dark value; the dark theme is a role-for-role remap, applied by `prefers-color-scheme` unless the user pins a theme via `data-theme`.

### Primary
- **Product Blue** (accent): focus rings, caret and form accent-color, the verified badge, and the search focus border. Brightens to Signal Periwinkle (dark-accent) in dark mode.
- **Deep Link Blue** (accent-ink): text-weight blue for link domains, the #1 rank numeral and its views count, the "NEW" delta, and the example caption. Kept darker than the accent so blue text holds contrast.
- **Blue Wash** (accent-soft): the 3px search focus halo and the shared-link landing flash.
- **Blue Hairline** (accent-line): text selection and the #1 row's views-box border.

### Secondary
- **Rising Green** (up): rank-up deltas, views gained, the live status dot, and the Rising views box. **Green Wash** (up-soft) is the one-time tick tint on a refreshed count.
- **Falling Red** (down): rank-down deltas, the offline status dot, and (mixed at 30% into the border, 6% into the background) the error banner.

### Neutral
- **Paper White** (bg): page, nav (at 94% with blur), controls, and views boxes.
- **Sunken Slate** (bg-sunken): the example card in the sidebar and the keyboard hint.
- **Hover Mist** (hover): row, mini-list, and button hover fill.
- **Lead Tint** (lead): the #1 row's resting background; barely blue.
- **Skeleton Gray** (skeleton): loading bars and avatar placeholders.
- **Hairline** (border) and **Firm Hairline** (border-strong): all 1px dividers and control borders; the firm value is the hover state.
- **Slate Ink** (ink): names, headings, active tab, numbers. **Slate Ink 2** (ink-2): one-liner text and ranks. **Muted Slate** (muted): secondary text, inactive tabs, metadata. **Icon Slate** (icon): resting icon color.

### Named Rules
**The One Voice Rule.** Blue appears only where it carries meaning: links, verification, focus, and the #1 row. It never fills a button or a surface larger than a hairline or a wash.

**The Movement-Only Rule.** Green and red mean rank or view movement and live/offline status. Never use them for decoration, categories, or emphasis.

**The Role-Pair Rule.** Every color is a role with a light and a dark value. New surfaces reference the role, never a raw hex, so both themes stay correct.

## Typography

**Display Font:** Mona Sans (variable, wdth 75–125, wght 200–900, from Google Fonts), with ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto fallbacks
**Body Font:** Mona Sans (same family)

**Character:** One grotesque family doing everything. Width is the display lever: the H1 is set slightly expanded (font-stretch 112%) and the wordmark at 108%, so headings feel confident without going big or bold-heavy. Everything else sits at normal width.

### Hierarchy
- **Display** (650, clamp 26–34px, 1.15, -0.03em, wdth 112): the page H1 only. Balanced wrapping.
- **Wordmark** (650, 15px, -0.01em, wdth 108): nav brand; drops to 14px and normal width under 420px.
- **Headline** (400, 19px, 1.35, -0.01em): one-liners in featured rows (ranks 1–3); 17px on mobile.
- **Title** (400, 16px, 1.4): one-liners in standard rows, ink-2 with the audience phrase in ink at 600; 15.5px on mobile.
- **Body** (400, 15px, 1.5): base text; the subtitle runs 15.5px in muted at max 62ch.
- **Label** (500, 13.5px): buttons, selects, search, byline, counts. Tabs run 14px/500.
- **Caption** (400, 13px, tabular): row metadata, status, facts, footer. Sidebar section headings are 13px/600 in ink, sentence case.
- **Numeral** (600, 14px, 1.1, -0.01em, tabular): views counts; 16.5px in featured rows. Ranks are 15px/600 (18px featured).

### Named Rules
**The Tabular Rule.** Every number (views, ranks, deltas, counts, facts, status times) uses tabular numerals so columns don't jitter on refresh.

**The Width-Not-Weight Rule.** Display emphasis comes from Mona Sans's width axis and tight tracking, not from heavier weights. Nothing exceeds 650.

## Layout

A centered shell (max 1120px; 16px side padding, 24px from 720px). Below 980px the page is a single column; from 980px it becomes a main column plus a 280px sidebar with a 56px gap, and the sidebar sticks at 84px from the top. Below 980px the sidebar follows the list, separated by a hairline and 32px.

The nav is sticky at 56px. The page opens with the title block, then a controls row (tabs left, time select and search right) sitting on a single hairline that the active tab's 2px underline overlaps. Under 640px the tabs take a full-width row with their own hairline, filters go full width, and inputs grow to 40px at 16px text (no iOS zoom).

Rows are a four-column grid: rank (30px), avatar (44px; 56px featured), body, and views box, with a 14px gap and 16px × 12px padding, pulled out by a negative 12px margin so the hover fill bleeds past the text edge. On mobile: 22px / 40px (44px featured) columns, 10px gap, 14px × 10px padding; likes, reposts, bookmarks, and post age hide.

Spacing rhythm: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 56px, with 14px as the in-row gap.

## Elevation & Depth

Flat. Depth is conveyed by tone (Hover Mist, Lead Tint, Sunken Slate) and 1px hairlines, never by shadow. The only non-hairline effects are functional: the nav's 94% background with `saturate(1.4) blur(10px)` backdrop, a 1px inset ink ring at 8% on avatars so light photos keep an edge, and the 3px Blue Wash focus halo on the search field.

### Named Rules
**The No-Lift Rule.** Surfaces never cast shadows, at rest or on hover. State is shown by fill and border shifts.

## Shapes

Gently rounded rectangles in three steps: 8px for controls (buttons, select, search, mini-list rows), 10px for contained boxes (views box, example card, error banner), and 12px for full rows and their focus outline. Avatars and the status dot are perfect circles. Small one-offs: 5px on the keyboard hint, 7px on the row share button, 6px on the focus outline. The wordmark is an ink rounded square (6px on 24px) holding three ascending bars.

Icons are authored inline SVG on a 16px viewBox, stroke-only, 1.5px stroke, round caps and joins, sized 11–16px.

## Components

### Buttons
Quiet, outlined, and neutral; the system has no filled primary button.
- **Shape:** gently rounded (8px), 34px tall, 1px Hairline border.
- **Default:** Paper White fill, Slate Ink text at 13.5px/500, 12px side padding, icon in Muted Slate with a 6px gap. Icon-only variant is 34px square.
- **Hover / Active:** Hover Mist fill with Firm Hairline border, icon darkens to ink; active fills with Hairline. 150ms color transitions.
- **Focus:** 2px Product Blue outline, 2px offset.

### Tabs
- **Style:** text tabs with a leading 15px icon, 14px/500, Muted Slate, 22px apart, aligned to the controls hairline.
- **Active:** Slate Ink text with a 2px ink underline overlapping the hairline. Hover darkens to ink. Implemented as `aria-pressed` toggle buttons.

### Inputs / Fields
- **Style:** 34px, 8px radius, 1px Hairline, Paper White; search has a leading Icon Slate glyph and a trailing "/" keyboard hint on Sunken Slate.
- **Hover:** border goes to Firm Hairline.
- **Focus:** border Product Blue plus a 3px Blue Wash halo; the keyboard hint hides.
- **Select:** same box with a custom chevron at 14px.

### Leaderboard Row (signature)
- **Structure:** rank with delta, round avatar, byline (name, verified badge, handle, age), the one-liner as the row's link (stretched over the whole row), metadata line, views box.
- **Featured (ranks 1–3, unsearched):** larger avatar, 19px one-liner, larger views box.
- **Lead (#1):** Lead Tint background, rank and views count in Deep Link Blue, views box on Blue Hairline.
- **Hover / focus-within:** Hover Mist fill; adjacent hairline dividers fade out so the fill reads as one shape.
- **Landing:** a shared `#u-handle` link flashes the row Blue Wash, fading over 2.4s.

### Views Box (signature)
- **Style:** 76px wide (86px featured, 62px mobile), 10px radius, 1px Hairline, eye icon over the count, like a vote box.
- **Rising variant:** green-tinted border (up at 35%), count and trend icon in Rising Green, prefixed "+".
- **Refresh tick:** a changed count flashes Green Wash with a green border, fading over 1.8s.

### Navigation
- **Style:** sticky 56px bar, translucent Paper White with backdrop blur and a bottom hairline. Wordmark left; live status (dot plus "Updated 12m ago") and theme toggle right. There are no share buttons; links shared on X show `og-image.png`.
- **Mobile:** under 520px the status prefix hides; under 420px the status moves into the counts line.

### Sidebar Blocks
13px/600 sentence-case headings over 14px muted prose; a Sunken Slate example card; a compact "Rising now" list with 28px avatars and green gains; a two-column facts list with right-aligned tabular values.

### Motion
One easing, `cubic-bezier(.16, 1, .3, 1)`. State changes run 150ms. The signature: rows that change rank on refresh FLIP-slide to their new positions over 700ms. All animation collapses under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** keep the ranked list as the first thing under the title; chrome stays quiet.
- **Do** reference color roles (ink, muted, border, accent) so both themes stay correct.
- **Do** use tabular numerals on every number.
- **Do** separate with 1px hairlines and tonal fills (Hover Mist, Lead Tint) instead of cards or shadows.
- **Do** draw new icons as 16px stroke SVG at 1.5px, round caps and joins, colored with currentColor.
- **Do** get display emphasis from Mona Sans width (112% on the H1) and tight tracking, at 650 maximum.
- **Do** honor `prefers-reduced-motion` for every animation.

### Don't:
- **Don't** use blue for anything but links, verification, focus, and the #1 row.
- **Don't** use green or red except for movement and live/offline status.
- **Don't** add box-shadows to surfaces, rows, or buttons.
- **Don't** introduce a filled primary button; actions stay outlined or ghost.
- **Don't** use a gamer podium, neon glow, cream editorial styling, or novelty themes.
- **Don't** use emoji or font glyphs as icons.
