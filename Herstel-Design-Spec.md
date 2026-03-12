# HERSTEL — Obsidian Theme Design Specification

**Version 1.0 · March 2026**

*"Recovery. Restoration. Making your workspace feel right."*

---

## 1. Theme Overview

**Herstel** (Dutch: *recovery, restoration*) is an Obsidian theme built around three principles: **warmth**, **clarity**, and **intentionality**. It delivers a crafted, cohesive editing environment that feels native to your OS while offering enough personality to be distinctly its own.

### Design Pillars

- **Muted harmony over flashiness** — every color feels like it exists in the same room
- **Warm light mode, cool dark mode** — each mode designed to be genuinely enjoyable, not an afterthought
- **Polish without fussiness** — colored folders, styled checkboxes, and frontmatter that feels crafted, not noisy
- **Balanced density** — comfortable spacing without wasting screen real estate
- **Style Settings integration** — 6 curated palette presets with font options for personalization

### Inspirations

Herstel draws from **AnuPpuccin** (Style Settings architecture, polish), **Things** (clean UI, checkbox design), **Primary** (unexpected color confidence), **Nord** (tonal cohesion, cool palette), **Gruvbox** (earthy warmth, retro character), **Catppuccin** (modern pastels), **Rosé Pine** (moody atmosphere), and **Tokyo Night** (muted neon edge). Nick Milo's "Soft Paper" AnuPpuccin variant is a key reference for the warm, papery light mode aesthetic.

---

## 2. Color System

Herstel ships with six curated palette presets, selectable via the Style Settings plugin. Each palette defines both a light and dark variant with intentionally different temperature profiles. The presets span warm to cool, earthy to pastel, and classic to modern — ensuring broad appeal while maintaining tonal cohesion.

### Preset 1: Warm (Default)

*Cream/tan light mode · Cool slate dark mode*

**Light Mode:**

| Role | Hex | Description |
|------|-----|-------------|
| BG | `#F5F0E8` | Primary background — warm cream |
| BG Secondary | `#EDE7DB` | Sidebar, panels |
| BG Tertiary | `#E4DCCE` | Hover states, code blocks |
| Text | `#3B3228` | Primary text — warm dark brown |
| Text Muted | `#7A6E5E` | Secondary text |
| Text Faint | `#A89F91` | Tertiary text, placeholders |
| Accent | `#B0704F` | Primary accent — warm terracotta |
| Accent Secondary | `#7B8F6B` | Green accent — success, completed |
| Accent Tertiary | `#6B7FA0` | Blue accent — links, info |
| Border | `#D6CBBA` | Borders, dividers |

**Dark Mode:**

| Role | Hex | Description |
|------|-----|-------------|
| BG | `#1E2127` | Primary background — cool dark slate |
| BG Secondary | `#252830` | Sidebar, panels |
| BG Tertiary | `#2C303A` | Hover states, code blocks |
| Text | `#C8C4BE` | Primary text — warm light gray |
| Text Muted | `#8B8780` | Secondary text |
| Text Faint | `#5E5A54` | Tertiary text |
| Accent | `#D4946B` | Primary accent — warm peach |
| Accent Secondary | `#8BAF7B` | Green accent |
| Accent Tertiary | `#7B9FBF` | Blue accent |
| Border | `#383C46` | Borders, dividers |

**Folder rotation (light):** `#B0704F`, `#C4915A`, `#8B9F5A`, `#6B8F7B`, `#5A7F9F`, `#7B6B9F`, `#9F6B8B`, `#8F7B5A`
**Folder rotation (dark):** `#D4946B`, `#D4AD6B`, `#9BAF6B`, `#6BAF8B`, `#6B9FBF`, `#9B8BBF`, `#BF7BAB`, `#AF9B6B`

**Heading colors (light):** H1 `#8B3E2F`, H2 `#7B5A2F`, H3 `#4B6B3F`, H4 `#3B5F5F`, H5 `#3F4F7B`, H6 `#5F3F6B`
**Heading colors (dark):** H1 `#D4946B`, H2 `#CFAD6B`, H3 `#7BAF6B`, H4 `#6BAF9F`, H5 `#6B8FBF`, H6 `#9F7BBF`

---

### Preset 2: Nord

*Frosted blue-gray — Scandinavian calm*

