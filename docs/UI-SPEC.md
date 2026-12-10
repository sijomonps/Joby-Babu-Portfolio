# Portfolio UI specification

This is the original U—Shape specification. The current implementation uses the [Village Green reference](../village-green-residences-1-DESIGN.md) for colour, type, rounded panels, and the photographic index.

Use the [U—Shape design notes](../u-shape-architecture-1-DESIGN.md) for the palette, Georgia typography, compact mono labels, and restrained motion. The file refers to a companion HTML example that was absent from the workspace. The layout below interprets the available design for an academic portfolio. All section names, photography, and public copy come from this project.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#292524` | Page, header and hero |
| `--surface` | `#57534E` | Single teaching band, inset graphic fields, quiet row borders on the base |
| `--accent` | `#F97316` | Primary action, focus outline, and one editorial mark |
| `--text` | `#FFFFFF` | Headings and body |
| `--muted` | `#A1A1AA` | Secondary information on `--bg` only |
| `--on-surface` | `#F5F5F4` | Secondary information on `--surface` |
| `--on-accent` | `#292524` | Orange button text |
| `--display` | `Georgia, 'Times New Roman', serif` | Headlines and body |
| `--mono` | `'JetBrains Mono', 'Courier New', monospace` | Dates, type labels and short navigation labels |
| `--radius` | `8px` | Images, action and compact panels |
| Spacing | `8 / 16 / 24 / 32 / 48 / 64 / 80px` | Base rhythm, with full section padding of 80 px on desktop |

Use Georgia at 64 px / 1.04 for the desktop H1, 48 px / 1.08 for H2, 24 px / 1.2 for H3, and 16 px / 1.6 for body. Keep the body measure around 55 characters. Use 12 px / 1.2 mono with modest tracking for short metadata. Georgia at 400 is the practical fallback for the reference’s medium display weight. If local JetBrains Mono is unavailable, use the mono fallback for the first build. Use white text and a white focus outline on the lighter teaching band. Keep orange text and interactive outlines on the charcoal ground. Use a low contrast hairline only for decorative dividers.

## Grid and responsive rules

| Width | Grid | Layout |
| --- | --- | --- |
| 1024 px and up | 12 columns, 24 px gaps, max width 1200 px, minimum 48 px side margins | Split hero and research. Teaching visual on the left. Education and appointments in parallel. |
| 768–1023 px | 8 columns, 16 px gaps and 32 px side margins | Hero stacks copy above a wide crop. Research and background stack. Teaching may split evenly when both columns fit at their natural sizes. |
| 320–767 px | 4 columns, 16 px gaps and 20 px side margins | All content in one column. Labels above titles. Primary action can fill the copy width. Footers and navigation wrap naturally. |

Use one centred container with equal left and right edges in every section. Set the hero to `min-height: 100svh`, including the header, with enough usable height for its content. At 1440 × 900, design each main section around one viewport. The final section shares its screen with the footer. Start with 56–64 px of vertical space at tablet widths and 48 px on mobile. Use 44–48 px for tablet H1, 36–40 px on mobile, and 34 px at 320 px if needed. Use 32 px for mobile H2. Allow wrapping and content height to win at short heights and high zoom.

## Section composition

### Header and hero

Use an in-flow header as the top row of the opening screen. Set the text wordmark at left. Set Research, Teaching, Community work, and Background at right with equal gaps. Below 768 px show a single labelled Menu control and a full width disclosure. Give its open and closed states visible labels and an expanded state. Support Tab, Escape, and closing after selection. Keep the home and section links available without animation.

On desktop use five grid columns for copy and six for the portrait, with one column between. Align the left edge of the name with the wordmark and the image’s right edge with the navigation. Stack H1, affiliation, focus line, and a filled orange **Explore research** action. Keep the portrait square at roughly 500–560 px wide with an 8 px radius. Maintain full colour.