**Light Mode:**

| Role | Hex |
|------|-----|
| BG | `#ECEFF4` |
| BG Secondary | `#E5E9F0` |
| BG Tertiary | `#D8DEE9` |
| Text | `#2E3440` |
| Text Muted | `#4C566A` |
| Text Faint | `#7B88A1` |
| Accent | `#5E81AC` |
| Accent Secondary | `#A3BE8C` |
| Accent Tertiary | `#B48EAD` |
| Border | `#D1D7E3` |

**Dark Mode:**

| Role | Hex |
|------|-----|
| BG | `#2E3440` |
| BG Secondary | `#3B4252` |
| BG Tertiary | `#434C5E` |
| Text | `#ECEFF4` |
| Text Muted | `#A5ADBD` |
| Text Faint | `#6B7389` |
| Accent | `#88C0D0` |
| Accent Secondary | `#A3BE8C` |
| Accent Tertiary | `#B48EAD` |
| Border | `#4C566A` |

**Folder rotation:** `#BF616A`, `#D08770`, `#EBCB8B`, `#A3BE8C`, `#88C0D0`, `#5E81AC`, `#B48EAD`, `#8FBCBB`
**Heading colors (light):** H1 `#BF616A`, H2 `#D08770`, H3 `#A3BE8C`, H4 `#88C0D0`, H5 `#5E81AC`, H6 `#B48EAD`
**Heading colors (dark):** H1 `#BF616A`, H2 `#D08770`, H3 `#A3BE8C`, H4 `#88C0D0`, H5 `#81A1C1`, H6 `#B48EAD`

---

### Preset 3: Gruvbox

*Golden & earthy — retro warmth*

**Light Mode:**

| Role | Hex |
|------|-----|
| BG | `#FBF1C7` |
| BG Secondary | `#F2E5BC` |
| BG Tertiary | `#EBDBB2` |
| Text | `#3C3836` |
| Text Muted | `#665C54` |
| Text Faint | `#928374` |
| Accent | `#AF3A03` |
| Accent Secondary | `#79740E` |
| Accent Tertiary | `#076678` |
| Border | `#D5C4A1` |

**Dark Mode:**

| Role | Hex |
|------|-----|
| BG | `#282828` |
| BG Secondary | `#32302F` |
| BG Tertiary | `#3C3836` |
| Text | `#EBDBB2` |
| Text Muted | `#A89984` |
| Text Faint | `#665C54` |
| Accent | `#FE8019` |
| Accent Secondary | `#B8BB26` |
| Accent Tertiary | `#83A598` |
| Border | `#504945` |

**Folder rotation (light):** `#CC241D`, `#D65D0E`, `#D79921`, `#98971A`, `#689D6A`, `#458588`, `#B16286`, `#A89984`
**Folder rotation (dark):** `#FB4934`, `#FE8019`, `#FABD2F`, `#B8BB26`, `#8EC07C`, `#83A598`, `#D3869B`, `#BDAE93`

**Heading colors (light):** H1 `#9D0006`, H2 `#AF3A03`, H3 `#79740E`, H4 `#427B58`, H5 `#076678`, H6 `#8F3F71`
**Heading colors (dark):** H1 `#FB4934`, H2 `#FE8019`, H3 `#B8BB26`, H4 `#8EC07C`, H5 `#83A598`, H6 `#D3869B`

---

### Preset 4: Catppuccin

*Soft pastels — modern & approachable*

Inspired by the massively popular Catppuccin palette. Light mode (Latte-inspired) uses cool gray bases with vibrant-but-soft accents. Dark mode (Mocha-inspired) pairs deep purple-blues with pastel pinks, greens, and lavenders. This is the most "modern" feeling preset.

**Light Mode:**

| Role | Hex |
|------|-----|
| BG | `#EFF1F5` |
| BG Secondary | `#E6E9EF` |
| BG Tertiary | `#DCE0E8` |
| Text | `#4C4F69` |
| Text Muted | `#6C6F85` |
| Text Faint | `#9CA0B0` |
| Accent | `#E64553` |
| Accent Secondary | `#40A02B` |
| Accent Tertiary | `#7287FD` |
| Border | `#CCD0DA` |

**Dark Mode:**

| Role | Hex |
|------|-----|
| BG | `#1E1E2E` |
| BG Secondary | `#252536` |
| BG Tertiary | `#313244` |
| Text | `#CDD6F4` |
| Text Muted | `#A6ADC8` |
| Text Faint | `#6C7086` |
| Accent | `#F38BA8` |
| Accent Secondary | `#A6E3A1` |
| Accent Tertiary | `#89B4FA` |
| Border | `#45475A` |

**Folder rotation (light):** `#E64553`, `#FE640B`, `#DF8E1D`, `#40A02B`, `#209FB5`, `#7287FD`, `#8839EF`, `#EA76CB`
**Folder rotation (dark):** `#F38BA8`, `#FAB387`, `#F9E2AF`, `#A6E3A1`, `#89DCEB`, `#89B4FA`, `#CBA6F7`, `#F5C2E7`

**Heading colors (light):** H1 `#E64553`, H2 `#DF8E1D`, H3 `#40A02B`, H4 `#209FB5`, H5 `#7287FD`, H6 `#8839EF`
**Heading colors (dark):** H1 `#F38BA8`, H2 `#F9E2AF`, H3 `#A6E3A1`, H4 `#89DCEB`, H5 `#89B4FA`, H6 `#CBA6F7`

---

### Preset 5: Rosé Pine

*Dusky romantic — atmospheric & moody*

Inspired by the Rosé Pine palette. Light mode (Dawn-inspired) has a rosy warmth completely different from the Warm preset's cream. Dark mode is the star — deep purple-blacks with muted rose, gold, and teal accents create the most atmospheric preset in the collection.

**Light Mode:**

| Role | Hex |
|------|-----|
| BG | `#FAF4ED` |
| BG Secondary | `#F2E9E1` |
| BG Tertiary | `#EBE0D8` |
| Text | `#575279` |
| Text Muted | `#797593` |
| Text Faint | `#9893A5` |
| Accent | `#D7827E` |
| Accent Secondary | `#56949F` |
| Accent Tertiary | `#907AA9` |
| Border | `#DFD7CE` |

**Dark Mode:**

| Role | Hex |
|------|-----|
| BG | `#191724` |
| BG Secondary | `#1F1D2E` |
| BG Tertiary | `#26233A` |
| Text | `#E0DEF4` |
| Text Muted | `#908CAA` |
| Text Faint | `#6E6A86` |
| Accent | `#EBBCBA` |
| Accent Secondary | `#9CCFD8` |
| Accent Tertiary | `#C4A7E7` |
| Border | `#393552` |

**Folder rotation (light):** `#D7827E`, `#EA9D34`, `#56949F`, `#907AA9`, `#B4637A`, `#286983`, `#D7827E`, `#56949F`
**Folder rotation (dark):** `#EBBCBA`, `#F6C177`, `#9CCFD8`, `#C4A7E7`, `#EB6F92`, `#31748F`, `#EBBCBA`, `#9CCFD8`

**Heading colors (light):** H1 `#B4637A`, H2 `#EA9D34`, H3 `#56949F`, H4 `#286983`, H5 `#907AA9`, H6 `#D7827E`
**Heading colors (dark):** H1 `#EB6F92`, H2 `#F6C177`, H3 `#9CCFD8`, H4 `#31748F`, H5 `#C4A7E7`, H6 `#EBBCBA`

---

### Preset 6: Tokyo Night

*Muted neon — the after-hours option*

A Herstel interpretation of Tokyo Night, dialed back to fit the theme's muted identity. Light mode uses cool blue-grays with subdued accents. Dark mode is where it shines — soft amber, sage green, and periwinkle blue replace the original's sharper neons.

**Light Mode:**

| Role | Hex |
|------|-----|
| BG | `#D5D6DB` |
| BG Secondary | `#CBCCD1` |
| BG Tertiary | `#C0C1C7` |
| Text | `#343B59` |
| Text Muted | `#4C5272` |
| Text Faint | `#7A7F95` |
| Accent | `#8C6C3E` |
| Accent Secondary | `#33635C` |
| Accent Tertiary | `#34548A` |
| Border | `#B8B9BF` |

**Dark Mode:**