```text
Dr. Jobi Babu                   Research   Teaching   Community work   Background

Dr. Jobi Babu                                  ┌───────────────────────────────┐
Assistant Professor of Social Work             │                               │
Marian College Kuttikkanam                     │       supplied portrait       │
Teaching, fieldwork and community health.      │                               │
[ Explore research ]                           └───────────────────────────────┘
```

On mobile place the portrait below the action in a 4:3 frame. A 16:9 crop can save height on tablet. Start with `object-position: 48% 25%` in landscape frames and adjust by eye so the head, upper body, and some bench remain visible. Keep the portrait and CTA part of the hero even when it needs extra height. Place text beside or above the portrait on an opaque ground.

### Selected research

Use a 5/7 split. Lead with the 2018 book title, its publication details, and one sentence describing the thesis topic. Offset the type using one orange rule or label. Use the wider column for three bibliographic rows and a short projects note. Align each title to a fixed text edge. On small screens place year and venue above the title. Plain text rows stay plain when a publication link is unavailable. A permitted book cover can be added beside the feature as supporting material.

### Teaching and supervision

Use the only full width surface band. Place one 4:3 photograph of teaching or a workshop on the left when a cleared asset exists. The right column holds three open text rows about teaching, fieldwork and dissertations, and workshops. Until a photo is ready, span the heading and introduction across the left half and use the same three rows on the right. Keep the heading first in reading order. Open spacing and one border treatment are enough.

### Community work

Use a wide typographic statement with `Wayanad`, `Idukki`, and `Kerala` as real location labels, paired with the three corresponding examples in the public draft. The label and its description are a single article on mobile. This section carries the one `word-highlight` style moment. A thin orange rule can extend beside the labels in one short pass as the section enters view. Keep every label and description readable in the initial state. The rule rests immediately with reduced motion. Keep the scroll position under the visitor’s control.

### Academic background and footer

Use two wide, unboxed lists. Align the date column within each list and use one rule between rows. On mobile show appointments first, then qualifications. Add the name and **Back to top** in the footer. When a professional contact is approved, add **Email Dr. Jobi Babu** alongside it as a text link.

## Images to use or source

| Slot | Source or shot direction | Treatment and fallback |
| --- | --- | --- |
| Hero | [`Person_image.jpeg`](../Person_image.jpeg), 800 × 800 | Keep the original untouched. Export a local 800 px WebP without extra metadata, plus a 480 px variant if needed. Use alt text `Portrait of Dr. Jobi Babu seated outdoors`. Eager load the first screen image and reserve its space. |
| Teaching | Actual workshop or lecture photo with publication permission. A close view of teaching materials or an empty seminar room is also suitable. | One 4:3 crop, natural light, no legible student material. Use the split text treatment until a suitable image exists. |
| Research | Approved photo of the featured book or publication artwork cleared for use. | Keep title text in HTML. If rights or source files are unavailable, use the type feature with no image slot. |
| Community | Optional authentic workshop setting or fieldwork material connected to a listed activity. | Prefer objects or settings without identifiable participants or private records. Use the place labels as the complete visual when no photo is cleared. |

Keep the hero portrait as the single identity image. Supporting photos must have a known source and publication rights. Record the file, source, credit, and intended section in the content file when an image is added. A generic licensed still life can illustrate teaching materials if its alt text describes the scene accurately. Keep photo credits together in the footer if required by the licence.

## Interaction

- Use a one time hero entrance of 320–420 ms with a small vertical offset. Render the content visible by default and skip the entrance under `prefers-reduced-motion`.
- Use underline transitions for links, a 2 px lift for the primary action on hover, and a small press state. Show a 2 px offset focus outline. Reserve visual lift for actual links or buttons.
- Use native anchor links and the skip link as the first focusable control. Give headings stable IDs, use one H1, and keep long titles wrapped. A 320 px layout and 200% zoom should remain readable in normal document flow.
- The graphite surfaces, portrait, typography, and single moving rule provide the visual hierarchy. Keep the page light with local media, flat colours, and minimal JavaScript.