| Role | Hex |
|------|-----|
| BG | `#1A1B26` |
| BG Secondary | `#1F2029` |
| BG Tertiary | `#292A37` |
| Text | `#A9B1D6` |
| Text Muted | `#737AA2` |
| Text Faint | `#545C7E` |
| Accent | `#E0AF68` |
| Accent Secondary | `#9ECE6A` |
| Accent Tertiary | `#7AA2F7` |
| Border | `#3B3D57` |

**Folder rotation (light):** `#8C4351`, `#965027`, `#8F5E15`, `#33635C`, `#166775`, `#34548A`, `#5A4A78`, `#7E5B6A`
**Folder rotation (dark):** `#F7768E`, `#FF9E64`, `#E0AF68`, `#9ECE6A`, `#73DACA`, `#7AA2F7`, `#BB9AF7`, `#C0A0DC`

**Heading colors (light):** H1 `#8C4351`, H2 `#8F5E15`, H3 `#33635C`, H4 `#166775`, H5 `#34548A`, H6 `#5A4A78`
**Heading colors (dark):** H1 `#F7768E`, H2 `#E0AF68`, H3 `#9ECE6A`, H4 `#73DACA`, H5 `#7AA2F7`, H6 `#BB9AF7`

---

### Folder Color Strategy

Instead of a literal rainbow, Herstel uses a curated 8-color rotation that shifts with the active palette preset. This ensures folder colors always feel harmonious with the overall theme rather than clashing. Colors are assigned by folder index (position in the sidebar), cycling through the rotation.

---

## 3. Typography

Herstel's type system is built around legibility, warmth, and clear hierarchy. Three font roles create visual structure without complexity.

| Role | Default Font | Purpose & Notes |
|------|-------------|-----------------|
| Headings | Geist | Clean, slightly techy presence. Strong at large sizes. Distinct from body text. |
| Body | Atkinson Hyperlegible | Designed for maximum readability. Warm humanist shapes with excellent character differentiation. |
| Code / UI | JetBrains Mono | Clean monospace with ligatures. Used for inline code, frontmatter, and UI labels. |

### Alternative Font Options (via Style Settings)

- **Heading alternatives:** Fira Sans (warmer, more humanist)
- **Body alternatives:** Fira Sans (if user prefers matching heading/body family)
- **Mono alternatives:** Geist Mono, CodeNewRoman

### Heading Hierarchy

Each heading level gets its own color from the active palette's heading color array. This creates visual hierarchy where you can identify heading depth by color at a glance.

| Level | Size | Weight | Color (Warm preset, light) |
|-------|------|--------|---------------------------|
| H1 | 1.8em | 700 (Bold) | `#8B3E2F` — Deep terracotta |
| H2 | 1.5em | 600 (Semibold) | `#7B5A2F` — Warm amber |
| H3 | 1.25em | 600 (Semibold) | `#4B6B3F` — Forest green |
| H4 | 1.1em | 600 (Semibold) | `#3B5F5F` — Deep teal |
| H5 | 1.0em | 600 (Semibold) | `#3F4F7B` — Slate blue |
| H6 | 0.9em | 600 (Semibold) | `#5F3F6B` — Muted purple |

---

## 4. UI Element Specifications

### Sidebar & File Tree

- **Background:** `bgSecondary` value from active palette
- **Folder icons:** colored via curated 8-color rotation, cycling by index
- **Active file:** subtle accent tint background with left border accent
- **Hover state:** `bgTertiary` with smooth 150ms transition
- **Collapse/expand arrows:** `textFaint` color, brightening to `textMuted` on hover

### Custom Checkboxes

Herstel extends Obsidian's checkbox syntax to support multiple task states. Checkbox styling is deliberately clean and geometric — matching the Things theme's approach.

| Syntax | Icon | Color | Behavior |
|--------|------|-------|----------|
| `- [ ]` | Empty box | Border color | Standard unchecked task |
| `- [x]` | ✓ checkmark | `accentSecondary` (green) | Completed, subtle background tint |
| `- [-]` | — dash | `textFaint` | Cancelled, text gets strikethrough |
| `- [/]` | ◐ half-fill | `accentTertiary` (blue) | In-progress indicator |
| `- [!]` | ! exclamation | `accent` (primary) | Important / high priority |

### Frontmatter / Properties

- **Container:** `bgTertiary` background with border, rounded corners (6px)
- **Property keys:** `accentTertiary` color, monospace font
- **Property values:** text color (strings), `accentSecondary` (dates/numbers), `accent` (tags/links)
- **Overall feel:** visually distinct from body text but not jarring, like a subtle card

### Active Line Highlighting

The active line gets a subtle tinted background (`accent` + 12% opacity) with a thin left border accent (2px, `accent` at 25% opacity). This creates a gentle "you are here" indicator without disrupting reading flow.

### Callouts

- **Container:** accent color at 6% opacity background, 3px left border in full accent color
- **Title:** accent color, semibold, heading font
- **Mapping:** Info → `accentTertiary`, Tip → `accentSecondary`, Warning → `accent`
- **Border radius:** 0 on left, 6px on right (matching left-border style)

---

## 5. Style Settings Architecture

Herstel integrates with the Style Settings community plugin to offer meaningful customization without overwhelming users. The settings are organized into logical groups.

### Settings Structure

| Group | Setting | Options |
|-------|---------|---------|
| **Color Palette** | Preset | Warm (default) \| Nord \| Gruvbox \| Catppuccin \| Rosé Pine \| Tokyo Night |
| **Typography** | Heading Font | Geist (default) \| Fira Sans |
| | Body Font | Atkinson Hyperlegible (default) \| Fira Sans |
| | Mono Font | JetBrains Mono (default) \| Geist Mono \| CodeNewRoman |
| **Features** | Colored Folders | Toggle on/off (default: on) |
| | Custom Checkboxes | Toggle on/off (default: on) |
| | Active Line Highlight | Toggle on/off (default: on) |
| | Styled Frontmatter | Toggle on/off (default: on) |

**Implementation note:** Style Settings uses a YAML-based configuration format declared in the theme's CSS comments. Palette presets work via CSS class injection — the plugin adds a class to the body element, and CSS variables are scoped accordingly. This is the same pattern AnuPpuccin uses.

---

## 6. Build Roadmap

Since you're new to Obsidian CSS theming, the build is broken into five phases. Each phase produces a working, usable theme — you can stop at any phase and have something complete.

### Phase 1: Foundation
*Estimated time: 2–3 hours · Get the bones right*

- Set up the theme file structure (single `theme.css` file + `manifest.json`)
- Define all CSS custom properties (`--background-primary`, `--text-normal`, etc.)
- Implement `.theme-light` and `.theme-dark` root variables for the default (Warm) palette
- Basic background, text, and border colors working in both modes

### Phase 2: Typography
*Estimated time: 1–2 hours · Make reading a pleasure*

- Set up `@font-face` declarations or rely on user-installed fonts
- Configure heading sizes, weights, and per-level colors
- Style inline code, code blocks, and blockquotes
- Fine-tune line-height, paragraph spacing, and content width

### Phase 3: Sidebar & Navigation
*Estimated time: 2–3 hours · Where personality shows*

- Style the file explorer panel (backgrounds, borders, hover states)
- Implement colored folder rotation using `nth-child` CSS selectors
- Style tabs, tab bar, and the status bar
- Refine scrollbar appearance if desired

### Phase 4: Editor Polish
*Estimated time: 3–4 hours · The details that make it feel crafted*

- Custom checkbox styling with alternative task states
- Frontmatter/properties container styling
- Active line highlighting
- Callout restyling to match theme palette
- Modal and settings panel refinement

### Phase 5: Style Settings Integration
*Estimated time: 3–4 hours · Making it yours (and shareable)*

- Add Style Settings YAML configuration block at top of CSS
- Implement palette presets (Warm, Nord, Gruvbox, Catppuccin, Rosé Pine, Tokyo Night) as class toggles
- Add font selection dropdowns
- Add feature toggles for colored folders, checkboxes, etc.
- Test all combinations of settings for consistency

**Total estimated time: 11–16 hours across all phases.**

---

## 7. Getting Started Resources

- **Obsidian Developer Docs** — CSS variables reference (docs.obsidian.md)
- **AnuPpuccin source code on GitHub** — best-in-class Style Settings example
- **Obsidian Theme Template repo** — official starter structure
- **Style Settings plugin docs** — YAML configuration reference
- **DevTools in Obsidian** (Ctrl+Shift+I) — your best friend for inspecting which CSS variables control what

---

*Ready to build? Start with Phase 1 and bring this spec to Claude Code when you're ready to write CSS.*
